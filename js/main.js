// DATOS DE PELÍCULAS 
const videos = [


  { id: 1, nombre: "Tonto y Retonto (1994)", precio: 3000, img: "./img/tonto.jpg", sinopsis: "Dos amigos muy torpes en una aventura sin sentido.", edad: "+13" },
  { id: 2, nombre: "Misión Imposible (1993)", precio: 4000, img: "./img/mi1.jpg", sinopsis: "Ethan Hunt enfrenta una misión traicionera.", edad: "+16" },
  { id: 3, nombre: "Gattaca (1997)", precio: 4000, img: "./img/gataca.jpg", sinopsis: "Un futuro donde la genética decide tu destino.", edad: "+13" },
  { id: 4, nombre: "Jurassic Park (1993)", precio: 5000, img: "./img/jurassic.jpg", sinopsis: "Científicos reviven dinosaurios... y todo sale mal.", edad: "ATP" },
  { id: 5, nombre: "Aliens (1986)", precio: 2000, img: "./img/alien.jpg", sinopsis: "El regreso a la colonia traera solo problemas.", edad: "+13" },
  { id: 6, nombre: "Gladiador (2000)", precio: 6000, img: "./img/gladiador.jpg", sinopsis: "Un general romano busca venganza en la arena.", edad: "+16" },
  { id: 7, nombre: "Chinatown (1974)", precio: 2100, img: "./img/china.jpg", sinopsis: "Misterio y corrupcion en el barrio chinos", edad: "+16"},
  { id: 8, nombre: "El padrino trilogia (1972)", precio: 8000, img: "./img/padrino.jpg", sinopsis:"La familia Corleone y su historia.", edad: "+16"},
  { id: 9, nombre: "Pesadilla en la calle Elm (1998)", precio: 3000, img: "./img/freddy.jpg", sinopsis: "No lo podran detener ni en sus pesadillas-.", edad:"+13"},
  { id: 10, nombre: "Armageddon (1998)", precio: 3000, img: "./img/armagedon.jpg", sinopsis: "El mundo se prepara para el final pero un grupo de excavadores tendra una mision", edad:"ATP"},
  { id: 11, nombre: "Volver al futuro Trilogia (1985)", precio: 8000, img: "./img/volver.jpg", sinopsis: "Un joven y su amigo cientifico crean una maquina del tiempo", edad:"ATP"},
  { id: 12, nombre: "Kill bill (2003)", precio: 5000, img: "./img/kill.jpg", sinopsis: "Una mujer recibe una bala, cuando se despierta busca venganza.", edad:"+16"},

];

// VARIABLES 
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
let videosContainer = document.getElementById("contenedor_videos");
let carrito_contenedor = document.getElementById("carrito_contenedor");

//RENDERIZAR VIDEOcoS 
function renderVideos(videosArray) {
  videosContainer.innerHTML = "";
  videosArray.forEach(video => {
    const card = document.createElement("div");
    card.classList.add("cardVideo");
    card.innerHTML = `
      <img src="${video.img}" alt="${video.nombre}">
      <h3>${video.nombre}</h3>
      <h4>$${video.precio}</h4>
      <button class="videoAgregar" id=${video.id}>Agregar</button>
      <div class="sinopsis">
        <p>${video.sinopsis}</p>
        <span>Edad: ${video.edad}</span>
      </div>
    `;

    // sinopsis
    card.addEventListener("mouseenter", () => {
      card.querySelector(".sinopsis").style.opacity = "1";
    });
    card.addEventListener("mouseleave", () => {
      card.querySelector(".sinopsis").style.opacity = "0";
    });

    videosContainer.appendChild(card);
  });

  // Eventos de agregar al carrito
  const botones = document.querySelectorAll(".videoAgregar");
  botones.forEach(btn => {
    btn.addEventListener("click", (e) => {
      const id = parseInt(e.target.id);
      const seleccionado = videos.find(v => v.id === id);
      carrito.push(seleccionado);
      actualizarCarrito();
      Swal.fire({
        icon: "success",
        title: "Agregado",
        text: `${seleccionado.nombre} fue agregado al carrito.`,
        timer: 1500,
        showConfirmButton: false,
      });
    });
  });
}

//RENDERIZAR CARRITO 
function actualizarCarrito() {
  carrito_contenedor.innerHTML = "";
  carrito.forEach(video => {
    const div = document.createElement("div");
    div.classList.add("itemCarrito");
    div.innerHTML = `
      <span>${video.nombre}</span>
      <span>$${video.precio}</span>
      <button onclick="eliminarDelCarrito(${video.id})">❌</button>
    `;
    carrito_contenedor.appendChild(div);
  });

  localStorage.setItem("carrito", JSON.stringify(carrito));

  const total = carrito.reduce((acc, video) => acc + video.precio, 0);
  document.getElementById("total").innerText = `TOTAL: $${total}`;
}

function eliminarDelCarrito(id) {
  carrito = carrito.filter(video => video.id !== id);
  actualizarCarrito();
}

function limpiarDatos() {
  localStorage.removeItem("carrito");
}


document.getElementById("pagarBtn").addEventListener("click", confirmarPago);

async function confirmarPago() {
  try {
    if (carrito.length === 0) {
      Swal.fire({
        icon: "warning",
        title: "Carrito vacío",
        text: "Agregá al menos una película antes de pagar.",
      });
      return;
    }

    const total = carrito.reduce((acc, item) => acc + item.precio, 0);

    const confirm = await Swal.fire({
      title: "Confirmar pago",
      text: `El total es $${total}. ¿Deseás confirmar el pago?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Pagar",
      cancelButtonText: "Cancelar",
    });

    if (confirm.isConfirmed) {
      Swal.fire({
        title: "Procesando pago...",
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading(),
      });

      await procesarPago(); 

      Swal.fire({
        icon: "success",
        title: "✅ Pago confirmado",
        text: "¡Disfrutá tus películas!",
        timer: 2500,
        showConfirmButton: false,
      });

      carrito = [];
      limpiarDatos();
      actualizarCarrito();
      renderVideos(videos);
    }

  } catch (error) {
    console.error("Error durante el pago:", error);
    Swal.fire("Error", "⚠️ No se pudo completar el pago.", "error");
  } finally {
    console.log("Proceso de pago finalizado.");
  }
}

function procesarPago() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(), 2000); 
  });
}

// INICIALIZACIÓN 
renderVideos(videos);
actualizarCarrito();
