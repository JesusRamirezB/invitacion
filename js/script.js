document.addEventListener('DOMContentLoaded', () => {
    // === Configuración de Sonidos ===
    const bgMusic = new Audio('assets/sound/Sonic The Hedgehog OST - Green Hill Zone.mp3');
    bgMusic.volume = 0.15; // Volumen bajo
    bgMusic.loop = true;

    // Elementos del Overlay
    const audioOverlay = document.getElementById('audio-prompt-overlay');
    const btnAudioYes = document.getElementById('btn-audio-yes');
    const btnAudioNo = document.getElementById('btn-audio-no');

    // Reproducir música y quitar overlay
    btnAudioYes.addEventListener('click', () => {
        bgMusic.play().catch(() => { });
        audioOverlay.style.opacity = '0';
        setTimeout(() => audioOverlay.remove(), 500); // Quitar del DOM después de la animación
    });

    // Solo quitar overlay sin reproducir música
    btnAudioNo.addEventListener('click', () => {
        audioOverlay.style.opacity = '0';
        setTimeout(() => audioOverlay.remove(), 500);
    });

    // Pausar y reanudar la música cuando el usuario sale/entra en la pestaña (o app móvil)
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            bgMusic.pause();
        } else {
            // Solo intentar reanudar si la persona aceptó el sonido (y el overlay ya no existe)
            if (!document.getElementById('audio-prompt-overlay')) {
                bgMusic.play().catch(() => { });
            }
        }
    });

    const coinSound = new Audio('assets/sound/sonic-coin-sound_AYKa2tp0.mp3');
    let lastCoinTime = 0;

    const playCoinSound = () => {
        const now = Date.now();
        // Evitar doble reproducción si ocurren eventos click y focus a la vez
        if (now - lastCoinTime < 100) return;
        lastCoinTime = now;

        const soundClone = coinSound.cloneNode();
        soundClone.volume = 0.3;
        soundClone.play().catch(() => { });
    };

    // Al hacer clic en la página
    document.addEventListener('click', playCoinSound);

    // Al seleccionar (focus) en campos de texto o botones
    const interactableElements = document.querySelectorAll('input, button');
    interactableElements.forEach(el => {
        el.addEventListener('focus', playCoinSound);
    });
    // ===============================

    const form = document.getElementById('rsvp-form');
    const btnNo = document.getElementById('btn-no');
    const inputName = document.getElementById('guest-name');
    const inputPlusOne = document.getElementById('guest-plus-one');



    const numeroWhatsApp = "527296917793";


    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = inputName.value.trim();
        const plusOne = inputPlusOne.value.trim();

        if (name) {

            let mensaje = `¡Hola! Confirmo mi asistencia a la fiesta.\n\nSoy: *${name}*`;

            if (plusOne) {
                mensaje += `\nVoy acompañado de: *${plusOne}*`;
            }


            const mensajeCodificado = encodeURIComponent(mensaje);


            const url = `https://wa.me/${numeroWhatsApp}?text=${mensajeCodificado}`;


            window.open(url, '_blank');


            form.reset();
        }
    });


    btnNo.addEventListener('click', () => {
        const name = inputName.value.trim();


        if (!name) {
            alert("Por favor, escribe tu nombre para saber quién eres antes de cancelar. 🛑");
            inputName.focus();
            return;
        }


        let mensaje = `Hola. Lamentablemente no podré asistir a la fiesta en la Zona Green Hill. 🛑\n\nDe parte de: *${name}*`;


        const mensajeCodificado = encodeURIComponent(mensaje);


        const url = `https://wa.me/${numeroWhatsApp}?text=${mensajeCodificado}`;


        window.open(url, '_blank');

        form.reset();
    });
});