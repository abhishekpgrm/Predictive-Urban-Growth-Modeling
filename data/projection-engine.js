// ============================================================
// PROJECTION ENGINE
// Monte Carlo Simulation + Scenario-Based Forward Modeling
// ============================================================

const ProjectionEngine = (function() {

  // Scenario configurations
  const SCENARIOS = {
    bull: {
      name: 'Bull Case',
      color: '#10b981',
      infraDelayFactor: 0.8,    // Projects complete 20% faster
      demandMultiplier: 1.3,    // 30% higher demand
      appreciationBoost: 1.4,   // 40% higher appreciation
      riskFactor: 0.7           // 30% less risk
    },
    base: {
      name: 'Base Case',
      color: '#4361ee',
      infraDelayFactor: 1.0,
      demandMultiplier: 1.0,
      appreciationBoost: 1.0,
      riskFactor: 1.0
    },
    bear: {
      name: 'Bear Case',
      color: '#ef4444',
      infraDelayFactor: 1.5,    // 50% delays
      demandMultiplier: 0.65,   // 35% lower demand
      appreciationBoost: 0.5,   // 50% lower appreciation
      riskFactor: 1.4           // 40% more risk
    }
  };

  // ============================================================
  // MONTE CARLO SIMULATION
  // ============================================================

  function monteCarloProjection(zoneData, horizonQuarters, iterations = 500) {
    const pricing = zoneData.pricing;
    if (!pricing || pricing.length < 4) return null;

    // Calculate historical statistics
    const rates = [];
    for (let i = 1; i < pricing.length; i++) {
      rates.push((pricing[i].rtmPricePerSqft - pricing[i-1].rtmPricePerSqft) / pricing[i-1].rtmPricePerSqft);
    }
    const meanRate = rates.reduce((s, r) => s + r, 0) / rates.length;
    const stdDev = Math.sqrt(rates.reduce((s, r) => s + Math.pow(r - meanRate, 2), 0) / rates.length);

    const currentPrice = pricing[pricing.length - 1].rtmPricePerSqft;

    // Infrastructure boost calculation
    const infra = zoneData.infrastructure || [];
    const activeProjects = infra.filter(p => p.status === 'under_construction' || p.status === 'approved');
    const infraBoostPerQuarter = activeProjects.reduce((s, p) => {
      const completionYears = Math.max(0.5, parseFloat(p.expectedCompletion.split('-')[0]) - 2026);
      return s + (p.anticipatedPriceImpact / 100) / (completionYears * 4);
    }, 0);

    // Run simulations
    const allPaths = [];
    for (let sim = 0; sim < iterations; sim++) {
      const path = [currentPrice];
      let price = currentPrice;

      for (let q = 0; q < horizonQuarters; q++) {
        // Box-Muller transform for normal distribution
        const u1 = Math.random();
        const u2 = Math.random();
        const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);

        const randomRate = meanRate + z * stdDev;
        // Add infrastructure boost that increases as projects near completion
        const infraEffect = infraBoostPerQuarter * Math.min(1, (q + 1) / (horizonQuarters * 0.6));
        price = price * (1 + randomRate + infraEffect);
        path.push(Math.round(price));
      }
      allPaths.push(path);
    }

    // Calculate percentiles for each quarter
    const projections = [];
    for (let q = 0; q <= horizonQuarters; q++) {
      const values = allPaths.map(p => p[q]).sort((a, b) => a - b);
      projections.push({
        quarter: q,
        quarterLabel: q === 0 ? 'Current' : `Q+${q}`,
        p5: values[Math.floor(values.length * 0.05)],
        p15: values[Math.floor(values.length * 0.15)],
        p25: values[Math.floor(values.length * 0.25)],
        median: values[Math.floor(values.length * 0.5)],
        p75: values[Math.floor(values.length * 0.75)],
        p85: values[Math.floor(values.length * 0.85)],
        p95: values[Math.floor(values.length * 0.95)],
        mean: Math.round(values.reduce((s, v) => s + v, 0) / values.length)
      });
    }

    return {
      projections,
      statistics: {
        meanRate: Math.round(meanRate * 10000) / 100,
        stdDev: Math.round(stdDev * 10000) / 100,
        iterations,
        infraBoostPerQuarter: Math.round(infraBoostPerQuarter * 10000) / 100,
        currentPrice,
        horizonQuarters
      }
    };
  }

  // ============================================================
  // SCENARIO-BASED PROJECTION
  // ============================================================

  function scenarioProjection(zoneData, horizonQuarters) {
    const pricing = zoneData.pricing;
    if (!pricing || pricing.length < 4) return null;

    const rates = [];
    for (let i = 1; i < pricing.length; i++) {
      rates.push((pricing[i].rtmPricePerSqft - pricing[i-1].rtmPricePerSqft) / pricing[i-1].rtmPricePerSqft);
    }
    const baseRate = rates.reduce((s, r) => s + r, 0) / rates.length;
    const currentPrice = pricing[pricing.length - 1].rtmPricePerSqft;

    const infra = zoneData.infrastructure || [];
    const infraImpact = infra.reduce((s, p) => s + p.anticipatedPriceImpact, 0) / 100;

    const results = {};

    for (const [scenarioKey, scenario] of Object.entries(SCENARIOS)) {
      const path = [{ quarter: 0, label: 'Current', price: currentPrice, roi: 0 }];
      let price = currentPrice;

      for (let q = 1; q <= horizonQuarters; q++) {
        const adjustedRate = baseRate * scenario.appreciationBoost;
        const infraContrib = (infraImpact / (horizonQuarters * scenario.infraDelayFactor)) * scenario.demandMultiplier;
        const riskAdjustment = 1 - (0.001 * scenario.riskFactor * q); // Risk increases over time

        price = price * (1 + adjustedRate + infraContrib) * riskAdjustment;
        const roi = ((price - currentPrice) / currentPrice) * 100;

        path.push({
          quarter: q,
          label: `Q+${q}`,
          price: Math.round(price),
          roi: Math.round(roi * 10) / 10
        });
      }

      results[scenarioKey] = {
        ...scenario,
        path,
        finalPrice: Math.round(price),
        totalROI: Math.round(((price - currentPrice) / currentPrice) * 100 * 10) / 10,
        annualizedROI: Math.round(((Math.pow(price / currentPrice, 4 / horizonQuarters) - 1) * 100) * 10) / 10
      };
    }

    return {
      scenarios: results,
      currentPrice,
      horizonQuarters,
      infraProjects: infra.length
    };
  }

  // ============================================================
  // INFRASTRUCTURE MILESTONE MODELING
  // ============================================================

  function modelInfrastructureMilestones(zoneData, horizonQuarters) {
    const infra = zoneData.infrastructure || [];
    const milestones = [];

    infra.forEach(project => {
      const completionYear = parseInt(project.expectedCompletion.split('-')[0]);
      const completionQ = parseInt(project.expectedCompletion.split('Q')[1]);
      const currentYear = 2026;
      const currentQ = 2; // Q2 2026

      const quartersToCompletion = (completionYear - currentYear) * 4 + (completionQ - currentQ);

      if (quartersToCompletion > 0 && quartersToCompletion <= horizonQuarters) {
        // Price impact starts 2 quarters before completion and peaks at completion
        const impactStartQ = Math.max(1, quartersToCompletion - 2);
        const impactPeakQ = quartersToCompletion;
        const impactEndQ = Math.min(horizonQuarters, quartersToCompletion + 4);

        milestones.push({
          projectName: project.name,
          projectType: project.type,
          completionQuarter: quartersToCompletion,
          impactStartQ,
          impactPeakQ,
          impactEndQ,
          anticipatedImpactPct: project.anticipatedPriceImpact,
          budget: project.budget
        });
      }
    });

    milestones.sort((a, b) => a.completionQuarter - b.completionQuarter);
    return milestones;
  }

  // ============================================================
  // COMPARATIVE PROJECTION
  // ============================================================

  function compareZoneProjections(zoneIds, horizonQuarters) {
    const comparisons = [];

    zoneIds.forEach(zoneId => {
      const zoneData = MockData.getZoneData(zoneId);
      if (!zoneData) return;

      const mc = monteCarloProjection(zoneData, horizonQuarters);
      const scenario = scenarioProjection(zoneData, horizonQuarters);
      const milestones = modelInfrastructureMilestones(zoneData, horizonQuarters);
      const gvs = AnalyticsEngine.calculateGVS(zoneData);

      comparisons.push({
        zoneId,
        zoneName: zoneData.zone.name,
        cityName: zoneData.city.name,
        monteCarlo: mc,
        scenario,
        milestones,
        gvs,
        currentPrice: zoneData.pricing[zoneData.pricing.length - 1]?.rtmPricePerSqft || 0
      });
    });

    return comparisons;
  }

  // ============================================================
  // GROWTH TRAJECTORY (FOR CHART)
  // ============================================================

  function generateGrowthTrajectory(zoneData, horizonQuarters) {
    const mc = monteCarloProjection(zoneData, horizonQuarters);
    const scenario = scenarioProjection(zoneData, horizonQuarters);
    const milestones = modelInfrastructureMilestones(zoneData, horizonQuarters);

    if (!mc || !scenario) return null;

    // Generate quarter labels
    const labels = [];
    for (let q = 0; q <= horizonQuarters; q++) {
      if (q === 0) labels.push('Now');
      else {
        const year = 2026 + Math.floor((q + 1) / 4);
        const quarter = ((q + 1) % 4) + 1;
        labels.push(`Q${quarter}'${String(year).slice(2)}`);
      }
    }

    return {
      labels,
      monteCarlo: mc,
      scenarios: scenario,
      milestones,
      datasets: {
        bullPath: scenario.scenarios.bull.path.map(p => p.price),
        basePath: scenario.scenarios.base.path.map(p => p.price),
        bearPath: scenario.scenarios.bear.path.map(p => p.price),
        p15Band: mc.projections.map(p => p.p15),
        p85Band: mc.projections.map(p => p.p85),
        p5Band: mc.projections.map(p => p.p5),
        p95Band: mc.projections.map(p => p.p95),
        median: mc.projections.map(p => p.median)
      }
    };
  }

  // ============================================================
  // INVESTMENT ROI CALCULATOR
  // ============================================================

  function calculateInvestmentROI(zoneData, investmentAmount, horizonQuarters) {
    const scenario = scenarioProjection(zoneData, horizonQuarters);
    if (!scenario) return null;

    const currentPrice = scenario.currentPrice;
    const sqftPurchased = investmentAmount / currentPrice;

    const results = {};
    for (const [key, data] of Object.entries(scenario.scenarios)) {
      const finalValue = sqftPurchased * data.finalPrice;
      const profit = finalValue - investmentAmount;
      const roi = (profit / investmentAmount) * 100;
      const annualizedROI = (Math.pow(finalValue / investmentAmount, 4 / horizonQuarters) - 1) * 100;

      results[key] = {
        scenarioName: data.name,
        color: data.color,
        investmentAmount,
        sqftPurchased: Math.round(sqftPurchased * 100) / 100,
        finalValue: Math.round(finalValue),
        profit: Math.round(profit),
        roi: Math.round(roi * 10) / 10,
        annualizedROI: Math.round(annualizedROI * 10) / 10
      };
    }

    return results;
  }

  // ============================================================
  // PUBLIC API
  // ============================================================

  return {
    SCENARIOS,
    monteCarloProjection,
    scenarioProjection,
    modelInfrastructureMilestones,
    compareZoneProjections,
    generateGrowthTrajectory,
    calculateInvestmentROI
  };
})();

window.ProjectionEngine = ProjectionEngine;
