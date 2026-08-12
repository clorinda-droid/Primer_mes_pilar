// === CONFIGURACIÓN PERSONALIZABLE ===
const CONFIG = {
    // Título principal
    title: 'Feliz Primer Mes de Enamorados',
    
    // Fechas
    dateStart: '2026-07-13',
    dateEnd: '2026-08-13',
    
    // Texto de la carta (personaliza aquí)
    letterText: `⭐ PILAR ⭐

Ha pasado un mes desde que decidí dar el paso más bonito de mi vida: apostar por nosotros. Y en estos 30 días, no puedo evitar sentir que cada minuto a tu lado ha valido más la pena que todo lo que viví antes. Porque no es solo que me gustes, es que contigo he descubierto lo que realmente significa sentirme especial, querido y completo. 

Me encanta cómo me miras, como si en tus ojos solo existiera yo; cómo me escuchas, incluso cuando digo tonterías; y cómo, sin que te des cuenta, haces que mis problemas se vuelvan pequeños y mis sonrisas, enormes. 

Gracias por cada mensaje que alegró mi día, por cada llamada que me hizo sentir cerca, por cada momento compartido que ya guardo como un tesoro. 

En solo un mes me has dado razones de sobra para quererte, y lo hago con una certeza que no sabía que existía: te quiero más de lo que las palabras pueden expresar. 

Y lo mejor de todo es que esto apenas comienza. 💕`,
    
    // Firma
    signature: 'Con todo mi amor, Carlos 💕',
    
    // Fotos del collage (5 imágenes)
    collageImages: [
        { url: 'Img/foto1.jpg', alt: 'Momento especial 1' },
        { url: 'Img/foto2.jpg', alt: 'Momento especial 2' },
        { url: 'Img/foto3.jpg', alt: 'Momento especial 3' },
        { url: 'Img/foto4.jpg', alt: 'Momento especial 4' },
        { url: 'Img/foto5.jpg', alt: 'Momento especial 5' }
    ],
    
    // Imágenes flotantes
    floatingImages: [
        { url: 'Img/corazon1.png', count: 12, size: '28px' },
        { url: 'Img/petalo1.png', count: 15, size: '22px' },
        { url: 'Img/estrella.png', count: 8, size: '18px' }
    ],
    
    // Colores
    colors: {
        primary: '#e60026',
        secondary: '#ff6b81',
        text: '#333333',
        background: '#fdf6f0'
    },
    
    // Animaciones
    animation: {
        floatDuration: 8000,
        delayBetween: 150
    },
    
    // Música
    music: {
        volume: 0.6,
        autoPlay: true
    }
};

// === FUNCIÓN PARA OBTENER PARÁMETROS URL ===
function getURLParam(name) {
    const url = new URL(window.location.href);
    return url.searchParams.get(name);
}

