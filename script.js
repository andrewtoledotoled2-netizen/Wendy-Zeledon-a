// Contador de días juntos
document.addEventListener("DOMContentLoaded", function() {
    const startDate = new Date("2023-01-01"); // Cambia esta fecha a la fecha de inicio de su relación
    const today = new Date();
    const diffTime = Math.abs(today - startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    const dayCounterElement = document.getElementById("days");
    if (dayCounterElement) {
        dayCounterElement.textContent = diffDays;
    }

    // Generador de frases románticas
    const lovePhrases = [
        "Eres la melodía más hermosa que ha sonado en mi vida.",
        "Contigo, cada día es una nueva razón para amar.",
        "Tu sonrisa es mi poema favorito.",
        "Mi corazón te eligió y no se equivocó.",
        "Eres el sueño que nunca supe que tenía.",
        "Cada momento a tu lado es un tesoro.",
        "Eres mi lugar seguro, mi paz, mi todo.",
        "Amarte es mi aventura favorita.",
        "Tu amor es la fuerza que impulsa mi vida.",
        "Eres la magia que transformó mi mundo."
    ];

    const generateLovePhraseBtn = document.getElementById("generate-love-phrase");
    const lovePhraseDisplay = document.getElementById("love-phrase-display");

    if (generateLovePhraseBtn && lovePhraseDisplay) {
        generateLovePhraseBtn.addEventListener("click", function() {
            const randomIndex = Math.floor(Math.random() * lovePhrases.length);
            lovePhraseDisplay.textContent = lovePhrases[randomIndex];
        });
    }

    // Generador de mensajes de fortaleza
    const strengthMessages = [
        "Recuerda lo fuerte que eres. Tienes la capacidad de superar cualquier desafío.",
        "Tu resiliencia es admirable. Confía en ti y en tu poder interior.",
        "No hay obstáculo que no puedas vencer. Eres más valiente de lo que crees.",
        "Cada paso que das te acerca a tus metas. Sigue adelante con esa fuerza que te caracteriza.",
        "Eres una inspiración. Tu determinación te llevará lejos."
    ];

    const strengthBtn = document.getElementById("strength-btn");
    const strengthMessageDisplay = document.getElementById("strength-message");

    if (strengthBtn && strengthMessageDisplay) {
        strengthBtn.addEventListener("click", function() {
            const randomIndex = Math.floor(Math.random() * strengthMessages.length);
            strengthMessageDisplay.textContent = strengthMessages[randomIndex];
        });
    }

    // Modal final de amor
    window.showLoveMessage = function() {
        const modal = document.getElementById("final-love-modal");
        if (modal) {
            modal.style.display = "block";
        }
    };

    window.closeLoveMessage = function() {
        const modal = document.getElementById("final-love-modal");
        if (modal) {
            modal.style.display = "none";
        }
    };

    window.onclick = function(event) {
        const modal = document.getElementById("final-love-modal");
        if (event.target == modal) {
            modal.style.display = "none";
        }
    };
});


