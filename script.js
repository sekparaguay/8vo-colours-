const colores = [
  "#e74c3c",   
  "#0a7eccff", 
  "#2ecc71",   
  "#f1c40f"
];
const contenedor = document.getElementById("coloresContainer");
const btnGenerar = document.getElementById("generar");
const temporizadorDiv = document.getElementById("temporizador");

let intervaloTiempo = null;

function generarColores() {
    contenedor.innerHTML = ""
    const coloresAleatorios = [];
    while (coloresAleatorios.length < 4){
       const color = colores[Math.floor(Math.random() * colores.length)];
        if (!coloresAleatorios.includes(color)) {
      coloresAleatorios.push(color);
    }
}
coloresAleatorios.forEach(color => {
    const div = document.createElement("div"); 
    div.className = "colorBox";
    div.style.backgroundColor = color;
    contenedor.appendChild(div);   
});

let tiempoRestante = 5;
temporizadorDiv.textContent = `⏳Time: ${tiempoRestante}`;
clearInterval(intervaloTiempo);
intervaloTiempo = setInterval(() => {
    tiempoRestante--;
    if (tiempoRestante > 0) {
        temporizadorDiv.textContent = `⏳Time: ${tiempoRestante}`;
    } else {
        clearInterval(intervaloTiempo);
        temporizadorDiv.textContent = "⏰ Time's up! ⏰"
    }
},1000);
}

btnGenerar.addEventListener("click", generarColores);

const pantallaInicio = document.getElementById('pantalla-inicio');
const trivia = document.getElementById('trivia');
const iniciarBtn = document.getElementById('iniciar-btn');
iniciarBtn.addEventListener('click', () => {
  pantallaInicio.style.display = 'none';
  trivia.style.display = 'block';
});

const volverInicioBtn = document.getElementById('volverInicio');
volverInicioBtn.addEventListener('click', () => {
  trivia.style.display = 'none'; 
  pantallaInicio.style.display = 'flex'; 
  temporizadorDiv.textContent = "⏳ Tiempo: 0";
  contenedor.innerHTML = "";
  clearInterval(intervaloTiempo);
});
document.addEventListener('touchstart', function preventZoom(e) {
  if (e.touches.length > 1) {
    e.preventDefault();
  }
}, { passive: false });

