function convertirDia() {
  const valor = document.getElementById("numDia").value;


  if (!valor) {
    document.getElementById("resultadoDia").textContent = "Ingrese un número entre 1 y 365.";
    return;
  }

  const n = Number(valor);

  
  if (!Number.isInteger(n) || n < 1 || n > 365) {
    document.getElementById("resultadoDia").textContent = "El valor debe ser un entero entre 1 y 365.";
    return;
  }


  const meses = [
    { nombre: "enero", dias: 31 },
    { nombre: "febrero", dias: 28 },
    { nombre: "marzo", dias: 31 },
    { nombre: "abril", dias: 30 },
    { nombre: "mayo", dias: 31 },
    { nombre: "junio", dias: 30 },
    { nombre: "julio", dias: 31 },
    { nombre: "agosto", dias: 31 },
    { nombre: "septiembre", dias: 30 },
    { nombre: "octubre", dias: 31 },
    { nombre: "noviembre", dias: 30 },
    { nombre: "diciembre", dias: 31 }
  ];

  let restante = n;
  let mes = "";
  let dia = 0;

 
  for (const m of meses) {
    if (restante <= m.dias) {
      mes = m.nombre;
      dia = restante;
      break;
    }
    restante -= m.dias;
  }

  const resultado = `${dia.toString().padStart(2, "0")} de ${mes}`;
  document.getElementById("resultadoDia").textContent = resultado;
}
