const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

(async () => {
  fs.mkdirSync('evidence', { recursive: true });
  const browser = await chromium.launch();
  const sessions = {};
  async function login(username, district = 'grid') {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
    const page = await context.newPage();
    const base = `http://${district}.city.localhost:8080`;
    try {
      await page.goto(base + '/auth/login');
      await page.locator('#username').fill(username);
      await page.locator('#password').fill(process.env.LAB_PASSWORD);
      await page.locator('#kc-login').click();
      await page.waitForURL(url => url.origin === base && url.pathname === '/', { timeout: 60000 });
      await page.locator('body').waitFor();
      const cookies = (await context.cookies()).filter(c => c.name === `${district}_session`);
      if (!cookies.length) throw new Error('Authenticated session cookie missing');
      sessions[username] = cookies;
      console.log(`PASS real Chromium OIDC login: ${username} -> ${district}`);
      return { context, page, base };
    } catch (error) {
      await page.screenshot({ path: `evidence/login-failure-${username}.png`, fullPage: true });
      console.error(`Login failure for ${username}: ${await page.locator('body').innerText()}`);
      throw error;
    }
  }
  try {
    if (process.argv[2] === 'login') {
      for (const username of ['ivanov', 'petrova', 'dispatcher']) {
        const { context, page } = await login(username);
        if (username === 'dispatcher') await page.screenshot({ path: 'evidence/01-clean-grid.png', fullPage: true });
        await context.close();
      }
      fs.writeFileSync('/tmp/grid-browser-sessions.json', JSON.stringify(sessions), { mode: 0o600 });
    } else {
      const dispatcher = await login('dispatcher');
      await dispatcher.page.goto(dispatcher.base + '/journal');
      await dispatcher.page.screenshot({ path: 'evidence/02-dispatcher-journal.png', fullPage: true });
      const analyst = await login('analyst', 'soc');
      await analyst.page.screenshot({ path: 'evidence/03-soc-alerts.png', fullPage: true });
      await analyst.page.goto(analyst.base + '/logs');
      await analyst.page.screenshot({ path: 'evidence/04-soc-logs.png', fullPage: true });
      const log = fs.readFileSync('evidence/gitleaks-files.txt', 'utf8');
      const pytest = fs.readFileSync('evidence/pytest.txt', 'utf8');
      const doc = '<!doctype html><meta charset="utf-8"><title>Actual CI output</title><style>body{font:16px monospace;background:#101820;color:#eef6fa;padding:32px}pre{white-space:pre-wrap;overflow-wrap:anywhere}h1{font-size:23px}</style><h1>Фактический вывод Gitleaks и pytest из этого CI-прогона</h1><p>Это отображение сохранённых stdout/stderr. Исходные текстовые файлы приложены рядом.</p><pre>' + escape(log + '\n\n' + pytest) + '</pre>';
      fs.writeFileSync('evidence/check-results.html', doc);
      const output = await analyst.context.newPage();
      await output.goto('file://' + path.resolve('evidence/check-results.html'));
      await output.screenshot({ path: 'evidence/05-secret-scan-and-tests.png', fullPage: true });
      console.log('PASS actual application screenshots and unmodified CI-output rendering captured');
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error.message); process.exitCode = 1; });
