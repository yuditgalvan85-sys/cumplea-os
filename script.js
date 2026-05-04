document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Confetti Animation
    const confettiBtn = document.getElementById('confetti-btn');
    
    const triggerConfetti = () => {
        var duration = 3 * 1000;
        var animationEnd = Date.now() + duration;
        var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        var interval = setInterval(function() {
            var timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            var particleCount = 50 * (timeLeft / duration);
            // since particles fall down, start a bit higher than random
            confetti({
                ...defaults, particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
                colors: ['#3b82f6', '#8b5cf6', '#ec4899', '#ffffff']
            });
            confetti({
                ...defaults, particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
                colors: ['#3b82f6', '#8b5cf6', '#ec4899', '#ffffff']
            });
        }, 250);
    };

    // Lanzar confeti al cargar la página
    setTimeout(triggerConfetti, 500);

    // Lanzar confeti al presionar el botón
    confettiBtn.addEventListener('click', triggerConfetti);


    // 2. Image Upload functionality (FileReader)
    const imageUpload = document.getElementById('image-upload');
    const photoGrid = document.getElementById('photo-grid');

    imageUpload.addEventListener('change', function(event) {
        const files = event.target.files;
        
        if (files) {
            for (let i = 0; i < files.length; i++) {
                const file = files[i];
                
                // Asegurarse de que es una imagen
                if (file.type.startsWith('image/')) {
                    const reader = new FileReader();
                    
                    reader.onload = function(e) {
                        // Crear elemento de imagen
                        const imgElement = document.createElement('img');
                        imgElement.src = e.target.result;
                        imgElement.classList.add('photo-item');
                        
                        // Añadir a la cuadrícula
                        photoGrid.appendChild(imgElement);
                    };
                    
                    reader.readAsDataURL(file);
                }
            }
        }
    });

    // 3. Simple Scroll Animation for Cards
    const cards = document.querySelectorAll('.card');
    
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        card.style.opacity = 0;
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });
});
