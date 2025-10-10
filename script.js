// --- VARIABLES Y CONSTANTES ---

// Lista de verbos comunes para nivel A2
const verbs = [
    'play', 'study', 'work', 'eat', 'drink', 'go', 'see', 'read', 'write', 'listen',
    'watch', 'talk', 'walk', 'live', 'love', 'need', 'want', 'open', 'close'
];

// Elementos del DOM (la página web)
const elements = {
    tense: document.querySelectorAll('input[name="tense"]'),
    sentenceType: document.querySelectorAll('input[name="sentenceType"]'),
    structureDisplay: document.getElementById('structureDisplay'),
    subject: document.getElementById('subject'),
    verb: document.getElementById('verb'),
    complement: document.getElementById('complement'),
    generateBtn: document.getElementById('generateBtn'),
    suggestVerbBtn: document.getElementById('suggestVerbBtn'),
    resultText: document.getElementById('resultText')
};

// Estructuras de las oraciones
const structures = {
    simple: {
        affirmative: "Subject + verb (past) + complement.",
        negative: "Subject + did not + verb (base) + complement.",
        question: "Did + subject + verb (base) + complement?"
    },
    continuous: {
        affirmative: "Subject + was/were + verb (-ing) + complement.",
        negative: "Subject + was/were not + verb (-ing) + complement.",
        question: "Was/Were + subject + verb (-ing) + complement?"
    }
};

// --- FUNCIONES ---

/**
 * Actualiza el texto que muestra la estructura de la oración.
 */
function updateStructure() {
    const selectedTense = document.querySelector('input[name="tense"]:checked').value;
    const selectedType = document.querySelector('input[name="sentenceType"]:checked').value;
    elements.structureDisplay.textContent = structures[selectedTense][selectedType];
}

/**
 * Sugiere un verbo aleatorio de la base de datos.
 */
async function suggestVerb() {
    try {
        const response = await fetch('/api/verbs');
        const result = await response.json();
        
        if (result.success && result.verbs.length > 0) {
            const randomIndex = Math.floor(Math.random() * result.verbs.length);
            elements.verb.value = result.verbs[randomIndex];
        } else {
            // Fallback a la lista local si hay error
            const randomIndex = Math.floor(Math.random() * verbs.length);
            elements.verb.value = verbs[randomIndex];
        }
    } catch (error) {
        console.error('Error al obtener verbos:', error);
        // Fallback a la lista local
        const randomIndex = Math.floor(Math.random() * verbs.length);
        elements.verb.value = verbs[randomIndex];
    }
}

/**
 * Genera la oración final basada en las selecciones del usuario.
 */
async function generateSentence() {
    // Obtener valores de los inputs
    const tense = document.querySelector('input[name="tense"]:checked').value;
    const type = document.querySelector('input[name="sentenceType"]:checked').value;
    const subject = elements.subject.value.trim() || "(subject)";
    const verb = elements.verb.value.trim().toLowerCase() || "(verb)";
    const complement = elements.complement.value.trim() || "(complement)";

    let finalSentence = '';

    try {
        // Conjugar el verbo usando la API
        const conjugationResponse = await fetch('/api/conjugate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ verb, tense, type, subject, complement })
        });

        const conjugationResult = await conjugationResponse.json();
        
        if (!conjugationResult.success) {
            // Mostrar error de validación con sugerencia
            let errorMessage = conjugationResult.error || 'Error al conjugar verbo';
            if (conjugationResult.suggestion) {
                errorMessage += ` Sugerencia: "${conjugationResult.suggestion}"`;
            }
            elements.resultText.textContent = errorMessage;
            elements.resultText.style.color = '#d9534f'; // Color rojo para errores
            return;
        }
        
        // Resetear color del texto a normal
        elements.resultText.style.color = '#31708f';

        const conjugatedVerb = conjugationResult.conjugated;
        
        // Mostrar advertencia si el verbo no está en la base de datos
        if (conjugationResult.warning) {
            console.warn(conjugationResult.warning);
        }

        // Construir la oración según el tiempo y tipo
        if (tense === 'simple') {
            if (type === 'affirmative') {
                finalSentence = `${subject} ${conjugatedVerb} ${complement}.`;
            } else if (type === 'negative') {
                finalSentence = `${subject} did not ${verb} ${complement}.`;
            } else { // question
                finalSentence = `Did ${subject} ${verb} ${complement}?`;
            }
        } else { // continuous
            // Determinar was/were correctamente
            const wasOrWere = determineWasWere(subject);
            
            if (type === 'affirmative') {
                finalSentence = `${subject} ${wasOrWere} ${conjugatedVerb} ${complement}.`;
            } else if (type === 'negative') {
                finalSentence = `${subject} ${wasOrWere} not ${conjugatedVerb} ${complement}.`;
            } else { // question
                finalSentence = `${wasOrWere} ${subject} ${conjugatedVerb} ${complement}?`;
            }
        }

        // Mostrar la oración con mayúscula inicial
        const formattedSentence = finalSentence.charAt(0).toUpperCase() + finalSentence.slice(1);
        elements.resultText.textContent = formattedSentence;

        // Guardar en la base de datos
        await saveSentenceToDatabase(subject, verb, complement, tense, type, formattedSentence);

    } catch (error) {
        console.error('Error al generar oración:', error);
        elements.resultText.textContent = 'Error al generar la oración. Inténtalo de nuevo.';
    }
}

/**
 * Determina si usar "was" o "were" basado en el sujeto
 */
function determineWasWere(subject) {
    const subjectLower = subject.toLowerCase();
    const pluralPronouns = ['we', 'they', 'you'];
    const singularPronouns = ['i', 'he', 'she', 'it'];
    
    if (singularPronouns.includes(subjectLower)) {
        return 'was';
    } else if (pluralPronouns.includes(subjectLower)) {
        return 'were';
    } else {
        // Para nombres propios y otros sustantivos
        const isProbablyPlural = subjectLower.endsWith('s') && 
                               !['glass', 'class', 'pass', 'mass', 'boss', 'loss'].includes(subjectLower) &&
                               subjectLower.length > 1;
        return isProbablyPlural ? 'were' : 'was';
    }
}

/**
 * Guarda la oración generada en la base de datos
 */
async function saveSentenceToDatabase(subject, verb, complement, tense, sentenceType, generatedSentence) {
    try {
        const response = await fetch('/api/sentences', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                subject,
                verb,
                complement,
                tense,
                sentenceType,
                generatedSentence
            })
        });

        const result = await response.json();
        if (result.success) {
            console.log('Oración guardada exitosamente');
        } else {
            console.error('Error al guardar:', result.error);
        }
    } catch (error) {
        console.error('Error de conexión:', error);
    }
}

// --- EVENTOS ---

// Añadir listeners para actualizar la estructura cuando cambian las opciones
elements.tense.forEach(radio => radio.addEventListener('change', updateStructure));
elements.sentenceType.forEach(radio => radio.addEventListener('change', updateStructure));

// Listeners para los botones
elements.suggestVerbBtn.addEventListener('click', suggestVerb);
elements.generateBtn.addEventListener('click', generateSentence);

// Inicializar la página con la estructura correcta
document.addEventListener('DOMContentLoaded', updateStructure);