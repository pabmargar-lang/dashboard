var likes = 0;
var gusta = false;

function clic() {
  var boton = document.getElementById("boton");

  if (gusta == false) {
    gusta = true;
    likes = likes + 1;
    boton.className = "activo";
    document.getElementById("texto").innerHTML = "Te gusta";
  } else {
    gusta = false;
    likes = likes - 1;
    boton.className = "";
    document.getElementById("texto").innerHTML = "Ya no te gusta";
  }

  document.getElementById("numero").innerHTML = likes;
}
