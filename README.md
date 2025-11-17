# 🎮 Pokémon Manager App

Una aplicación web SPA moderna desarrollada en Angular 18 para gestionar y explorar tu colección de Pokémon favoritos, consumiendo datos de la PokeAPI pública.

![Angular](https://img.shields.io/badge/Angular-18-red?style=flat-square&logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript)
![Angular Material](https://img.shields.io/badge/Angular%20Material-UI-purple?style=flat-square)
![Node](https://img.shields.io/badge/Node-20.19.0-green?style=flat-square&logo=node.js)

---

## 📋 Tabla de Contenidos

- [Características](#-características)
- [Tecnologías](#-tecnologías)
- [Requisitos Previos](#-requisitos-previos)
- [Instalación](#-instalación)
- [Ejecución](#-ejecución)
- [Funcionalidades Principales](#-funcionalidades-principales)
- [API Reference](#-api-reference)
- [Capturas de Pantalla](#-capturas-de-pantalla)

---

## ✨ Características

- 🔍 **Listado Paginado**: Explora Pokémon con paginación real usando la PokeAPI
- ⭐ **Sistema de Favoritos**: Guarda hasta 10 Pokémon favoritos con alias personalizados
- 🏷️ **Edición de Alias**: Personaliza los nombres de tus Pokémon favoritos con validaciones robustas
- 📱 **Diseño Responsive**: Interfaz adaptable a diferentes dispositivos
- 🎨 **Modal de Detalles**: Visualiza información detallada de cada Pokémon
- 💾 **Persistencia de Datos**: Los favoritos se guardan en sessionStorage
- 🔄 **Estado de Carga**: Indicadores visuales durante las peticiones HTTP
- ⚠️ **Manejo de Errores**: Mensajes amigables cuando algo falla

---

## 🛠 Tecnologías

### Core
- **Angular**: 18.x
- **TypeScript**: 5.x
- **RxJS**: Programación reactiva con Observables

### UI Framework
- **Angular Material**: Componentes de interfaz

### Herramientas de Desarrollo
- **Angular CLI**: Scaffolding y desarrollo
- **Node.js**: 20.19.0
- **npm**: Gestor de paquetes

---

## 📦 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js**: versión 20.19.0
- **npm**: versión 10.x o superior
- **Angular CLI**: versión 18.x

### Verificar versiones instaladas

```bash
node --version
# Debe mostrar: 20.x.x

npm --version
# Debe mostrar: 10.x.x

ng version
# Debe mostrar: Angular CLI: 18.x.x
```

### Instalar Node.js 20.19.0

Si no tienes la versión correcta de Node.js:

**Usando nvm (recomendado):**
```bash
# Instalar nvm (si no lo tienes)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Instalar Node.js 20.19.0
nvm install 20.19.0
nvm use 20.19.0
```

**O descarga directamente desde:**
- [Node.js Official Website](https://nodejs.org/)

### Instalar Angular CLI

```bash
npm install -g @angular/cli@18
```

---

## 🚀 Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/Eleikel/Prueba-FrontEnd-Pokemon-Simetrica
cd prueba-tecnica-pokemon
```

### 2. Instalar dependencias

```bash
npm install
```

Este comando instalará todas las dependencias necesarias especificadas en `package.json`, incluyendo:
- Angular Core y módulos
- Angular Material
- RxJS
- Y todas las demás dependencias del proyecto

---

## ▶️ Ejecución

### Modo Desarrollo

Para ejecutar la aplicación en modo desarrollo:

```bash
ng serve
```

O con opciones adicionales:

```bash
ng serve --open --port 4200
```

La aplicación estará disponible en: **http://localhost:4200**

El navegador se abrirá automáticamente si usas la opción `--open`.

### Build de Producción

Para crear una versión optimizada para producción:

```bash
ng build --configuration production
```

Los archivos compilados se generarán en el directorio `dist/`.

### Ejecutar Tests

```bash
# Tests unitarios
ng test

# Tests con coverage
ng test --code-coverage

# Tests en modo headless
ng test --watch=false --browsers=ChromeHeadless
```


## 🎯 Funcionalidades Principales

### 1. Listado de Pokémon (`/pokemon`)

- **Paginación Real**: Usa los parámetros `limit` y `offset` de la API
- **Visualización**: Muestra nombre e imagen de cada Pokémon
- **Acción**: Botón para agregar a favoritos
- **Estado de Carga**: Spinner mientras cargan los datos

### 2. Favoritos (`/favoritos`)

- **Persistencia**: Almacenamiento en `sessionStorage`
- **Límite**: Máximo 10 Pokémon favoritos
- **Edición de Alias**: 
  - Requerido
  - Mínimo 3 caracteres
  - Sin caracteres especiales
  - Sin duplicados
- **Eliminación**: Remover favoritos de la lista

### 3. Modal de Detalles

Al hacer clic en cualquier Pokémon, se muestra un modal con:

- Imagen del Pokémon
- Nombre y tipo(s)
- Estadísticas (HP, Attack, Defense, etc.)
- Habilidades
- Peso y altura
- Y más características...

### 4. Validaciones

#### Formulario de Alias:
- ✅ Campo requerido
- ✅ Mínimo 3 caracteres
- ✅ Solo letras y números (sin caracteres especiales)
- ✅ No permite duplicados
- ✅ Mensajes de error claros

#### Sistema de Favoritos:
- ⚠️ Alerta al alcanzar el límite de 10 favoritos
- ✅ Verificación de Pokémon ya agregados

---

## 🔌 API Reference

### PokeAPI

**Base URL**: `https://pokeapi.co/api/v2/`

#### Endpoints utilizados:

```typescript
// Listado paginado de Pokémon
GET /pokemon?limit={limit}&offset={offset}

// Detalles de un Pokémon específico
GET /pokemon/{id}
GET /pokemon/{name}
```

#### Ejemplo de Respuesta:

```json
{
  "count": 1302,
  "next": "https://pokeapi.co/api/v2/pokemon?offset=20&limit=20",
  "previous": null,
  "results": [
    {
      "name": "bulbasaur",
      "url": "https://pokeapi.co/api/v2/pokemon/1/"
    }
  ]
}
```

Documentación completa: [PokeAPI Docs](https://pokeapi.co/docs/v2)

---

## 📸 Capturas de Pantalla

> <img width="1900" height="865" alt="image" src="https://github.com/user-attachments/assets/1f591056-e20f-4146-8c4c-72b606952826" />
> <img width="1903" height="865" alt="image" src="https://github.com/user-attachments/assets/0385ce9a-c8fb-431a-b577-67ca9ae1629b" />
> <img width="1901" height="865" alt="image" src="https://github.com/user-attachments/assets/853ceeb7-593e-4dba-b2ed-ef705a213314" />
> <img width="2540" height="1261" alt="image" src="https://github.com/user-attachments/assets/74fce002-23a9-48c7-96eb-5efd9c3e1458" />
> <img width="1894" height="865" alt="image" src="https://github.com/user-attachments/assets/6ec11233-9474-43bc-af18-13989e06e42d" />
> <img width="1913" height="863" alt="image" src="https://github.com/user-attachments/assets/998bf6d2-ae56-4836-ace0-b87326911284" />
> <img width="1891" height="865" alt="image" src="https://github.com/user-attachments/assets/ba675c4c-fd66-44ce-b576-2fce110f4946" />
> <img width="1903" height="861" alt="image" src="https://github.com/user-attachments/assets/d1bc922e-eba0-44da-b1b7-184a798a50a1" />
> <img width="647" height="427" alt="image" src="https://github.com/user-attachments/assets/f319ea46-56c4-4f9d-b484-4627a6f0fa51" />
> <img width="587" height="373" alt="image" src="https://github.com/user-attachments/assets/b07aac48-5a6f-4b96-946d-3bf19f212731" />
> <img width="602" height="392" alt="image" src="https://github.com/user-attachments/assets/ba710eb8-7b1b-4b64-9181-2dc95fbcc3d6" />
> <img width="1903" height="857" alt="image" src="https://github.com/user-attachments/assets/0552f4ed-9f9c-407d-a479-0cbdb6af59da" />
> <img width="1887" height="864" alt="image" src="https://github.com/user-attachments/assets/a89c978b-c6a1-4ad9-9670-baab9375f953" />



---

## 🔧 Configuración Adicional

### Variables de Entorno

Puedes configurar la URL base de la API en `src/environments/`:

```typescript
// environment.ts
export const environment = {
  apiUrl: 'https://pokeapi.co/api/v2'
};
```


## 📝 Notas Adicionales

- Los favoritos se guardan en **sessionStorage**, por lo que se perderán al cerrar el navegador
- La paginación es real, consumiendo la API con cada cambio de página
- El proyecto usa **Observables** (no Promises) para todas las operaciones asíncronas
- Implementa manejo robusto de errores y estados de carga

---

## 👨‍💻 Desarrollo

### Scripts disponibles

```bash
# Desarrollo
npm run start

# Build
npm run build

# Tests
npm test

# Linting
npm run lint
```
