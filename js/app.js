// js/app.js

const INITIAL_DATA = {
    perfil: {
        nombre: "ISAI EMILIANO DAZA CHAUPIS",
        role: "Ingeniería de Sistemas - UNHEVAL",
        bio: "Especialista en administración de servidores y despliegue de microservicios con Docker. Enfocado en la gestión de calidad bajo criterios ICACIT..."
    },
    academicos: [
        { id: 1, title: "Acreditación ICACIT - UNHEVAL", body: "Liderazgo técnico en la auditoría de evidencias docentes para la acreditación internacional de la Escuela Profesional de Ingeniería de Sistemas." },
        { id: 2, title: "Investigación LAN/WAN", body: "Diseño de topologías de red robustas para entornos institucionales, aplicando segmentación VLAN y protocolos de seguridad perimetral." }
    ],
    proyectos: [
        { id: 1, title: "Plataforma Web FIISSMEC", body: "Desarrollo Full-Stack utilizando TALL Stack (Tailwind, Alpine, Laravel, Livewire) para la gestión académica institucional." }
    ],
    certificados: []
};

let state = JSON.parse(localStorage.getItem('isai_master_db_v2')) || INITIAL_DATA;
let currentTab = 'academicos';
let adminMode = false;

// Inicialización
function initApp() {
    renderProfileSection();
    switchTab('academicos');
}

function renderProfileSection() {
    // Sincronizar Vista
    document.getElementById('disp-name').innerText = state.perfil.nombre;
    document.getElementById('disp-role').innerText = state.perfil.role;
    document.getElementById('disp-bio').innerText = state.perfil.bio;
    
    // Sincronizar Editor
    document.getElementById('in-name').value = state.perfil.nombre;
    document.getElementById('in-role').value = state.perfil.role;
    document.getElementById('in-bio').value = state.perfil.bio;
}

function switchTab(tabId) {
    currentTab = tabId;
    
    // UI de Botones
    ['academicos', 'proyectos', 'certificaciones'].forEach(id => {
        const btn = document.getElementById('tab-' + id);
        btn.className = id === tabId ? 
            btn.className.replace('tab-inactive', '') + ' tab-active' : 
            btn.className.replace('tab-active', '') + ' tab-inactive';
    });

    // Control de Formularios
    document.getElementById('form-file-data').classList.toggle('hidden', tabId !== 'certificaciones');
    
    renderMainContent();
}

function renderMainContent() {
    const target = document.getElementById('render-target');
    target.innerHTML = '';
    
    const items = state[currentTab === 'certificaciones' ? 'certificados' : currentTab];

    if(currentTab === 'certificaciones') {
        items.forEach(c => {
            target.innerHTML += `
                <div class="premium-cert-row animate-up" onclick="openViewer('${c.img}', '${c.title}')">
                    <img src="${c.img}">
                    <div class="p-6 bg-slate-900/80 flex justify-between items-center">
                        <div>
                            <p class="text-[9px] font-black text-sky-500 tracking-[0.3em] mb-1">CERTIFICADO OFICIAL</p>
                            <h4 class="text-white font-bold text-sm uppercase">${c.title}</h4>
                        </div>
                        ${adminMode ? `<button onclick="event.stopPropagation(); deleteEntry('certificados', ${c.id})" class="text-rose-500 hover:scale-110 transition"><i class="fa-solid fa-trash-can"></i></button>` : ''}
                    </div>
                </div>`;
        });
    } else {
        items.forEach(i => {
            target.innerHTML += `
                <div class="glass-card rounded-[2rem] p-8 border border-white/5 relative group animate-up">
                    <h4 class="text-sky-400 font-black text-xs tracking-widest uppercase mb-3">${i.title}</h4>
                    <p class="text-sm text-slate-300 leading-relaxed text-justify">${i.body}</p>
                    ${adminMode ? `<button onclick="deleteEntry('${currentTab}', ${i.id})" class="absolute top-8 right-8 text-rose-500"><i class="fa-solid fa-trash-can"></i></button>` : ''}
                </div>`;
        });
    }
}

function toggleAdmin() {
    adminMode = !adminMode;
    document.getElementById('admin-panel').classList.toggle('hidden');
    document.getElementById('edit-profile').classList.toggle('hidden');
    document.getElementById('view-profile').classList.toggle('hidden');
    
    const btn = document.getElementById('btn-admin');
    btn.innerHTML = adminMode ? 'CERRAR PANEL' : 'MODO ADMINISTRADOR';
    btn.classList.toggle('from-rose-600');
    
    renderMainContent();
}

function saveProfileData() {
    state.perfil.nombre = document.getElementById('in-name').value;
    state.perfil.role = document.getElementById('in-role').value;
    state.perfil.bio = document.getElementById('in-bio').value;
    sync(); renderProfileSection();
    Swal.fire({ title: 'NÚCLEO ACTUALIZADO', icon: 'success', background: '#020617', color: '#fff' });
}

function submitNewEntry() {
    const t = document.getElementById('data-title').value;
    const d = document.getElementById('data-desc').value;
    
    if(currentTab === 'certificaciones') {
        const file = document.getElementById('data-file').files[0];
        const reader = new FileReader();
        reader.onloadend = () => {
            state.certificados.push({ id: Date.now(), title: t, img: reader.result });
            sync(); renderMainContent();
        };
        reader.readAsDataURL(file);
    } else {
        state[currentTab].push({ id: Date.now(), title: t, body: d });
        sync(); renderMainContent();
    }
}

function deleteEntry(cat, id) {
    state[cat] = state[cat].filter(x => x.id !== id);
    sync(); renderMainContent();
}

function resetSystemData() {
    state = JSON.parse(JSON.stringify(INITIAL_DATA));
    sync(); location.reload();
}

function sync() { localStorage.setItem('isai_master_db_v2', JSON.stringify(state)); }

initApp();

// Lógica de Monitoreo de Servidor (Simulación Técnica)
let seconds = 0;
function updateServerMetrics() {
    // Simular fluctuación de CPU (1-15%)
    const cpu = Math.floor(Math.random() * 14) + 1;
    document.getElementById('cpu-load').innerText = `${cpu}%`;
    document.getElementById('cpu-bar').style.width = `${cpu}%`;

    // Simular RAM constante con pequeña variación
    const ram = Math.floor(Math.random() * 3) + 12;
    document.getElementById('ram-load').innerText = `${ram}%`;
    document.getElementById('ram-bar').style.width = `${ram}%`;

    // Contador de Uptime
    seconds++;
    const hrs = String(Math.floor(seconds / 3600)).padStart(2, '0');
    const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
    const secs = String(seconds % 60).padStart(2, '0');
    document.getElementById('server-uptime').innerText = `${hrs}:${mins}:${secs}`;
}

setInterval(updateServerMetrics, 1000);