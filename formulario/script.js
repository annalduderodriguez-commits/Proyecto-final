// Testimonios dinámicos
const testimonios = [
    { texto: "¡Me encantó el producto! La calidad es excelente y el envío fue rápido.", autor: "María G." },
    { texto: "Gran atención al cliente y productos muy bonitos. ¡Recomiendo 100%!", autor: "Lucía F." },
    { texto: "He comprado varias veces y siempre todo perfecto. ¡Gracias!", autor: "Andrea P." }
];

let indexTestimonio = 0;
const testimonioTexto = document.querySelector('.testimonio-texto');
const testimonioAutor = document.querySelector('.testimonio-autor');

function mostrarTestimonio() {
    const { texto, autor } = testimonios[indexTestimonio];
    testimonioTexto.textContent = `"${texto}"`;
    testimonioAutor.textContent = `- ${autor}`;
    indexTestimonio = (indexTestimonio + 1) % testimonios.length;
}

// Inicia con el primer testimonio y cambia cada 5 segundos
mostrarTestimonio();
setInterval(mostrarTestimonio, 5000);

// Botón "Ir arriba"
const btnArriba = document.getElementById("btn-arriba");

window.onscroll = function () {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        btnArriba.style.display = "block";
    } else {
        btnArriba.style.display = "none";
    }
};

btnArriba.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
document.querySelector('.formulario-cuerpo').addEventListener('submit', function (e) {
    e.preventDefault(); // Evita que el formulario se envíe
    lanzarEmojis();     // Llama a la función que lanza emojis
    this.reset();       // Limpia el formulario
});
function lanzarEmojis() {
    const emojis = ['😊', '🥰', '🌟', '💖', '✨', '🎉'];
    for (let i = 0; i < 30; i++) {
        const emoji = document.createElement('div');
        emoji.classList.add('emoji-flotante');
        emoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        emoji.style.left = Math.random() * 100 + 'vw';
        emoji.style.animationDuration = (Math.random() * 2 + 3) + 's';
        document.body.appendChild(emoji);
        setTimeout(() => {
            emoji.remove();
        }, 5000);
    }
}
// Contador para el 19 de septiembre de 2025
const fechaSorteo = new Date("2025-09-19T00:00:00");
const ahora = new Date();
const diferencia = fechaSorteo - ahora;


