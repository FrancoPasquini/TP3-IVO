let personajes = [];

const mainContainer = document.getElementById("mainContainer");

const searchInput = document.getElementById("searchInput");

const filtroEstado = document.getElementById("filtroEstado");

const filtroEspecie = document.getElementById("filtroEspecie");


fetch("https://rickandmortyapi.com/api/character")

    .then(response => response.json())

    .then(data => {

        console.log(data);

        personajes = data.results;

        actualizarFiltros();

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


function actualizarFiltros() {

    const especies = [...new Set(personajes.map(personaje => personaje.species))];

    filtroEspecie.innerHTML = `<option value="">Todas las especies</option>`;

    especies.forEach(especie => {

        filtroEspecie.innerHTML += `
            <option value="especie">{especie}</option>
        `;

    });

}


function filtrar() {

    const texto = searchInput.value.toLowerCase();

    const estado = filtroEstado.value;

    const especie = filtroEspecie.value;

    const resultado = personajes.filter(personaje => {

        const coincideNombre = personaje.name.toLowerCase().includes(texto);

        const coincideEstado = estado === "" || personaje.status === estado;

        const coincideEspecie = especie === "" || personaje.species === especie;

        return coincideNombre && coincideEstado && coincideEspecie;

    });

    mostrarPersonajes(resultado);

}


searchInput.addEventListener("input", filtrar);

filtroEstado.addEventListener("change", filtrar);

filtroEspecie.addEventListener("change", filtrar);
