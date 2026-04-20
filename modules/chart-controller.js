// ============================================================
// CHART CONTROLLER — Chart.js Management
// ============================================================

const ChartController = (function() {
  const charts = {};

  const CHART_COLORS = {
    primary: '#4361ee',
    primaryLight: 'rgba(67, 97, 238, 0.15)',
    secondary: '#7c3aed',
    success: '#10b981',
    successLight: 'rgba(16, 185, 129, 0.15)',
    warning: '#f59e0b',
    warningLight: 'rgba(245, 158, 11, 0.15)',
    danger: '#ef4444',
    dangerLight: 'rgba(239, 68, 68, 0.15)',
    info: '#06b6d4',
    pink: '#ec4899',
    grid: 'rgba(148, 163, 184, 0.08)',
    text: '#94a3b8',
    textLight: '#64748b'
  };

  const defaultOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 800, easing: 'easeInOutQuart' },
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: {
          color: CHART_COLORS.text,
          font: { family: "'Inter', sans-serif", size: 11 },
          boxWidth: 12,
          padding: 15,
          usePointStyle: true
        }
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 60, 0.95)',
        titleColor: '#e2e8f0',
        bodyColor: '#94a3b8',
        borderColor: 'rgba(67, 97, 238, 0.2)',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: true,
        padding: 10,
        titleFont: { family: "'Inter', sans-serif", weight: '600', size: 12 },
        bodyFont: { family: "'JetBrains Mono', monospace", size: 11 },
        callbacks: {}
      }
    },
    scales: {
      x: {
        grid: { color: CHART_COLORS.grid, drawBorder: false },
        ticks: { color: CHART_COLORS.text, font: { family: "'Inter', sans-serif", size: 10 } }
      },
      y: {
        grid: { color: CHART_COLORS.grid, drawBorder: false },
        ticks: { color: CHART_COLORS.text, font: { family: "'JetBrains Mono', monospace", size: 10 } }
      }
    }
  };

  function destroyChart(id) {
    if (charts[id]) {
      charts[id].destroy();
      delete charts[id];
    }
  }

  function mergeOptions(custom) {
    return JSON.parse(JSON.stringify({
      ...defaultOptions,
      ...custom,
      plugins: {
        ...defaultOptions.plugins,
        ...(custom.plugins || {}),
        legend: { ...defaultOptions.plugins.legend, ...(custom.plugins?.legend || {}) },
        tooltip: { ...defaultOptions.plugins.tooltip, ...(custom.plugins?.tooltip || {}) }
      },
      scales: custom.scales === false ? {} : {
        ...defaultOptions.scales,
        ...(custom.scales || {})
      }
    }));
  }

  // ============================================================
  // PRICE VELOCITY CHART (Dual line: RTM vs UC)
  // ============================================================

  function createPriceVelocityChart(canvasId, pricingData, zoneName) {
    destroyChart(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    const labels = pricingData.map(p => p.quarter);
    const rtmData = pricingData.map(p => p.rtmPricePerSqft);
    const ucData = pricingData.map(p => p.ucPricePerSqft);
    const resaleData = pricingData.map(p => p.resalePricePerSqft);

    charts[canvasId] = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Ready-to-Move',
            data: rtmData,
            borderColor: CHART_COLORS.success,
            backgroundColor: CHART_COLORS.successLight,
            fill: false,
            borderWidth: 2.5,
            tension: 0.3,
            pointRadius: 3,
            pointHoverRadius: 6
          },
          {
            label: 'Under Construction',
            data: ucData,
            borderColor: CHART_COLORS.warning,
            backgroundColor: CHART_COLORS.warningLight,
            fill: '-1',
            borderWidth: 2,
            tension: 0.3,
            pointRadius: 3,
            pointHoverRadius: 6
          },
          {
            label: 'Resale',
            data: resaleData,
            borderColor: CHART_COLORS.info,
            borderWidth: 1.5,
            borderDash: [5, 5],
            tension: 0.3,
            pointRadius: 2,
            pointHoverRadius: 5,
            fill: false
          }
        ]
      },
      options: mergeOptions({
        plugins: {
          tooltip: {
            callbacks: {
              label: (c) => `${c.dataset.label}: ₹${c.raw.toLocaleString()}/sqft`
            }
          }
        },
        scales: {
          y: {
            grid: { color: CHART_COLORS.grid },
            ticks: {
              color: CHART_COLORS.text,
              font: { family: "'JetBrains Mono', monospace", size: 10 },
              callback: (v) => '₹' + (v / 1000).toFixed(1) + 'K'
            }
          }
        }
      })
    });

    return charts[canvasId];
  }

  // ============================================================
  // RENTAL VS CAPITAL SCATTER PLOT
  // ============================================================

  function createRentalScatterChart(canvasId, zones) {
    destroyChart(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    const classColors = {
      tier1_hotspot: CHART_COLORS.success,
      emerging: CHART_COLORS.warning,
      stable: CHART_COLORS.primary,
      cooling: CHART_COLORS.textLight
    };

    const data = zones.map(z => ({
      x: z.currentPrice,
      y: z.rentalYield,
      r: Math.max(5, Math.min(18, z.gvs.score / 6)),
      label: z.zoneName,
      classification: z.gvs.classification
    }));

    charts[canvasId] = new Chart(ctx, {
      type: 'bubble',
      data: {
        datasets: [{
          label: 'Zones',
          data: data,
          backgroundColor: data.map(d => {
            const c = classColors[d.classification] || CHART_COLORS.primary;
            return c + '80';
          }),
          borderColor: data.map(d => classColors[d.classification] || CHART_COLORS.primary),
          borderWidth: 1.5
        }]
      },
      options: mergeOptions({
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (c) => {
                const d = c.raw;
                return [
                  d.label,
                  `Price: ₹${d.x.toLocaleString()}/sqft`,
                  `Yield: ${d.y}%`,
                  `GVS: ${Math.round(d.r * 6)}`
                ];
              }
            }
          }
        },
        scales: {
          x: {
            title: { display: true, text: 'Price/sqft (₹)', color: CHART_COLORS.text, font: { size: 11 } },
            grid: { color: CHART_COLORS.grid },
            ticks: {
              color: CHART_COLORS.text,
              callback: (v) => '₹' + (v / 1000).toFixed(0) + 'K'
            }
          },
          y: {
            title: { display: true, text: 'Rental Yield (%)', color: CHART_COLORS.text, font: { size: 11 } },
            grid: { color: CHART_COLORS.grid },
            ticks: { color: CHART_COLORS.text, callback: (v) => v + '%' }
          }
        }
      })
    });

    return charts[canvasId];
  }

  // ============================================================
  // RADAR CHART (GVS Factor Breakdown)
  // ============================================================

  function createRadarChart(canvasId, gvsFactors) {
    destroyChart(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    const labels = ['Infrastructure', 'Market Demand', 'Price Momentum', 'Rental', 'Demographics', 'Supply Health'];
    const scores = [
      gvsFactors.infrastructure.score,
      gvsFactors.marketDemand.score,
      gvsFactors.priceMomentum.score,
      gvsFactors.rentalAbsorption.score,
      gvsFactors.demographicGravity.score,
      gvsFactors.supplyRisk.score
    ];

    charts[canvasId] = new Chart(ctx, {
      type: 'radar',
      data: {
        labels,
        datasets: [{
          label: 'GVS Factors',
          data: scores,
          backgroundColor: 'rgba(67, 97, 238, 0.15)',
          borderColor: CHART_COLORS.primary,
          borderWidth: 2,
          pointBackgroundColor: CHART_COLORS.primary,
          pointBorderColor: '#fff',
          pointBorderWidth: 1,
          pointRadius: 4,
          pointHoverRadius: 6
        }]
      },
      options: mergeOptions({
        scales: {
          r: {
            grid: { color: CHART_COLORS.grid },
            angleLines: { color: CHART_COLORS.grid },
            pointLabels: {
              color: CHART_COLORS.text,
              font: { family: "'Inter', sans-serif", size: 10 }
            },
            ticks: {
              display: false,
              backdropColor: 'transparent'
            },
            suggestedMin: 0,
            suggestedMax: 100
          }
        },
        plugins: {
          legend: { display: false }
        }
      })
    });

    return charts[canvasId];
  }

  // ============================================================
  // INFRASTRUCTURE TIMELINE (Horizontal Bar)
  // ============================================================

  function createInfraTimelineChart(canvasId, projects) {
    destroyChart(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    const sorted = [...projects].sort((a, b) => b.budget - a.budget).slice(0, 10);
    const labels = sorted.map(p => p.name.length > 30 ? p.name.substring(0, 28) + '...' : p.name);

    const typeColors = {
      metro: '#7c3aed', airport: '#ec4899', road: '#f59e0b',
      flyover: '#06b6d4', smart_city: '#10b981', clu_change: '#ef4444',
      utility: '#6366f1', sewage: '#64748b', railway: '#f97316', bus_rapid: '#14b8a6'
    };

    charts[canvasId] = new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Completion %',
            data: sorted.map(p => p.completionPct),
            backgroundColor: sorted.map(p => (typeColors[p.type] || '#4361ee') + 'cc'),
            borderRadius: 4,
            barPercentage: 0.7
          }
        ]
      },
      options: mergeOptions({
        indexAxis: 'y',
        plugins: {
          tooltip: {
            callbacks: {
              afterLabel: (c) => {
                const p = sorted[c.dataIndex];
                return [
                  `Budget: ₹${p.budget > 0 ? p.budget.toLocaleString() + ' Cr' : 'N/A'}`,
                  `Type: ${p.type.replace('_', ' ')}`,
                  `Expected: ${p.expectedCompletion}`
                ];
              }
            }
          }
        },
        scales: {
          x: {
            grid: { color: CHART_COLORS.grid },
            ticks: { color: CHART_COLORS.text, callback: (v) => v + '%' },
            max: 100
          },
          y: {
            grid: { display: false },
            ticks: { color: CHART_COLORS.text, font: { size: 9 } }
          }
        }
      })
    });

    return charts[canvasId];
  }

  // ============================================================
  // SUPPLY PIPELINE (Stacked Bar Chart)
  // ============================================================

  function createSupplyPipelineChart(canvasId, zones, zoneDataList) {
    destroyChart(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    const labels = zones.slice(0, 8).map(z => z.zoneName.length > 15 ? z.zoneName.substring(0, 13) + '...' : z.zoneName);

    const listingData = zones.slice(0, 8).map((z, i) => {
      const zd = zoneDataList[i] || zoneDataList.find(d => d.zone.id === z.zoneId);
      if (!zd) return { listings: 0, launches: 0 };
      const recent = zd.listings.slice(-1)[0];
      return {
        listings: recent?.activeListings || 0,
        launches: recent?.newProjectLaunches || 0
      };
    });

    charts[canvasId] = new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Active Listings',
            data: listingData.map(d => d.listings),
            backgroundColor: CHART_COLORS.primary + 'cc',
            borderRadius: 4,
            barPercentage: 0.6
          },
          {
            label: 'New Launches',
            data: listingData.map(d => d.launches),
            backgroundColor: CHART_COLORS.success + 'cc',
            borderRadius: 4,
            barPercentage: 0.6
          }
        ]
      },
      options: mergeOptions({
        plugins: {
          tooltip: {
            mode: 'index'
          }
        },
        scales: {
          x: {
            stacked: true,
            grid: { display: false },
            ticks: { color: CHART_COLORS.text, font: { size: 9 }, maxRotation: 45 }
          },
          y: {
            stacked: true,
            grid: { color: CHART_COLORS.grid },
            ticks: { color: CHART_COLORS.text }
          }
        }
      })
    });

    return charts[canvasId];
  }

  // ============================================================
  // PROJECTION CHART (Growth Trajectory)
  // ============================================================

  function createProjectionChart(canvasId, trajectory) {
    destroyChart(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx || !trajectory) return;

    charts[canvasId] = new Chart(ctx, {
      type: 'line',
      data: {
        labels: trajectory.labels,
        datasets: [
          // Confidence bands (90%)
          {
            label: '90% Confidence Band',
            data: trajectory.datasets.p5Band,
            borderColor: 'transparent',
            backgroundColor: 'rgba(67, 97, 238, 0.05)',
            fill: false,
            pointRadius: 0,
            borderWidth: 0
          },
          {
            label: '',
            data: trajectory.datasets.p95Band,
            borderColor: 'transparent',
            backgroundColor: 'rgba(67, 97, 238, 0.05)',
            fill: '-1',
            pointRadius: 0,
            borderWidth: 0
          },
          // Confidence bands (70%)
          {
            label: '70% Confidence Band',
            data: trajectory.datasets.p15Band,
            borderColor: 'transparent',
            backgroundColor: 'rgba(67, 97, 238, 0.08)',
            fill: false,
            pointRadius: 0,
            borderWidth: 0
          },
          {
            label: '',
            data: trajectory.datasets.p85Band,
            borderColor: 'transparent',
            backgroundColor: 'rgba(67, 97, 238, 0.08)',
            fill: '-1',
            pointRadius: 0,
            borderWidth: 0
          },
          // Scenario lines
          {
            label: 'Bull Case',
            data: trajectory.datasets.bullPath,
            borderColor: '#10b981',
            borderWidth: 2,
            borderDash: [6, 3],
            tension: 0.3,
            pointRadius: 0,
            pointHoverRadius: 5,
            fill: false
          },
          {
            label: 'Base Case',
            data: trajectory.datasets.basePath,
            borderColor: '#4361ee',
            borderWidth: 2.5,
            tension: 0.3,
            pointRadius: 0,
            pointHoverRadius: 5,
            fill: false
          },
          {
            label: 'Bear Case',
            data: trajectory.datasets.bearPath,
            borderColor: '#ef4444',
            borderWidth: 2,
            borderDash: [6, 3],
            tension: 0.3,
            pointRadius: 0,
            pointHoverRadius: 5,
            fill: false
          },
          // Median
          {
            label: 'MC Median',
            data: trajectory.datasets.median,
            borderColor: '#7c3aed',
            borderWidth: 1.5,
            borderDash: [3, 3],
            tension: 0.3,
            pointRadius: 0,
            pointHoverRadius: 4,
            fill: false
          }
        ]
      },
      options: mergeOptions({
        plugins: {
          legend: {
            labels: {
              filter: (item) => item.text !== '',
              color: CHART_COLORS.text,
              font: { size: 10 }
            }
          },
          tooltip: {
            mode: 'index',
            intersect: false,
            callbacks: {
              label: (c) => {
                if (!c.dataset.label) return null;
                return `${c.dataset.label}: ₹${c.raw?.toLocaleString()}/sqft`;
              }
            }
          }
        },
        scales: {
          y: {
            grid: { color: CHART_COLORS.grid },
            ticks: {
              color: CHART_COLORS.text,
              callback: (v) => '₹' + (v / 1000).toFixed(1) + 'K'
            }
          },
          x: {
            grid: { color: CHART_COLORS.grid },
            ticks: { color: CHART_COLORS.text, maxTicksLimit: 12 }
          }
        },
        interaction: { mode: 'index', intersect: false }
      })
    });

    // Add milestone annotations if any
    if (trajectory.milestones && trajectory.milestones.length > 0) {
      // Milestone markers are rendered by the chart annotations
    }

    return charts[canvasId];
  }

  // ============================================================
  // RISK-RETURN SCATTER
  // ============================================================

  function createRiskReturnChart(canvasId, zones) {
    destroyChart(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    const data = zones.map(z => ({
      x: 100 - z.gvs.factors.supplyRisk.score, // Higher = more risky
      y: z.gvs.score,
      r: Math.max(5, z.undervaluationIndex * 5),
      label: z.zoneName,
      recommendation: z.gvs.recommendation.label
    }));

    const classColors = {
      'Strong Buy': CHART_COLORS.success,
      'Buy': '#34d399',
      'Hold': CHART_COLORS.warning,
      'Watch': '#fb923c',
      'Avoid': CHART_COLORS.danger
    };

    charts[canvasId] = new Chart(ctx, {
      type: 'bubble',
      data: {
        datasets: [{
          label: 'Zones',
          data: data,
          backgroundColor: data.map(d => (classColors[d.recommendation] || CHART_COLORS.primary) + '70'),
          borderColor: data.map(d => classColors[d.recommendation] || CHART_COLORS.primary),
          borderWidth: 1.5
        }]
      },
      options: mergeOptions({
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (c) => [
                c.raw.label,
                `Risk Index: ${c.raw.x.toFixed(0)}`,
                `GVS: ${c.raw.y.toFixed(1)}`,
                `Action: ${c.raw.recommendation}`
              ]
            }
          }
        },
        scales: {
          x: {
            title: { display: true, text: 'Risk Index (Higher = Riskier)', color: CHART_COLORS.text },
            grid: { color: CHART_COLORS.grid },
            ticks: { color: CHART_COLORS.text }
          },
          y: {
            title: { display: true, text: 'Growth Velocity Score', color: CHART_COLORS.text },
            grid: { color: CHART_COLORS.grid },
            ticks: { color: CHART_COLORS.text }
          }
        }
      })
    });

    return charts[canvasId];
  }

  // ============================================================
  // SCENARIO COMPARISON MINI CHART
  // ============================================================

  function createScenarioBarChart(canvasId, scenarioData) {
    destroyChart(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx || !scenarioData) return;

    const scenarios = scenarioData.scenarios;

    charts[canvasId] = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Bull', 'Base', 'Bear'],
        datasets: [{
          label: 'Projected ROI',
          data: [scenarios.bull.totalROI, scenarios.base.totalROI, scenarios.bear.totalROI],
          backgroundColor: ['#10b981cc', '#4361eecc', '#ef4444cc'],
          borderRadius: 6,
          barPercentage: 0.5
        }]
      },
      options: mergeOptions({
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (c) => `ROI: ${c.raw.toFixed(1)}%`
            }
          }
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: CHART_COLORS.text } },
          y: { grid: { color: CHART_COLORS.grid }, ticks: { color: CHART_COLORS.text, callback: (v) => v + '%' } }
        }
      })
    });

    return charts[canvasId];
  }

  function updateChart(id, data) {
    if (charts[id]) {
      charts[id].data = data;
      charts[id].update('active');
    }
  }

  function getChart(id) {
    return charts[id];
  }

  return {
    createPriceVelocityChart,
    createRentalScatterChart,
    createRadarChart,
    createInfraTimelineChart,
    createSupplyPipelineChart,
    createProjectionChart,
    createRiskReturnChart,
    createScenarioBarChart,
    updateChart,
    getChart,
    destroyChart,
    CHART_COLORS
  };
})();

window.ChartController = ChartController;
