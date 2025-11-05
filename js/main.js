
//  ARRAY DE VIDEOS

const videos = [
  { id: 1, nombre: "Tonto y Retonto", precio: 2000, imagen: "img/tonto.jpg", alquilado: false },
  { id: 2, nombre: "Misión Imposible 1", precio: 2500, imagen: "img/mi1.jpg", alquilado: false },
  { id: 3, nombre: "Gattaca", precio: 3000, imagen: "img/gataca.jpg", alquilado: false },
  { id: 4, nombre: "Jurassic Park", precio: 1600, imagen: "img/jurassic.jpg", alquilado: false },
  { id: 5, nombre: "Gremlins", precio: 2000, imagen: "img/gremlins.jpg", alquilado: false },
  { id: 6, nombre: "Gladiador", precio: 2100, imagen: "img/gladiador.jpg", alquilado: false },
  { id: 7, nombre: "Chinatown", precio: 2100, imagen: "img/china.jpg", alquilado: false },
  { id: 8, nombre: "El padrino trilogia", precio: 6000, imagen: "img/padrino.jpg", alquilado: false },
  { id: 9, nombre: "Pesadilla en la calle Elm", precio: 6000, imagen: "img/freddy.jpg", alquilado: false },
];


//  VARIABLES GLOBALES

const videosContainer = document.getElementById("contenedor_videos");
const carritoContainer = document.getElementById("carrito_contenedor");
const totalElemento = document.getElementById("total");
let carrito = [];


//  RENDERIZAR VIDEOS

function renderVideos(videosArray) {
  videosContainer.innerHTML = "";

  videosArray.forEach((video) => {
    const card = document.createElement("div");
    card.classList.add("video-card");

    const estado = video.alquilado ? "🎬 Alquilada" : "✅ Disponible";
    const colorEstado = video.alquilado ? "red" : "green";

    card.innerHTML = `
      <img src="${video.imagen}" alt="${video.nombre}" width="150" height="220">
      <h3>${video.nombre}</h3>
      <h4>Precio: $${video.precio}</h4>
      <p style="color:${colorEstado}; font-weight:bold;">${estado}</p>
      <button class="videoAgregar" data-id="${video.id}" ${video.alquilado ? "disabled" : ""}>
        ${video.alquilado ? "No disponible" : "Agregar"}
      </button>
    `;

    videosContainer.appendChild(card);
  });

  activarBotones();
}


//  ACTIVAR BOTONES

function activarBotones() {
  const botones = document.querySelectorAll(".videoAgregar");

  botones.forEach((boton) => {
    boton.addEventListener("click", (e) => {
      try {
        const id = Number(e.target.dataset.id);
        const videoSeleccionado = videos.find((v) => v.id === id);

        if (!videoSeleccionado) throw new Error("Video no encontrado");

        videoSeleccionado.alquilado = true;
        carrito.push(videoSeleccionado);

        guardarDatos();
        renderCarrito();
        renderVideos(videos);

        Swal.fire({
          icon: "success",
          title: "Agregado al carrito 🎬",
          text: `${videoSeleccionado.nombre} fue agregado correctamente.`,
          timer: 2000,
          showConfirmButton: false,
        });
      } catch (error) {
        console.error("Error al agregar video:", error);
        Swal.fire("Error", "⚠️ No se pudo agregar el video.", "error");
      } finally {
        console.log("Intento de agregar video completado.");
      }
    });
  });
}


//  RENDERIZAR CARRITO con errores

function renderCarrito() {
  carritoContainer.innerHTML = "";

  if (carrito.length === 0) {
    carritoContainer.innerHTML = "<p>Tu carrito está vacío.</p>";
    totalElemento.textContent = "";
    return;
  }

  carrito.forEach((item, index) => {
    const div = document.createElement("div");
    div.classList.add("item-carrito");

    div.innerHTML = `
      <p>${item.nombre} - $${item.precio}</p>
      <button class="eliminar" data-index="${index}">❌</button>
    `;

    carritoContainer.appendChild(div);
  });

  calcularTotal();
  activarBotonesEliminar();

  const accionesDiv = document.createElement("div");
  accionesDiv.classList.add("acciones-carrito");

  accionesDiv.innerHTML = `
    <button id="vaciar">🧹 Vaciar carrito</button>
    <button id="pagar">💳 Confirmar pago</button>
  `;

  carritoContainer.appendChild(accionesDiv);

  document.getElementById("vaciar").addEventListener("click", vaciarCarrito);
  document.getElementById("pagar").addEventListener("click", confirmarPago);
}


