const circles = document.querySelectorAll('.circle');
const input = document.getElementById('porcentaje');

// Función para generar un color aleatorio en formato HEX
function colorAleatorio() {
  return '#' + Math.floor(Math.random() * 16777215).toString(16);
}

circles.forEach(circulo => {
  circulo.addEventListener('click', () => {
    let valor = parseFloat(input.value);

    if (isNaN(valor) || valor <= 0) {
      alert('Por favor ingresa un porcentaje válido.');
      return;
    }

    // Aumentar tamaño según porcentaje
    let tamañoActual = circulo.offsetWidth;
    let nuevoTamaño = tamañoActual + (tamañoActual * valor / 100);
    circulo.style.width = `${nuevoTamaño}px`;
    circulo.style.height = `${nuevoTamaño}px`;

    // Cambiar color a uno aleatorio
    circulo.style.background = colorAleatorio();

    // Después de 2 segundos cambia a cuadrado
    setTimeout(() => {
      circulo.style.borderRadius = "10px";
    }, 2000);
  });
});
