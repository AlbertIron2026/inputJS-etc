// querySelector()
// nos permite seleccionar por etiqueta html (el primero)
// o bien por id (con #)
// o bien por class (el primer elemento, con el punto .)

const titulo = document.querySelector("h1"); //pilla el h1 por su etiqueta

const nombre = document.querySelector("#nombre"); //pilla id

const apellido = document.querySelector(".apellido"); //pilla class

//para gaurdar el div de resultado:
const resultado = document.getElementById("resultado");

// leer el value de un input: recordar DONDE y CUANDO se lee el valor!

let nombreValue;

let apellidoValue;

//ojo, leer desde funcion el value!
function leerValores() {
  nombreValue = nombre.value;
  apellidoValue = apellido.value;
  mostrarNombres();
}

function mostrarNombres() {
  //console.log("hola, te llamas " + nombreValue + " " + apellidoValue + " bienvenid@!");
  // se pueden usar los *** TEMPLATE LITERALS ***
  // encierras toda la expresión entre acentos abiertos (en inglés, backtics)
  // y si hay una variable, la encierras dentro de ${}
  // espacios etc, los respeta

  // estilos en plan bestis incrustados como codigo CSS:
  /*resultado.style =
    "width:300px; height: 300px; background-color: yellow; color: blue; font-family: Arial, Helvetica, sans-serif;";*/
  // aplicar estilo desde classList
  resultado.classList.add("resultadoEstilo");
  resultado.innerHTML = `hola, te llamas ${nombreValue} ${apellidoValue}, bienvenid@!`;

  console.log(titulo.innerText);
}
