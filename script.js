// --- MOTOR 3D ---
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('bg-3d'), alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);

// Partículas Luxuosas
const particlesGeo = new THREE.BufferGeometry();
const count = 4000;
const posArray = new Float32Array(count * 3);
for(let i=0; i < count * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 20;
}
particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
const material = new THREE.PointsMaterial({ size: 0.008, color: 0xd4af37, transparent: true, opacity: 0.6 });
const points = new THREE.Points(particlesGeo, material);
scene.add(points);
camera.position.z = 5;

function animate() {
    requestAnimationFrame(animate);
    points.rotation.y += 0.0005;
    points.rotation.x += 0.0003;
    renderer.render(scene, camera);
}
animate();

// --- DATABASE DE VEÍCULOS ---
const CARROS = [
    { id: 1, nome: "PORSCHE 911 GT3 RS", preco: "R$ 1.950.000", img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800" },
    { id: 2, nome: "LAMBORGHINI REVUELTO", preco: "R$ 6.800.000", img: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800" },
    { id: 3, nome: "FERRARI SF90 STRADALE", preco: "R$ 5.400.000", img: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=800" },
    { id: 4, nome: "McLAREN 750S SPIDER", preco: "R$ 3.200.000", img: "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=800" },
    { id: 5, nome: "ROLLS-ROYCE SPECTRE", preco: "R$ 6.100.000", img: "https://images.unsplash.com/photo-1631215333159-8664684b069d?w=800" },
    { id: 6, nome: "ASTON MARTIN VALKYRIE", preco: "R$ 18.000.000", img: "https://images.unsplash.com/photo-1603584173870-7f37fe4eac4f?w=800" }
];

// Injeção dos Carros no HTML
const carList = document.getElementById('car-list');
CARROS.forEach(car => {
    carList.innerHTML += `
        <div class="car-card" onclick="openCheckout(${car.id})">
            <img src="${car.img}" alt="${car.nome}">
            <div class="car-info">
                <p style="font-size: 0.7rem; color: #666; letter-spacing: 2px;">DISPONIBILIDADE IMEDIATA</p>
                <h3>${car.nome}</h3>
                <p class="price">${car.preco}</p>
                <button class="btn-vip" style="width:100%; margin-top:20px;">RESERVAR AGORA</button>
            </div>
        </div>
    `;
});

// --- FUNÇÕES DE INTERAÇÃO ---
function openCheckout(id) {
    const car = CARROS.find(c => c.id === id);
    document.getElementById('selected-car-name').innerText = car.nome;
    document.getElementById('modal-img-preview').style.backgroundImage = `url(${car.img})`;
    document.getElementById('checkout-modal').style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Trava scroll
}

function closeModal() {
    document.getElementById('checkout-modal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

function scrollToId(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Fechar modal ao clicar fora
window.onclick = function(event) {
    const modal = document.getElementById('checkout-modal');
    if (event.target == modal) closeModal();
}

// Ajuste de Janela 3D
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});