//  ELIMINAR ITEM

function activarBotonesEliminar() {
  const botonesEliminar = document.querySelectorAll(".eliminar");

  botonesEliminar.forEach((boton) => {
    boton.addEventListener("click", (e) => {
      try {
        const index = Number(e.target.dataset.index);
        const videoDevuelto = carrito[index];
        if (!videoDevuelto) throw new Error("Ítem inválido");

        videoDevuelto.alquilado = false;
        carrito.splice(index, 1);
        guardarDatos();
        renderCarrito();
        renderVideos(videos);

        Swal.fire({
          icon: "info",
          title: "Eliminado del carrito",
          text: `${videoDevuelto.nombre} fue eliminado.`,
          timer: 2000,
          showConfirmButton: false,
        });
      } catch (error) {
        console.error("Error al eliminar ítem:", error);
        Swal.fire("Error", "⚠️ No se pudo eliminar el ítem.", "error");
      } finally {
        console.log("Intento de eliminación finalizado.");
      }
    });
  });
}


//  VACIAR CARRITO

function vaciarCarrito() {
  Swal.fire({
    title: "¿Vaciar carrito?",
    text: "Se eliminarán todas las películas.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Sí, vaciar",
    cancelButtonText: "Cancelar",
  }).then((result) => {
    if (result.isConfirmed) {
      try {
        carrito.forEach(item => {
          const video = videos.find(v => v.id === item.id);
          if (video) video.alquilado = false;
        });
        carrito = [];
        limpiarDatos();
        renderCarrito();
        renderVideos(videos);

        Swal.fire("Listo", "Carrito vaciado.", "success");
      } catch (error) {
        console.error("Error al vaciar carrito:", error);
        Swal.fire("Error", "⚠️ No se pudo vaciar el carrito.", "error");
      }
    }
  });
}


//  CONFIRMAR PAGO

function confirmarPago() {
  try {
    if (carrito.length === 0) throw new Error("El carrito está vacío.");

    const total = carrito.reduce((acc, item) => acc + item.precio, 0);

    Swal.fire({
      title: "Confirmar pago",
      text: `El total es $${total}. ¿Deseás confirmar el pago?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Pagar",
      cancelButtonText: "Cancelar",
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          icon: "success",
          title: "✅ Pago confirmado",
          text: "¡Disfrutá tus películas!",
          timer: 2500,
          showConfirmButton: false,
        });
        carrito = [];
        limpiarDatos();
        renderCarrito();
        renderVideos(videos);
      }
    });
  } catch (error) {
    console.error("Error durante el pago:", error);
    Swal.fire("Error", "⚠️ No se pudo completar el pago.", "error");
  } finally {
    console.log("Proceso de pago finalizado.");
  }
}


//  LOCALSTORAGE ////

function guardarDatos() {
  try {
    localStorage.setItem("videos", JSON.stringify(videos));
    localStorage.setItem("carrito", JSON.stringify(carrito));
  } catch (error) {
    console.error("Error al guardar datos:", error);
    Swal.fire("Error", "⚠️ No se pudo guardar el estado.", "error");
  }
}

function cargarDatos() {
  try {
    const videosGuardados = JSON.parse(localStorage.getItem("videos"));
    const carritoGuardado = JSON.parse(localStorage.getItem("carrito"));

    if (videosGuardados) videos.splice(0, videos.length, ...videosGuardados);
    if (carritoGuardado) carrito = carritoGuardado;
  } catch (error) {
    console.error("Error al cargar datos:", error);
    Swal.fire("Error", "⚠️ Error al cargar datos guardados.", "error");
  } finally {
    console.log("Carga de datos completada.");
  }
}

function limpiarDatos() {
  localStorage.removeItem("videos");
  localStorage.removeItem("carrito");
}


//  TOTAL DE LOS VIDEOS ///

function calcularTotal() {
  const total = carrito.reduce((acc, item) => acc + item.precio, 0);
  totalElemento.textContent = `Total: $${total}`;
}

// =======================
//  INICIAR APP
// =======================
cargarDatos();
renderCarrito();
renderVideos(videos);
