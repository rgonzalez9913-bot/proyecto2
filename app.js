// Initialize Icons
lucide.createIcons();

// Live Data Structure
let mockData = [
    {
        garita: "San Ysidro",
        tipo_cruce: "Ready Lane",
        tiempo_final_calculado: 150,
        referencia_actualizada: "Hospital General",
        tendencia: "Subiendo",
        fuente: "Facebook (COMO ESTA LA LINEA EN TIJUANA)",
        mensaje_resumen: "Cruce muy lento, fila llegando casi al hospital",
        es_reporte_valido: true
    },
    {
        garita: "San Ysidro",
        tipo_cruce: "General",
        tiempo_final_calculado: 180,
        referencia_actualizada: "Palacio Municipal",
        tendencia: "Estable",
        fuente: "Reporte CBP Oficial",
        mensaje_resumen: "Línea por todo el palacio municipal, consistente",
        es_reporte_valido: true
    },
    {
        garita: "Otay",
        tipo_cruce: "Ready Lane",
        tiempo_final_calculado: 90,
        referencia_actualizada: "Parque de la Amistad",
        tendencia: "Bajando",
        fuente: "Comunidad X (Twitter)",
        mensaje_resumen: "La fila empieza a agilizarse levemente",
        es_reporte_valido: true
    },
    {
        garita: "Otay",
        tipo_cruce: "General",
        tiempo_final_calculado: 120,
        referencia_actualizada: "Bellas Artes",
        tendencia: "Subiendo",
        fuente: "Facebook (COMO ESTA LA LINEA EN TIJUANA)",
        mensaje_resumen: "Tráfico pesado y muchos trailers bloqueando",
        es_reporte_valido: true
    },
    {
        garita: "San Ysidro",
        tipo_cruce: "Peatonal",
        tiempo_final_calculado: 45,
        referencia_actualizada: "Debajo del puente",
        tendencia: "Estable",
        fuente: "Reporte Comunitario CBP",
        mensaje_resumen: "Flujo moderado en la línea peatonal",
        es_reporte_valido: true
    },
    {
        garita: "Otay",
        tipo_cruce: "Peatonal",
        tiempo_final_calculado: 60,
        referencia_actualizada: "Farmacia Roma",
        tendencia: "Subiendo",
        fuente: "CBP App",
        mensaje_resumen: "Mucha gente llegando, tiempos aumentando",
        es_reporte_valido: true
    },
    {
        garita: "Tecate",
        tipo_cruce: "General",
        tiempo_final_calculado: 25,
        referencia_actualizada: "DIF",
        tendencia: "Estable",
        fuente: "Grupo Local Tecate",
        mensaje_resumen: "Fila constante pero avanzando a buen ritmo",
        es_reporte_valido: true
    }
];

// Helper Functions
const getStatusColorClass = (minutes) => {
    if (minutes < 40) return 'status-green';
    if (minutes <= 90) return 'status-yellow';
    return 'status-red';
};

const getIconForType = (tipo) => {
    const tipoLower = tipo.toLowerCase();
    if (tipoLower.includes('peatonal') || tipoLower.includes('pie')) return 'footprints';
    if (tipoLower.includes('moto')) return 'bike';
    return 'car';
};

const getTrendIcon = (tendencia) => {
    switch (tendencia) {
        case 'Subiendo': return '<i data-lucide="trending-up" class="trend-icon" style="color: var(--color-danger); width: 18px; height: 18px;"></i>';
        case 'Bajando': return '<i data-lucide="trending-down" class="trend-icon" style="color: var(--color-success); width: 18px; height: 18px;"></i>';
        case 'Estable': return '<i data-lucide="minus" class="trend-icon" style="color: var(--color-warning); width: 18px; height: 18px;"></i>';
        default: return '';
    }
};

// Render Logic
const createCardHTML = (item) => {
    const colorClass = getStatusColorClass(item.tiempo_final_calculado);
    const iconName = getIconForType(item.tipo_cruce);
    const trendHTML = getTrendIcon(item.tendencia);
    const resumenHTML = item.mensaje_resumen ? `<div class="card-notes"><i data-lucide="info"></i> <span>${item.mensaje_resumen}</span></div>` : '';

    return `
        <div class="card ${colorClass}">
            <div class="card-header">
                <div class="card-title">
                    <i data-lucide="${iconName}"></i>
                    ${item.tipo_cruce}
                </div>
                <div style="display: flex; align-items: center; gap: 8px;">
                     ${trendHTML}
                     <div class="status-indicator"></div>
                </div>
            </div>
            
            <div class="card-body">
                <span class="card-time">${item.tiempo_final_calculado}</span>
                <span class="card-time-unit">min</span>
            </div>

            <div class="card-footer">
                <i data-lucide="map-pin"></i>
                <div style="display:flex; flex-direction:column; gap:4px; flex-grow: 1;">
                    <div>Llega a: <strong>${item.referencia_actualizada}</strong></div>
                    <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.8em; color: var(--text-secondary);">
                        <span>Tendencia: ${item.tendencia}</span>
                        <span style="display:flex; align-items:center; gap:3px;"><i data-lucide="database" style="width:12px; height:12px;"></i> ${item.fuente || 'Desconocida'}</span>
                    </div>
                </div>
            </div>
            ${resumenHTML}
        </div>
    `;
};

