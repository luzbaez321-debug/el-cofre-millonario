const cofre1 = document.getElementById('cofre1');
const cofre2 = document.getElementById('cofre2');
const cofre3 = document.getElementById('cofre3');
const mensaje = document.getElementById('mensaje');
const btnReiniciar = document.getElementById('reiniciar');

let cofreGanador;
let juegoTerminado = false;

function iniciarJuego() {
    const numeroGanador = Math.floor(Math.random() * 3) + 1;
    cofreGanador = numeroGanador;
    mensaje.textContent = '';
    juegoTerminado = false;
    
    cofre1.textContent = '📦';
    cofre2.textContent = '📦';
    cofre3.textContent = '📦';
    
    cofre1.style.pointerEvents = 'auto';
    cofre2.style.pointerEvents = 'auto';
    cofre3.style.pointerEvents = 'auto';
}

function verificarCofre(numero, elemento) {
    if (juegoTerminado) return;
    juegoTerminado = true;
    
    if (numero === cofreGanador) {
        elemento.textContent = '🏆💰';
        mensaje.textContent = '🎉 ¡FELICIDADES! ¡ENCONTRASTE EL TESORO! 🎉';
        mensaje.style.color = 'green';
    } else {
        elemento.textContent = '❌';
        mensaje.textContent = '😅 ¡Ups! No es aquí. Intenta de nuevo.';
        mensaje.style.color = 'red';
        
        if (cofreGanador === 1) cofre1.textContent = '🏆💰';
        if (cofreGanador === 2) cofre2.textContent = '🏆💰';
        if (cofreGanador === 3) cofre3.textContent = '🏆💰';
    }
    
    cofre1.style.pointerEvents = 'none';
    cofre2.style.pointerEvents = 'none';
    cofre3.style.pointerEvents = 'none';
}

cofre1.addEventListener('click', () => verificarCofre(1, cofre1));
cofre2.addEventListener('click', () => verificarCofre(2, cofre2));
cofre3.addEventListener('click', () => verificarCofre(3, cofre3));
btnReiniciar.addEventListener('click', iniciarJuego);

iniciarJuego();
