const output = document.getElementById('output');
const inputZone = document.getElementById('input-zone');
const networkZone = document.getElementById('network-zone');
const usbZone = document.getElementById('usb-zone');

// Velocidad de escritura
const typeSpeed = 5; 

function typeText(text, type = 'log-info') {
    return new Promise(resolve => {
        const p = document.createElement('p');
        p.className = type;
        output.appendChild(p);
        let i = 0;
        const interval = setInterval(() => {
            p.textContent += text.charAt(i);
            output.scrollTop = output.scrollHeight;
            i++;
            if (i >= text.length) { clearInterval(interval); resolve(); }
        }, typeSpeed);
    });
}

function wait(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }

// Animación de una barra específica
function animateBar(elementId, duration) {
    return new Promise(resolve => {
        const bar = document.getElementById(elementId);
        let width = 0;
        const interval = setInterval(() => {
            width += Math.random() * 2; // Carga irregular (más realista)
            if (width >= 100) {
                width = 100;
                bar.style.width = width + '%';
                bar.style.backgroundColor = '#00ff00'; // Verde al terminar
                clearInterval(interval);
                resolve();
            } else {
                bar.style.width = width + '%';
            }
        }, duration / 50);
    });
}

// INICIO AUTOMÁTICO
window.onload = async () => {
    await typeText("BOOTING GHOST_PROTOCOL...", 'log-sys');
    await wait(200);
    await typeText("LOADING: EXPLOIT_DB... [OK]", 'log-info');
    await typeText("LOADING: GSM_SNIFFER... [OK]", 'log-info');
    await typeText("SYSTEM READY.", 'log-sys');
    inputZone.classList.remove('hidden');
};

// BOTÓN 1: INICIAR HACKEO
async function startHack() {
    const imei1 = document.getElementById('imei1').value;
    const imei2 = document.getElementById('imei2').value;

    if (imei1.length < 5 || imei2.length < 5) {
        await typeText("ERROR: INVALID TARGET DATA.", 'log-err'); return;
    }

    inputZone.classList.add('hidden');
    
    await typeText(`TARGET LOCKED: IMEI1 [${imei1}]`, 'log-sys');
    await typeText(`TARGET LOCKED: IMEI2 [${imei2}]`, 'log-sys');
    await wait(500);

    // --- AQUÍ EMPIEZA LA ACCIÓN DE LAS REDES ---
    await typeText("INITIALIZING MULTI-THREAD NETWORK ATTACK...", 'log-sys');
    networkZone.classList.remove('hidden');

    // Lanzamos las 4 barras casi al mismo tiempo pero con duraciones distintas
    const p1 = animateBar('bar-claro', 2500);     // Claro tarda 2.5s
    const p2 = animateBar('bar-movistar', 3500);  // Movistar tarda 3.5s
    const p3 = animateBar('bar-entel', 3000);     // Entel tarda 3s
    const p4 = animateBar('bar-tele', 4500);      // Telefonica tarda 4.5s

    // Esperamos a que terminen todas
    await Promise.all([p1, p2, p3, p4]);
    
    await wait(500);
    await typeText("ALL NETWORKS BREACHED.", 'log-sys');
    await typeText("DOWNLOADING SUBSCRIBER DATA...", 'log-info');
    
    // Matriz de datos falsos rápida
    for(let i=0; i<8; i++) {
        let hex = Math.random().toString(16).substr(2, 40).toUpperCase();
        await typeText(`DUMP: ${hex}`, 'log-info');
        await wait(20);
    }

    await wait(1000);
    networkZone.classList.add('hidden'); // Ocultamos las barras
    
    await typeText("CRITICAL ALERT: HARDWARE MISMATCH DETECTED", 'log-err');
    await typeText("IMEI IS HARD-CODED IN E-FUSE CHIP.", 'log-err');
    await wait(1000);
    
    usbZone.classList.remove('hidden');
}

// BOTÓN 2: CONEXIÓN USB
async function usbConnected() {
    usbZone.classList.add('hidden');
    
    await typeText("USB DEVICE DETECTED: UNKNOWN ANDROID DEVICE", 'log-sys');
    await typeText("ATTEMPTING ROOT ACCESS...", 'log-info');
    await wait(2000);
    
    await typeText("ROOT ACCESS: GRANTED.", 'log-info');
    await typeText("OVERWRITING NVRAM...", 'log-info');
    await wait(2000);
    
    await typeText("FATAL ERROR: WRITE PROTECTION ENABLED.", 'log-err');
    await typeText("CANNOT MODIFY IMEI VIA SOFTWARE.", 'log-err');
    
    // REPORTE FINAL
    const report = document.createElement('div');
    report.style.border = "2px solid red";
    report.style.padding = "20px";
    report.style.marginTop = "20px";
    report.style.color = "white";
    report.style.backgroundColor = "#220000";
    report.innerHTML = `
        <h2 style="color:red; text-align:center;">SYSTEM FAILURE REPORT</h2>
        <p>>> SOFTWARE UNLOCK: <strong>IMPOSSIBLE</strong></p>
        <p>>> HARDWARE LOCK STATUS: <strong>ACTIVE</strong></p>
        <hr style="border-color:red">
        <p>REQUIRED ACTIONS:</p>
        <p>1. REMOVE UFS MEMORY CHIP (HARDWARE).</p>
        <p>2. REPLACE CPU BASEBAND.</p>
    `;
    output.appendChild(report);
    output.scrollTop = output.scrollHeight;
}