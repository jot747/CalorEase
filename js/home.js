let calories = 500;
const caloriesText = document.getElementById("caloriesText");
const addBtn = document.getElementById("addBtn");
const subtractBtn = document.getElementById("subtractBtn");

addBtn.addEventListener('click', () => {
    calories += 20;
    caloriesText.textContent = calories+" cal";
});

subtractBtn.addEventListener('click', () => {
    calories -= 20;
    caloriesText.textContent = calories+" cal";
});

function createPreferencesPopup() {
    const preferencePopup = document.createElement('div');
    preferencePopup.id = 'preferencePopup';
    preferencePopup.style.position = 'fixed';
    preferencePopup.style.top = '0';
    preferencePopup.style.left = '0';
    preferencePopup.style.width = '100%';
    preferencePopup.style.height = '100%';
    preferencePopup.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
    preferencePopup.style.display = 'flex';
    preferencePopup.style.justifyContent = 'center';
    preferencePopup.style.alignItems = 'center';
    preferencePopup.style.zIndex = '1000';

    const preferencePopupContent = document.createElement('div');
    preferencePopupContent.style.backgroundColor = 'rgb(255, 255, 255)';
    preferencePopupContent.style.padding = '20px';
    preferencePopupContent.style.borderRadius = '8px';
    preferencePopupContent.style.width = '300px';

    const header = document.createElement('h2');
    header.textContent = 'Preferences';
    header.style.fontFamily = 'JustSans, Arial, sans-serif';
    preferencePopupContent.appendChild(header);

    const labels = ['Fats', 'Proteins', 'Carbs'];
    labels.forEach(label => {
        const labelElement = document.createElement('label');
        labelElement.textContent = label;
        labelElement.style.display = 'block';
        labelElement.style.marginTop = '10px';

        const input = document.createElement('input');
        input.type = 'number';
        input.placeholder = `Enter ${label} (g)`;
        input.style.width = '100%';
        input.style.padding = '8px';
        input.style.marginTop = '5px';
        input.style.borderRadius = '5px';
        input.style.border = '1px solid rgb(204, 204, 204)';

        preferencePopupContent.appendChild(labelElement);
        preferencePopupContent.appendChild(input);
    });

    const footer = document.createElement('div');
    footer.style.marginTop = '20px';
    footer.style.textAlign = 'center';

    const applyBtn = document.createElement('button');
    applyBtn.textContent = 'Apply';
    applyBtn.style.padding = '10px 20px';
    applyBtn.style.borderRadius = '20px';
    applyBtn.style.backgroundColor = 'rgb(46, 204, 113)';
    applyBtn.style.color = 'rgb(255, 255, 255)';
    applyBtn.style.border = 'none';
    applyBtn.style.cursor = 'pointer';
    applyBtn.style.marginRight = '12px';
    applyBtn.onclick = () => {
        preferencePopup.style.display = 'none';
    };

    const closeBtn = document.createElement('button');
    closeBtn.textContent = 'Close';
    closeBtn.style.padding = '10px 20px';
    closeBtn.style.borderRadius = '20px';
    closeBtn.style.backgroundColor = 'rgb(231, 76, 60)';
    closeBtn.style.color = 'rgb(255, 255, 255)';
    closeBtn.style.border = 'none';
    closeBtn.style.cursor = 'pointer';
    closeBtn.onclick = () => preferencePopup.style.display = 'none';

    footer.appendChild(applyBtn);
    footer.appendChild(closeBtn);
    preferencePopupContent.appendChild(footer);

    preferencePopup.appendChild(preferencePopupContent);
    document.body.appendChild(preferencePopup);
}

document.querySelector('.filter-button').addEventListener('click', createPreferencesPopup);
