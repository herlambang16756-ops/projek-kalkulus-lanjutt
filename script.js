// Data dan konfigurasi
const departemenData = [
    { nama: "Dinas Pendidikan", listrik: 12000000, air: 2500000, kebersihan: 3000000, snack: 1500000, transport: 4000000, atk: 2000000 },
    { nama: "Dinas Kesehatan", listrik: 18000000, air: 3000000, kebersihan: 4500000, snack: 2000000, transport: 5000000, atk: 2500000 },
    { nama: "Dinas PUPR", listrik: 15000000, air: 2800000, kebersihan: 3500000, snack: 1800000, transport: 4500000, atk: 2200000 },
    { nama: "Kesekretariatan Daerah", listrik: 25000000, air: 5000000, kebersihan: 6000000, snack: 3000000, transport: 7000000, atk: 3500000 },
    { nama: "Dinas Sosial", listrik: 10000000, air: 2000000, kebersihan: 2500000, snack: 1200000, transport: 3000000, atk: 1500000 }
];

const efisiensi = { listrik: 0.70, air: 0.80, kebersihan: 0.90, snack: 0.95, transport: 0.85, atk: 0.75 };

let chartInstance = null;

// Helper functions
function formatRp(angka) {
    return new Intl.NumberFormat('id-ID', { 
        style: 'currency', 
        currency: 'IDR', 
        minimumFractionDigits: 0, 
        maximumFractionDigits: 0 
    }).format(angka);
}

function totalAwal(d) { 
    return d.listrik + d.air + d.kebersihan + d.snack + d.transport + d.atk; 
}

function totalHemat(d) { 
    return (d.listrik * efisiensi.listrik) + 
           (d.air * efisiensi.air) + 
           (d.kebersihan * efisiensi.kebersihan) + 
           (d.snack * efisiensi.snack) + 
           (d.transport * efisiensi.transport) + 
           (d.atk * efisiensi.atk); 
}

function realisasi(d) { 
    return totalAwal(d) - totalHemat(d); 
}

// Create particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        const size = Math.random() * 5 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 3 + 's';
        particle.style.animationDuration = Math.random() * 2 + 2 + 's';
        particlesContainer.appendChild(particle);
    }
}

// Loading animation
function startLoading() {
    let progress = 0;
    const loadingBar = document.getElementById('loadingBar');
    const loadingPercent = document.getElementById('loadingPercent');
    const loadingText = document.getElementById('loadingText');
    const loadingScreen = document.getElementById('loadingScreen');
    const mainContent = document.getElementById('mainContent');
    
    const loadingMessages = [
        'Mempersiapkan Data...',
        'Menghitung Efisiensi...',
        'Menganalisis Anggaran...',
        'Memuat Dashboard...',
        'Hampir Selesai...'
    ];
    
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            
            loadingText.textContent = 'Selesai! Mengarahkan ke Dashboard...';
            
            setTimeout(() => {
                loadingScreen.classList.add('fade-out');
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                    mainContent.style.display = 'block';
                    initializeDashboard();
                }, 500);
            }, 500);
        }
        
        loadingBar.style.width = progress + '%';
        loadingPercent.textContent = Math.floor(progress) + '%';
        
        const messageIndex = Math.floor(progress / 20);
        if (messageIndex < loadingMessages.length) {
            loadingText.textContent = loadingMessages[messageIndex];
        }
    }, 150);
}

// Render functions
function renderSummary() {
    let totalAwalAll = 0, totalHematAll = 0;
    
    for (let i = 0; i < departemenData.length; i++) {
        totalAwalAll += totalAwal(departemenData[i]);
        totalHematAll += totalHemat(departemenData[i]);
    }
    
    const totalRealisasiAll = totalAwalAll - totalHematAll;
    const persenEfisiensi = (totalHematAll / totalAwalAll) * 100;
    
    document.getElementById('summaryCards').innerHTML = `
        <div class="card" style="animation-delay: 0.1s">
            <div class="card-icon"><i class="fas fa-coins" style="color:#60a5fa"></i></div>
            <div class="card-title">Total Anggaran Awal</div>
            <div class="card-value">${formatRp(totalAwalAll)}</div>
            <span class="card-badge badge-blue">Baseline</span>
        </div>
        <div class="card" style="animation-delay: 0.2s">
            <div class="card-icon"><i class="fas fa-sack-dollar" style="color:#4ade80"></i></div>
            <div class="card-title">Total Penghematan</div>
            <div class="card-value">${formatRp(totalHematAll)}</div>
            <span class="card-badge badge-green">Efisiensi WFH</span>
        </div>
        <div class="card" style="animation-delay: 0.3s">
            <div class="card-icon"><i class="fas fa-chart-simple" style="color:#fbbf24"></i></div>
            <div class="card-title">Realisasi Anggaran</div>
            <div class="card-value">${formatRp(totalRealisasiAll)}</div>
            <span class="card-badge badge-orange">Setelah Efisiensi</span>
        </div>
        <div class="card" style="animation-delay: 0.4s">
            <div class="card-icon"><i class="fas fa-gauge-high" style="color:#f87171"></i></div>
            <div class="card-title">Persen Efisiensi</div>
            <div class="card-value">${persenEfisiensi.toFixed(2)}%</div>
            <span class="card-badge badge-red">Signifikan</span>
        </div>
    `;
}

