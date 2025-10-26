import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';

const url = 'https://ibpfaui.qa.pepsico.com/login';

const opts = {
  chromeFlags: ['--headless'],
  onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
};

async function runLighthouse() {
  const chrome = await launch({ chromeFlags: opts.chromeFlags });
  const result = await lighthouse(url, { ...opts, port: chrome.port });
  await chrome.kill();

  console.log('Lighthouse Scores:');
  console.log({
    Performance: result.lhr.categories.performance.score * 100,
    Accessibility: result.lhr.categories.accessibility.score * 100,
    BestPractices: result.lhr.categories['best-practices'].score * 100,
    SEO: result.lhr.categories.seo.score * 100,
  });
}

runLighthouse();
