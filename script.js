/**
 * Morse Code Translator (Morser) Logic
 */

// Define the Morse code dictionary
const morseMap = {
    'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.',
    'G': '--.', 'H': '....', 'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..',
    'M': '--', 'N': '-.', 'O': '---', 'P': '.--.', 'Q': '--.-', 'R': '.-.',
    'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-',
    'Y': '-.--', 'Z': '--..',
    '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-',
    '5': '.....', '6': '-....', '7': '--...', '8': '---..', '9': '----.',
    '.': '.-.-.-', ',': '--..--', '?': '..--..', '!': '-.-.--', '/': '-..-.',
    ' ': '/', // Space between words is represented by '/'
};

// Create a reverse map for Morse to Text translation
const textMap = {};
for (const key in morseMap) {
    textMap[morseMap[key]] = key;
}

// --- DOM Elements ---
const textInput = document.getElementById('textInput');
const morseOutput = document.getElementById('morseOutput');
const morseInput = document.getElementById('morseInput');
const textOutput = document.getElementById('textOutput');


// --- Event Listeners ---
textInput.addEventListener('input', translateTextToMorse);
morseInput.addEventListener('input', translateMorseToText);


// --- Translation Functions ---

/**
 * Translates standard text to Morse code.
 */
function translateTextToMorse() {
    const text = textInput.value.toUpperCase().trim();
    if (text === '') {
        morseOutput.textContent = '';
        return;
    }

    let morse = '';
    
    // Iterate over each character in the input text
    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        
        // Look up the character in the morseMap
        const code = morseMap[char];
        
        if (code) {
            // Add the code, followed by a space (letter break)
            morse += code + ' '; 
        } else if (char === ' ' && morse.endsWith('/ ') === false) {
             // Handle multiple spaces and non-mapped characters by adding a word break
            morse += '/ '; 
        }
        // Ignore characters not in the map
    }

    // Clean up trailing spaces/slashes
    morseOutput.textContent = morse.trim().replace(/\s{2,}/g, ' ');
}

/**
 * Translates Morse code to standard text.
 */
function translateMorseToText() {
    // Standardize input: replace multiple spaces with single, trim, convert to uppercase
    const morse = morseInput.value.trim().toUpperCase().replace(/\s{2,}/g, ' '); 

    if (morse === '') {
        textOutput.textContent = '';
        return;
    }
    
    // Split the input by word break ('/')
    const words = morse.split('/');
    let plainText = '';

    // Iterate through each word
    for (let i = 0; i < words.length; i++) {
        const word = words[i].trim();

        // Split the word into individual letter codes (separated by a single space)
        const codes = word.split(' ').filter(c => c !== ''); 
        
        // Translate each letter code
        for (const code of codes) {
            const char = textMap[code];
            if (char) {
                plainText += char;
            } 
            // Ignore codes not in the map
        }

        // Add a space between words if it's not the last word
        if (i < words.length - 1) {
            plainText += ' ';
        }
    }
    
    textOutput.textContent = plainText.trim();
}


// --- Utility Functions ---

/**
 * Copies the content of a specified element to the clipboard.
 * @param {string} elementId - The ID of the element whose text content should be copied.
 */
function copyToClipboard(elementId) {
    const element = document.getElementById(elementId);
    const textToCopy = element.textContent;

    if (!textToCopy) {
        alert('Nothing to copy!');
        return;
    }

    // Use the modern Clipboard API
    navigator.clipboard.writeText(textToCopy).then(() => {
        alert('Content copied to clipboard!');
    }).catch(err => {
        // Fallback for older browsers (less reliable)
        console.error('Could not copy text: ', err);
        const tempElement = document.createElement('textarea');
        tempElement.value = textToCopy;
        document.body.appendChild(tempElement);
        tempElement.select();
        document.execCommand('copy');
        document.body.removeChild(tempElement);
        alert('Content copied to clipboard (via fallback)!');
    });
}