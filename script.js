let personajes = [];

const mainContainer = document.getElementById("mainContainer");

fetch("https://rickandmortyapi.com/api/character")
    .then(response => response.json())
    .then(data => {

        console.log(data);

        personajes = data.results;

        mostrarPersonajes(personajes);

    })
    .catch(error => {

        console.error("Error al leer la API:", error);

        mainContainer.innerHTML = "<p>No se pudieron cargar los personajes.</p>";

    });

function mostrarPersonajes(listaPersonajes) {

    mainContainer.innerHTML = "";

    if (listaPersonajes.length === 0) {

        mainContainer.innerHTML = "<p>No se encontraron personajes.</p>";

        return;
    }

    listaPersonajes.forEach(personaje => {

        mainContainer.innerHTML += `
            <article class="card">
                <img src="personaje.image"alt="{personaje.name}">
                <h2>${personaje.name}</h2>
                <p>Especie: ${personaje.species}</p>
                <p>Estado: ${personaje.status}</p>
            </article>
        `;

    });

}
