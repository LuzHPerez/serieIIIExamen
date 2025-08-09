let radio = Number(prompt("Ingrese el radio de la esfera:"));

if (radio > 0) {
  let area = 4 * Math.PI * (radio ** 2);

  document.getElementById("resultado").innerHTML = `
    <p>Área (A = 4πr²): ${area.toFixed(2)}</p>
  `;
} else {
  document.getElementById("resultado").innerHTML = "Valor inválido.";
}