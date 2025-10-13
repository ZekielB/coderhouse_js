
const videos = [
  {
    id: 1,
    nombre: "Chinatown (1974)",
    precio: 3000,
    imagen: "img/china.jpg"
    , alquilado: false
  },
  {
    id: 2,
    nombre: "Misión Imposible 1 (1996)",
    precio: 6000,
    imagen: "img/mi1.jpg"
    , alquilado: false
  },
  {
    id: 3,
    nombre: "Gattaca (1997)",
    precio: 4000,
    imagen: "img/gataca.jpg"
    , alquilado: false
  },
  {
    id: 4,
    nombre: "Jurassic Park (1993)",
    precio: 5000,
    imagen: "img/jurassic.jpg"
    , alquilado: false
  },
  {
    id: 5,
    nombre: "Nightmare on elm street (1984)",
    precio: 2500,
    imagen: "img/freddy.jpg"
    , alquilado: false
  },
  {
    id: 6,
    nombre: "Gladiador (2000)",
    precio: 4000,
    imagen: "img/gladiador.jpg"
    , alquilado: false
  },
 {
    id: 7,
    nombre: "Padrino Trilogy (1972)",
    precio: 13000,
    imagen: "img/padrino.jpg"
    , alquilado: false
  },
   {
    id: 8,
    nombre: "Taxi Driver (1976)",
    precio: 4000,
    imagen: "img/taxi.jpg"
    , alquilado: false
  },

];

const videosContainer = document.getElementById("contenedor_videos");
const carritoContainer = document.getElementById("carrito_contenedor");
const totalElemento = document.getElementById("total");

let carrito = [];




// Renderizar los videos
function mostrarVideos(videosArray) {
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
        ${video.alquilado ? "No disponible" : "Alquilar"}
      </button>
    `;

    videosContainer.appendChild(card);
  });

  activarBotones();
}




// Activar los botones de agregar
function activarBotones() {
  const botones = document.querySelectorAll(".videoAgregar");

  botones.forEach((boton) => {
    boton.addEventListener("click", (e) => {
      const id = Number(e.target.dataset.id);
      const videoSeleccionado = videos.find((v) => v.id === id);

      // Marcar como alquilado
      videoSeleccionado.alquilado = true;

      carrito.push(videoSeleccionado);
      
      renderCarrito();
      guardarDatos();
      mostrarVideos(videos); // Actualizamos las cards
      
    });
  });


}



//renderizar carrito 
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


  /// BTones finales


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



// Eliminar un item del carrito
function activarBotonesEliminar() {
  const botonesEliminar = document.querySelectorAll(".eliminar");
  botonesEliminar.forEach((boton) => {
    boton.addEventListener("click", (e) => {
      const index = Number(e.target.dataset.index)

      const videoDevuelto = carrito[index]
      videoDevuelto.alquilado = false

      carrito.splice(index, 1)
      guardarDatos()
      renderCarrito()
      mostrarVideos(videos)
    });
  });
}



//confirmacion de pago
function confirmarPago() {
  if (carrito.length === 0) {
    alert("Tu carrito está vacío.");
    return;
  }

  const total = carrito.reduce((acc, item) => acc + item.precio, 0);
  const confirmar = confirm(`El total es $${total}. ¿Deseás confirmar el pago?`);

  if (confirmar) {
    alert("✅ Pago confirmado. Ya se le traeran las peliculas");
    carrito = [];
    renderCarrito();
    limpiarDatos();
    mostrarVideos(videos);
  }
  
}


// Calcular el total
function calcularTotal() {
  const total = carrito.reduce((acc, item) => acc + item.precio, 0)
  totalElemento.textContent = `Total: $${total}`
}

//botones finales


// vaciar carro
function vaciarCarrito() {
  carrito.forEach(item => {
    const video = videos.find(v => v.id === item.id)
    video.alquilado = false
  });
  carrito = []
  renderCarrito()
  limpiarDatos()
  mostrarVideos(videos)
}

cargarDatos();
renderCarrito();
mostrarVideos(videos);
// Iniciar


// Guardar datos en localStorage
function guardarDatos() {
  localStorage.setItem("videos", JSON.stringify(videos));
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Cargar datos del localStorage (si existen)
function cargarDatos() {
  const videosGuardados = JSON.parse(localStorage.getItem("videos"));
  const carritoGuardado = JSON.parse(localStorage.getItem("carrito"));

  if (videosGuardados) {
    // copiamos los datos guardados en el array original
    videos.splice(0, videos.length, ...videosGuardados);
  }

  if (carritoGuardado) {
    carrito = carritoGuardado;
  }
}

// Limpiar datos después de pagar
function limpiarDatos() {
  localStorage.removeItem("videos");
  localStorage.removeItem("carrito");
}