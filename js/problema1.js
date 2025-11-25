function calcularNotaFinal() {
  const parcial1 = parseFloat(document.getElementById("parcial1").value);
  const parcial2 = parseFloat(document.getElementById("parcial2").value);
  const parcial3 = parseFloat(document.getElementById("parcial3").value);

  if (isNaN(parcial1) || isNaN(parcial2) || isNaN(parcial3)) {
    document.getElementById("resultado").textContent = "Por favor ingresa las notas de los tres parciales.";
    return;
  }

  const promedioParciales = (parcial1 + parcial2 + parcial3) / 3;
  const aporteParciales = promedioParciales * 0.6;

  const rangos = {
    A: 91,
    B: 81,
    C: 71,
    D: 61,
    F: 0
  };
let mensaje = "<div style='text-align:justify; margin:0;'> Resultados:<br><br>";
for (const letra in rangos) {
  const notaNecesaria = (rangos[letra] - aporteParciales) / 0.4;

  if (letra === "F") {
    mensaje += `${letra}: Se obtiene si la nota final es menor a 61.<br>`;
  } else if (notaNecesaria <= 100 && notaNecesaria >= 0) {
    mensaje += `${letra}: Necesitas al menos ${notaNecesaria.toFixed(2)} en el examen final.<br>`;
  } else {
    mensaje += `${letra}:  Imposible obtener con tus parciales.<br>`;
  }
}
mensaje += "</div>";

document.getElementById("resultado").innerHTML = mensaje;
}
