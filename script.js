document.addEventListener('DOMContentLoaded', () => {
    const pantallaArchivo = document.getElementById('pantalla-archivo');
    const pantallaConejitos = document.getElementById('pantalla-conejitos');
    const btnArchivo = document.getElementById('btn-archivo');
    const btnIngresar = document.getElementById('btn-ingresar');

    // Al hacer clic en el archivo "Para Ti ❤️.html"
    btnArchivo.addEventListener('click', () => {
        pantallaArchivo.style.opacity = '0';
        setTimeout(() => {
            pantallaArchivo.classList.add('oculto');
            pantallaConejitos.classList.remove('oculto');
        }, 500); // Espera a que termine la transición
    });

    // Al hacer clic en INGRESAR, vamos a la galaxia
    btnIngresar.addEventListener('click', () => {
        window.location.href = 'galaxy.html';
    });
});