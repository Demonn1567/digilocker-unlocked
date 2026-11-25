// Copies wireframes, flows and (redacted) current-app screenshots into the docs app and writes
// the current-app manifest so Before → After boards know which "Before" images exist.
import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const pub = join(root, "apps", "docs", "public");
const wire = join(pub, "wire");
rmSync(wire, { recursive: true, force: true });
mkdirSync(join(wire, "d1"), { recursive: true });
mkdirSync(join(wire, "d2"), { recursive: true });

function copyDir(from, to) {
  if (!existsSync(from)) return 0;
  let n = 0;
  for (const f of readdirSync(from)) {
    if (f.endsWith(".png")) {
      copyFileSync(join(from, f), join(to, f));
      n += 1;
    }
  }
  return n;
}

copyDir(join(root, "deliverables", "Draft 1a", "screens"), join(wire, "d1"));
copyDir(join(root, "deliverables", "Draft 2a", "screens"), join(wire, "d2"));
const sitemap = join(root, "deliverables", "Draft 2a", "00-sitemap.png");
if (existsSync(sitemap)) copyFileSync(sitemap, join(wire, "sitemap.png"));
for (const [draft, flow] of [[1, "w1"], [1, "w2"], [2, "w1"], [2, "w2"], [2, "w3"], [2, "onboarding"]]) {
  const from = join(root, "deliverables", `Draft ${draft}b`, `${flow}.png`);
  if (existsSync(from)) copyFileSync(from, join(wire, `flows-${draft}-${flow}.png`));
}

const current = join(root, "research", "current-app");
const currentOut = join(pub, "current");
rmSync(currentOut, { recursive: true, force: true });
mkdirSync(currentOut, { recursive: true });
const files = existsSync(current)
  ? readdirSync(current).filter(function isImage(f) {
      return /\.(png|jpe?g)$/i.test(f);
    })
  : [];
for (const f of files) copyFileSync(join(current, f), join(currentOut, f));
writeFileSync(join(root, "apps", "docs", "src", "content", "current-app.json"), JSON.stringify({ files }, null, 2));
console.log(`doc assets synced · current-app screenshots: ${files.length}`);
