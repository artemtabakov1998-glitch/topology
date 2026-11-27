async function loadAbout() {
    const program = document.getElementById('program');
    const people = document.getElementById('people');
    try {
        const response = await fetch('about.json');
        if (!response.ok) throw new Error('Не удалось загрузить файл');
        const data = await response.json();
        program.innerHTML = `
            <h3>${data.program.name}</h3>
            <p>${data.program.description}</p>
            <p><a href="${data.program.url}">Сайт образовательной программы</a></p>`;
        people.innerHTML = '';
        for (const person of data.people) {
            let links = '';
            for (const link of person.links) {
                links += `<p><a href="${link.url}">${link.text}</a></p>`;
            }
            const email = person.email ? `<a href="mailto:${person.email}">${person.email}</a>` : 'Не указана';
            people.innerHTML += `
                <article class="card">
                    <img class="portrait" src="${person.photo}" alt="${person.name}">
                    <h3>${person.role}</h3>
                    <p>${person.name}</p>
                    <p>${person.description}</p>
                    <p>Электронная почта: ${email}</p>
                    ${links}
                </article>`;
        }
    } catch (error) {
        program.textContent = 'Не удалось загрузить данные программы.';
        people.textContent = 'Откройте сайт через сервер.';
    }
}
loadAbout();
