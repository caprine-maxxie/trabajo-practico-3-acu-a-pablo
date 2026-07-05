const apiPersonajes = "https://thesimpsonsapi.com/api/characters";
const apiPersonajeIndiv = "https://thesimpsonsapi.com/api/characters/1";
const cardContainer = document.querySelector("#card-container");
const inputFiltrarPersonajes = document.querySelector("#input-busqueda");
const botonBuscar = document.querySelector("#boton-busqueda");

const modalNombre = document.querySelector("#modal-nombre");
const modalImagen = document.querySelector("#modal-imagen");
const modalEdad = document.querySelector("#modal-edad");
const modalNacimiento = document.querySelector("#modal-nacimiento");
const modalGenero = document.querySelector("#modal-genero");
const modalOcupacion = document.querySelector("#modal-ocupacion");
const modalEstado = document.querySelector("#modal-estado");
const modalFrase = document.querySelector("#modal-frase");

let personajes = [];

const obtenerPersonajes = async () => {
  try {
    const respuesta = await fetch(apiPersonajes);
    const datos = await respuesta.json();
    return datos.results.slice(0, 20);
  } catch (error) {
    console.error("error al obtener personajes", error);
  }
};

const misPersonajes = async () => {
  const mostrarPersonajes = await obtenerPersonajes();
  personajes = mostrarPersonajes;
  renderPersonajes(personajes);
};

const renderPersonajes = (pRender) => {
  cardContainer.innerHTML = "";

  pRender.forEach((personaje) => {
    const imgCompleta = `https://cdn.thesimpsonsapi.com/500${personaje.portrait_path}`;

    cardContainer.innerHTML += `
        
        <div class="col-md-3 p-2">
            <div class="card h-100" style="width: 16rem;">
                <img src="${imgCompleta}" class="card-img-top" alt="${personaje.name}">
                <div class="card-body">
                  <h5 class="card-title">${personaje.name}</h5>
                  <p>Ocupation: ${personaje.occupation}</p>
                  <p>Status: ${personaje.status}</p>
                  <button class="btn btn-warning" data-id="${personaje.id}">Details</button>
                </div>
            </div>
        </div>

    `;
  });
};

misPersonajes();

const filtrarPersonajes = () => {
  const texto = inputFiltrarPersonajes.value.toLowerCase().trim();

  if (texto === "") {
    renderPersonajes(personajes);
    return;
  }

  const filtrados = personajes.filter((personaje) =>
    personaje.name.toLowerCase().includes(texto),
  );

  if (filtrados.length === 0) {
    sectionCard.innerHTML = `<p class="text-center w-100">No se encontraron personajes con el nombre "${texto}"</p>`;
  } else {
    renderPersonajes(filtrados);
  }
};

const mostrarModal = (personaje) => {
  modalNombre.innerText = personaje.name;
  modalImagen.src = `https://cdn.thesimpsonsapi.com/500${personaje.portrait_path}`;
  modalEdad.innerText = personaje.age || "Desconocida";
  modalNacimiento.innerText = personaje.birthdate || "Desconocida";
  modalGenero.innerText = personaje.gender;
  modalOcupacion.innerText = personaje.occupation;
  modalEstado.innerText = personaje.status;

  modalFrase.innerText =
    personaje.phrases && personaje.phrases.length > 0
      ? personaje.phrases
      : "Sin frases disponibles.";

  const myModal = new bootstrap.Modal(document.getElementById("detalleModal"));
  myModal.show();
};

botonBuscar.addEventListener("click", filtrarPersonajes);

cardContainer.addEventListener("click", (e) => {
  if (e.target.hasAttribute("data-id")) {
    const id = Number(e.target.getAttribute("data-id"));
    const personaje = personajes.find((p) => p.id === id);
    if (personaje) mostrarModal(personaje);
  }
});

inputFiltrarPersonajes.addEventListener("keyup", (event) => {
  if (event.key === "Enter") filtrarPersonajes();
});