const renderDashboard = (filter = 'Todos') => {
    const syContainer = document.getElementById('san-ysidro-container');
    const otContainer = document.getElementById('otay-container');
    const tecContainer = document.getElementById('tecate-container');

    // Clear containers
    syContainer.innerHTML = '';
    otContainer.innerHTML = '';
    if (tecContainer) tecContainer.innerHTML = '';

    // Filter Logic - Only Valid Reports
    let displayData = mockData.filter(d => d.es_reporte_valido);

    if (filter === 'Carro') {
        displayData = displayData.filter(d => !d.tipo_cruce.toLowerCase().includes('peatonal') && !d.tipo_cruce.toLowerCase().includes('moto'));
    } else if (filter === 'Peatonal') {
        displayData = displayData.filter(d => d.tipo_cruce.toLowerCase().includes('peatonal'));
    } else if (filter === 'Motos') {
        displayData = displayData.filter(d => d.tipo_cruce.toLowerCase().includes('moto'));
    }

    // Sort into Garitas
    const syData = displayData.filter(d => d.garita === 'San Ysidro');
    const otData = displayData.filter(d => d.garita === 'Otay');
    const tecData = displayData.filter(d => d.garita === 'Tecate');

    const renderColumn = (container, data) => {
        if (!container) return;
        if (data.length === 0) {
            container.innerHTML = '<p style="color: var(--text-secondary); font-size: 0.9em;">No hay datos para este filtro.</p>';
        } else {
            data.forEach(item => {
                container.innerHTML += createCardHTML(item);
            });
        }
    };

    renderColumn(syContainer, syData);
    renderColumn(otContainer, otData);
    renderColumn(tecContainer, tecData);

    // Re-initialize icons for newly injected HTML
    lucide.createIcons();
    updateTimestamp();
};

const updateTimestamp = () => {
    const timeEl = document.getElementById('last-updated');
    const now = new Date();
    const timeString = now.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
    timeEl.textContent = `Actualizado a las ${timeString}`;
};


// Event Listeners for Filters
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Remove active class from all
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        // Add active to clicked
        e.currentTarget.classList.add('active');

        // Triger re-render
        const filterValue = e.currentTarget.getAttribute('data-filter');
        renderDashboard(filterValue);
    });
});

