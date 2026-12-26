import type { Company, CompanyStatus, RawCompany } from '../types';

const LEGAL_SUFFIX_RULES: Array<[RegExp, string]> = [
  [/\bpvt\.?\s*ltd\.?\b/g, 'private limited'],
  [/\bpvt\.?\b/g, 'private'],
  [/\bltd\.?\b/g, 'limited'],
];

const STATE_ALIASES: Record<string, string> = {
  TG: 'Telangana',
  TS: 'Telangana',
  UP: 'Uttar Pradesh',
  RJ: 'Rajasthan',
  TN: 'Tamil Nadu',
  WB: 'West Bengal',
  KA: 'Karnataka',
  MH: 'Maharashtra',
  KL: 'Kerala',
  GJ: 'Gujarat',
  DL: 'Delhi',
};

const STATUS_ALIASES: Record<string, string> = {
  active: 'Active',
  'strike off': 'Strike Off',
  'struck off': 'Strike Off',
  amalgamated: 'Amalgamated',
  'under liquidation': 'Under Liquidation',
};

export function normalizeCompanyNumber(value: unknown): string {
  return String(value ?? '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');
}

export function normalizeSearchText(value: unknown): string {
  let s = String(value ?? '').toLowerCase().trim();
  s = s.replace(/&/g, ' and ');
  s = s.replace(/[^\p{L}\p{N}\s]/gu, ' ');
  s = s.replace(/\s+/g, ' ').trim();

  for (const [re, replacement] of LEGAL_SUFFIX_RULES) {
    s = s.replace(re, replacement);
  }

  return s.replace(/\s+/g, ' ').trim();
}

export function splitOldNames(value: unknown): string[] {
  return String(value ?? '')
    .split(/[,/|;]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function cleanState(value: unknown): string {
  const s = String(value ?? '').trim();
  if (!s) return 'Unknown';
  return STATE_ALIASES[s.toUpperCase()] ?? s;
}

export function cleanStatus(value: unknown): CompanyStatus {
  const s = String(value ?? '').trim();
  if (!s) return 'Unknown';
  return STATUS_ALIASES[s.toLowerCase()] ?? s;
}

export function normalizeCompany(raw: RawCompany): Company | null {
  const companyNumber = normalizeCompanyNumber(raw.company_number);
  const name = String(raw.name ?? '').trim();

  if (!companyNumber || !name) return null;

  const oldNames = splitOldNames(raw.old_name);
  const oldNameNorm = oldNames.map(normalizeSearchText).join(' ');

  const paidRaw = raw.paid_up_capital_inr;
  const paid =
    paidRaw === null || paidRaw === undefined || paidRaw === ''
      ? null
      : Number(String(paidRaw).replace(/[^0-9.-]/g, ''));

  return {
    id: companyNumber,
    companyNumber,
    companyNumberNorm: companyNumber,
    name,
    nameNorm: normalizeSearchText(name),
    oldNames,
    oldNameNorm,
    state: cleanState(raw.state),
    status: cleanStatus(raw.status),
    incorporated: raw.incorporated ? String(raw.incorporated).trim() : null,
    paidUpCapitalInr: paid !== null && Number.isFinite(paid) ? paid : null,
  };
}