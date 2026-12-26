import type { Company, RawCompany } from '../types';
import { normalizeCompany } from './normalize';

export async function loadCompanies(): Promise<Company[]> {
  const res = await fetch('/companies.json');
  if (!res.ok) {
    throw new Error(`Failed to load companies.json (${res.status})`);
  }

  const raw = (await res.json()) as RawCompany[];
  return raw
    .map(normalizeCompany)
    .filter((c): c is Company => c !== null);
}