function renderTable() {
    let html = '';
    
    for (let i = 0; i < departemenData.length; i++) {
        const d = departemenData[i];
        const awal = totalAwal(d);
        const hemat = totalHemat(d);
        const real = realisasi(d);
        const persen = (hemat / awal) * 100;
        
        html += `
            <tr style="animation: slideInUp 0.3s ease ${i * 0.05}s both">
                <td><i class="fas fa-building" style="color:#a78bfa; margin-right:8px;"></i><strong>${d.nama}</strong></td>
                <td class="text-right">${formatRp(awal)}</td>
                <td class="text-right" style="color:#4ade80;">${formatRp(hemat)}</td>
                <td class="text-right">${formatRp(real)}</td>
                <td class="text-right"><span class="efisiensi-badge">${persen.toFixed(1)}%</span></td>
            </tr>
        `;
    }
    
    document.getElementById('tableBody').innerHTML = html;
}

function renderChartTable() {
    let html = '';
    
    for (let i = 0; i < departemenData.length; i++) {
        const d = departemenData[i];
        const awal = totalAwal(d);
        const real = realisasi(d);
        const selisih = awal - real;
        const persenEf = (selisih / awal) * 100;
        
        html += `
            <tr>
                <td><i class="fas fa-building" style="color:#a78bfa; margin-right:8px;"></i><strong>${d.nama}</strong></td>
                <td class="text-right">${formatRp(awal)}</td>
                <td class="text-right">${formatRp(real)}</td>
                <td class="text-right"><span class="selisih-positive">${formatRp(selisih)}</span></td>
                <td class="text-right"><span class="efisiensi-badge">${persenEf.toFixed(1)}%</span></td>
            </tr>
        `;
    }
    
    const chartTableBody = document.getElementById('chartTableBody');
    if (chartTableBody) {
        chartTableBody.innerHTML = html;
    }
}

function renderChart() {
    const canvas = document.getElementById('efisiensiChart');
    if (!canvas) return;
    
    if (chartInstance) {
        chartInstance.destroy();
        chartInstance = null;
    }

    const labels = [];
    const awalData = [];
    const realData = [];
    
    for (let i = 0; i < departemenData.length; i++) {
        const d = departemenData[i];
        labels.push(d.nama);
        awalData.push(totalAwal(d));
        realData.push(realisasi(d));
    }

    const ctx = canvas.getContext('2d');
    chartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                { 
                    label: 'Anggaran Awal', 
                    data: awalData, 
                    backgroundColor: 'rgba(54, 162, 235, 0.8)', 
                    borderColor: 'rgba(54, 162, 235, 1)', 
                    borderWidth: 1, 
                    borderRadius: 6, 
                    barPercentage: 0.65, 
                    categoryPercentage: 0.8 
                },
                { 
                    label: 'Realisasi (Setelah WFH)', 
                    data: realData, 
                    backgroundColor: 'rgba(75, 192, 192, 0.8)', 
                    borderColor: 'rgba(75, 192, 192, 1)', 
                    borderWidth: 1, 
                    borderRadius: 6, 
                    barPercentage: 0.65, 
                    categoryPercentage: 0.8 
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { 
                    position: 'top', 
                    labels: { 
                        color: 'white', 
                        font: { size: 11, weight: 'bold' }, 
                        usePointStyle: true, 
                        boxWidth: 10 
                    } 
                },
                tooltip: { 
                    callbacks: { 
                        label: function(ctx) { 
                            return ctx.dataset.label + ': ' + formatRp(ctx.raw); 
                        } 
                    }, 
                    backgroundColor: 'rgba(0,0,0,0.85)', 
                    titleColor: 'white', 
                    bodyColor: '#ddd', 
                    padding: 8, 
                    cornerRadius: 8 
                }
            },
            scales: {
                y: { 
                    beginAtZero: true, 
                    max: 55000000, 
                    grid: { color: 'rgba(255,255,255,0.1)' }, 
                    ticks: { 
                        color: 'white', 
                        stepSize: 10000000, 
                        callback: function(val) { return formatRp(val); }, 
                        font: { size: 10 } 
                    }, 
                    title: { 
                        display: true, 
                        text: 'Jumlah (Rupiah)', 
                        color: 'rgba(255,255,255,0.7)', 
                        font: { size: 11, weight: 'bold' } 
                    } 
                },
                x: { 
                    grid: { display: false }, 
                    ticks: { 
                        color: 'white', 
                        font: { size: 11, weight: 'bold' }, 
                        maxRotation: 0,
                        minRotation: 0,
                        autoSkip: false
                    }, 
                    title: { 
                        display: true, 
                        text: 'Departemen', 
                        color: 'rgba(255,255,255,0.7)', 
                        font: { size: 11, weight: 'bold' } 
                    } 
                }
            },
            layout: { 
                padding: { 
                    top: 10, 
                    bottom: 30, 
                    left: 10, 
                    right: 10 
                } 
            }
        }
    });
}

