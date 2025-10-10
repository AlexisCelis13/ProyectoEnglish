const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.')); // Servir archivos estáticos (HTML, CSS, JS)

// Configuración de la base de datos
const pool = new Pool({
  // Usar DATABASE_URL si está disponible (Render), sino usar variables individuales
  connectionString: process.env.DATABASE_URL,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

// Función para insertar verbos iniciales
async function insertInitialVerbs() {
  const verbs = [
    // Verbos regulares
    { base: 'play', past: 'played', participle: 'played', regular: true },
    { base: 'study', past: 'studied', participle: 'studied', regular: true },
    { base: 'work', past: 'worked', participle: 'worked', regular: true },
    { base: 'walk', past: 'walked', participle: 'walked', regular: true },
    { base: 'talk', past: 'talked', participle: 'talked', regular: true },
    { base: 'listen', past: 'listened', participle: 'listened', regular: true },
    { base: 'watch', past: 'watched', participle: 'watched', regular: true },
    { base: 'live', past: 'lived', participle: 'lived', regular: true },
    { base: 'love', past: 'loved', participle: 'loved', regular: true },
    { base: 'need', past: 'needed', participle: 'needed', regular: true },
    { base: 'want', past: 'wanted', participle: 'wanted', regular: true },
    { base: 'open', past: 'opened', participle: 'opened', regular: true },
    { base: 'close', past: 'closed', participle: 'closed', regular: true },
    { base: 'stop', past: 'stopped', participle: 'stopped', regular: true },
    { base: 'try', past: 'tried', participle: 'tried', regular: true },

    // Verbos irregulares comunes
    { base: 'go', past: 'went', participle: 'gone', regular: false },
    { base: 'see', past: 'saw', participle: 'seen', regular: false },
    { base: 'eat', past: 'ate', participle: 'eaten', regular: false },
    { base: 'drink', past: 'drank', participle: 'drunk', regular: false },
    { base: 'read', past: 'read', participle: 'read', regular: false },
    { base: 'write', past: 'wrote', participle: 'written', regular: false },
    { base: 'run', past: 'ran', participle: 'run', regular: false },
    { base: 'come', past: 'came', participle: 'come', regular: false },
    { base: 'take', past: 'took', participle: 'taken', regular: false },
    { base: 'give', past: 'gave', participle: 'given', regular: false },
    { base: 'make', past: 'made', participle: 'made', regular: false },
    { base: 'get', past: 'got', participle: 'gotten', regular: false },
    { base: 'have', past: 'had', participle: 'had', regular: false },
    { base: 'do', past: 'did', participle: 'done', regular: false },
    { base: 'say', past: 'said', participle: 'said', regular: false },
    { base: 'know', past: 'knew', participle: 'known', regular: false },
    { base: 'think', past: 'thought', participle: 'thought', regular: false },
    { base: 'feel', past: 'felt', participle: 'felt', regular: false },
    { base: 'find', past: 'found', participle: 'found', regular: false },
    { base: 'leave', past: 'left', participle: 'left', regular: false },
    
    // Verbos irregulares adicionales (nivel A2)
    { base: 'cut', past: 'cut', participle: 'cut', regular: false },
    { base: 'put', past: 'put', participle: 'put', regular: false },
    { base: 'let', past: 'let', participle: 'let', regular: false },
    { base: 'hit', past: 'hit', participle: 'hit', regular: false },
    { base: 'set', past: 'set', participle: 'set', regular: false },
    { base: 'shut', past: 'shut', participle: 'shut', regular: false },
    { base: 'hurt', past: 'hurt', participle: 'hurt', regular: false },
    { base: 'cost', past: 'cost', participle: 'cost', regular: false },
    { base: 'buy', past: 'bought', participle: 'bought', regular: false },
    { base: 'bring', past: 'brought', participle: 'brought', regular: false },
    { base: 'catch', past: 'caught', participle: 'caught', regular: false },
    { base: 'teach', past: 'taught', participle: 'taught', regular: false },
    { base: 'fight', past: 'fought', participle: 'fought', regular: false },
    { base: 'send', past: 'sent', participle: 'sent', regular: false },
    { base: 'spend', past: 'spent', participle: 'spent', regular: false },
    { base: 'build', past: 'built', participle: 'built', regular: false },
    { base: 'lose', past: 'lost', participle: 'lost', regular: false },
    { base: 'win', past: 'won', participle: 'won', regular: false },
    { base: 'begin', past: 'began', participle: 'begun', regular: false },
    { base: 'break', past: 'broke', participle: 'broken', regular: false },
    { base: 'choose', past: 'chose', participle: 'chosen', regular: false },
    { base: 'drive', past: 'drove', participle: 'driven', regular: false },
    { base: 'fly', past: 'flew', participle: 'flown', regular: false },
    { base: 'forget', past: 'forgot', participle: 'forgotten', regular: false },
    { base: 'grow', past: 'grew', participle: 'grown', regular: false },
    { base: 'hide', past: 'hid', participle: 'hidden', regular: false },
    { base: 'ride', past: 'rode', participle: 'ridden', regular: false },
    { base: 'sing', past: 'sang', participle: 'sung', regular: false },
    { base: 'sit', past: 'sat', participle: 'sat', regular: false },
    { base: 'sleep', past: 'slept', participle: 'slept', regular: false },
    { base: 'speak', past: 'spoke', participle: 'spoken', regular: false },
    { base: 'swim', past: 'swam', participle: 'swum', regular: false },
    { base: 'wear', past: 'wore', participle: 'worn', regular: false }
  ];

  for (const verb of verbs) {
    try {
      await pool.query(
        'INSERT INTO verbs (base_form, past_simple, past_participle, is_regular) VALUES ($1, $2, $3, $4) ON CONFLICT (base_form) DO NOTHING',
        [verb.base, verb.past, verb.participle, verb.regular]
      );
    } catch (err) {
      console.error(`Error insertando verbo ${verb.base}:`, err);
    }
  }
  console.log('Verbos iniciales insertados correctamente');
}

// Crear tablas si no existen
async function initDatabase() {
  try {
    // Tabla de oraciones
    await pool.query(`
      CREATE TABLE IF NOT EXISTS sentences (
        id SERIAL PRIMARY KEY,
        subject VARCHAR(100) NOT NULL,
        verb VARCHAR(100) NOT NULL,
        complement VARCHAR(200),
        tense VARCHAR(20) NOT NULL,
        sentence_type VARCHAR(20) NOT NULL,
        generated_sentence TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Tabla de verbos
    await pool.query(`
      CREATE TABLE IF NOT EXISTS verbs (
        id SERIAL PRIMARY KEY,
        base_form VARCHAR(50) NOT NULL UNIQUE,
        past_simple VARCHAR(50) NOT NULL,
        past_participle VARCHAR(50) NOT NULL,
        is_regular BOOLEAN NOT NULL DEFAULT TRUE,
        level VARCHAR(10) DEFAULT 'A2',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Insertar verbos iniciales si la tabla está vacía
    const verbCount = await pool.query('SELECT COUNT(*) FROM verbs');
    if (parseInt(verbCount.rows[0].count) === 0) {
      await insertInitialVerbs();
    }

    console.log('Base de datos inicializada correctamente');
  } catch (err) {
    console.error('Error al inicializar la base de datos:', err);
  }
}

// Rutas API
// Guardar una oración generada
app.post('/api/sentences', async (req, res) => {
  try {
    const { subject, verb, complement, tense, sentenceType, generatedSentence } = req.body;

    const result = await pool.query(
      'INSERT INTO sentences (subject, verb, complement, tense, sentence_type, generated_sentence) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [subject, verb, complement, tense, sentenceType, generatedSentence]
    );

    res.json({ success: true, sentence: result.rows[0] });
  } catch (err) {
    console.error('Error al guardar oración:', err);
    res.status(500).json({ success: false, error: 'Error al guardar la oración' });
  }
});

// Obtener todas las oraciones
app.get('/api/sentences', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM sentences ORDER BY created_at DESC');
    res.json({ success: true, sentences: result.rows });
  } catch (err) {
    console.error('Error al obtener oraciones:', err);
    res.status(500).json({ success: false, error: 'Error al obtener las oraciones' });
  }
});

// Obtener estadísticas
app.get('/api/stats', async (req, res) => {
  try {
    const totalResult = await pool.query('SELECT COUNT(*) as total FROM sentences');
    const tenseStats = await pool.query('SELECT tense, COUNT(*) as count FROM sentences GROUP BY tense');
    const typeStats = await pool.query('SELECT sentence_type, COUNT(*) as count FROM sentences GROUP BY sentence_type');

    res.json({
      success: true,
      stats: {
        total: parseInt(totalResult.rows[0].total),
        byTense: tenseStats.rows,
        byType: typeStats.rows
      }
    });
  } catch (err) {
    console.error('Error al obtener estadísticas:', err);
    res.status(500).json({ success: false, error: 'Error al obtener estadísticas' });
  }
});

// Endpoint temporal para actualizar verbos (SOLO PARA DESARROLLO)
app.post('/api/update-verbs', async (req, res) => {
  try {
    await insertInitialVerbs();
    res.json({ success: true, message: 'Verbos actualizados correctamente' });
  } catch (err) {
    console.error('Error al actualizar verbos:', err);
    res.status(500).json({ success: false, error: 'Error al actualizar verbos' });
  }
});

// Obtener todos los verbos disponibles
app.get('/api/verbs', async (req, res) => {
  try {
    const result = await pool.query('SELECT base_form FROM verbs ORDER BY base_form');
    res.json({ success: true, verbs: result.rows.map(row => row.base_form) });
  } catch (err) {
    console.error('Error al obtener verbos:', err);
    res.status(500).json({ success: false, error: 'Error al obtener verbos' });
  }
});

// Conjugar un verbo específico
app.post('/api/conjugate', async (req, res) => {
  try {
    const { verb, tense, type, subject, complement } = req.body;

    // Validar el sujeto
    const subjectValidation = validateSubject(subject || '');
    if (!subjectValidation.isValid) {
      return res.json({
        success: false,
        error: subjectValidation.error,
        suggestion: subjectValidation.suggestion
      });
    }

    // Validar que el verbo esté en forma infinitiva
    const verbValidation = validateInfinitiveForm(verb);
    if (!verbValidation.isValid) {
      return res.json({
        success: false,
        error: verbValidation.error,
        suggestion: verbValidation.suggestion
      });
    }

    // Validar el complemento
    const complementValidation = validateComplement(complement || '');
    if (!complementValidation.isValid) {
      return res.json({
        success: false,
        error: complementValidation.error,
        suggestion: complementValidation.suggestion
      });
    }

    // Buscar el verbo en la base de datos
    const verbResult = await pool.query('SELECT * FROM verbs WHERE base_form = $1', [verb.toLowerCase()]);

    if (verbResult.rows.length === 0) {
      // Si no está en la DB, mostrar advertencia pero permitir continuar
      const conjugated = conjugateRegularVerb(verb, tense, type);
      return res.json({ 
        success: true, 
        conjugated, 
        isKnown: false,
        warning: `"${verb}" no está en nuestra base de datos. Si es un verbo real, se conjugará como verbo regular.`
      });
    }

    const verbData = verbResult.rows[0];
    const conjugated = conjugateVerb(verbData, tense, type);

    res.json({ success: true, conjugated, isKnown: true, verbData });
  } catch (err) {
    console.error('Error al conjugar verbo:', err);
    res.status(500).json({ success: false, error: 'Error al conjugar verbo' });
  }
});

// Función para conjugar verbos regulares
function conjugateRegularVerb(verb, tense, type) {
  const baseForm = verb.toLowerCase();

  if (tense === 'simple') {
    if (type === 'affirmative') {
      return applyPastTenseRules(baseForm);
    } else {
      return baseForm; // Para negativas e interrogativas se usa la forma base
    }
  } else { // continuous
    return applyIngRules(baseForm);
  }
}

// Función para conjugar verbos (regulares e irregulares)
function conjugateVerb(verbData, tense, type) {
  if (tense === 'simple') {
    if (type === 'affirmative') {
      return verbData.past_simple;
    } else {
      return verbData.base_form; // Para negativas e interrogativas
    }
  } else { // continuous
    return applyIngRules(verbData.base_form);
  }
}

// Aplicar reglas de pasado simple para verbos regulares
function applyPastTenseRules(verb) {
  // Regla 1: Si termina en 'e', solo agregar 'd'
  if (verb.endsWith('e')) {
    return verb + 'd';
  }

  // Regla 2: Si termina en consonante + 'y', cambiar 'y' por 'ied'
  if (verb.length > 1 && verb.endsWith('y') && !'aeiou'.includes(verb[verb.length - 2])) {
    return verb.slice(0, -1) + 'ied';
  }

  // Regla 3: CVC (consonante-vocal-consonante) - duplicar última consonante
  if (verb.length >= 3 && shouldDoubleConsonant(verb)) {
    return verb + verb[verb.length - 1] + 'ed';
  }

  // Regla por defecto: agregar 'ed'
  return verb + 'ed';
}

// Aplicar reglas de gerundio (-ing)
function applyIngRules(verb) {
  // Regla 1: Si termina en 'e', quitar 'e' y agregar 'ing'
  if (verb.endsWith('e') && verb !== 'be') {
    return verb.slice(0, -1) + 'ing';
  }

  // Regla 2: CVC - duplicar última consonante
  if (shouldDoubleConsonant(verb)) {
    return verb + verb[verb.length - 1] + 'ing';
  }

  // Regla por defecto: agregar 'ing'
  return verb + 'ing';
}

// Determinar si se debe duplicar la consonante final
function shouldDoubleConsonant(verb) {
  if (verb.length < 3) return false;

  const lastThree = verb.slice(-3);
  const consonants = 'bcdfghjklmnpqrstvwxyz';
  const vowels = 'aeiou';

  // Patrón CVC donde la última sílaba es tónica
  return (
    consonants.includes(lastThree[0]) &&
    vowels.includes(lastThree[1]) &&
    consonants.includes(lastThree[2]) &&
    !['w', 'x', 'y'].includes(lastThree[2]) // Excepciones
  );
}

// Validar si el verbo está en forma infinitiva
function validateInfinitiveForm(verb) {
  const verbLower = verb.toLowerCase().trim();

  // Validar que no esté vacío
  if (!verbLower || verbLower.length === 0) {
    return {
      isValid: false,
      error: 'Por favor ingresa un verbo.',
      suggestion: ''
    };
  }

  // Validar que solo contenga letras (no números ni símbolos)
  const onlyLettersRegex = /^[a-zA-Z]+$/;
  if (!onlyLettersRegex.test(verbLower)) {
    return {
      isValid: false,
      error: 'El verbo debe contener solo letras, sin números ni símbolos.',
      suggestion: ''
    };
  }

  // Validar longitud mínima
  if (verbLower.length < 2) {
    return {
      isValid: false,
      error: 'El verbo debe tener al menos 2 letras.',
      suggestion: ''
    };
  }

  // Validar longitud máxima
  if (verbLower.length > 15) {
    return {
      isValid: false,
      error: 'El verbo es demasiado largo. Máximo 15 letras.',
      suggestion: ''
    };
  }

  // Lista de palabras que claramente NO son verbos
  const nonVerbs = [
    'the', 'and', 'but', 'or', 'in', 'on', 'at', 'to', 'for', 'of', 'with',
    'a', 'an', 'this', 'that', 'these', 'those', 'my', 'your', 'his', 'her',
    'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'
  ];

  // Verificar si es claramente una palabra que no es verbo
  if (nonVerbs.includes(verbLower)) {
    return {
      isValid: false,
      error: `"${verb}" no es un verbo. Ingresa un verbo en infinitivo (ej: work, play, study).`,
      suggestion: ''
    };
  }
  
  // Validar patrones de letras repetidas (aa, bb, cc, etc.)
  const repeatedLettersRegex = /^(.)\1+$/;
  if (repeatedLettersRegex.test(verbLower)) {
    return {
      isValid: false,
      error: `"${verb}" no es un verbo válido. No uses letras repetidas.`,
      suggestion: ''
    };
  }
  
  // Validar patrones sospechosos (muy pocas vocales o consonantes)
  const vowels = 'aeiou';
  const consonants = 'bcdfghjklmnpqrstvwxyz';
  const vowelCount = verbLower.split('').filter(char => vowels.includes(char)).length;
  const consonantCount = verbLower.split('').filter(char => consonants.includes(char)).length;
  
  // Si es una palabra de más de 3 letras y no tiene vocales, probablemente no es válida
  if (verbLower.length > 3 && vowelCount === 0) {
    return {
      isValid: false,
      error: `"${verb}" no parece ser un verbo válido. Verifica la ortografía.`,
      suggestion: ''
    };
  }
  
  // Lista extendida de "palabras" que claramente no son verbos
  const invalidWords = [
    'aa', 'bb', 'cc', 'dd', 'ee', 'ff', 'gg', 'hh', 'ii', 'jj', 'kk', 'll', 'mm',
    'nn', 'oo', 'pp', 'qq', 'rr', 'ss', 'tt', 'uu', 'vv', 'ww', 'xx', 'yy', 'zz',
    'aaa', 'bbb', 'ccc', 'ddd', 'eee', 'fff', 'ggg', 'hhh', 'iii', 'jjj',
    'ab', 'bc', 'cd', 'de', 'ef', 'fg', 'gh', 'hi', 'ij', 'jk', 'kl', 'lm',
    'mn', 'no', 'op', 'pq', 'qr', 'rs', 'st', 'tu', 'uv', 'vw', 'wx', 'xy', 'yz',
    'qwerty', 'asdf', 'zxcv', 'test', 'hola', 'hello'
  ];
  
  if (invalidWords.includes(verbLower)) {
    return {
      isValid: false,
      error: `"${verb}" no es un verbo válido. Ingresa un verbo real en inglés (ej: work, play, study).`,
      suggestion: ''
    };
  }

  // Lista de terminaciones que NO son infinitivos
  const nonInfinitiveEndings = [
    'ing',    // gerundio: working, playing
    'ed',     // pasado regular: worked, played
    's',      // tercera persona presente: works, plays
    'es',     // tercera persona presente: goes, watches
    'ies',    // tercera persona presente: studies, tries
    'd'       // pasado de verbos terminados en 'e': lived, moved
  ];

  // Lista de verbos irregulares en pasado que debemos detectar
  const irregularPastForms = [
    'went', 'saw', 'ate', 'drank', 'wrote', 'read', 'ran', 'came',
    'took', 'gave', 'made', 'got', 'had', 'did', 'said', 'knew',
    'thought', 'felt', 'found', 'left', 'was', 'were'
  ];

  // Verificar si es una forma irregular en pasado
  if (irregularPastForms.includes(verbLower)) {
    return {
      isValid: false,
      error: `"${verb}" está en pasado. Usa la forma infinitiva (ej: "go" en lugar de "went").`,
      suggestion: getInfinitiveFromPast(verbLower)
    };
  }

  // Verificar terminaciones problemáticas
  for (const ending of nonInfinitiveEndings) {
    if (verbLower.endsWith(ending)) {
      let suggestion = '';

      if (ending === 'ing') {
        // Quitar -ing para sugerir infinitivo
        suggestion = verbLower.endsWith('ing') ? verbLower.slice(0, -3) : verbLower;
        if (suggestion.length < 2) suggestion = verbLower;
      } else if (ending === 'ed') {
        // Quitar -ed para sugerir infinitivo
        suggestion = verbLower.slice(0, -2);
      } else if (ending === 's' || ending === 'es') {
        // Quitar -s/-es para sugerir infinitivo
        suggestion = ending === 'es' ? verbLower.slice(0, -2) : verbLower.slice(0, -1);
      }

      return {
        isValid: false,
        error: `"${verb}" no está en infinitivo. Usa la forma base del verbo.`,
        suggestion: suggestion
      };
    }
  }

  return { isValid: true };
}

// Obtener infinitivo desde forma en pasado (para verbos irregulares)
function getInfinitiveFromPast(pastForm) {
  const pastToInfinitive = {
    'went': 'go',
    'saw': 'see',
    'ate': 'eat',
    'drank': 'drink',
    'wrote': 'write',
    'read': 'read',
    'ran': 'run',
    'came': 'come',
    'took': 'take',
    'gave': 'give',
    'made': 'make',
    'got': 'get',
    'had': 'have',
    'did': 'do',
    'said': 'say',
    'knew': 'know',
    'thought': 'think',
    'felt': 'feel',
    'found': 'find',
    'left': 'leave',
    'was': 'be',
    'were': 'be'
  };

  return pastToInfinitive[pastForm] || pastForm;
}

// Validar el sujeto
function validateSubject(subject) {
  const subjectTrimmed = subject.trim();

  // Validar que no esté vacío
  if (!subjectTrimmed || subjectTrimmed.length === 0) {
    return {
      isValid: false,
      error: 'Por favor ingresa un sujeto (ej: I, Maria, The cat).',
      suggestion: ''
    };
  }

  // Validar longitud máxima
  if (subjectTrimmed.length > 50) {
    return {
      isValid: false,
      error: 'El sujeto es demasiado largo. Máximo 50 caracteres.',
      suggestion: ''
    };
  }

  // Validar que no contenga solo números
  const onlyNumbersRegex = /^\d+$/;
  if (onlyNumbersRegex.test(subjectTrimmed)) {
    return {
      isValid: false,
      error: 'El sujeto no puede ser solo números. Usa nombres o pronombres (ej: I, Maria, The cat).',
      suggestion: ''
    };
  }

  // Validar caracteres especiales excesivos
  const tooManySpecialChars = /[!@#$%^&*()+=\[\]{};':"\\|,.<>?]{3,}/;
  if (tooManySpecialChars.test(subjectTrimmed)) {
    return {
      isValid: false,
      error: 'El sujeto contiene demasiados símbolos especiales.',
      suggestion: ''
    };
  }

  // Lista de palabras que NO pueden ser sujetos
  const invalidSubjects = [
    'and', 'but', 'or', 'because', 'if', 'when', 'where', 'how', 'why',
    'very', 'really', 'always', 'never', 'sometimes'
  ];

  if (invalidSubjects.includes(subjectTrimmed.toLowerCase())) {
    return {
      isValid: false,
      error: `"${subject}" no puede ser un sujeto. Usa nombres o pronombres (ej: I, Maria, The cat).`,
      suggestion: ''
    };
  }

  return { isValid: true };
}

// Validar el complemento
function validateComplement(complement) {
  const complementTrimmed = complement.trim();

  // El complemento puede estar vacío (es opcional)
  if (!complementTrimmed || complementTrimmed.length === 0) {
    return { isValid: true };
  }

  // Validar longitud máxima
  if (complementTrimmed.length > 100) {
    return {
      isValid: false,
      error: 'El complemento es demasiado largo. Máximo 100 caracteres.',
      suggestion: ''
    };
  }

  // Validar que no sea solo números
  const onlyNumbersRegex = /^\d+$/;
  if (onlyNumbersRegex.test(complementTrimmed)) {
    return {
      isValid: false,
      error: 'El complemento no puede ser solo números. Agrega contexto (ej: in the park, at home).',
      suggestion: ''
    };
  }

  // Validar caracteres especiales excesivos
  const tooManySpecialChars = /[!@#$%^&*()+=\[\]{};':"\\|<>?]{5,}/;
  if (tooManySpecialChars.test(complementTrimmed)) {
    return {
      isValid: false,
      error: 'El complemento contiene demasiados símbolos especiales.',
      suggestion: ''
    };
  }

  // Lista de complementos que no tienen sentido
  const invalidComplements = [
    'and', 'but', 'or', 'because', 'if', 'when', 'where', 'how', 'why'
  ];

  if (invalidComplements.includes(complementTrimmed.toLowerCase())) {
    return {
      isValid: false,
      error: `"${complement}" no es un complemento válido. Usa frases como "in the park", "at home", "every day".`,
      suggestion: ''
    };
  }

  return { isValid: true };
}

// Inicializar base de datos y servidor
initDatabase().then(() => {
  app.listen(port, '0.0.0.0', () => {
    console.log(`Servidor ejecutándose en puerto ${port}`);
    console.log(`Entorno: ${process.env.NODE_ENV || 'development'}`);
  });
});