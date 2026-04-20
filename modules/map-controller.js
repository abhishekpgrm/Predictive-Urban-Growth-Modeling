// ============================================================
// MAP CONTROLLER — Leaflet Management
// ============================================================

const MapController = (function() {
  let map;
  let heatLayer;
  let zoneMarkers = [];
  let infraMarkers = [];
  let infraCircles = [];
  let zonePolygons = [];
  let activeOverlays = { heatmap: true, infrastructure: true, zones: true, listings: false };

  const ZONE_COLORS = {
    tier1_hotspot: '#10b981',
    emerging: '#f59e0b',
    stable: '#4361ee',
    cooling: '#64748b'
  };

  function init(containerId, city) {
    map = L.map(containerId, {
      center: city.center,
      zoom: city.zoom,
      zoomControl: false,
      attributionControl: true
    });

    // Dark tile layer
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://carto.com/">CARTO</a> | Data: OpenStreetMap',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(map);

    // Zoom control on right
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    return map;
  }

  function updateCity(city) {
    if (!map) return;
    map.setView(city.center, city.zoom, { animate: true, duration: 0.8 });
  }

  function renderHeatmap(data) {
    if (heatLayer) {
      map.removeLayer(heatLayer);
    }

    if (activeOverlays.heatmap && data.length > 0) {
      heatLayer = L.heatLayer(data, {
        radius: 35,
        blur: 25,
        maxZoom: 15,
        max: 1.0,
        gradient: {
          0.0: '#3b82f6',
          0.25: '#06b6d4',
          0.5: '#10b981',
          0.7: '#f59e0b',
          0.85: '#ef4444',
          1.0: '#dc2626'
        }
      }).addTo(map);
    }
  }

  function renderZoneMarkers(zones, onZoneClick) {
    // Clear existing
    zoneMarkers.forEach(m => map.removeLayer(m));
    zoneMarkers = [];

    if (!activeOverlays.zones) return;

    zones.forEach(z => {
      const color = ZONE_COLORS[z.gvs.classification] || '#64748b';
      const size = Math.max(8, Math.min(20, z.gvs.score / 5));

      const icon = L.divIcon({
        className: 'zone-marker-custom',
        html: `<div style="
          width: ${size}px;
          height: ${size}px;
          background: ${color};
          border-radius: 50%;
          border: 2px solid rgba(255,255,255,0.3);
          box-shadow: 0 0 ${size}px ${color}80;
          cursor: pointer;
        "></div>`,
        iconSize: [size, size],
        iconAnchor: [size/2, size/2]
      });

      const marker = L.marker([z.lat, z.lng], { icon })
        .addTo(map)
        .bindPopup(() => createPopupContent(z), { 
          maxWidth: 280, 
          className: 'zone-popup-wrapper' 
        });

      marker.on('click', () => {
        if (onZoneClick) onZoneClick(z);
      });

      zoneMarkers.push(marker);
    });
  }

  function createPopupContent(zone) {
    const rec = zone.gvs.recommendation;
    const classLabel = zone.gvs.classification.replace('_', ' ').replace('tier1 ', 'Tier-1 ');
    const classColor = ZONE_COLORS[zone.gvs.classification];

    return `
      <div class="zone-popup">
        <div class="zone-popup__name">${zone.zoneName}</div>
        <div class="zone-popup__score" style="color: ${classColor}">${zone.gvs.score}</div>
        <span class="zone-popup__badge" style="background: ${classColor}20; color: ${classColor}">
          ${rec.icon} ${rec.label} — ${classLabel}
        </span>
        <div class="zone-popup__stats">
          <div class="zone-popup__stat">
            <span class="zone-popup__stat-label">Price/sqft</span>
            <span class="zone-popup__stat-value">₹${zone.currentPrice.toLocaleString()}</span>
          </div>
          <div class="zone-popup__stat">
            <span class="zone-popup__stat-label">Rental Yield</span>
            <span class="zone-popup__stat-value">${zone.rentalYield}%</span>
          </div>
          <div class="zone-popup__stat">
            <span class="zone-popup__stat-label">Undervalue Idx</span>
            <span class="zone-popup__stat-value">${zone.undervaluationIndex}</span>
          </div>
          <div class="zone-popup__stat">
            <span class="zone-popup__stat-label">Anomalies</span>
            <span class="zone-popup__stat-value">${zone.anomalies.length}</span>
          </div>
        </div>
        <button class="zone-popup__btn" onclick="AppController.openZoneDetail('${zone.zoneId}')">
          View Full Analysis →
        </button>
      </div>
    `;
  }

  function renderInfrastructure(projects) {
    // Clear existing
    infraMarkers.forEach(m => map.removeLayer(m));
    infraCircles.forEach(c => map.removeLayer(c));
    infraMarkers = [];
    infraCircles = [];

    if (!activeOverlays.infrastructure) return;

    const typeIcons = {
      metro: '🚇', airport: '✈️', road: '🛣️', flyover: '🌉',
      smart_city: '🏗️', clu_change: '📋', utility: '🔌',
      sewage: '🚿', railway: '🚂', bus_rapid: '🚌'
    };

    const typeColors = {
      metro: '#7c3aed', airport: '#ec4899', road: '#f59e0b',
      flyover: '#06b6d4', smart_city: '#10b981', clu_change: '#ef4444',
      utility: '#6366f1', sewage: '#64748b', railway: '#f97316', bus_rapid: '#14b8a6'
    };

    projects.forEach(p => {
      const emoji = typeIcons[p.type] || '📍';
      const color = typeColors[p.type] || '#4361ee';

      // Impact radius circle
      const circle = L.circle([p.lat, p.lng], {
        radius: p.impactRadiusKm * 1000,
        color: color,
        fillColor: color,
        fillOpacity: 0.06,
        weight: 1,
        opacity: 0.3,
        className: 'infra-circle'
      }).addTo(map);
      infraCircles.push(circle);

      // Marker
      const icon = L.divIcon({
        className: 'infra-marker-custom',
        html: `<div style="
          font-size: 16px;
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: ${color}22;
          border: 1.5px solid ${color};
          border-radius: 50%;
          cursor: pointer;
        ">${emoji}</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });

      const statusLabel = p.status === 'under_construction' ? 'Under Construction' :
                          p.status === 'approved' ? 'Approved' : 'Notified';

      const marker = L.marker([p.lat, p.lng], { icon })
        .addTo(map)
        .bindPopup(`
          <div style="font-family: var(--font-primary); min-width: 220px;">
            <div style="font-weight: 700; font-size: 0.85rem; margin-bottom: 4px;">${emoji} ${p.name}</div>
            <div style="font-size: 0.72rem; color: var(--text-tertiary); margin-bottom: 8px;">
              ${p.governmentBody} | ${p.tenderId}
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 0.75rem; margin-bottom: 4px;">
              <span style="color: var(--text-secondary);">Budget</span>
              <span style="font-weight: 600;">₹${p.budget > 0 ? p.budget.toLocaleString() + ' Cr' : 'N/A'}</span>
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 0.75rem; margin-bottom: 4px;">
              <span style="color: var(--text-secondary);">Status</span>
              <span style="font-weight: 600; color: ${color};">${statusLabel}</span>
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 0.75rem; margin-bottom: 4px;">
              <span style="color: var(--text-secondary);">Completion</span>
              <span style="font-weight: 600;">${p.completionPct}%</span>
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 0.75rem; margin-bottom: 4px;">
              <span style="color: var(--text-secondary);">Expected</span>
              <span style="font-weight: 600;">${p.expectedCompletion}</span>
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 0.75rem;">
              <span style="color: var(--text-secondary);">Impact Radius</span>
              <span style="font-weight: 600;">${p.impactRadiusKm} km</span>
            </div>
            <div style="margin-top: 8px; padding-top: 6px; border-top: 1px solid var(--border-default); font-size: 0.72rem;">
              <span style="color: var(--text-secondary);">Anticipated Price Impact:</span>
              <span style="font-weight: 700; color: #10b981;"> +${p.anticipatedPriceImpact}%</span>
            </div>
          </div>
        `, { maxWidth: 300 });

      infraMarkers.push(marker);
    });
  }

  function toggleLayer(layerName) {
    activeOverlays[layerName] = !activeOverlays[layerName];
    return activeOverlays[layerName];
  }

  function getActiveOverlays() {
    return { ...activeOverlays };
  }

  function highlightZone(zoneId) {
    zoneMarkers.forEach(m => {
      // Find matching marker and open popup
      const ll = m.getLatLng();
      // Simple highlight via opening popup
    });
  }

  function getMap() {
    return map;
  }

  function invalidateSize() {
    if (map) {
      setTimeout(() => map.invalidateSize(), 100);
    }
  }

  return {
    init,
    updateCity,
    renderHeatmap,
    renderZoneMarkers,
    renderInfrastructure,
    toggleLayer,
    getActiveOverlays,
    highlightZone,
    getMap,
    invalidateSize
  };
})();

window.MapController = MapController;
