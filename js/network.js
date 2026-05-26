// js/network.js

const canvas = document.getElementById('network-canvas');
const ctx = canvas.getContext('2d');
let width, height, particles = [];
const mouse = { x: null, y: null };

// Ajusta el tamaño del canvas a la pantalla
function resize() { 
    width = canvas.width = window.innerWidth; 
    height = canvas.height = window.innerHeight; 
}
window.addEventListener('resize', resize); 
resize();

// Detecta la posición del ratón
window.addEventListener('mousemove', (e) => { 
    mouse.x = e.clientX; 
    mouse.y = e.clientY; 
});
window.addEventListener('mouseout', () => { 
    mouse.x = null; 
    mouse.y = null; 
});

// Clase para crear cada nodo/partícula
class Particle {
    constructor() {
        this.x = Math.random() * width; 
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.4; 
        this.vy = (Math.random() - 0.5) * 0.4;
        this.size = Math.random() * 2 + 0.5;
        // Colores aleatorios entre Cyan y el Índigo (para que haga match con el diseño)
        this.color = Math.random() > 0.5 ? 'rgba(14, 165, 233, ' : 'rgba(99, 102, 241, '; 
    }
    
    update() {
        this.x += this.vx; 
        this.y += this.vy;
        
        // Rebote en los bordes de la pantalla
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
        
        // Interacción con el ratón (atracción magnética)
        if (mouse.x != null) {
            let dx = mouse.x - this.x; 
            let dy = mouse.y - this.y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < 200) {
                const force = (200 - distance) / 200;
                this.x -= (dx / distance) * force * 1.5; 
                this.y -= (dy / distance) * force * 1.5;
            }
        }
    }
    
    draw() {
        ctx.beginPath(); 
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color + '0.6)'; 
        ctx.fill();
    }
}

// Inicializa las partículas
function init() { 
    particles = []; 
    // Cantidad de nodos renderizados en pantalla
    for (let i = 0; i < 120; i++) {
        particles.push(new Particle()); 
    }
}

// Bucle de animación principal
function animate() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
        particles[i].update(); 
        particles[i].draw();
        
        // Conectar partículas cercanas con líneas
        for (let j = i; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x; 
            const dy = particles[i].y - particles[j].y;
            const d = Math.sqrt(dx * dx + dy * dy);
            
            if (d < 120) {
                ctx.beginPath();
                ctx.strokeStyle = 'rgba(6, 182, 212,' + (1 - d / 120) * 0.15 + ')';
                ctx.lineWidth = 0.5; 
                ctx.moveTo(particles[i].x, particles[i].y); 
                ctx.lineTo(particles[j].x, particles[j].y); 
                ctx.stroke();
            }
        }
    }
    requestAnimationFrame(animate);
}

// Ejecutar el script al cargar
init(); 
animate();