let base = Number(prompt("Ingrese la base del triángulo:"));
let altura = Number(prompt("Ingrese la altura del triángulo:"));

if (base > 0 && altura > 0) {
  let area = (base * altura) / 2;

  document.getElementById("resultado").innerHTML = `
    <p>Área (A = b × h / 2): ${area}</p>
  `;
} else {
  document.getElementById("resultado").innerHTML = "Valores inválidos.";
}
