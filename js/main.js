// funcion 1 entrada datos y menu principal

function entradaDatos(){


let lista = [];  //array para lista de super
let opcion

do {
opcion = prompt(":::Bienvenido al Bazar de Apu:::\nElige una opción:\n1. Agregar producto \n2. Eliminar producto\n3. Ver lista\n4. Salir")


    
switch (opcion) {
        case "1":
        let producto = prompt("Ingresa el producto a agregar:") //se agrega datos al producto
        lista.push(producto)
        
        alert(producto + " agregado a la lista.")
        break
         
        case "2":
        let eliminar = prompt("Ingresa el producto a eliminar:")
        let index = lista.indexOf(eliminar)
        if (index !== -1) {
        lista.splice(index, 1)
        alert(eliminar + " eliminado de la lista correctamente!")
        
      } else {
          alert("El producto no está en la lista.")
        }
        break

      case "3":
        alert("Lista actual: " + lista.join(", "))
        break

      case "4":
        alert("Saliendo, gracias vuelva pronto...")
        break

      default:
        alert("Opción no válida.")

 } 

    
}while (opcion !== "4")



  return lista
}



function procesarDatos(lista) {
  return lista.sort()
}

function mostrarDatos(lista) {
  let mensaje = ""

  if (lista.length) {
    // Si hay elementos en la lista
    mensaje = lista.join(", ")
  } else {
    // Si la lista está vacía
    mensaje = "Lista Vacía"
  }

  alert("Lista final ordenada: " + mensaje)
  alert("Lista final: " + mensaje)

}

//llamamos a la funcion
let listaSuper = entradaDatos()
let listaProcesada = procesarDatos(listaSuper)
mostrarDatos(listaProcesada)