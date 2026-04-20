// ============================================================
// UI CONTROLLER — DOM + Animations + Interactions
// ============================================================

const UIController = (function() {
  let currentTheme = 'dark';

  // ============================================================
  // THEME MANAGEMENT
  // ============================================================

  function initTheme() {
    const saved = localStorage.getItem('ugm-theme') || 'dark';
    setTheme(saved);
  }

  function toggleTheme() {
    setTheme(currentTheme === 'dark' ? 'light' : 'dark');
  }

  function setTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('ugm-theme', theme);
    const btn = document.getElementById('theme-toggle');
    if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
  }

  // ============================================================
  // ANIMATED NUMBER COUNTER
  // ============================================================

  function animateNumber(element, targetValue, duration = 1200, prefix = '', suffix = '', decimals = 0) {
    if (!element) return;
    const startValue = 0;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out quart
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = startValue + (targetValue - startValue) * eased;

      element.textContent = prefix + (decimals > 0 ? current.toFixed(decimals) : Math.round(current).toLocaleString()) + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  // ============================================================
  // KPI CARDS
  // ============================================================

  function renderKPICards(kpis) {
    const container = document.getElementById('kpi-section');
    if (!container) return;

    const cards = [
      {
        id: 'kpi-gvs',
        icon: '📊',
        iconClass: 'primary',
        label: 'Growth Velocity Index',
        value: kpis.avgGVS,
        suffix: '',
        decimals: 1,
        trend: kpis.avgGVS > 50 ? 'up' : 'neutral',
        trendValue: kpis.avgGVS > 50 ? '+' + (kpis.avgGVS - 45).toFixed(1) : '—',
        sub: 'City-wide average'
      },
      {
        id: 'kpi-hotspot',
        icon: '🔥',
        iconClass: 'danger',
        label: '#1 Hotspot Zone',
        value: null,
        textValue: kpis.topHotspot ? kpis.topHotspot.name : 'N/A',
        trend: 'up',
        trendValue: kpis.topHotspot ? kpis.topHotspot.score.toFixed(1) : '0',
        sub: 'Highest GVS Score',
        pulse: true
      },
      {
        id: 'kpi-price',
        icon: '💰',
        iconClass: 'success',
        label: 'Avg Price/sqft',
        value: kpis.avgPrice,
        prefix: '₹',
        decimals: 0,
        trend: 'up',
        trendValue: '+3.2%',
        sub: 'Across all zones'
      },
      {
        id: 'kpi-infra',
        icon: '🏗️',
        iconClass: 'warning',
        label: 'Infra Pipeline',
        value: kpis.totalInfra,
        prefix: '₹',
        suffix: ' Cr',
        decimals: 0,
        trend: 'up',
        trendValue: kpis.totalInfra > 10000 ? 'Major' : 'Moderate',
        sub: 'Active projects value'
      },
      {
        id: 'kpi-yield',
        icon: '📈',
        iconClass: 'info',
        label: 'Avg Rental Yield',
        value: kpis.avgYield,
        suffix: '%',
        decimals: 2,
        trend: kpis.avgYield > 3 ? 'up' : 'down',
        trendValue: kpis.avgYield > 3 ? 'Healthy' : 'Below Avg',
        sub: 'Annual rental yield'
      },
      {
        id: 'kpi-undervalued',
        icon: '💎',
        iconClass: 'pink',
        label: 'Undervalued Zones',
        value: kpis.undervaluedCount,
        decimals: 0,
        trend: kpis.undervaluedCount > 2 ? 'up' : 'neutral',
        trendValue: kpis.undervaluedCount > 2 ? 'Opportunity' : 'Limited',
        sub: 'UI Index > 1.5'
      },
      {
        id: 'kpi-sentiment',
        icon: '🎯',
        iconClass: 'primary',
        label: 'Market Sentiment',
        value: null,
        textValue: kpis.sentiment,
        trend: kpis.sentiment === 'Bullish' ? 'up' : kpis.sentiment === 'Bearish' ? 'down' : 'neutral',
        trendValue: kpis.sentiment,
        sub: 'Composite demand indicator'
      },
      {
        id: 'kpi-anomalies',
        icon: '⚡',
        iconClass: 'danger',
        label: 'Risk Alerts',
        value: kpis.totalAnomalies,
        decimals: 0,
        trend: kpis.totalAnomalies > 3 ? 'down' : 'up',
        trendValue: kpis.totalAnomalies > 3 ? 'Elevated' : 'Normal',
        sub: 'Anomaly flags detected'
      }
    ];

    container.innerHTML = cards.map(c => `
      <div class="kpi-card ${c.pulse ? 'kpi-card--pulse' : ''}" id="${c.id}">
        <div class="kpi-card__header">
          <div class="kpi-card__icon kpi-card__icon--${c.iconClass}">${c.icon}</div>
          <span class="kpi-card__trend kpi-card__trend--${c.trend}">
            ${c.trend === 'up' ? '↑' : c.trend === 'down' ? '↓' : '•'} ${c.trendValue}
          </span>
        </div>
        <div class="kpi-card__label">${c.label}</div>
        <div class="kpi-card__value" data-target="${c.value || 0}" data-prefix="${c.prefix || ''}" data-suffix="${c.suffix || ''}" data-decimals="${c.decimals || 0}">
          ${c.textValue || '0'}
        </div>
        <div class="kpi-card__sub">${c.sub}</div>
      </div>
    `).join('');

    // Animate numbers
    setTimeout(() => {
      cards.forEach(c => {
        if (c.value !== null) {
          const el = document.querySelector(`#${c.id} .kpi-card__value`);
          animateNumber(el, c.value, 1500, c.prefix || '', c.suffix || '', c.decimals || 0);
        }
      });
    }, 200);
  }

  // ============================================================
  // ZONE RANKINGS
  // ============================================================

  function renderZoneRankings(zones, onZoneSelect) {
    const list = document.getElementById('zone-rankings-list');
    if (!list) return;

    const classColors = {
      tier1_hotspot: '#10b981',
      emerging: '#f59e0b',
      stable: '#4361ee',
      cooling: '#64748b'
    };

    list.innerHTML = zones.map((z, i) => {
      const color = classColors[z.gvs.classification];
      const rec = z.gvs.recommendation;
      return `
        <div class="zone-rank-item" data-zone-id="${z.zoneId}" onclick="AppController.selectZone('${z.zoneId}')">
          <div class="zone-rank-item__rank ${i < 3 ? 'zone-rank-item__rank--top' : ''}">${i + 1}</div>
          <div class="zone-rank-item__info">
            <div class="zone-rank-item__name">${z.zoneName}</div>
            <div class="zone-rank-item__meta">₹${z.currentPrice.toLocaleString()}/sqft • Yield: ${z.rentalYield}%</div>
          </div>
          <span class="zone-rank-item__recommendation" style="background: ${rec.color}18; color: ${rec.color}">
            ${rec.icon} ${rec.label}
          </span>
          <div class="zone-rank-item__score" style="color: ${color}">${z.gvs.score}</div>
          <div class="zone-rank-item__bar" style="background: ${color}; width: ${z.gvs.score}%"></div>
        </div>
      `;
    }).join('');
  }

  // ============================================================
  // ZONE DETAIL PANEL
  // ============================================================

  function openZoneDetail(zoneId, cityAnalysis) {
    const overlay = document.getElementById('zone-detail-overlay');
    const backdrop = document.getElementById('zone-detail-backdrop');
    if (!overlay || !backdrop) return;

    const zone = cityAnalysis.zones.find(z => z.zoneId === zoneId);
    if (!zone) return;

    const zd = cityAnalysis.zoneDataList.find(d => d.zone.id === zoneId);
    if (!zd) return;

    const factors = zone.gvs.factors;
    const rec = zone.gvs.recommendation;
    const classColor = { tier1_hotspot: '#10b981', emerging: '#f59e0b', stable: '#4361ee', cooling: '#64748b' }[zone.gvs.classification];

    const content = document.getElementById('zone-detail-content');
    content.innerHTML = `
      <div class="zone-detail__score-display">
        <div class="zone-detail__score-value" style="color: ${classColor}">${zone.gvs.score}</div>
        <div class="zone-detail__score-label">Growth Velocity Score</div>
        <div style="margin-top: 8px;">
          <span style="background: ${rec.color}20; color: ${rec.color}; padding: 4px 12px; border-radius: 20px; font-size: 0.8rem; font-weight: 700;">
            ${rec.icon} ${rec.label}
          </span>
        </div>
      </div>

      <div class="zone-detail-section">
        <div class="zone-detail-section__title">Factor Breakdown</div>
        <div class="zone-detail-stat">
          <span class="zone-detail-stat__label">Infrastructure</span>
          <span class="zone-detail-stat__value" style="color: #7c3aed">${factors.infrastructure.score}</span>
        </div>
        <div class="zone-detail-stat">
          <span class="zone-detail-stat__label">Market Demand</span>
          <span class="zone-detail-stat__value" style="color: #4361ee">${factors.marketDemand.score}</span>
        </div>
        <div class="zone-detail-stat">
          <span class="zone-detail-stat__label">Price Momentum</span>
          <span class="zone-detail-stat__value" style="color: #10b981">${factors.priceMomentum.score}</span>
        </div>
        <div class="zone-detail-stat">
          <span class="zone-detail-stat__label">Rental Absorption</span>
          <span class="zone-detail-stat__value" style="color: #06b6d4">${factors.rentalAbsorption.score}</span>
        </div>
        <div class="zone-detail-stat">
          <span class="zone-detail-stat__label">Demographics</span>
          <span class="zone-detail-stat__value" style="color: #f59e0b">${factors.demographicGravity.score}</span>
        </div>
        <div class="zone-detail-stat">
          <span class="zone-detail-stat__label">Supply Health</span>
          <span class="zone-detail-stat__value" style="color: #ec4899">${factors.supplyRisk.score}</span>
        </div>
      </div>

      <div class="zone-detail-section">
        <div class="zone-detail-section__title">Pricing</div>
        <div class="zone-detail-stat">
          <span class="zone-detail-stat__label">Current RTM Price</span>
          <span class="zone-detail-stat__value">₹${zone.currentPrice.toLocaleString()}/sqft</span>
        </div>
        <div class="zone-detail-stat">
          <span class="zone-detail-stat__label">QoQ Appreciation</span>
          <span class="zone-detail-stat__value" style="color: #10b981">${factors.priceMomentum.avgAppreciation}%</span>
        </div>
        <div class="zone-detail-stat">
          <span class="zone-detail-stat__label">UC-RTM Gap</span>
          <span class="zone-detail-stat__value">${factors.priceMomentum.ucToRtmGap}%</span>
        </div>
        <div class="zone-detail-stat">
          <span class="zone-detail-stat__label">Negotiation Margin</span>
          <span class="zone-detail-stat__value">${factors.priceMomentum.negotiationMargin}%</span>
        </div>
      </div>

      <div class="zone-detail-section">
        <div class="zone-detail-section__title">Rental Intelligence</div>
        <div class="zone-detail-stat">
          <span class="zone-detail-stat__label">Annual Yield</span>
          <span class="zone-detail-stat__value" style="color: #10b981">${zone.rentalYield}%</span>
        </div>
        <div class="zone-detail-stat">
          <span class="zone-detail-stat__label">Vacancy Rate</span>
          <span class="zone-detail-stat__value">${factors.rentalAbsorption.vacancyRate}%</span>
        </div>
        <div class="zone-detail-stat">
          <span class="zone-detail-stat__label">Occupancy</span>
          <span class="zone-detail-stat__value">${factors.rentalAbsorption.occupancyRate}%</span>
        </div>
        <div class="zone-detail-stat">
          <span class="zone-detail-stat__label">Corporate Leases</span>
          <span class="zone-detail-stat__value">${factors.rentalAbsorption.corporateLeasePct}%</span>
        </div>
      </div>

      <div class="zone-detail-section">
        <div class="zone-detail-section__title">Market Activity</div>
        <div class="zone-detail-stat">
          <span class="zone-detail-stat__label">Listing Growth</span>
          <span class="zone-detail-stat__value" style="color: ${factors.marketDemand.listingGrowth > 0 ? '#10b981' : '#ef4444'}">${factors.marketDemand.listingGrowth > 0 ? '+' : ''}${factors.marketDemand.listingGrowth}%</span>
        </div>
        <div class="zone-detail-stat">
          <span class="zone-detail-stat__label">Search Growth</span>
          <span class="zone-detail-stat__value" style="color: ${factors.marketDemand.searchGrowth > 0 ? '#10b981' : '#ef4444'}">${factors.marketDemand.searchGrowth > 0 ? '+' : ''}${factors.marketDemand.searchGrowth}%</span>
        </div>
        <div class="zone-detail-stat">
          <span class="zone-detail-stat__label">Enquiry Conversion</span>
          <span class="zone-detail-stat__value">${factors.marketDemand.conversionRate}%</span>
        </div>
      </div>

      <div class="zone-detail-section">
        <div class="zone-detail-section__title">Risk Assessment</div>
        <div class="zone-detail-stat">
          <span class="zone-detail-stat__label">Risk Level</span>
          <span class="zone-detail-stat__value" style="color: ${factors.supplyRisk.riskLevel === 'high' ? '#ef4444' : factors.supplyRisk.riskLevel === 'moderate' ? '#f59e0b' : '#10b981'}">${factors.supplyRisk.riskLevel.toUpperCase()}</span>
        </div>
        <div class="zone-detail-stat">
          <span class="zone-detail-stat__label">Undervaluation Idx</span>
          <span class="zone-detail-stat__value">${zone.undervaluationIndex}</span>
        </div>
        <div class="zone-detail-stat">
          <span class="zone-detail-stat__label">Momentum</span>
          <span class="zone-detail-stat__value">${zone.gvs.momentumMultiplier}x</span>
        </div>
      </div>

      ${zone.anomalies.length > 0 ? `
      <div class="zone-detail-section">
        <div class="zone-detail-section__title">⚡ Active Anomalies</div>
        ${zone.anomalies.map(a => `
          <div style="padding: 8px; margin-bottom: 8px; background: ${a.severity === 'high' ? 'rgba(239,68,68,0.08)' : 'rgba(245,158,11,0.08)'}; border-radius: 8px; border-left: 3px solid ${a.severity === 'high' ? '#ef4444' : '#f59e0b'};">
            <div style="font-size: 0.75rem; font-weight: 600; color: var(--text-primary);">${a.type.replace('_', ' ').toUpperCase()}</div>
            <div style="font-size: 0.7rem; color: var(--text-secondary);">${a.message}</div>
          </div>
        `).join('')}
      </div>` : ''}
    `;

    const nameEl = document.getElementById('zone-detail-name');
    const cityEl = document.getElementById('zone-detail-city');
    if (nameEl) nameEl.textContent = zone.zoneName;
    if (cityEl) cityEl.textContent = cityAnalysis.city.name + ', ' + cityAnalysis.city.state;

    overlay.classList.add('open');
    backdrop.classList.add('open');
  }

  function closeZoneDetail() {
    const overlay = document.getElementById('zone-detail-overlay');
    const backdrop = document.getElementById('zone-detail-backdrop');
    if (overlay) overlay.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
  }

  // ============================================================
  // INFRASTRUCTURE TABLE
  // ============================================================

  function renderInfraTable(projects) {
    const wrapper = document.getElementById('infra-table-body');
    if (!wrapper) return;

    const statusClass = {
      under_construction: 'active',
      approved: 'approved',
      notified: 'notified',
      completed: 'completed'
    };

    const statusLabel = {
      under_construction: 'Under Construction',
      approved: 'Approved',
      notified: 'Notified',
      completed: 'Completed'
    };

    const progressColor = (pct) => pct >= 70 ? '#10b981' : pct >= 40 ? '#f59e0b' : '#4361ee';

    wrapper.innerHTML = projects.map(p => `
      <tr>
        <td style="font-weight: 600; max-width: 200px; overflow: hidden; text-overflow: ellipsis;">${p.name}</td>
        <td>${p.type.replace('_', ' ')}</td>
        <td>
          <span class="status-badge status-badge--${statusClass[p.status]}">${statusLabel[p.status]}</span>
        </td>
        <td style="font-family: var(--font-mono);">₹${p.budget > 0 ? p.budget.toLocaleString() : '—'} ${p.budget > 0 ? 'Cr' : ''}</td>
        <td>
          <span class="progress-bar"><span class="progress-bar__fill" style="width:${p.completionPct}%; background:${progressColor(p.completionPct)}"></span></span>
          <span style="font-family: var(--font-mono); font-size: 0.7rem;">${p.completionPct}%</span>
        </td>
        <td>${p.expectedCompletion}</td>
        <td style="color: #10b981; font-weight: 600;">+${p.anticipatedPriceImpact}%</td>
        <td style="font-size: 0.68rem; color: var(--text-tertiary);">${p.governmentBody}</td>
      </tr>
    `).join('');
  }

  // ============================================================
  // MARKET PULSE FEED
  // ============================================================

  function renderMarketPulse(zones, cityName) {
    const feed = document.getElementById('pulse-feed');
    if (!feed) return;

    const events = [];
    const now = new Date();

    zones.forEach(z => {
      const pricing = z.gvs.factors.priceMomentum;
      if (pricing.avgAppreciation > 2) {
        events.push({
          type: 'price-up',
          time: new Date(now - Math.random() * 3600000 * 24),
          text: `Price surge: +${pricing.avgAppreciation}% QoQ appreciation`,
          zone: z.zoneName
        });
      }

      if (z.gvs.factors.marketDemand.searchGrowth > 20) {
        events.push({
          type: 'search-spike',
          time: new Date(now - Math.random() * 3600000 * 48),
          text: `Search volume spike: +${z.gvs.factors.marketDemand.searchGrowth}% above average`,
          zone: z.zoneName
        });
      }

      if (z.gvs.factors.marketDemand.launchRate > 10) {
        events.push({
          type: 'new-launch',
          time: new Date(now - Math.random() * 3600000 * 72),
          text: `${z.gvs.factors.marketDemand.launchRate} new project launches this quarter`,
          zone: z.zoneName
        });
      }

      z.anomalies.forEach(a => {
        events.push({
          type: a.type.includes('spike') || a.type.includes('surge') ? 'price-up' : 'price-down',
          time: new Date(now - Math.random() * 3600000 * 36),
          text: a.message,
          zone: z.zoneName
        });
      });
    });

    events.sort((a, b) => b.time - a.time);

    feed.innerHTML = events.slice(0, 15).map(e => {
      const timeStr = formatTimeAgo(e.time);
      return `
        <div class="pulse-item pulse-item--${e.type}">
          <div class="pulse-item__time">${timeStr}</div>
          <div class="pulse-item__text">${e.text}</div>
          <div class="pulse-item__zone">📍 ${e.zone} — ${cityName}</div>
        </div>
      `;
    }).join('');
  }

  function formatTimeAgo(date) {
    const minutes = Math.round((Date.now() - date.getTime()) / 60000);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.round(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.round(hours / 24)}d ago`;
  }

  // ============================================================
  // RECOMMENDATION CARDS
  // ============================================================

  function renderRecommendations(zones) {
    const container = document.getElementById('recommendation-grid');
    if (!container) return;

    const reasons = {
      'Strong Buy': ['High infra investment', 'Strong price momentum', 'Undervalued relative to potential'],
      'Buy': ['Positive growth trajectory', 'Healthy rental yields', 'Infrastructure catalyst ahead'],
      'Hold': ['Moderate growth outlook', 'Stable fundamentals', 'Monitor upcoming catalysts'],
      'Watch': ['Mixed signals', 'Supply concerns emerging', 'Await clarity on projects'],
      'Avoid': ['Oversupply risk high', 'Price correction likely', 'Weak demand indicators']
    };

    container.innerHTML = zones.slice(0, 8).map(z => {
      const rec = z.gvs.recommendation;
      const reasonList = reasons[rec.label] || ['Data pending'];
      return `
        <div class="recommendation-card">
          <div class="recommendation-card__zone">${z.zoneName}</div>
          <div class="recommendation-card__action" style="color: ${rec.color}">${rec.icon} ${rec.label}</div>
          <div class="recommendation-card__reason">${reasonList[Math.floor(Math.random() * reasonList.length)]}</div>
          <div class="recommendation-card__score">GVS: ${z.gvs.score} • UI: ${z.undervaluationIndex}</div>
        </div>
      `;
    }).join('');
  }

  // ============================================================
  // SECTION REVEAL (Intersection Observer)
  // ============================================================

  function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal-section').forEach(el => observer.observe(el));
  }

  // ============================================================
  // CLOCK
  // ============================================================

  function startClock() {
    function update() {
      const el = document.getElementById('command-clock');
      if (el) {
        const now = new Date();
        el.textContent = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' IST';
      }
    }
    update();
    setInterval(update, 1000);
  }

  // ============================================================
  // TOAST NOTIFICATIONS
  // ============================================================

  function showToast(message, type = 'info', duration = 4000) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 300ms ease-in';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  // ============================================================
  // CITY SELECTOR POPULATION
  // ============================================================

  function populateCitySelector(cities, currentCityId) {
    const select = document.getElementById('city-selector');
    if (!select) return;

    select.innerHTML = Object.values(cities).map(c =>
      `<option value="${c.id}" ${c.id === currentCityId ? 'selected' : ''}>${c.thumbnail} ${c.name}</option>`
    ).join('');
  }

  // ============================================================
  // SCENARIO TABLE
  // ============================================================

  function renderScenarioTable(scenarios, zoneName) {
    const tbody = document.getElementById('scenario-table-body');
    if (!tbody || !scenarios) return;

    const rows = Object.entries(scenarios.scenarios).map(([key, s]) => `
      <tr>
        <td><span class="scenario-dot" style="background: ${s.color}"></span>${s.name}</td>
        <td style="font-family: var(--font-mono);">₹${s.finalPrice.toLocaleString()}</td>
        <td style="font-family: var(--font-mono); color: ${s.totalROI > 0 ? '#10b981' : '#ef4444'};">
          ${s.totalROI > 0 ? '+' : ''}${s.totalROI}%
        </td>
        <td style="font-family: var(--font-mono); color: ${s.annualizedROI > 0 ? '#10b981' : '#ef4444'};">
          ${s.annualizedROI > 0 ? '+' : ''}${s.annualizedROI}%
        </td>
      </tr>
    `);

    tbody.innerHTML = rows.join('');
  }

  return {
    initTheme,
    toggleTheme,
    animateNumber,
    renderKPICards,
    renderZoneRankings,
    openZoneDetail,
    closeZoneDetail,
    renderInfraTable,
    renderMarketPulse,
    renderRecommendations,
    initScrollReveal,
    startClock,
    showToast,
    populateCitySelector,
    renderScenarioTable
  };
})();

window.UIController = UIController;
