import type { Doc } from "@/data/types";
import { appUrl } from "@/lib/backend";

// Machine-readable export of one document (JSON or XML), saved on the device. Privacy rule: whatever
// the app hides stays hidden, so masked fields and the ID number are exported in masked form only.

export const EXPORT_FORMAT = "dlu-document/1";
const SOURCE = "DigiLocker, Unlocked (student concept prototype; all data fictional)";

export interface ExportedDocument {
  format: string;
  exportedAt: string;
  source: string;
  document: {
    id: string;
    type: string;
    title: { en: string; hi: string };
    category: string;
    provenance: string;
    issuer: string;
    issuedOn: string;
    verification: { status: "issuer-verified" | "self-uploaded"; verifyUrl: string | null };
    identifier: { label: string; value: string; masked: true };
    fields: { key: string; label: string; value: string; masked: boolean }[];
  };
}

export function toExport(doc: Doc, profileId: string, now = new Date()): ExportedDocument {
  const issued = doc.provenance === "issued";
  return {
    format: EXPORT_FORMAT,
    exportedAt: now.toISOString(),
    source: SOURCE,
    document: {
      id: doc.id,
      type: doc.typeId,
      title: { en: doc.title.en, hi: doc.title.hi },
      category: doc.category,
      provenance: doc.provenance,
      issuer: doc.issuer,
      issuedOn: doc.issuedOn,
      verification: {
        status: issued ? "issuer-verified" : "self-uploaded",
        verifyUrl: issued ? appUrl(`v/${profileId}/${doc.id}`) : null,
      },
      identifier: { label: doc.idLabel.en, value: doc.idMasked, masked: true },
      fields: doc.fields.map(function field(f) {
        return {
          key: f.key,
          label: f.label.en,
          value: f.masked ?? f.value,
          masked: Boolean(f.masked),
        };
      }),
    },
  };
}

export function toJson(data: ExportedDocument): string {
  return `${JSON.stringify(data, null, 2)}\n`;
}

function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function toXml(data: ExportedDocument): string {
  const d = data.document;
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<!-- ${esc(data.source)} -->`,
    `<Document format="${esc(data.format)}" exportedAt="${esc(data.exportedAt)}" id="${esc(d.id)}" type="${esc(d.type)}">`,
    `  <Title lang="en">${esc(d.title.en)}</Title>`,
    `  <Title lang="hi">${esc(d.title.hi)}</Title>`,
    `  <Category>${esc(d.category)}</Category>`,
    `  <Provenance>${esc(d.provenance)}</Provenance>`,
    `  <Issuer>${esc(d.issuer)}</Issuer>`,
    `  <IssuedOn>${esc(d.issuedOn)}</IssuedOn>`,
    d.verification.verifyUrl
      ? `  <Verification status="${d.verification.status}" url="${esc(d.verification.verifyUrl)}"/>`
      : `  <Verification status="${d.verification.status}"/>`,
    `  <Identifier label="${esc(d.identifier.label)}" masked="true">${esc(d.identifier.value)}</Identifier>`,
    "  <Fields>",
  ];
  for (const f of d.fields) {
    lines.push(
      `    <Field key="${esc(f.key)}" label="${esc(f.label)}" masked="${f.masked}">${esc(f.value)}</Field>`,
    );
  }
  lines.push("  </Fields>", "</Document>", "");
  return lines.join("\n");
}

export function exportFileName(doc: Doc, ext: "json" | "xml", now = new Date()): string {
  return `${doc.id}-${now.toISOString().slice(0, 10)}.${ext}`;
}

export function saveFile(name: string, mime: string, text: string) {
  const blob = new Blob([text], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(function release() {
    URL.revokeObjectURL(url);
  }, 1000);
}
