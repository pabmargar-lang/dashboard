function comprobar() {
  const color = document.getElementById("color").value.trim().toLowerCase();
  const resultado = document.getElementById("resultado");

  // Apagar todas las luces
  document.getElementById("luz-rojo").classList.remove("encendida");
  document.getElementById("luz-amarillo").classList.remove("encendida");
  document.getElementById("luz-verde").classList.remove("encendida");

  if (color === "rojo") {
    resultado.textContent = "Pega el freno magdaleno";
    document.getElementById("luz-rojo").classList.add("encendida");
  } else if (color === "amarillo") {
    resultado.textContent = "Precaución";
    document.getElementById("luz-amarillo").classList.add("encendida");
  } else if (color === "verde") {
    resultado.textContent = "Adelante";
    document.getElementById("luz-verde").classList.add("encendida");
  } else {
    resultado.textContent = "¿En qué semáforo estás, churrita?";
  }
} 