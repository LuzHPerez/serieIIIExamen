let lado = Number(prompt("Ingrese el lado del cuadrado:"));

if (lado > 0) {
  let area = lado ** 2;
  let perimetro = 4 * lado;

  document.getElementById("resultado").innerHTML = `
    <p>Área (A = l²): ${area}</p>
    <p>Perímetro (P = 4 × l): ${perimetro}</p>
  `;
} else {
  document.getElementById("resultado").innerHTML = "Valor inválido.";
}