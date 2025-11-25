function invertirNumero() {
  const valor = document.getElementById("numInvertir").value;

  if (!valor) {
    document.getElementById("resultadoInvertir").textContent = "Por favor ingresa un número entero.";
    return;
  }

  const numero = Number(valor);

  if (!Number.isInteger(numero)) {
    document.getElementById("resultadoInvertir").textContent = "El valor debe ser un número entero.";
    return;
  }

  const numeroInvertido = parseInt(numero.toString().split("").reverse().join(""));

  document.getElementById("resultadoInvertir").textContent =
    `Número original: ${numero} → Número invertido: ${numeroInvertido}`;
}
