let base = Number(prompt("Ingrese la base del rectángulo:"));
let altura = Number(prompt("Ingrese la altura del rectángulo:"));

if (base > 0 && altura > 0) {
  let area = base * altura;
  let perimetro = 2 * (base + altura);

  document.getElementById("resultado").innerHTML = `
    <p>Área (A = a × b): ${area}</p>
    <p>Perímetro (P = 2(a + b)): ${perimetro}</p>
  `;
} else {
  document.getElementById("resultado").innerHTML = "Valores inválidos.";
}