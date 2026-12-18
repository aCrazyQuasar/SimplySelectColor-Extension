const colorInput = document.getElementById('colorPicker');

async function initializeColorPicker() {
    if (!colorInput) return;

    const { selectedColor } = await chrome.storage.local.get('selectedColor');
    if (selectedColor) {
        colorInput.value = selectedColor;
    }
}

initializeColorPicker();

colorInput?.addEventListener('input', async (event) => {
    const selectedColor = event.target.value;
    await chrome.storage.local.set({ selectedColor });
});