// === FUNCIÓN PARA CAMBIAR DE PANEL ===
function openPanel(panelId) {
    // Ocultar todos los paneles
    document.querySelectorAll('.panel').forEach(p => {
        p.classList.remove('active');
    });
    
    // Mostrar el panel seleccionado
    const panel = document.getElementById(panelId);
    if (panel) {
        panel.classList.add('active');
        // Reiniciar animación
        panel.style.animation = 'none';
        setTimeout(() => {
            panel.style.animation = 'fadeSlideIn 0.8s ease';
        }, 10);
    }
    
    // Scroll al inicio
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// === CARGAR CONTENIDO DE LA CARTA ===
function loadLetter() {
    let text = getURLParam('text');
    if (text) {
        text = decodeURIComponent(text).replace(/\\n/g, '\n');
    } else {
        text = CONFIG.letterText;
    }
    
    const container = document.getElementById('letter-content');
    if (!container) return;
    
    // Limpiar contenido previo
    container.innerHTML = '';
    
    // Procesar el texto para dar formato al nombre
    const lines = text.split('\n');
    let formattedHTML = '';
    let nameLine = '';
    let textLines = [];
    
    lines.forEach((line, index) => {
        const trimmedLine = line.trim();
        // Detectar si la línea contiene el nombre con estrellas
        if (trimmedLine.match(/^[⭐✧✦✫✩]+\s*[A-ZÁÉÍÓÚÑa-záéíóúñ]+\s*[⭐✧✦✫✩]+$/)) {
            // Es el nombre con estrellas - guardar para formato especial
            nameLine = trimmedLine;
        } else if (trimmedLine === '') {
            textLines.push('');
        } else {
            textLines.push(line);
        }
    });
    
    // Construir el HTML con el nombre formateado
    if (nameLine) {
        formattedHTML += `<div class="letter-name">${nameLine}</div>`;
    }
    
    // Agregar el resto del texto
    textLines.forEach(line => {
        if (line === '') {
            formattedHTML += '<br>';
        } else {
            formattedHTML += `<div class="letter-line">${line}</div>`;
        }
    });
    
    container.innerHTML = formattedHTML;
    
    // Efecto máquina de escribir para el texto (sin el nombre)
    const nameElement = container.querySelector('.letter-name');
    const linesElements = container.querySelectorAll('.letter-line');
    
    if (nameElement) {
        // El nombre aparece primero con animación
        nameElement.style.opacity = '0';
        nameElement.style.transform = 'scale(0.8)';
        
        setTimeout(() => {
            nameElement.style.transition = 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
            nameElement.style.opacity = '1';
            nameElement.style.transform = 'scale(1)';
        }, 300);
    }
    
    // Luego el resto del texto con efecto typing
    let fullText = '';
    linesElements.forEach(el => {
        fullText += el.textContent + '\n';
    });
    
    // Si hay texto para tipear
    if (fullText.trim()) {
        // Ocultar el texto inicialmente
        linesElements.forEach(el => {
            el.textContent = '';
            el.style.opacity = '1';
        });
        
        let textIndex = 0;
        const textChars = fullText.split('');
        let currentLineIndex = 0;
        
        function typeLetter() {
            if (textIndex >= textChars.length) {
                // Terminar typing - mostrar firma
                setTimeout(showSignature, 500);
                return;
            }
            
            // Encontrar la línea actual
            const char = textChars[textIndex];
            
            if (char === '\n') {
                // Saltar línea
                currentLineIndex++;
                textIndex++;
                setTimeout(typeLetter, 200);
                return;
            }
            
            // Agregar carácter a la línea actual
            if (linesElements[currentLineIndex]) {
                linesElements[currentLineIndex].textContent += char;
            }
            
            textIndex++;
            const delay = char === ' ' ? 30 : 40;
            setTimeout(typeLetter, delay);
        }
        
        // Iniciar typing después de que aparezca el nombre
        setTimeout(typeLetter, 1000);
    } else {
        // Si no hay texto, mostrar firma directamente
        setTimeout(showSignature, 500);
    }
}

// === MOSTRAR FIRMA ===
function showSignature() {
    let firma = getURLParam('firma');
    if (firma) {
        firma = decodeURIComponent(firma);
    } else {
        firma = CONFIG.signature;
    }
    
    const signatureEl = document.getElementById('letter-signature');
    if (signatureEl) {
        signatureEl.textContent = firma;
        setTimeout(() => {
            signatureEl.classList.add('visible');
        }, 100);
    }
}

// === CARGAR COLLAGE DE FOTOS ===
function loadCollage() {
    const grid = document.getElementById('collage-grid');
    if (!grid) return;
    
    // Limpiar grid
    grid.innerHTML = '';
    
    // Obtener imágenes (permitir personalización por URL)
    let images = CONFIG.collageImages;
    const photosParam = getURLParam('fotos');
    if (photosParam) {
        try {
            const urls = decodeURIComponent(photosParam).split(',');
            images = urls.map((url, index) => ({
                url: url.trim(),
                alt: `Foto ${index + 1}`
            }));
        } catch (e) {
            console.log('Usando imágenes por defecto');
        }
    }
    
    // Crear elementos de grid
    images.slice(0, 5).forEach((imgData, index) => {
        const item = document.createElement('div');
        item.className = 'grid-item';
        
        const img = document.createElement('img');
        img.src = imgData.url;
        img.alt = imgData.alt || `Momento ${index + 1}`;
        img.loading = 'lazy';
        
        // Si la imagen falla, mostrar placeholder
        img.onerror = function() {
            this.style.display = 'none';
            item.style.background = 'linear-gradient(135deg, #f5f0eb, #e8e0d8)';
            item.innerHTML = `
                <div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:2rem;color:#ccc;">
                    💕
                </div>
            `;
        };
        
        const heart = document.createElement('span');
        heart.className = 'heart-overlay';
        heart.textContent = '❤️';
        
        item.appendChild(img);
        item.appendChild(heart);
        grid.appendChild(item);
    });
}

// === ELEMENTOS FLOTANTES ===
function startFloatingObjects() {
    const container = document.getElementById('floating-objects');
    if (!container) return;
    
    const allImages = [];
    CONFIG.floatingImages.forEach(group => {
        for (let i = 0; i < group.count; i++) {
            allImages.push({
                url: group.url,
                size: group.size || '28px'
            });
        }
    });
    
    let index = 0;
    
    function spawn() {
        if (allImages.length === 0) return;
        
        const imageData = allImages[index % allImages.length];
        const el = document.createElement('img');
        el.src = imageData.url;
        el.className = 'floating-petal';
        el.style.width = imageData.size;
        el.style.height = 'auto';
        el.style.position = 'absolute';
        el.style.left = `${Math.random() * 90 + 2}%`;
        el.style.top = `${100 + Math.random() * 10}%`;
        el.style.opacity = '0.6';
        el.style.pointerEvents = 'none';
        el.style.filter = 'drop-shadow(0 2px 6px rgba(0,0,0,0.08))';
        container.appendChild(el);
        
        const duration = CONFIG.animation.floatDuration + Math.random() * 4000;
        const drift = (Math.random() - 0.5) * 100;
        const rotation = Math.random() * 720 - 360;
        const scale = 0.7 + Math.random() * 0.6;
        
        setTimeout(() => {
            el.style.transition = `all ${duration}ms linear`;
            el.style.transform = `translate(${drift}px, -110vh) scale(${scale}) rotate(${rotation}deg)`;
            el.style.opacity = '0.1';
        }, 50);
        
        setTimeout(() => {
            if (el.parentNode) el.parentNode.removeChild(el);
        }, duration + 2000);
        
        index++;
        
        const delay = CONFIG.animation.delayBetween + Math.random() * 300;
        setTimeout(spawn, delay);
    }
    
    spawn();
}

// === MÚSICA ===
function setupMusic() {
    const audio = document.getElementById('bg-music');
    if (!audio) return;
    
    audio.volume = CONFIG.music.volume;
    audio.loop = true;
    
    const btn = document.getElementById('music-btn');
    if (!btn) return;
    
    let isPlaying = false;
    
    function playMusic() {
        return audio.play().then(() => {
            isPlaying = true;
            btn.textContent = '🔊';
            return true;
        }).catch(() => {
            isPlaying = false;
            btn.textContent = '🔈';
            return false;
        });
    }
    
    function toggleMusic() {
        if (isPlaying) {
            audio.pause();
            isPlaying = false;
            btn.textContent = '🔈';
        } else {
            playMusic();
        }
    }
    
    // Intentar reproducción automática
    setTimeout(() => {
        playMusic();
    }, 500);
    
    // Al hacer clic en cualquier parte, asegurar reproducción
    document.addEventListener('click', function ensurePlay() {
        if (!isPlaying && audio.paused) {
            playMusic();
        }
    }, { once: true });
    
    // Control del botón
    btn.addEventListener('click', toggleMusic);
    btn.addEventListener('touchstart', function(e) {
        e.preventDefault();
        toggleMusic();
    }, { passive: false });
}

// === INICIALIZACIÓN ===
document.addEventListener('DOMContentLoaded', () => {
    // Configurar fondo
    document.body.style.background = CONFIG.colors.background;
    
    // Cargar carta
    loadLetter();
    
    // Cargar collage
    loadCollage();
    
    // Iniciar elementos flotantes
    setTimeout(startFloatingObjects, 300);
    
    // Configurar música
    setupMusic();
    
    // Mostrar fecha en la portada
    const dateElements = document.querySelectorAll('.date-decoration span');
    if (dateElements.length >= 3) {
        const start = new Date(CONFIG.dateStart);
        const end = new Date(CONFIG.dateEnd);
        const options = { day: 'numeric', month: 'long', year: 'numeric' };
        dateElements[1].textContent = 
            `${start.toLocaleDateString('es-ES', options)} - ${end.toLocaleDateString('es-ES', options)}`;
    }
});

// === EXPONER FUNCIONES GLOBALES PARA EL HTML ===
window.openPanel = openPanel;
