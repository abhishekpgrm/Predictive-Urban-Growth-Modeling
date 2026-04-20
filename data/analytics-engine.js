// ============================================================
// PREDICTIVE ANALYTICS ENGINE
// Growth Velocity Score (GVS) + Statistical Models
// ============================================================

const AnalyticsEngine = (function() {

  // GVS Weight Configuration
  const WEIGHTS = {
    infrastructure: 0.30,
    marketDemand: 0.22,
    priceMomentum: 0.20,
    rentalAbsorption: 0.13,
    demographicGravity: 0.10,
    supplyRisk: 0.05
  };

  // ============================================================
  // FACTOR CALCULATORS
  // ============================================================

  function calculateInfrastructureScore(zoneData) {
    const projects = zoneData.infrastructure;
    if (!projects || projects.length === 0) return { score: 5, confidence: 0.5, details: [] };

    let totalScore = 0;
    const details = [];

    projects.forEach(p => {
      // Budget magnitude (log scale, higher budget = more impact)
      const budgetScore = p.budget > 0 ? Math.min(Math.log10(p.budget) / Math.log10(30000) * 100, 100) : 30;

      // Timeline proximity (closer completion = higher impact)
      const completionYear = parseInt(p.expectedCompletion.split('-')[0]);
      const completionQ = parseInt(p.expectedCompletion.split('Q')[1]);
      const currentYear = 2026;
      const yearsToComplete = Math.max(0.25, (completionYear + completionQ * 0.25) - (currentYear + 0.33));
      const timelineScore = Math.max(0, 100 - yearsToComplete * 20);

      // Completion progress (active construction = higher impact)
      const progressScore = p.completionPct > 50 ? 80 + (p.completionPct - 50) * 0.4 : p.completionPct * 1.2;

      // Government tier weight
      const govWeight = p.governmentBody.includes('NHAI') || p.governmentBody.includes('Indian Railways') ? 1.2 :
                        p.governmentBody.includes('MMRDA') || p.governmentBody.includes('BMRCL') ? 1.15 : 1.0;

      // Historical delivery weight based on project type
      const correlation = MockData.HISTORICAL_CORRELATIONS.find(c => c.projectType === p.type);
      const deliveryWeight = correlation ? correlation.avgPriceImpactPct / 30 : 0.5;

      const projectScore = (budgetScore * 0.3 + timelineScore * 0.25 + progressScore * 0.25 + p.anticipatedPriceImpact * 0.2) * govWeight * deliveryWeight;

      totalScore += projectScore;
      details.push({ name: p.name, type: p.type, score: Math.round(projectScore * 10) / 10, budget: p.budget, completion: p.completionPct });
    });

    // Normalize to 0-100
    const normalizedScore = Math.min(100, totalScore / Math.max(1, projects.length) * 1.5);
    const confidence = Math.min(1, 0.6 + projects.length * 0.05);

    return { score: Math.round(normalizedScore * 10) / 10, confidence: Math.round(confidence * 100) / 100, details };
  }

  function calculateMarketDemandScore(zoneData) {
    const listings = zoneData.listings;
    if (!listings || listings.length < 2) return { score: 50, confidence: 0.6 };

    const recent = listings.slice(-4);
    const earlier = listings.slice(-8, -4);

    // Listing growth velocity
    const recentAvg = recent.reduce((s, l) => s + l.activeListings, 0) / recent.length;
    const earlierAvg = earlier.length > 0 ? earlier.reduce((s, l) => s + l.activeListings, 0) / earlier.length : recentAvg * 0.8;
    const listingGrowth = earlierAvg > 0 ? ((recentAvg - earlierAvg) / earlierAvg) * 100 : 10;

    // Search volume spike
    const recentSearch = recent.reduce((s, l) => s + l.searchVolumeIndex, 0) / recent.length;
    const earlierSearch = earlier.length > 0 ? earlier.reduce((s, l) => s + l.searchVolumeIndex, 0) / earlier.length : recentSearch * 0.8;
    const searchGrowth = earlierSearch > 0 ? ((recentSearch - earlierSearch) / earlierSearch) * 100 : 10;

    // New launches rate
    const launchRate = recent.reduce((s, l) => s + l.newProjectLaunches, 0) / recent.length;
    const launchScore = Math.min(100, launchRate * 2);

    // Enquiry conversion
    const conversionAvg = recent.reduce((s, l) => s + l.enquiryConversionPct, 0) / recent.length;
    const conversionScore = Math.min(100, conversionAvg * 15);

    const score = Math.min(100, Math.max(0,
      listingGrowth * 0.3 + searchGrowth * 0.3 + launchScore * 0.2 + conversionScore * 0.2
    ));

    return {
      score: Math.round(score * 10) / 10,
      confidence: 0.8,
      listingGrowth: Math.round(listingGrowth * 10) / 10,
      searchGrowth: Math.round(searchGrowth * 10) / 10,
      launchRate: Math.round(launchRate),
      conversionRate: Math.round(conversionAvg * 10) / 10
    };
  }

  function calculatePriceMomentumScore(zoneData) {
    const pricing = zoneData.pricing;
    if (!pricing || pricing.length < 4) return { score: 50, confidence: 0.7 };

    const recent = pricing.slice(-4);
    const earlier = pricing.slice(-8, -4);

    // QoQ appreciation rate
    const appreciationRates = [];
    for (let i = 1; i < pricing.length; i++) {
      const rate = ((pricing[i].rtmPricePerSqft - pricing[i-1].rtmPricePerSqft) / pricing[i-1].rtmPricePerSqft) * 100;
      appreciationRates.push(rate);
    }
    const avgAppreciation = appreciationRates.reduce((s, r) => s + r, 0) / appreciationRates.length;

    // UC to RTM convergence speed
    const recentGap = recent.reduce((s, p) => s + (p.rtmPricePerSqft - p.ucPricePerSqft) / p.rtmPricePerSqft, 0) / recent.length;
    const earlierGap = earlier.length > 0 ? earlier.reduce((s, p) => s + (p.rtmPricePerSqft - p.ucPricePerSqft) / p.rtmPricePerSqft, 0) / earlier.length : recentGap;
    const gapConvergence = (earlierGap - recentGap) * 100;

    // Resale premium expansion
    const recentResalePremium = recent.reduce((s, p) => s + (p.resalePricePerSqft - p.rtmPricePerSqft) / p.rtmPricePerSqft, 0) / recent.length * 100;

    // Negotiation margin compression (lower = hotter market)
    const recentNegotiation = recent.reduce((s, p) => s + p.negotiationMarginPct, 0) / recent.length;
    const negotiationScore = Math.max(0, 100 - recentNegotiation * 12);

    const score = Math.min(100, Math.max(0,
      avgAppreciation * 15 + gapConvergence * 8 + recentResalePremium * 5 + negotiationScore * 0.2
    ));

    return {
      score: Math.round(score * 10) / 10,
      confidence: 0.85,
      avgAppreciation: Math.round(avgAppreciation * 100) / 100,
      ucToRtmGap: Math.round(recentGap * 1000) / 10,
      resalePremium: Math.round(recentResalePremium * 10) / 10,
      negotiationMargin: Math.round(recentNegotiation * 10) / 10
    };
  }

  function calculateRentalAbsorptionScore(zoneData) {
    const rental = zoneData.rental;
    const pricing = zoneData.pricing;
    if (!rental || rental.length < 4 || !pricing || pricing.length < 4) return { score: 50, confidence: 0.6 };

    const recent = rental.slice(-4);
    const recentPricing = pricing.slice(-4);

    // Rental yield
    const avgRent = recent.reduce((s, r) => s + r.monthlyRentPerSqft, 0) / recent.length;
    const avgPrice = recentPricing.reduce((s, p) => s + p.rtmPricePerSqft, 0) / recentPricing.length;
    const annualYield = (avgRent * 12 / avgPrice) * 100;

    // Vacancy rate delta
    const earlierRental = rental.slice(-8, -4);
    const recentVacancy = recent.reduce((s, r) => s + r.vacancyRatePct, 0) / recent.length;
    const earlierVacancy = earlierRental.length > 0 ? earlierRental.reduce((s, r) => s + r.vacancyRatePct, 0) / earlierRental.length : recentVacancy;
    const vacancyImprovement = earlierVacancy - recentVacancy;

    // Occupancy rate
    const avgOccupancy = recent.reduce((s, r) => s + r.occupancyRatePct, 0) / recent.length;

    // Corporate lease percentage (stability indicator)
    const corporatePct = recent.reduce((s, r) => s + r.corporateLeasePct, 0) / recent.length;

    // Rental growth rate
    const rentalGrowthRates = [];
    for (let i = 1; i < rental.length; i++) {
      rentalGrowthRates.push(((rental[i].monthlyRentPerSqft - rental[i-1].monthlyRentPerSqft) / rental[i-1].monthlyRentPerSqft) * 100);
    }
    const avgRentalGrowth = rentalGrowthRates.reduce((s, r) => s + r, 0) / rentalGrowthRates.length;

    const yieldScore = Math.min(40, annualYield * 8);
    const vacancyScore = Math.min(25, (vacancyImprovement + 5) * 3);
    const occupancyScore = (avgOccupancy / 100) * 20;
    const growthScore = Math.min(15, avgRentalGrowth * 10);

    const score = Math.min(100, Math.max(0, yieldScore + vacancyScore + occupancyScore + growthScore));

    return {
      score: Math.round(score * 10) / 10,
      confidence: 0.75,
      annualYield: Math.round(annualYield * 100) / 100,
      vacancyRate: Math.round(recentVacancy * 10) / 10,
      occupancyRate: Math.round(avgOccupancy * 10) / 10,
      corporateLeasePct: Math.round(corporatePct),
      rentalGrowthRate: Math.round(avgRentalGrowth * 100) / 100
    };
  }

  function calculateDemographicScore(zoneData) {
    const zone = zoneData.zone;

    // Employment hub proximity (inverse — closer = better)
    const employmentScore = Math.max(0, 100 - zone.employmentHubProximity * 4);

    // Income growth index
    const incomeScore = Math.min(100, zone.incomeGrowthIndex * 8);

    // Population density (moderate is best — too high = saturated, too low = underdeveloped)
    const densityScore = zone.populationDensity < 5000 ? zone.populationDensity / 100 :
                         zone.populationDensity < 15000 ? 80 :
                         Math.max(40, 100 - (zone.populationDensity - 15000) / 500);

    // Infrastructure (education + hospitals + retail)
    const amenityScore = Math.min(100, (zone.educationInstitutions * 3 + zone.hospitalDensity * 5 + (10 - zone.retailMallProximity) * 3));

    const score = employmentScore * 0.35 + incomeScore * 0.30 + densityScore * 0.15 + amenityScore * 0.20;
    const confidence = zone.populationDensity > 3000 ? 0.8 : 0.5;

    return {
      score: Math.round(Math.min(100, Math.max(0, score)) * 10) / 10,
      confidence,
      employmentProximity: zone.employmentHubProximity,
      incomeGrowthIndex: zone.incomeGrowthIndex,
      populationDensity: zone.populationDensity
    };
  }

  function calculateSupplyRiskScore(zoneData) {
    const listings = zoneData.listings;
    const pricing = zoneData.pricing;
    if (!listings || !pricing) return { score: 70, confidence: 0.6 };

    const recent = listings.slice(-4);

    // Inventory overhang (higher listings age = oversupply risk)
    const avgAge = recent.reduce((s, l) => s + l.avgListingAgeDays, 0) / recent.length;
    const overhangRisk = Math.min(1, avgAge / 120);

    // Builder tier distribution (more Tier-1 = less risk)
    const tier1Pct = recent.reduce((s, l) => s + l.builderTier1Pct, 0) / recent.length;
    const builderRisk = Math.max(0, 1 - tier1Pct / 60);

    // Negotiation margin as demand indicator
    const recentPricing = pricing.slice(-4);
    const avgNegotiation = recentPricing.reduce((s, p) => s + p.negotiationMarginPct, 0) / recentPricing.length;
    const demandRisk = Math.min(1, avgNegotiation / 10);

    // Combined risk (lower risk = higher score)
    const totalRisk = (overhangRisk * 0.4 + builderRisk * 0.3 + demandRisk * 0.3);
    const score = (1 - totalRisk) * 100;

    return {
      score: Math.round(Math.max(0, score) * 10) / 10,
      confidence: 0.7,
      overhangMonths: Math.round(avgAge / 30 * 10) / 10,
      tier1BuilderPct: Math.round(tier1Pct),
      riskLevel: totalRisk > 0.6 ? 'high' : totalRisk > 0.3 ? 'moderate' : 'low'
    };
  }

  // ============================================================
  // GROWTH VELOCITY SCORE (GVS) — COMPOSITE
  // ============================================================

  function calculateGVS(zoneData) {
    const infra = calculateInfrastructureScore(zoneData);
    const market = calculateMarketDemandScore(zoneData);
    const price = calculatePriceMomentumScore(zoneData);
    const rental = calculateRentalAbsorptionScore(zoneData);
    const demographic = calculateDemographicScore(zoneData);
    const supply = calculateSupplyRiskScore(zoneData);

    // Weighted sum with confidence
    const rawScore =
      WEIGHTS.infrastructure * infra.score * infra.confidence +
      WEIGHTS.marketDemand * market.score * market.confidence +
      WEIGHTS.priceMomentum * price.score * price.confidence +
      WEIGHTS.rentalAbsorption * rental.score * rental.confidence +
      WEIGHTS.demographicGravity * demographic.score * demographic.confidence +
      WEIGHTS.supplyRisk * supply.score * supply.confidence;

    // Momentum multiplier (3-quarter moving avg)
    const pricingHistory = zoneData.pricing;
    let momentumMultiplier = 1.0;
    if (pricingHistory && pricingHistory.length >= 3) {
      const last3 = pricingHistory.slice(-3);
      const avgGrowth = last3.reduce((s, p) => s + p.qoqAppreciation, 0) / 3;
      momentumMultiplier = 1 + (avgGrowth * 0.08);
    }

    // Risk discount
    const regulatoryRisk = supply.riskLevel === 'high' ? 0.3 : supply.riskLevel === 'moderate' ? 0.15 : 0.05;
    const oversupplyRisk = supply.score < 40 ? 0.25 : supply.score < 60 ? 0.10 : 0.03;
    const executionRisk = infra.confidence < 0.7 ? 0.2 : 0.05;
    const riskDiscount = 1 - (regulatoryRisk + oversupplyRisk + executionRisk) / 3;

    const finalScore = Math.min(100, Math.max(0, rawScore * momentumMultiplier * riskDiscount));

    // Classification
    let classification;
    if (finalScore >= 75) classification = 'tier1_hotspot';
    else if (finalScore >= 50) classification = 'emerging';
    else if (finalScore >= 25) classification = 'stable';
    else classification = 'cooling';

    // Investment recommendation
    let recommendation;
    if (finalScore >= 80) recommendation = { label: 'Strong Buy', color: '#10b981', icon: '🔥' };
    else if (finalScore >= 65) recommendation = { label: 'Buy', color: '#34d399', icon: '📈' };
    else if (finalScore >= 50) recommendation = { label: 'Hold', color: '#f59e0b', icon: '⏸️' };
    else if (finalScore >= 35) recommendation = { label: 'Watch', color: '#fb923c', icon: '👁️' };
    else recommendation = { label: 'Avoid', color: '#ef4444', icon: '⚠️' };

    return {
      score: Math.round(finalScore * 10) / 10,
      classification,
      recommendation,
      momentumMultiplier: Math.round(momentumMultiplier * 1000) / 1000,
      riskDiscount: Math.round(riskDiscount * 1000) / 1000,
      factors: {
        infrastructure: infra,
        marketDemand: market,
        priceMomentum: price,
        rentalAbsorption: rental,
        demographicGravity: demographic,
        supplyRisk: supply
      },
      weights: WEIGHTS
    };
  }

  // ============================================================
  // UNDERVALUATION INDEX
  // ============================================================

  function calculateUndervaluationIndex(zoneData, cityAvgYield, cityAvgPrice, maxInfraScore) {
    const rental = zoneData.rental;
    const pricing = zoneData.pricing;
    if (!rental || !pricing) return 0;

    const recent = rental.slice(-4);
    const recentPricing = pricing.slice(-4);

    const avgRent = recent.reduce((s, r) => s + r.monthlyRentPerSqft, 0) / recent.length;
    const avgPrice = recentPricing.reduce((s, p) => s + p.rtmPricePerSqft, 0) / recentPricing.length;
    const zoneYield = (avgRent * 12 / avgPrice) * 100;

    const infraScore = calculateInfrastructureScore(zoneData).score;
    const priceRelative = avgPrice / cityAvgPrice;

    const ui = (zoneYield / Math.max(cityAvgYield, 0.01)) * (infraScore / Math.max(maxInfraScore, 1)) * (1 / Math.max(priceRelative, 0.01));

    return Math.round(Math.min(10, ui) * 100) / 100;
  }

  // ============================================================
  // ANOMALY DETECTION
  // ============================================================

  function detectAnomalies(zoneData) {
    const anomalies = [];
    const pricing = zoneData.pricing;
    const listings = zoneData.listings;

    if (pricing && pricing.length >= 6) {
      // Price spike detection
      const rates = [];
      for (let i = 1; i < pricing.length; i++) {
        rates.push(((pricing[i].rtmPricePerSqft - pricing[i-1].rtmPricePerSqft) / pricing[i-1].rtmPricePerSqft) * 100);
      }
      const mean = rates.reduce((s, r) => s + r, 0) / rates.length;
      const stdDev = Math.sqrt(rates.reduce((s, r) => s + Math.pow(r - mean, 2), 0) / rates.length);
      const lastRate = rates[rates.length - 1];

      if (Math.abs(lastRate - mean) > 2 * stdDev) {
        anomalies.push({
          type: lastRate > mean ? 'price_spike' : 'price_drop',
          severity: 'high',
          message: `Unusual ${lastRate > mean ? 'surge' : 'decline'} in price: ${lastRate.toFixed(1)}% vs avg ${mean.toFixed(1)}%`,
          value: lastRate,
          expected: mean
        });
      }
    }

    if (listings && listings.length >= 6) {
      // Listing volume anomaly
      const volumes = listings.map(l => l.activeListings);
      const mean = volumes.reduce((s, v) => s + v, 0) / volumes.length;
      const lastVolume = volumes[volumes.length - 1];
      if (lastVolume > mean * 1.5) {
        anomalies.push({
          type: 'listing_surge',
          severity: 'medium',
          message: `Listing volume ${Math.round((lastVolume/mean - 1) * 100)}% above average`,
          value: lastVolume,
          expected: Math.round(mean)
        });
      }

      // Search volume spike
      const searches = listings.map(l => l.searchVolumeIndex);
      const searchMean = searches.reduce((s, v) => s + v, 0) / searches.length;
      const lastSearch = searches[searches.length - 1];
      if (lastSearch > searchMean * 1.6) {
        anomalies.push({
          type: 'search_spike',
          severity: 'medium',
          message: `Search interest ${Math.round((lastSearch/searchMean - 1) * 100)}% above normal`,
          value: lastSearch,
          expected: Math.round(searchMean)
        });
      }
    }

    return anomalies;
  }

  // ============================================================
  // LINEAR REGRESSION
  // ============================================================

  function linearRegression(x, y) {
    const n = x.length;
    let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;
    for (let i = 0; i < n; i++) {
      sumX += x[i];
      sumY += y[i];
      sumXY += x[i] * y[i];
      sumX2 += x[i] * x[i];
    }
    const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;

    // R-squared
    const yMean = sumY / n;
    let ssRes = 0, ssTot = 0;
    for (let i = 0; i < n; i++) {
      const predicted = slope * x[i] + intercept;
      ssRes += Math.pow(y[i] - predicted, 2);
      ssTot += Math.pow(y[i] - yMean, 2);
    }
    const rSquared = ssTot > 0 ? 1 - (ssRes / ssTot) : 0;

    return { slope, intercept, rSquared, predict: (xVal) => slope * xVal + intercept };
  }

  function predictPriceFromInfra(zoneData) {
    const infra = zoneData.infrastructure;
    const pricing = zoneData.pricing;
    if (!infra || !pricing || infra.length === 0) return null;

    const totalInfraBudget = infra.reduce((s, p) => s + p.budget, 0);
    const avgCompletion = infra.reduce((s, p) => s + p.completionPct, 0) / infra.length;

    const x = pricing.map((_, i) => i);
    const y = pricing.map(p => p.rtmPricePerSqft);
    const reg = linearRegression(x, y);

    // Project 8 quarters (2 years) ahead
    const projections = [];
    for (let i = 0; i < 8; i++) {
      const qIdx = pricing.length + i;
      const baseProjected = reg.predict(qIdx);
      // Infrastructure boost factor
      const infraBoost = 1 + (totalInfraBudget / 100000) * (avgCompletion / 100) * 0.02;
      projections.push({
        quarter: `Q${(i % 4) + 1}-${2027 + Math.floor(i / 4)}`,
        projectedPrice: Math.round(baseProjected * infraBoost),
        confidence: Math.max(0.5, reg.rSquared - i * 0.03)
      });
    }

    return { regression: reg, projections, totalInfraBudget, avgCompletion };
  }

  // ============================================================
  // TREND DECOMPOSITION
  // ============================================================

  function decomposeTrend(data) {
    const n = data.length;
    if (n < 4) return null;

    // Simple moving average for trend
    const windowSize = 4;
    const trend = [];
    for (let i = 0; i < n; i++) {
      const start = Math.max(0, i - Math.floor(windowSize / 2));
      const end = Math.min(n, i + Math.ceil(windowSize / 2));
      const window = data.slice(start, end);
      trend.push(window.reduce((s, v) => s + v, 0) / window.length);
    }

    // Seasonal component (deviation from trend)
    const seasonal = data.map((v, i) => v - trend[i]);

    // Residual
    const residual = data.map((v, i) => v - trend[i] - seasonal[i]);

    return { trend, seasonal, residual };
  }

  // ============================================================
  // CITY-WIDE ANALYTICS
  // ============================================================

  function analyzeCityZones(cityId) {
    const zoneDataList = MockData.getCityData(cityId);

    // Calculate GVS for all zones
    const zoneScores = zoneDataList.map(zd => {
      const gvs = calculateGVS(zd);
      const anomalies = detectAnomalies(zd);
      return {
        zoneId: zd.zone.id,
        zoneName: zd.zone.name,
        zoneType: zd.zone.type,
        maturity: zd.zone.maturity,
        lat: zd.zone.lat,
        lng: zd.zone.lng,
        gvs,
        anomalies,
        currentPrice: zd.pricing[zd.pricing.length - 1]?.rtmPricePerSqft || 0,
        rentalYield: 0,
        undervaluationIndex: 0
      };
    });

    // Calculate city averages for undervaluation index
    const cityAvgPrice = zoneScores.reduce((s, z) => s + z.currentPrice, 0) / zoneScores.length;
    const yields = zoneDataList.map(zd => {
      const r = zd.rental.slice(-4);
      const p = zd.pricing.slice(-4);
      const avgRent = r.reduce((s, x) => s + x.monthlyRentPerSqft, 0) / r.length;
      const avgPrice = p.reduce((s, x) => s + x.rtmPricePerSqft, 0) / p.length;
      return (avgRent * 12 / avgPrice) * 100;
    });
    const cityAvgYield = yields.reduce((s, y) => s + y, 0) / yields.length;
    const maxInfraScore = Math.max(...zoneScores.map(z => z.gvs.factors.infrastructure.score), 1);

    // Attach undervaluation index and yield
    zoneScores.forEach((z, i) => {
      z.rentalYield = Math.round(yields[i] * 100) / 100;
      z.undervaluationIndex = calculateUndervaluationIndex(zoneDataList[i], cityAvgYield, cityAvgPrice, maxInfraScore);
    });

    // Sort by GVS score
    zoneScores.sort((a, b) => b.gvs.score - a.gvs.score);

    // City-level KPIs
    const avgGVS = zoneScores.reduce((s, z) => s + z.gvs.score, 0) / zoneScores.length;
    const topHotspot = zoneScores[0];
    const avgPrice = Math.round(cityAvgPrice);
    const totalInfra = MockData.getInfrastructureByCity(cityId).reduce((s, p) => s + p.budget, 0);
    const avgYield = Math.round(cityAvgYield * 100) / 100;
    const undervaluedCount = zoneScores.filter(z => z.undervaluationIndex > 1.5).length;
    const totalAnomalies = zoneScores.reduce((s, z) => s + z.anomalies.length, 0);

    // Market sentiment
    const bullishZones = zoneScores.filter(z => z.gvs.score >= 60).length;
    const sentiment = bullishZones > zoneScores.length * 0.5 ? 'Bullish' :
                      bullishZones > zoneScores.length * 0.25 ? 'Neutral' : 'Bearish';

    return {
      cityId,
      city: MockData.CITIES[cityId],
      zones: zoneScores,
      kpis: {
        avgGVS: Math.round(avgGVS * 10) / 10,
        topHotspot: topHotspot ? { name: topHotspot.zoneName, score: topHotspot.gvs.score } : null,
        avgPrice,
        totalInfra,
        avgYield,
        undervaluedCount,
        totalAnomalies,
        sentiment
      },
      zoneDataList
    };
  }

  // ============================================================
  // HEATMAP DATA GENERATION
  // ============================================================

  function generateHeatmapData(cityAnalysis) {
    const points = [];
    cityAnalysis.zones.forEach(z => {
      const intensity = z.gvs.score / 100;
      // Create a cluster of points around each zone for smoother heatmap
      const spread = 0.008;
      const numPoints = Math.max(3, Math.round(intensity * 10));

      for (let i = 0; i < numPoints; i++) {
        const angle = (i / numPoints) * Math.PI * 2;
        const r = Math.random() * spread;
        points.push([
          z.lat + Math.cos(angle) * r,
          z.lng + Math.sin(angle) * r,
          intensity
        ]);
      }
      // Center point with full intensity
      points.push([z.lat, z.lng, intensity]);
    });
    return points;
  }

  // ============================================================
  // PUBLIC API
  // ============================================================

  return {
    calculateGVS,
    calculateUndervaluationIndex,
    detectAnomalies,
    linearRegression,
    predictPriceFromInfra,
    decomposeTrend,
    analyzeCityZones,
    generateHeatmapData,
    WEIGHTS,
    calculateInfrastructureScore,
    calculateMarketDemandScore,
    calculatePriceMomentumScore,
    calculateRentalAbsorptionScore,
    calculateDemographicScore,
    calculateSupplyRiskScore
  };
})();

window.AnalyticsEngine = AnalyticsEngine;
