import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { PokemonService } from './pokemon.service';

// Ajusta este import según tu estructura:
import { environments } from '../../../environments/environments';
// O si tienes el objeto directamente:

describe('PokemonService', () => {
  let service: PokemonService;
  let httpMock: HttpTestingController;
  const baseUrl = environments.baseUrl;

  const mockPokemonListResponse = {
    count: 1302,
    results: [
      { name: 'bulbasaur', url: `${baseUrl}/pokemon/1/` },
      { name: 'ivysaur', url: `${baseUrl}/pokemon/2/` },
    ],
  };

  const mockPokemonDetail1 = {
    id: 1,
    name: 'bulbasaur',
    sprites: {
      front_default: 'https://raw.githubusercontent.com/bulbasaur.png',
    },
  };

  const mockPokemonDetail2 = {
    id: 2,
    name: 'ivysaur',
    sprites: { front_default: 'https://raw.githubusercontent.com/ivysaur.png' },
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [PokemonService],
    });
    service = TestBed.inject(PokemonService);
    httpMock = TestBed.inject(HttpTestingController);

    (service as any).allNames$ = null;
  });

  afterEach(() => {
    try {
      httpMock.verify();
    } catch (error) {
      console.error('Pending HTTP requests:', error);
      throw error;
    }
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getPokemons', () => {
    it('debería obtener una lista de pokemons con sus detalles', (done) => {
      service.getPokemons(0, 2).subscribe((result) => {
        expect(result.count).toBe(1302);
        expect(result.pokemons.length).toBe(2);
        expect(result.pokemons[0]).toEqual({
          id: 1,
          name: 'bulbasaur',
          image: 'https://raw.githubusercontent.com/bulbasaur.png',
        });
        done();
      });

      // Mock la primera llamada (lista)
      const req1 = httpMock.expectOne(`${baseUrl}/pokemon?offset=0&limit=2`);
      expect(req1.request.method).toBe('GET');
      req1.flush(mockPokemonListResponse);

      // Mock las llamadas de detalles
      const req2 = httpMock.expectOne(`${baseUrl}/pokemon/1/`);
      req2.flush(mockPokemonDetail1);

      const req3 = httpMock.expectOne(`${baseUrl}/pokemon/2/`);
      req3.flush(mockPokemonDetail2);
    });

    it('debería usar offset y limit personalizados', () => {
      service.getPokemons(20, 10).subscribe();

      const req = httpMock.expectOne(`${baseUrl}/pokemon?offset=20&limit=10`);
      expect(req.request.method).toBe('GET');
      req.flush({ count: 1302, results: [] });
    });
  });

  describe('searchByName', () => {
    const mockAllNames = {
      count: 4,
      results: [
        { name: 'bulbasaur', url: `${baseUrl}/pokemon/1/` },
        { name: 'butterfree', url: `${baseUrl}/pokemon/12/` },
        { name: 'ivysaur', url: `${baseUrl}/pokemon/2/` },
        { name: 'pikachu', url: `${baseUrl}/pokemon/25/` },
      ],
    };

    it('debería buscar pokemons por nombre', (done) => {
      service.searchByName('bulb', 0, 24).subscribe((result) => {
        expect(result.count).toBe(1);
        expect(result.pokemons.length).toBe(1);
        expect(result.pokemons[0].name).toBe('bulbasaur');
        done();
      });

      // Mock fetchAllNames
      const req1 = httpMock.expectOne(`${baseUrl}/pokemon?offset=0&limit=2000`);
      req1.flush(mockAllNames);

      // Mock detalle del pokemon filtrado
      const req2 = httpMock.expectOne(`${baseUrl}/pokemon/1/`);
      req2.flush(mockPokemonDetail1);
    });

    it('debería cachear la lista de nombres (no hacer múltiples requests)', (done) => {
      service.searchByName('bulb', 0, 24).subscribe();

      const req1 = httpMock.expectOne(`${baseUrl}/pokemon?offset=0&limit=2000`);
      req1.flush(mockAllNames);

      const req2 = httpMock.expectOne(`${baseUrl}/pokemon/1/`);
      req2.flush(mockPokemonDetail1);

      service.searchByName('butt', 0, 24).subscribe((result) => {
        expect(result.count).toBe(1);
        done();
      });

      const req3 = httpMock.expectOne(`${baseUrl}/pokemon/12/`);
      req3.flush({
        id: 12,
        name: 'butterfree',
        sprites: {
          front_default: 'https://raw.githubusercontent.com/butterfree.png',
        },
      });
    });

    it('debería llamar a getPokemons si el nombre está vacío', (done) => {
      const result$ = service.searchByName('', 0, 24);

      result$.subscribe({
        next: (result) => {
          expect(result).toBeDefined();
          expect(result.pokemons.length).toBe(2);
        },
        complete: () => done(),
      });

      // Mock la llamada a getPokemons en orden
      const req = httpMock.expectOne(`${baseUrl}/pokemon?offset=0&limit=24`);
      expect(req.request.method).toBe('GET');
      req.flush(mockPokemonListResponse);

      // Mock los detalles
      const req2 = httpMock.expectOne(`${baseUrl}/pokemon/1/`);
      req2.flush(mockPokemonDetail1);

      const req3 = httpMock.expectOne(`${baseUrl}/pokemon/2/`);
      req3.flush(mockPokemonDetail2);
    });

    it('debería retornar array vacío si no hay coincidencias', (done) => {
      service.searchByName('xyz', 0, 24).subscribe((result) => {
        expect(result.count).toBe(0);
        expect(result.pokemons.length).toBe(0);
        done();
      });

      const req = httpMock.expectOne(`${baseUrl}/pokemon?offset=0&limit=2000`);
      req.flush(mockAllNames);
    });

    it('debería manejar errores al obtener detalles', (done) => {
      service.searchByName('bulb', 0, 24).subscribe((result) => {
        expect(result.count).toBe(1);
        expect(result.pokemons.length).toBe(0);
        done();
      });

      const req1 = httpMock.expectOne(`${baseUrl}/pokemon?offset=0&limit=2000`);
      req1.flush(mockAllNames);

      const req2 = httpMock.expectOne(`${baseUrl}/pokemon/1/`);
      req2.error(new ProgressEvent('error'));
    });

    it('debería hacer trim y lowercase al nombre', (done) => {
      service.searchByName('  BULB  ', 0, 24).subscribe((result) => {
        expect(result.pokemons.length).toBeGreaterThan(0);
        done();
      });

      const req1 = httpMock.expectOne(`${baseUrl}/pokemon?offset=0&limit=2000`);
      req1.flush(mockAllNames);

      const req2 = httpMock.expectOne(`${baseUrl}/pokemon/1/`);
      req2.flush(mockPokemonDetail1);
    });

    it('debería paginar correctamente los resultados', (done) => {
      service.searchByName('bu', 1, 1).subscribe((result) => {
        expect(result.count).toBe(2);
        expect(result.pokemons.length).toBe(1);
        done();
      });

      const req1 = httpMock.expectOne(`${baseUrl}/pokemon?offset=0&limit=2000`);
      req1.flush(mockAllNames);

      const req2 = httpMock.expectOne(`${baseUrl}/pokemon/12/`);
      req2.flush({
        id: 12,
        name: 'butterfree',
        sprites: {
          front_default: 'https://raw.githubusercontent.com/butterfree.png',
        },
      });
    });
  });

  describe('getPokemonById', () => {
    it('debería obtener un pokemon por ID', (done) => {
      const mockPokemon = { id: 1, name: 'bulbasaur' };

      service.getPokemonById(1).subscribe((result) => {
        expect(result).toEqual(mockPokemon);
        done();
      });

      const req = httpMock.expectOne(`${baseUrl}/pokemon/1`);
      expect(req.request.method).toBe('GET');
      req.flush(mockPokemon);
    });
  });
});
