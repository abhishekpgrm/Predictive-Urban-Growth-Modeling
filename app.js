// ============================================================
// APP CONTROLLER — Master Application Controller
// ============================================================

const AppController = (function() {
  let currentCityId = 'mumbai';
  let currentCityAnalysis = null;
  let selectedZoneId = null;
  let projectionHorizon = 20; // quarters (5 years default)
  let compareMode = false;
  let compareZones = [];

  // ============================================================
  // INITIALIZATION
  // ============================================================

  function init() {
    console.log('🏙️ Urban Growth Modeling Engine — Initializing...');

    // Initialize UI
    UIController.initTheme();
    UIController.startClock();
    UIController.populateCitySelector(MockData.CITIES, currentCityId);

    // Initialize particle background
    ParticleSystem.init('particle-canvas');

    // Initialize map
    const city = MockData.CITIES[currentCityId];
    MapController.init('main-map', city);

    // Load city data
    loadCityData(currentCityId);

    // Setup event listeners
    setupEventListeners();

    // Initialize scroll reveal
    UIController.initScrollReveal();

    // Keyboard shortcuts
    setupKeyboardShortcuts();

    console.log('✅ Engine initialized successfully');
    UIController.showToast('Engine initialized — Analyzing ' + city.name, 'success');
  }

  // ============================================================
  // DATA LOADING
  // ============================================================

  function loadCityData(cityId) {
    currentCityId = cityId;
    currentCityAnalysis = AnalyticsEngine.analyzeCityZones(cityId);

    const city = MockData.CITIES[cityId];

    // Update map
    MapController.updateCity(city);

    // Render heatmap
    const heatData = AnalyticsEngine.generateHeatmapData(currentCityAnalysis);
    MapController.renderHeatmap(heatData);

    // Render zone markers
    MapController.renderZoneMarkers(currentCityAnalysis.zones, (zone) => {
      selectZone(zone.zoneId);
    });

    // Render infrastructure
    const infraProjects = MockData.getInfrastructureByCity(cityId);
    MapController.renderInfrastructure(infraProjects);

    // Render KPI cards
    UIController.renderKPICards(currentCityAnalysis.kpis);

    // Render zone rankings
    UIController.renderZoneRankings(currentCityAnalysis.zones);

    // Render radar for top zone
    if (currentCityAnalysis.zones.length > 0) {
      const topZone = currentCityAnalysis.zones[0];
      selectedZoneId = topZone.zoneId;
      ChartController.createRadarChart('radar-chart', topZone.gvs.factors);

      // Render charts
      renderAnalyticsCharts(topZone);
    }

    // Render infrastructure table
    UIController.renderInfraTable(infraProjects);

    // Render market pulse
    UIController.renderMarketPulse(currentCityAnalysis.zones, city.name);

    // Render recommendations
    UIController.renderRecommendations(currentCityAnalysis.zones);

    // Update projection
    updateProjection();
  }

  // ============================================================
  // ZONE SELECTION
  // ============================================================

  function selectZone(zoneId) {
    selectedZoneId = zoneId;
    const zone = currentCityAnalysis.zones.find(z => z.zoneId === zoneId);
    if (!zone) return;

    // Update radar chart
    ChartController.createRadarChart('radar-chart', zone.gvs.factors);

    // Update analytics charts
    renderAnalyticsCharts(zone);

    // Update projection
    updateProjection();

    // Highlight in rankings
    document.querySelectorAll('.zone-rank-item').forEach(el => {
      el.classList.toggle('active', el.dataset.zoneId === zoneId);
    });

    // Compare mode
    if (compareMode) {
      toggleCompareZone(zoneId);
    }
  }

  function openZoneDetail(zoneId) {
    UIController.openZoneDetail(zoneId, currentCityAnalysis);
  }

  // ============================================================
  // ANALYTICS CHARTS
  // ============================================================

  function renderAnalyticsCharts(zone) {
    const zoneData = MockData.getZoneData(zone.zoneId);
    if (!zoneData) return;

    // 1. Price Velocity Chart
    ChartController.createPriceVelocityChart('price-velocity-chart', zoneData.pricing, zone.zoneName);

    // 2. Rental vs Capital scatter (uses all zones)
    ChartController.createRentalScatterChart('rental-scatter-chart', currentCityAnalysis.zones);

    // 3. Infrastructure timeline
    const infraProjects = MockData.getInfrastructureByCity(currentCityId);
    ChartController.createInfraTimelineChart('infra-timeline-chart', infraProjects);

    // 4. Supply pipeline
    ChartController.createSupplyPipelineChart('supply-pipeline-chart', currentCityAnalysis.zones, currentCityAnalysis.zoneDataList);

    // 5. Risk-Return scatter
    ChartController.createRiskReturnChart('risk-return-chart', currentCityAnalysis.zones);
  }

  // ============================================================
  // PROJECTION
  // ============================================================

  function updateProjection() {
    if (!selectedZoneId) return;

    const zoneData = MockData.getZoneData(selectedZoneId);
    if (!zoneData) return;

    // Growth trajectory
    const trajectory = ProjectionEngine.generateGrowthTrajectory(zoneData, projectionHorizon);
    ChartController.createProjectionChart('projection-chart', trajectory);

    // Scenario comparison
    const scenarios = ProjectionEngine.scenarioProjection(zoneData, projectionHorizon);
    UIController.renderScenarioTable(scenarios, zoneData.zone.name);
    ChartController.createScenarioBarChart('scenario-bar-chart', scenarios);

    // Update slider display
    const months = projectionHorizon * 3;
    const years = (months / 12).toFixed(1);
    const valueEl = document.getElementById('projection-value');
    if (valueEl) valueEl.textContent = `${months} months (${years} yrs)`;
  }

  // ============================================================
  // COMPARE MODE
  // ============================================================

  function toggleCompareMode() {
    compareMode = !compareMode;
    const bar = document.getElementById('compare-bar');
    if (bar) bar.classList.toggle('active', compareMode);

    if (!compareMode) {
      compareZones = [];
      renderCompareChips();
    }

    UIController.showToast(
      compareMode ? 'Compare mode ON — Click zones to add' : 'Compare mode OFF',
      'info'
    );
  }

  function toggleCompareZone(zoneId) {
    const idx = compareZones.indexOf(zoneId);
    if (idx >= 0) {
      compareZones.splice(idx, 1);
    } else if (compareZones.length < 4) {
      compareZones.push(zoneId);
    } else {
      UIController.showToast('Max 4 zones for comparison', 'error');
      return;
    }
    renderCompareChips();
  }

  function renderCompareChips() {
    const container = document.getElementById('compare-zones');
    if (!container) return;

    container.innerHTML = compareZones.map(zid => {
      const zone = currentCityAnalysis.zones.find(z => z.zoneId === zid);
      return zone ? `
        <span class="compare-zone-chip">
          ${zone.zoneName}
          <button class="compare-zone-chip__remove" onclick="AppController.toggleCompareZone('${zid}')">×</button>
        </span>
      ` : '';
    }).join('');
  }

  // ============================================================
  // MAP LAYER TOGGLES
  // ============================================================

  function toggleMapLayer(layerName) {
    const isActive = MapController.toggleLayer(layerName);

    // Re-render affected layers
    if (layerName === 'heatmap') {
      const heatData = AnalyticsEngine.generateHeatmapData(currentCityAnalysis);
      MapController.renderHeatmap(heatData);
    } else if (layerName === 'infrastructure') {
      const infraProjects = MockData.getInfrastructureByCity(currentCityId);
      MapController.renderInfrastructure(infraProjects);
    } else if (layerName === 'zones') {
      MapController.renderZoneMarkers(currentCityAnalysis.zones, (zone) => {
        selectZone(zone.zoneId);
      });
    }

    // Update button state
    const btn = document.querySelector(`[data-layer="${layerName}"]`);
    if (btn) btn.classList.toggle('active', isActive);

    return isActive;
  }

  // ============================================================
  // EVENT LISTENERS
  // ============================================================

  function setupEventListeners() {
    // City selector
    const citySelect = document.getElementById('city-selector');
    if (citySelect) {
      citySelect.addEventListener('change', (e) => {
        loadCityData(e.target.value);
        UIController.showToast('Switched to ' + MockData.CITIES[e.target.value].name, 'info');
      });
    }

    // Theme toggle
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => UIController.toggleTheme());
    }

    // Export button
    const exportBtn = document.getElementById('btn-export');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        ExportController.exportToPDF(currentCityAnalysis);
      });
    }

    // Export CSV buttons
    const csvZonesBtn = document.getElementById('btn-csv-zones');
    if (csvZonesBtn) {
      csvZonesBtn.addEventListener('click', () => {
        ExportController.exportZonesToCSV(currentCityAnalysis);
        UIController.showToast('Zone data exported to CSV', 'success');
      });
    }

    const csvInfraBtn = document.getElementById('btn-csv-infra');
    if (csvInfraBtn) {
      csvInfraBtn.addEventListener('click', () => {
        const projects = MockData.getInfrastructureByCity(currentCityId);
        ExportController.exportInfraToCSV(projects, MockData.CITIES[currentCityId].name);
        UIController.showToast('Infrastructure data exported to CSV', 'success');
      });
    }

    // Projection slider
    const projSlider = document.getElementById('projection-slider');
    if (projSlider) {
      projSlider.addEventListener('input', (e) => {
        projectionHorizon = parseInt(e.target.value);
        updateProjection();
      });
    }

    // Compare mode toggle
    const compareBtn = document.getElementById('btn-compare');
    if (compareBtn) {
      compareBtn.addEventListener('click', toggleCompareMode);
    }

    // Zone detail close
    const closeBtn = document.getElementById('zone-detail-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', UIController.closeZoneDetail);
    }

    const backdrop = document.getElementById('zone-detail-backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', UIController.closeZoneDetail);
    }

    // Map layer toggles
    document.querySelectorAll('.map-layer-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const layer = btn.dataset.layer;
        toggleMapLayer(layer);
      });
    });

    // Map search
    const searchInput = document.getElementById('map-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        if (query.length < 2) return;

        const match = currentCityAnalysis.zones.find(z =>
          z.zoneName.toLowerCase().includes(query)
        );

        if (match) {
          const map = MapController.getMap();
          if (map) map.setView([match.lat, match.lng], 14, { animate: true });
        }
      });
    }

    // Infra filter
    document.querySelectorAll('.filter-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        chip.classList.toggle('active');
        // Filter infrastructure table
        const activeFilters = [...document.querySelectorAll('.filter-chip.active')].map(c => c.dataset.type);
        const projects = MockData.getInfrastructureByCity(currentCityId);
        const filtered = activeFilters.length > 0
          ? projects.filter(p => activeFilters.includes(p.type))
          : projects;
        UIController.renderInfraTable(filtered);
      });
    });
  }

  // ============================================================
  // KEYBOARD SHORTCUTS
  // ============================================================

  function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      // Escape — close panels
      if (e.key === 'Escape') {
        UIController.closeZoneDetail();
      }

      // / — focus search
      if (e.key === '/' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        const search = document.getElementById('map-search-input');
        if (search) search.focus();
      }

      // C — toggle compare mode
      if (e.key === 'c' && !e.ctrlKey && !e.metaKey && document.activeElement.tagName !== 'INPUT') {
        toggleCompareMode();
      }
    });
  }

  // ============================================================
  // PUBLIC API
  // ============================================================

  return {
    init,
    loadCityData,
    selectZone,
    openZoneDetail,
    toggleMapLayer,
    toggleCompareMode,
    toggleCompareZone,
    updateProjection
  };
})();

window.AppController = AppController;

// Auto-initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  AppController.init();
});
