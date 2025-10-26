import fs from 'fs';

const playwright = JSON.parse(fs.readFileSync('playwright-perf-results.json', 'utf-8'));
const lighthouse = JSON.parse(fs.readFileSync('lighthouse-report.json', 'utf-8'));
const k6 = JSON.parse(fs.readFileSync('k6-results.json', 'utf-8'));

const merged = {
  timestamp: new Date().toISOString(),
  playwright,
  lighthouseSummary: {
    performance: lighthouse.categories.performance.score * 100,
    accessibility: lighthouse.categories.accessibility.score * 100,
    bestPractices: lighthouse.categories['best-practices'].score * 100,
    seo: lighthouse.categories.seo.score * 100
  },
  k6Summary: {
    vus: k6.state.vus_active,
    avgDuration: k6.metrics.http_req_duration.avg,
    p95Duration: k6.metrics.http_req_duration['p(95)'],
    failRate: k6.metrics.http_req_failed.rate
  }
};

fs.writeFileSync('perf-summary.json', JSON.stringify(merged, null, 2));
console.log("✅ Aggregated report written to perf-summary.json");
