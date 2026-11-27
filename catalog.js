async function loadCatalog() {
    const catalog = document.getElementById('catalog');
    try {
        const response = await fetch('surfaces.json');
        if (!response.ok) throw new Error('Не удалось загрузить файл');
        const surfaces = await response.json();
        catalog.innerHTML = '';
        for (const surface of surfaces) {
            catalog.innerHTML += `
                <article class="card">
                    <img src="${surface.image}" alt="${surface.name}">
                    <h3>${surface.name}</h3>
                    <p>${surface.description}</p>
                    <p>Ориентируемость: ${surface.orientable}</p>
                    <p>Компоненты края: ${surface.boundary}</p>
                    <p>χ = ${surface.euler}</p>
                </article>`;
        }
    } catch (error) {
        catalog.textContent = 'Не удалось загрузить каталог. Откройте сайт через сервер.';
    }
}
loadCatalog();
