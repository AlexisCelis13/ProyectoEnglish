# English Sentence Builder con PostgreSQL

Una aplicación web para generar oraciones en inglés (nivel A2) con base de datos PostgreSQL local.

## Configuración

### 1. Instalar dependencias
```bash
npm install
```

### 2. Configurar base de datos
1. Edita el archivo `.env` y cambia `tu_contraseña_aqui` por tu contraseña real de PostgreSQL:
```
DB_PASSWORD=tu_contraseña_real
```

### 3. Ejecutar la aplicación
```bash
npm start
```

O para desarrollo con auto-recarga:
```bash
npm run dev
```

### 4. Abrir en el navegador
Ve a: http://localhost:3000

## Características

- ✅ Generación de oraciones en pasado simple y continuo
- ✅ Formas afirmativas, negativas e interrogativas
- ✅ Corrección gramatical para sujetos (was/were)
- ✅ Guardado automático en PostgreSQL
- ✅ Historial de oraciones generadas
- ✅ Estadísticas de uso
- ✅ Sugerencias de verbos

## Base de datos

La aplicación crea automáticamente la tabla `sentences` con:
- ID único
- Sujeto, verbo, complemento
- Tiempo verbal y tipo de oración
- Oración generada completa
- Fecha de creación

## Estructura del proyecto

```
├── index.html          # Interfaz principal
├── script.js           # Lógica del frontend + conexión DB
├── style.css           # Estilos
├── server.js           # Servidor backend
├── package.json        # Dependencias
├── .env               # Configuración de base de datos
└── README.md          # Este archivo
```