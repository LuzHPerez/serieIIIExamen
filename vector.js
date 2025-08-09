let numeros = [];

for (let i = 0; i < 10; i++) {
  let num = Number(prompt(`Ingrese el número ${i + 1}:`));
  numeros.push(num);
}

let inverso = numeros.slice().reverse();

document.getElementById("resultado").innerHTML = `
  <p>Números ingresados: ${numeros.join(", ")}</p>
  <p>Orden inverso: ${inverso.join(", ")}</p>
`;