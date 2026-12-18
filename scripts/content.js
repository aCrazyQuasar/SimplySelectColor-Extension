const DEFAULT_COLOR = '#000000';
const STYLE_ID = 'simply-select-color-style';

function setSelectionColor(nextColor) {
    const validColor = typeof nextColor === 'string' && nextColor.trim() ? nextColor : DEFAULT_COLOR;
    document.documentElement.style.setProperty('--simply-select-color', validColor);
}

if (!document.getElementById(STYLE_ID)) {
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
        :root {
            --simply-select-color: ${DEFAULT_COLOR};
        }
        *::selection {
            background-color: var(--simply-select-color);
            color: #ffffff;
        }
    `;
    (document.head || document.documentElement).appendChild(style);
}

chrome.storage.local.get('selectedColor', ({ selectedColor }) => {
    if (!chrome.runtime.lastError) {
        setSelectionColor(selectedColor);
    }
});

chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === 'local' && changes.selectedColor) {
        setSelectionColor(changes.selectedColor.newValue);
    }
});