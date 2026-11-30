// Builds the one-page resume from src/data/resume.json, in two versions:
//   public/rourke-smith-software-engineer.pdf   no phone; the site's download, committed
//   out/Rourke_Smith_Resume.{docx,pdf}           with phone; for applications, never committed
// The PDF links to the portfolio with ?utm_source=..., so PostHog shows where a visit came from:
//   "resume-pdf" for the public download, "resume" for the applications version, or a company:
//   `pnpm resume acme` builds out/Rourke_Smith_Resume_acme.{docx,pdf} tagged utm_source=acme.
// The phone number is never stored in the repo: it comes from RESUME_PHONE, read from the
// environment or from an untracked .env file (see .env.example). Without it, only the public
// version is built.
// PDF conversion uses LibreOffice (Windows install, called through WSL interop, or `soffice` on PATH).
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  ExternalHyperlink,
  AlignmentType,
  LevelFormat,
  BorderStyle,
  TabStopType,
} from "docx";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const data = JSON.parse(fs.readFileSync(path.join(root, "src/data/resume.json"), "utf8"));
try {
  process.loadEnvFile(path.join(root, ".env"));
} catch {}
const phone = process.env.RESUME_PHONE?.trim() || "";

const company = (process.argv[2] || "").trim().toLowerCase();
if (company && !/^[a-z0-9][a-z0-9-]*$/.test(company)) {
  console.error(`Company tag "${company}" should be lowercase letters, digits and dashes, e.g. booz-allen`);
  process.exit(1);
}
const tagged = (url, source) => {
  const u = new URL(url);
  u.searchParams.set("utm_source", source);
  return u.href;
};

const FONT = "Calibri";
const INK = "222222";
const MUTED = "555555";
const ACCENT = "1F3A5F";
const RIGHT_TAB = 12240 - 2 * 864; // page width minus 0.6in margins

const run = (text, opts = {}) => new TextRun({ text, font: FONT, color: INK, size: 22, ...opts });
const link = (text, url) => new ExternalHyperlink({ link: url, children: [run(text, { color: ACCENT })] });

// "**bold**" segments -> bold runs
const rich = (text, opts = {}) =>
  text
    .split(/(\*\*[^*]+\*\*)/)
    .filter(Boolean)
    .map((part) => (part.startsWith("**") ? run(part.slice(2, -2), { ...opts, bold: true }) : run(part, opts)));

const sectionHeading = (text) =>
  new Paragraph({
    spacing: { before: 200, after: 80 },
    keepNext: true,
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: ACCENT, space: 2 } },
    children: [run(text.toUpperCase(), { bold: true, size: 22, color: ACCENT, characterSpacing: 20 })],
  });

const entryHeader = (left, right, { before = 100, keepNext = true } = {}) =>
  new Paragraph({
    spacing: { before, after: 20 },
    keepNext,
    tabStops: [{ type: TabStopType.RIGHT, position: RIGHT_TAB }],
    children: [...left, run("\t" + right, { color: MUTED })],
  });

const bullet = (text) =>
  new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 30 }, children: rich(text) });

const plain = (children, opts = {}) => new Paragraph({ spacing: { after: 30 }, ...opts, children });

const SEP = "  ·  ";
const joinRuns = (items) => items.flatMap((item, i) => (i ? [run(SEP), item] : [item]));

// An entry: header line + bullets. First entry in a section sits closer to the heading;
// entries without bullets don't need to keep with the next paragraph.
const entries = (list, { headerLeft }) =>
  list.flatMap((e, i) => [
    entryHeader(headerLeft(e), e.dates, { before: i === 0 ? 40 : 100, keepNext: e.bullets.length > 0 }),
    ...(e.stack ? [plain([run(e.stack, { italics: true, color: MUTED })])] : []),
    ...e.bullets.map(bullet),
  ]);

const titleOrg = (e) => [run(e.title, { bold: true }), run("  —  " + e.org)];

