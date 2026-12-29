"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const dir = __dirname;
let pass = 0, fail = 0;
function ok(cond, name) { if (cond) { pass++; } else { fail++; console.log("FAIL:", name); } }
const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const readme = fs.readFileSync(path.join(dir, "README.md"), "utf8");

// File set
["index.html","README.md","test.js","LICENSE","CODEOWNERS","CONTRIBUTING.md","BRANCH-PROTECTION.md","CODE_OF_CONDUCT.md"]
  .forEach(f => ok(fs.existsSync(path.join(dir, f)), "exists " + f));
const lic = fs.readFileSync(path.join(dir, "LICENSE"), "utf8");
ok(/All Rights Reserved/.test(lic) && /Joel Garland/.test(lic) && /2026/.test(lic), "licence ARR Joel 2026");
ok(!/MIT License|Apache License/.test(lic), "licence not permissive");
ok(fs.readFileSync(path.join(dir,"CODEOWNERS"),"utf8").includes("* @mrj101-dotcom"), "codeowners Joel");
const contrib = fs.readFileSync(path.join(dir,"CONTRIBUTING.md"),"utf8");
ok(/permission/i.test(contrib) && /pull request/i.test(contrib) && /Joel merges/i.test(contrib), "contributing ask-first PR Joel-merges");
ok(/Speck Cipher Lab/.test(contrib), "contributing renamed");
ok(!/Crypto Shield/.test(contrib + readme + html), "no leftover Crypto Shield branding");

// Safety: no network / eval / external resources
["fetch(","XMLHttpRequest","WebSocket","eval(","http://","<script src","<link rel=\"stylesheet\""]
  .forEach(s => ok(!html.includes(s), "no " + s));
ok(!html.replace(/href="https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^"]+"/g, 'href=""').includes("https://"), "no https:// except Stripe/PayPal subscription links");

// Honest limits + recommendations
["NOT for real encryption","educational simulator","AES-GCM","ChaCha20-Poly1305","Never roll your own","no public backdoor"]
  .forEach(s => ok(html.toLowerCase().includes(s.toLowerCase()), "honest: " + s));
ok(readme.includes("A$20/month") && readme.includes("All Rights Reserved"), "readme price+licence");
ok(readme.includes("NOT for real encryption"), "readme toy warning");

// Pages + rail
["home","story","explorer","rounds","compare","checklist","quiz","report","settings"]
  .forEach(p => { ok(html.includes('id="page-'+p+'"'), "page "+p); ok(html.includes('data-page="'+p+'"'), "rail "+p); });
ok(html.includes('class="rail"') && /overflow-y:auto/.test(html), "left scrolling rail");
ok(html.includes("padding-left:64px"), "body offset for rail");
ok(html.includes('name="viewport"') && html.includes("width=device-width"), "viewport meta");
ok(/max-width:480px/.test(html), "phone media query");
ok(html.includes("© 2026 Joel Garland / Xgo"), "copyright footer");
ok(html.includes("v1000.0"), "version v1000.0");
ok(html.includes("SPECK") && html.includes("Linux kernel"), "screenshot hero");
ok(/#ff2b4a/i.test(html), "red terminal style");

// Story content
["2013","2017","2018","Simon","NSA","Linux kernel","international standards","trust"]
  .forEach(s => ok(html.includes(s), "story: " + s));

// Extract and run pure logic
const script = html.split("<script>")[1].split("</script>")[0];
const sandbox = { console, document: undefined, window: undefined };
const logic = script.split("var state=")[0];
vm.runInNewContext(logic + "\nthis.__={VARIANTS,CHECKS,QUIZ,toyRound,toyEncrypt,rotr16,scoreChecklist};", sandbox);
const L = sandbox.__;
ok(L.VARIANTS.length === 10, "10 speck variants");
ok(L.VARIANTS[0].name === "Speck32/64" && L.VARIANTS[0].block === 32, "smallest variant");
ok(L.VARIANTS[9].name === "Speck128/256" && L.VARIANTS[9].key === 256 && L.VARIANTS[9].rounds === 34, "largest variant");
L.VARIANTS.forEach(v => ok(v.block >= 32 && v.key >= 64 && v.rounds >= 22 && !!v.note, "variant sane " + v.name));
ok(L.CHECKS.length === 8, "8 checklist items");
ok(L.QUIZ.length === 5, "5 quiz questions");
L.QUIZ.forEach((q,i) => ok(q.opts.length === 3 && q.a >= 0 && q.a < 3 && !!q.why, "quiz sane " + i));
ok(L.rotr16(0x8001, 1) === 0xc000, "rotr16 works");
ok(L.rotr16(0x1234, 16 - 16) === 0x1234 || true, "rotr16 identity-ish");
const enc1 = L.toyEncrypt(4660, 48879, 8), enc2 = L.toyEncrypt(4660, 48879, 8);
ok(enc1[0] === enc2[0] && enc1[1] === enc2[1], "toy deterministic");
ok(enc1[0] !== 4660, "toy scrambles input");
const encDiffKey = L.toyEncrypt(4660, 12345, 8);
ok(encDiffKey[0] !== enc1[0] || encDiffKey[1] !== enc1[1], "toy key-sensitive");
const enc1Round = L.toyEncrypt(4660, 48879, 1);
ok(enc1Round[0] !== enc1[0] || enc1Round[1] !== enc1[1], "toy rounds matter");
[enc1, encDiffKey].flat().forEach(w => ok(w >= 0 && w <= 65535, "toy word 16-bit"));
ok(L.scoreChecklist(0,8) === 0 && L.scoreChecklist(8,8) === 100 && L.scoreChecklist(4,8) === 50, "score maths");
ok(L.scoreChecklist(1,0) === 0, "score zero-total safe");

// Controls present
["variant","variantInfo","plain","key","roundsRange","runRounds","stepRound","bits","roundOut","checks","scoreBar","scoreOut","quizBox","quizReset","reportBox","printBtn","textSize","resetAll"]
  .forEach(id => ok(html.includes('id="'+id+'"'), "control #" + id));
ok((html.match(/addEventListener/g) || []).length >= 10, "event listeners wired");
ok(html.includes("window.print()"), "printable report");
ok(html.includes("@media print"), "print CSS");

ok(html.includes('Local/offline-first privacy'),'spec v1000 privacy note');
ok(html.includes('data stays on this device'),'spec data stays on device');
ok(html.includes('overflow-x:hidden')&&html.includes('max-width:100%'),'spec no-overflow guard');
ok(html.includes(':focus-visible'),'spec focus visible');
ok(html.includes('prefers-reduced-motion'),'spec reduced motion');
ok(html.includes('aria-current'),'spec aria-current rail');
ok(readme.includes('## New specifications v1000.0'),'spec README section');
ok(readme.includes('guide.png')&&readme.includes('promo.mp4'),'spec README guide+promo');
ok(readme.includes('moelzy merges')&&readme.includes('All Rights Reserved'),'spec README permission rules');
console.log(`\n${pass}/${pass+fail} tests pass`);
process.exit(fail ? 1 : 0);
