// ============================================================
// EXPORT CONTROLLER — PDF & CSV Generation
// ============================================================

const ExportController = (function() {

  // ============================================================
  // CSV EXPORT
  // ============================================================

  function exportZonesToCSV(cityAnalysis) {
    const headers = [
      'Rank', 'Zone', 'City', 'GVS Score', 'Classification', 'Recommendation',
      'Price/sqft', 'Rental Yield %', 'Undervaluation Index',
      'Infra Score', 'Market Score', 'Price Score', 'Rental Score',
      'Demographic Score', 'Supply Score', 'Anomalies'
    ];

    const rows = cityAnalysis.zones.map((z, i) => [
      i + 1,
      z.zoneName,
      cityAnalysis.city.name,
      z.gvs.score,
      z.gvs.classification.replace('_', ' '),
      z.gvs.recommendation.label,
      z.currentPrice,
      z.rentalYield,
      z.undervaluationIndex,
      z.gvs.factors.infrastructure.score,
      z.gvs.factors.marketDemand.score,
      z.gvs.factors.priceMomentum.score,
      z.gvs.factors.rentalAbsorption.score,
      z.gvs.factors.demographicGravity.score,
      z.gvs.factors.supplyRisk.score,
      z.anomalies.length
    ]);

    downloadCSV(headers, rows, `UGM_${cityAnalysis.city.name}_Zones_Report.csv`);
  }

  function exportInfraToCSV(projects, cityName) {
    const headers = [
      'Project', 'Type', 'Status', 'Budget (Cr)', 'Completion %',
      'Expected Completion', 'Impact Radius (km)', 'Price Impact %',
      'Government Body', 'Tender ID'
    ];

    const rows = projects.map(p => [
      p.name, p.type.replace('_', ' '), p.status.replace('_', ' '),
      p.budget, p.completionPct, p.expectedCompletion,
      p.impactRadiusKm, p.anticipatedPriceImpact,
      p.governmentBody, p.tenderId
    ]);

    downloadCSV(headers, rows, `UGM_${cityName}_Infrastructure_Report.csv`);
  }

  function downloadCSV(headers, rows, filename) {
    const csvContent = [
      headers.join(','),
      ...rows.map(r => r.map(v => typeof v === 'string' && v.includes(',') ? `"${v}"` : v).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  // ============================================================
  // PDF EXPORT (using html2canvas + jsPDF if available)
  // ============================================================

  async function exportToPDF(cityAnalysis) {
    if (typeof html2canvas === 'undefined' || typeof jspdf === 'undefined') {
      // Fallback to CSV
      UIController.showToast('PDF libraries not loaded. Exporting CSV instead.', 'info');
      exportZonesToCSV(cityAnalysis);
      return;
    }

    UIController.showToast('Generating PDF report...', 'info');

    try {
      const { jsPDF } = jspdf;
      const pdf = new jsPDF('landscape', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      // Cover page
      pdf.setFillColor(5, 8, 22);
      pdf.rect(0, 0, pageWidth, pageHeight, 'F');
      pdf.setTextColor(226, 232, 240);
      pdf.setFontSize(28);
      pdf.text('Urban Growth Modeling Report', pageWidth / 2, 50, { align: 'center' });
      pdf.setFontSize(16);
      pdf.setTextColor(148, 163, 184);
      pdf.text(cityAnalysis.city.name + ', ' + cityAnalysis.city.state, pageWidth / 2, 65, { align: 'center' });
      pdf.setFontSize(12);
      pdf.text('Generated: ' + new Date().toLocaleDateString('en-IN'), pageWidth / 2, 80, { align: 'center' });

      // KPI Summary
      pdf.setFontSize(14);
      pdf.setTextColor(226, 232, 240);
      pdf.text('Executive Summary', pageWidth / 2, 100, { align: 'center' });

      const kpis = cityAnalysis.kpis;
      pdf.setFontSize(10);
      pdf.setTextColor(148, 163, 184);
      const summaryLines = [
        `Average Growth Velocity Score: ${kpis.avgGVS}`,
        `Top Hotspot: ${kpis.topHotspot?.name} (Score: ${kpis.topHotspot?.score})`,
        `Average Price/sqft: ₹${kpis.avgPrice.toLocaleString()}`,
        `Infrastructure Pipeline: ₹${kpis.totalInfra.toLocaleString()} Cr`,
        `Average Rental Yield: ${kpis.avgYield}%`,
        `Undervalued Zones: ${kpis.undervaluedCount}`,
        `Market Sentiment: ${kpis.sentiment}`
      ];
      summaryLines.forEach((line, i) => {
        pdf.text(line, pageWidth / 2, 115 + i * 8, { align: 'center' });
      });

      // Zone rankings page
      pdf.addPage();
      pdf.setFillColor(5, 8, 22);
      pdf.rect(0, 0, pageWidth, pageHeight, 'F');
      pdf.setTextColor(226, 232, 240);
      pdf.setFontSize(16);
      pdf.text('Zone Rankings', 20, 20);

      pdf.setFontSize(9);
      let y = 35;
      pdf.setTextColor(148, 163, 184);
      pdf.text(['#', 'Zone', 'GVS', 'Price/sqft', 'Yield', 'UI', 'Action'].join('     '), 20, y);
      y += 8;

      cityAnalysis.zones.forEach((z, i) => {
        if (y > pageHeight - 20) {
          pdf.addPage();
          pdf.setFillColor(5, 8, 22);
          pdf.rect(0, 0, pageWidth, pageHeight, 'F');
          y = 20;
        }
        pdf.setTextColor(226, 232, 240);
        const line = `${(i+1).toString().padEnd(5)} ${z.zoneName.padEnd(30)} ${z.gvs.score.toString().padEnd(8)} ₹${z.currentPrice.toLocaleString().padEnd(12)} ${z.rentalYield}%    ${z.undervaluationIndex}    ${z.gvs.recommendation.label}`;
        pdf.text(line, 20, y);
        y += 7;
      });

      pdf.save(`UGM_${cityAnalysis.city.name}_Report.pdf`);
      UIController.showToast('PDF report downloaded!', 'success');

    } catch (err) {
      console.error('PDF generation error:', err);
      UIController.showToast('PDF generation failed. Downloading CSV instead.', 'error');
      exportZonesToCSV(cityAnalysis);
    }
  }

  return {
    exportZonesToCSV,
    exportInfraToCSV,
    exportToPDF
  };
})();

window.ExportController = ExportController;