function renderDetail() {
    const komponenDetail = [
        { key: 'listrik', label: 'Listrik', persen: 70, icon: 'fa-bolt', color: '#f59e0b' },
        { key: 'air', label: 'Air', persen: 80, icon: 'fa-droplet', color: '#3b82f6' },
        { key: 'kebersihan', label: 'Kebersihan', persen: 90, icon: 'fa-broom', color: '#10b981' },
        { key: 'snack', label: 'Snack & Kopi', persen: 95, icon: 'fa-mug-hot', color: '#ec489a' },
        { key: 'transport', label: 'Transport Lokal', persen: 85, icon: 'fa-bus', color: '#8b5cf6' },
        { key: 'atk', label: 'ATK', persen: 75, icon: 'fa-pen-ruler', color: '#06b6d4' }
    ];

    let html = '';
    
    for (let i = 0; i < departemenData.length; i++) {
        const dept = departemenData[i];
        let komponenHtml = '';
        
        for (let j = 0; j < komponenDetail.length; j++) {
            const k = komponenDetail[j];
            const nilai = dept[k.key];
            const hematNilai = nilai * (k.persen / 100);
            
            komponenHtml += `
                <div class="komponen-item">
                    <div class="komponen-label">
                        <i class="fas ${k.icon}" style="color:${k.color}"></i> ${k.label}
                    </div>
                    <div class="nilai-awal">${formatRp(nilai)}</div>
                    <div class="hemat-detail">→ Hemat ${k.persen}%: ${formatRp(hematNilai)}</div>
                </div>
            `;
        }
        
        const awal = totalAwal(dept);
        const hemat = totalHemat(dept);
        const real = realisasi(dept);
        const persenEf = (hemat / awal) * 100;
        
        html += `
            <div class="dept-card" style="animation-delay: ${i * 0.1}s">
                <div class="dept-header">
                    <h4><i class="fas fa-landmark"></i> ${dept.nama}</h4>
                </div>
                <div class="komponen-list">
                    ${komponenHtml}
                </div>
                <div class="total-section">
                    <div class="total-item">
                        <span class="total-label">TOTAL ANGGARAN</span>
                        <span class="total-value">${formatRp(awal)}</span>
                        <span class="hemat-value">Hemat: ${formatRp(hemat)}</span>
                    </div>
                    <div class="total-item">
                        <span class="total-label">REALISASI AKHIR</span>
                        <span class="realisasi-value">${formatRp(real)}</span>
                        <span class="efisiensi-value">Efisiensi ${persenEf.toFixed(1)}%</span>
                    </div>
                </div>
            </div>
        `;
    }
    
    document.getElementById('detailContainer').innerHTML = html;
}

function initTabs() {
    const tabs = document.querySelectorAll('.tab-btn');
    
    for (let i = 0; i < tabs.length; i++) {
        tabs[i].addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            for (let j = 0; j < tabs.length; j++) { 
                tabs[j].classList.remove('active'); 
            }
            
            this.classList.add('active');
            
            const contents = document.querySelectorAll('.tab-content');
            for (let j = 0; j < contents.length; j++) { 
                contents[j].classList.remove('active'); 
            }
            
            document.getElementById(tabId).classList.add('active');
            
            if (tabId === 'chart' && chartInstance) { 
                setTimeout(function() { 
                    chartInstance.resize(); 
                }, 100); 
            }
        });
    }
}

function initializeDashboard() {
    renderSummary();
    renderTable();
    renderChartTable();
    renderDetail();
    initTabs();
    setTimeout(function() { 
        renderChart(); 
    }, 200);
}

// Window resize handler
window.addEventListener('resize', function() { 
    if (chartInstance) { 
        setTimeout(function() { 
            chartInstance.resize(); 
        }, 100); 
    } 
});

// Start the application
document.addEventListener('DOMContentLoaded', function() {
    createParticles();
    startLoading();
});