// Live Fetching from CBP API via Proxy to Avoid CORS Issues
const fetchWaitTimes = async () => {
    try {
        // Generamos estampillas de tiempo para EVITAR que el celular o el servidor proxy (allorigins) nos guarden en Caché el JSON
        const cbStamp = new Date().getTime();
        const cbpUrl = `https://bwt.cbp.gov/api/waittimes?cb=${cbStamp}`;
        const proxyUrl = `https://api.allorigins.win/raw?disableCache=true&url=${encodeURIComponent(cbpUrl)}`;

        const res = await fetch(proxyUrl, { cache: 'no-store' });
        const data = await res.json();

        let newData = [];
        const portMap = {
            '250401': 'San Ysidro',
            '250601': 'Otay',
            '250501': 'Tecate'
        };

        data.forEach(port => {
            if (portMap[port.port_number]) {
                const garitaName = portMap[port.port_number];

                // Vehículos
                const vLanes = port.passenger_vehicle_lanes;
                if (vLanes) {
                    if (vLanes.standard_lanes && vLanes.standard_lanes.operational_status !== 'N/A' && vLanes.standard_lanes.operational_status !== 'Lanes Closed') {
                        newData.push({
                            garita: garitaName,
                            tipo_cruce: "General (Carro)",
                            tiempo_final_calculado: parseInt(vLanes.standard_lanes.delay_minutes) || 0,
                            referencia_actualizada: `${vLanes.standard_lanes.lanes_open} puertas abiertas`,
                            tendencia: vLanes.standard_lanes.operational_status === 'delay' ? 'Subiendo' : 'Estable',
                            fuente: "Reporte CBP Oficial (EE.UU.)",
                            mensaje_resumen: `Reporte Original: ${vLanes.standard_lanes.update_time || 'A la fecha'}`,
                            es_reporte_valido: true
                        });
                    }
                    if (vLanes.ready_lanes && vLanes.ready_lanes.operational_status !== 'N/A' && vLanes.ready_lanes.operational_status !== 'Lanes Closed') {
                        newData.push({
                            garita: garitaName,
                            tipo_cruce: "Ready Lane (Carro)",
                            tiempo_final_calculado: parseInt(vLanes.ready_lanes.delay_minutes) || 0,
                            referencia_actualizada: `${vLanes.ready_lanes.lanes_open} puertas abiertas`,
                            tendencia: vLanes.ready_lanes.operational_status === 'delay' ? 'Subiendo' : 'Estable',
                            fuente: "Reporte CBP Oficial (EE.UU.)",
                            mensaje_resumen: `Reporte Original: ${vLanes.ready_lanes.update_time || 'A la fecha'}`,
                            es_reporte_valido: true
                        });
                    }
                    if (vLanes.NEXUS_SENTRI_lanes && vLanes.NEXUS_SENTRI_lanes.operational_status !== 'N/A' && vLanes.NEXUS_SENTRI_lanes.operational_status !== 'Lanes Closed') {
                        newData.push({
                            garita: garitaName,
                            tipo_cruce: "Sentri (Carro)",
                            tiempo_final_calculado: parseInt(vLanes.NEXUS_SENTRI_lanes.delay_minutes) || 0,
                            referencia_actualizada: `${vLanes.NEXUS_SENTRI_lanes.lanes_open} puertas abiertas`,
                            tendencia: vLanes.NEXUS_SENTRI_lanes.operational_status === 'delay' ? 'Subiendo' : 'Estable',
                            fuente: "Reporte CBP Oficial (EE.UU.)",
                            mensaje_resumen: `Reporte Original: ${vLanes.NEXUS_SENTRI_lanes.update_time || 'A la fecha'}`,
                            es_reporte_valido: true
                        });
                    }
                }

                // Peatonal
                const pLanes = port.pedestrian_lanes;
                if (pLanes) {
                    if (pLanes.standard_lanes && pLanes.standard_lanes.operational_status !== 'N/A' && pLanes.standard_lanes.operational_status !== 'Lanes Closed') {
                        newData.push({
                            garita: garitaName,
                            tipo_cruce: "Peatonal",
                            tiempo_final_calculado: parseInt(pLanes.standard_lanes.delay_minutes) || 0,
                            referencia_actualizada: `${pLanes.standard_lanes.lanes_open} puertas abiertas`,
                            tendencia: pLanes.standard_lanes.operational_status === 'delay' ? 'Subiendo' : 'Estable',
                            fuente: "Reporte CBP Oficial (EE.UU.)",
                            mensaje_resumen: `Reporte Original: ${pLanes.standard_lanes.update_time || 'A la fecha'}`,
                            es_reporte_valido: true
                        });
                    }
                    if (pLanes.ready_lanes && pLanes.ready_lanes.operational_status !== 'N/A' && pLanes.ready_lanes.operational_status !== 'Lanes Closed') {
                        newData.push({
                            garita: garitaName,
                            tipo_cruce: "Peatonal Ready Lane",
                            tiempo_final_calculado: parseInt(pLanes.ready_lanes.delay_minutes) || 0,
                            referencia_actualizada: `${pLanes.ready_lanes.lanes_open} puertas abiertas`,
                            tendencia: pLanes.ready_lanes.operational_status === 'delay' ? 'Subiendo' : 'Estable',
                            fuente: "Reporte CBP Oficial (EE.UU.)",
                            mensaje_resumen: `Reporte Original: ${pLanes.ready_lanes.update_time || 'A la fecha'}`,
                            es_reporte_valido: true
                        });
                    }
                }
            }
        });

        if (newData.length > 0) {
            mockData = newData; // Reemplazamos los datos falsos por los reales EN VIVO
            const activeFilter = document.querySelector('.filter-btn.active')?.getAttribute('data-filter') || 'Todos';
            renderDashboard(activeFilter);
        }
    } catch (e) {
        console.error('Error fetching real live updates from CBP:', e);
    }
};

// Initial Render
document.addEventListener('DOMContentLoaded', () => {
    // Primero, renderizamos los falsos para que no se vea vacia en el primer segundo
    renderDashboard();

    // Bajamos los datos en tiempo real y sobre-escribimos
    fetchWaitTimes();

    // Re-programamos que los baje de CBP cada 10 minutos automáticamente
    setInterval(fetchWaitTimes, 10 * 60 * 1000);
});
