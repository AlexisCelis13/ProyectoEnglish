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
 * Sugiere un verbo aleatorio de la lista.
 */
function suggestVerb() {
    const randomIndex = Math.floor(Math.random() * verbs.length);
    elements.verb.value = verbs[randomIndex];
}

/**
 * Genera la oración final basada en las selecciones del usuario.
 */
function generateSentence() {
    // Obtener valores de los inputs
    const tense = document.querySelector('input[name="tense"]:checked').value;
    const type = document.querySelector('input[name="sentenceType"]:checked').value;
    const subject = elements.subject.value.trim() || "(subject)";
    const verb = elements.verb.value.trim().toLowerCase() || "(verb)";
    const complement = elements.complement.value.trim() || "(complement)";

    let finalSentence = '';

    // Lógica para construir la oración
    if (tense === 'simple') {
        // NOTA: Esta es una simplificación. Solo añade "ed".
        // No funciona para verbos irregulares (go -> went) o con reglas especiales (study -> studied).
        const pastVerb = verb.endsWith('e') ? verb + 'd' : verb + 'ed';

        if (type === 'affirmative') {
            finalSentence = `${subject} ${pastVerb} ${complement}.`;
        } else if (type === 'negative') {
            finalSentence = `${subject} did not ${verb} ${complement}.`;
        } else { // question
            finalSentence = `Did ${subject} ${verb} ${complement}?`;
        }

    } else { // continuous
        // Decide si usar "was" o "were" de forma simple
        const wasOrWere = (subject.toLowerCase() === 'i' || subject.toLowerCase() === 'he' || subject.toLowerCase() === 'she' || subject.toLowerCase() === 'it') ? 'was' : 'were';
        const ingVerb = verb.endsWith('e') ? verb.slice(0, -1) + 'ing' : verb + 'ing';

        if (type === 'affirmative') {
            finalSentence = `${subject} ${wasOrWere} ${ingVerb} ${complement}.`;
        } else if (type === 'negative') {
            finalSentence = `${subject} ${wasOrWere} not ${ingVerb} ${complement}.`;
        } else { // question
            finalSentence = `${wasOrWere} ${subject} ${ingVerb} ${complement}?`;
        }
    }

    // Muestra la oración y la pone en mayúscula al inicio
    elements.resultText.textContent = finalSentence.charAt(0).toUpperCase() + finalSentence.slice(1);
}

// --- EVENTOS ---

// Añadir listeners para actualizar la estructura cuando cambian las opciones
elements.tense.forEach(radio => radio.addEventListener('change', updateStructure));
elements.sentenceType.forEach(radio => radio.addEventListener('change', updateStructure));

// Listeners para los botones
elements.suggestVerbBtn.addEventListener('click', suggestVerb);
elements.generateBtn.addEventListener('click', generateSentence);

// Iniciar la página con la estructura correcta
document.addEventListener('DOMContentLoaded', updateStructure);
