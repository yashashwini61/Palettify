const colorBoxes = document.querySelectorAll('.color-box');
const generateButton = document.getElementById('generate-btn');

/**
 * Generates a random hexadecimal color code (#RRGGBB).
 * @returns {string} The hex color string.
 */
function getRandomHexCode() {
    // Generate a random number up to 16777215 (FFFFFF in hex)
    // Convert it to a hex string
    let hex = Math.floor(Math.random() * 16777215).toString(16);
    
    // Pad the hex string with leading zeros if necessary to ensure 6 characters
    return '#' + hex.padStart(6, '0').toUpperCase();
}

/**
 * Determines if a hex color is light or dark for text contrast.
 * @param {string} hex - The hex color code (e.g., #RRGGBB).
 * @returns {boolean} True if the color is light, false if dark.
 */
function isLight(hex) {
    // Convert hex to R, G, B values
    const r = parseInt(hex.substring(1, 3), 16);
    const g = parseInt(hex.substring(3, 5), 16);
    const b = parseInt(hex.substring(5, 7), 16);

    // Calculate Luminance (L = 0.2126*R + 0.7152*G + 0.0722*B)
    const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    
    // Return true if luminance is greater than a threshold (e.g., 0.5)
    return luminance > 0.5;
}


/**
 * Updates all color boxes with new random colors.
 */
function generatePalette() {
    colorBoxes.forEach(box => {
        const newColor = getRandomHexCode();
        
        // 1. Update the background color
        box.style.backgroundColor = newColor;
        
        // 2. Update the text content (the hex code)
        box.textContent = newColor;

        // 3. Set the text color for contrast (Interesting feature!)
        // If the background is light, use dark text. If background is dark, use light text.
        box.style.color = isLight(newColor) ? '#333' : '#FFFFFF';
        
        // Optional: Add a copy-to-clipboard function on click
        box.onclick = () => {
            navigator.clipboard.writeText(newColor).then(() => {
                const originalText = box.textContent;
                box.textContent = 'COPIED!';
                setTimeout(() => {
                    box.textContent = originalText;
                }, 800);
            });
        };
    });
}

// Event listener for the button
generateButton.addEventListener('click', generatePalette);

// Generate the initial palette when the page loads
generatePalette();