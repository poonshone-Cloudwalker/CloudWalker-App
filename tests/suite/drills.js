/* Console drills (src/js/features/570-drills.js, src/content/drills/drills.json, tools/validate-drills.js) in the real build:
 * validator, list and filter, preview, practice banner and cost meter, strict step (wrong choice changes nothing), the
 * three help levels, a lenient step, the final checks, redo, resume after a refresh, the readiness count, and phone width. */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const U = '__CW_APP__'; const dir = path.join(__dirname, 'pdrills'); fs.rmSync(dir, { recursive: true, force: true }); const errs = [];
const { validate } = require(path.join(process.env.CW_ROOT, 'tools/validate-drills.js'));
(async () => {
  const doc = JSON.parse(fs.readFileSync(path.join(process.env.CW_ROOT, 'src/content/drills/drills.json'), 'utf8'));
  console.log('1 validator: shipped drills valid:', validate(doc).length === 0, '| drills:', doc.drills.length, '| vendors:', JSON.stringify([...new Set(doc.drills.map(d => d.vendor))]));
  const broken = JSON.parse(JSON.stringify(doc)); broken.drills[0].steps[0].fields[0].options.forEach(o => { o.ok = false; }); broken.drills[1].checks[0].field = 'nope'; broken.drills[2].docLinks = [{ title: 'x', url: 'http://x' }];
  const be = validate(broken); console.log('2 validator catches: no ok option:', be.some(e => /exactly one option/.test(e)), '| bad check target:', be.some(e => /does not exist/.test(e)), '| non-https link:', be.some(e => /docLinks/.test(e)));
  let ctx = await chromium.launchPersistentContext(dir, { viewport: { width: 1024, height: 1100 } }); let p = ctx.pages()[0];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); });
  await p.goto(U); await p.waitForTimeout(1500); await p.click('[data-action="ob-skip"]');
  const nav = await p.evaluate(() => [...document.querySelectorAll('#nav a')].map(a => a.textContent.trim())); console.log('3 nav has Console drills:', nav.includes('Console drills'));
  await p.goto(U + '#/drills'); await p.waitForTimeout(300);
  console.log('4 list: cards:', await p.locator('.dl-card').count(), '| banner says practice mode:', /nothing here is real/.test(await p.locator('.dl-banner').innerText()));
  await p.click('[data-action="drills-vendor"][data-v="Azure"]'); console.log('5 Azure filter:', await p.locator('.dl-card').count(), '| all Azure:', await p.locator('.dl-card').evaluateAll(c => c.every(x => x.dataset.vendor === 'Azure')));
  await p.goto(U + '#/drills/aws-iam-role-ec2'); await p.waitForTimeout(300);
  console.log('6 preview lists the steps:', await p.locator('.dl-steplist li').count(), '| start button:', (await p.locator('[data-action="drills-start"]').count()) === 1);
  await p.click('[data-action="drills-start"]'); await p.waitForTimeout(300);
  console.log('7 run: step counter:', await p.locator('#dl-pos').innerText(), '| banner:', /Practice mode/.test(await p.locator('.dl-banner').innerText()), '| cost meter:', /\$0/.test(await p.locator('#dl-cost').innerText()), '| reset button:', (await p.locator('.dl-banner [data-action="drills-reset"]').count()) === 1);
  await p.click('#dl-submit'); console.log('8 submit with nothing chosen:', (await p.locator('#dl-msg strong').innerText()), '| still step 1:', await p.locator('#dl-pos').innerText());
  await p.selectOption('#dl-f-s1-trust', 'lambda'); await p.click('#dl-submit');
  console.log('9 wrong choice: message:', /Nothing was changed/.test(await p.locator('#dl-msg').innerText()), '| explanation shown:', /Only Lambda functions/.test(await p.locator('#dl-msg').innerText()), '| still step 1:', await p.locator('#dl-pos').innerText());
  await p.click('[data-action="drills-help"]'); const l1 = await p.locator('.dl-help').innerText(); await p.click('[data-action="drills-help"]'); const l2 = await p.locator('.dl-help').innerText(); await p.click('[data-action="drills-help"]'); const l3 = await p.locator('.dl-help').innerText();
  console.log('10 help levels grow:', /Nudge/.test(l1) && !/Hint/.test(l1), /Hint/.test(l2), /Filled in for you/.test(l3), '| help button gone at level 3:', (await p.locator('[data-action="drills-help"]').count()) === 0, '| answer filled:', await p.locator('#dl-f-s1-trust').inputValue());
  await p.click('#dl-submit'); await p.waitForTimeout(150); console.log('11 correct answer moves on:', await p.locator('#dl-pos').innerText(), '| success message:', /Done\./.test(await p.locator('#dl-msg').innerText()));
  await p.selectOption('#dl-f-s2-perm', 'admin'); await p.click('#dl-submit'); await p.waitForTimeout(150);
  console.log('12 lenient step accepts a broad choice with a warning:', /Accepted, but look at this/.test(await p.locator('#dl-msg').innerText()), '| now:', await p.locator('#dl-pos').innerText());
  await p.waitForTimeout(2000); await p.reload(); await p.waitForTimeout(1500); console.log('13 after a refresh still mid-drill:', await p.locator('#dl-pos').innerText());
  await p.selectOption('#dl-f-s3-role', 'reader'); await p.click('#dl-submit'); await p.waitForTimeout(200);
  console.log('14 done screen:', (await p.locator('#h-dl-r').innerText()), '| stats:', (await p.locator('#dl-stats').innerText()).replace(/\s+/g, ' '));
  console.log('15 failed check offers a redo:', await p.locator('.dl-checks li.bad').count(), 'bad,', await p.locator('.dl-checks li.ok').count(), 'ok,', await p.locator('[data-action="drills-redo"]').count(), 'redo button | docs links open safely:', await p.locator('a[target="_blank"]').evaluateAll(a => a.every(x => /noopener/.test(x.rel))));
  await p.click('[data-action="drills-redo"]'); await p.waitForTimeout(200); await p.selectOption('#dl-f-s2-perm', 'scoped'); await p.click('#dl-submit'); await p.waitForTimeout(200);
  console.log('16 after redo:', (await p.locator('#h-dl-r').innerText()));
  await p.goto(U + '#/readiness'); await p.waitForTimeout(300); console.log('17 readiness counts the drill:', /1 completed so far/.test(await p.locator('main').innerText()));
  /* cost meter */
  await p.goto(U + '#/drills/gcp-stop-idle-vm'); await p.click('[data-action="drills-start"]'); await p.waitForTimeout(200);
  console.log('18 cost meter starts at the base cost:', /\$240/.test(await p.locator('#dl-cost').innerText()));
  await p.selectOption('#dl-f-s1-vm', 'batch'); await p.click('#dl-submit'); await p.selectOption('#dl-f-s2-act', 'stop'); await p.click('#dl-submit'); await p.waitForTimeout(150);
  console.log('19 stopping the idle VM lowers the meter:', /\$180/.test(await p.locator('#dl-cost').innerText()));
  await p.click('.dl-banner [data-action="drills-reset"]'); await p.waitForTimeout(200); console.log('20 reset returns to step 1 and $240:', await p.locator('#dl-pos').innerText(), /\$240/.test(await p.locator('#dl-cost').innerText()));
  await p.setViewportSize({ width: 390, height: 800 }); await p.waitForTimeout(200);
  console.log('21 phone width: no sideways scroll:', await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), '| submit button at least 44px:', (await p.locator('#dl-submit').evaluate(b => b.getBoundingClientRect().height)) >= 44);
  console.log('22 page errors:', errs.length, errs.slice(0, 3)); await ctx.close();
})();
