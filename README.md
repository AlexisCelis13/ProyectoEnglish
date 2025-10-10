# English Sentence Builder

Una aplicación web educativa para generar oraciones en inglés (nivel A2) con validaciones inteligentes y base de datos PostgreSQL.

## 🚀 Demo en vivo
[Ver aplicación en Render](tu-url-de-render-aqui)

## ✨ Características

- **Conjugación inteligente**: Maneja verbos regulares e irregulares correctamente
- **Validaciones robustas**: Detecta errores en sujetos, verbos y complementos
- **Corrección gramatical**: Uso correcto de "was/were" según el sujeto
- **Base de datos**: Almacena oraciones generadas en PostgreSQL
- **Interfaz limpia**: Diseño simple y educativo para nivel A2
- **30+ verbos**: Base de datos con verbos comunes y sus conjugaciones

## 🛠️ Tecnologías

- **Frontend**: HTML, CSS, JavaScript vanilla
- **Backend**: Node.js, Express.js
- **Base de datos**: PostgreSQL (Railway/Render)
- **Despliegue**: Render

## 📋 Instalación local

### 1. Clonar el repositorio
```bash
git clone tu-repositorio
cd english-sentence-builder
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno
Copia `.env.example` a `.env` y configura:
```bash
cp .env.example .env
```

Edita `.env` con tus datos de PostgreSQL:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=tu_base_datos
DB_USER=tu_usuario
DB_PASSWORD=tu_contraseña
PORT=3000
```

### 4. Ejecutar la aplicación
```bash
# Desarrollo
npm run dev

# Producción
npm start
```

### 5. Abrir en el navegador
Ve a: http://localhost:3000

## 🚀 Despliegue en Render

### 1. Preparar el repositorio
- Sube tu código a GitHub
- Asegúrate de que `.env` esté en `.gitignore`

### 2. Crear servicio en Render
1. Conecta tu repositorio de GitHub
2. Configura como "Web Service"
3. Build Command: `npm install`
4. Start Command: `npm start`

### 3. Variables de entorno en Render
Configura estas variables en Render:
```
DATABASE_URL=tu_url_postgresql_completa
NODE_ENV=production
```

## 📊 Validaciones implementadas

### Sujeto
- ✅ No puede estar vacío
- ✅ No solo números
- ✅ Máximo 50 caracteres
- ✅ Sin símbolos excesivos

### Verbo
- ✅ Solo letras (no números/símbolos)
- ✅ Forma infinitiva (no "working", "went")
- ✅ Longitud 2-15 caracteres
- ✅ No patrones sin sentido ("aa", "qwerty")

### Complemento
- ✅ Opcional
- ✅ Máximo 100 caracteres
- ✅ No solo números
- ✅ Sin símbolos excesivos

## 🗄️ Base de datos

### Tablas creadas automáticamente:

**sentences**: Oraciones generadas
- id, subject, verb, complement
- tense, sentence_type, generated_sentence
- created_at

**verbs**: Verbos y conjugaciones
- base_form, past_simple, past_participle
- is_regular, level

## 📝 Ejemplos de uso

### Entrada válida:
- **Sujeto**: Maria
- **Verbo**: work
- **Complemento**: in the park
- **Resultado**: "Maria worked in the park."

### Errores detectados:
- **Verbo "working"**: "No está en infinitivo. Sugerencia: work"
- **Sujeto "123"**: "El sujeto no puede ser solo números"
- **Verbo "aa"**: "No es un verbo válido. No uses letras repetidas"

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📄 Licencia

MIT License - ver archivo LICENSE para detalles