const makeDoc = (phone, source) =>
  new Document({
    creator: data.name,
    title: `${data.name} — Resume`,
    styles: { default: { document: { run: { font: FONT, size: 22, color: INK } } } },
    numbering: {
      config: [
        {
          reference: "bullets",
          levels: [
            {
              level: 0,
              format: LevelFormat.BULLET,
              text: "•",
              alignment: AlignmentType.LEFT,
              style: { paragraph: { indent: { left: 300, hanging: 220 } } },
            },
          ],
        },
      ],
    },
    sections: [
      {
        properties: {
          page: { size: { width: 12240, height: 15840 }, margin: { top: 720, bottom: 720, left: 864, right: 864 } },
        },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 20 },
            children: [run(data.name, { bold: true, size: 40, color: ACCENT })],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 40 },
            children: [run(`${data.headline}${SEP}${data.focus.join(" · ")}`, { color: MUTED })],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 60 },
            children: [run([data.location, data.email, phone].filter(Boolean).join(SEP))],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 60 },
            children: joinRuns([
              link(data.portfolio.label, tagged(data.portfolio.url, source)),
              ...data.links.map((l) => link(l.label, l.url)),
            ]),
          }),
          plain(rich(data.summary), { spacing: { before: 60, after: 40 } }),

          sectionHeading("Experience"),
          ...entries(data.experience, { headerLeft: titleOrg }),

          sectionHeading("Projects"),
          ...entries(data.projects, {
            headerLeft: (p) => [run(p.name, { bold: true }), run("  —  "), link(p.link.label, p.link.url)],
          }),

          sectionHeading("Skills"),
          ...data.skills.map((s, i) =>
            plain(
              [run(`${s.label}: `, { bold: true }), run(s.items)],
              i === data.skills.length - 1 ? { keepNext: true } : {},
            ),
          ),

          sectionHeading("Education"),
          ...entries(data.education, { headerLeft: titleOrg }),

          sectionHeading("Activities"),
          ...entries(data.activities, { headerLeft: titleOrg }),
        ],
      },
    ],
  });

const outDir = path.join(root, "out");
fs.mkdirSync(outDir, { recursive: true });

// ---- PDF via LibreOffice ----
const winSoffice = "/mnt/c/Program Files/LibreOffice/program/soffice.exe";
const onWsl = fs.existsSync(winSoffice);
const soffice = onWsl ? winSoffice : "soffice";
const toArg = (p) => (onWsl ? execFileSync("wslpath", ["-w", p]).toString().trim() : p);

// Writes <name>.docx and <name>.pdf into out/ and checks the PDF is exactly one page.
async function build(name, phone, source) {
  const docxPath = path.join(outDir, `${name}.docx`);
  fs.writeFileSync(docxPath, await Packer.toBuffer(makeDoc(phone, source)));
  execFileSync(soffice, ["--headless", "--convert-to", "pdf", "--outdir", toArg(outDir), toArg(docxPath)], {
    stdio: "ignore",
  });
  const pdfPath = path.join(outDir, `${name}.pdf`);
  const pages = (fs.readFileSync(pdfPath, "latin1").match(/\/Type\s*\/Page[^s]/g) || []).length;
  if (pages !== 1) {
    console.error(`${name}: ${pages} pages; expected 1. Trim content before publishing. (Left in out/.)`);
    process.exit(1);
  }
  return pdfPath;
}

// Public version: no phone. This is the one that ships with the site.
const pdfPublic = path.join(root, "public", "rourke-smith-software-engineer.pdf");
fs.copyFileSync(await build("Rourke_Smith_Resume_public", "", "resume-pdf"), pdfPublic);
console.log("public:      ", path.relative(root, pdfPublic), "(no phone, 1 page)");

// Applications version: with phone, stays in out/ (gitignored).
if (phone) {
  const name = company ? `Rourke_Smith_Resume_${company}` : "Rourke_Smith_Resume";
  const pdf = await build(name, phone, company || "resume");
  console.log(
    "applications:",
    path.relative(root, pdf),
    `+ .docx (with phone, 1 page, not committed; portfolio link tagged utm_source=${company || "resume"})`,
  );
} else {
  console.log("applications: skipped; set RESUME_PHONE in .env to build the version with your phone number");
}
