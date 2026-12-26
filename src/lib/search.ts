import Fuse from 'fuse.js';
import type { Company, SearchFilters, SearchResult } from '../types';
import { normalizeCompanyNumber, normalizeSearchText } from './normalize';

export function createCompanyFuse(companies: Company[]): Fuse<Company> {
  return new Fuse(companies, {
    includeScore: true,
    threshold: 0.35,
    distance: 100,
    ignoreLocation: true,
    minMatchCharLength: 2,
    shouldSort: false,
    useExtendedSearch: false,
    findAllMatches: false,
    keys: [
      { name: 'nameNorm', weight: 0.65 },
      { name: 'oldNameNorm', weight: 0.25 },
      { name: 'companyNumberNorm', weight: 0.10 },
    ],
  });
}

function matchesFilters(company: Company, filters: SearchFilters): boolean {
  if (filters.state && company.state !== filters.state) return false;
  if (filters.status && company.status !== filters.status) return false;
  return true;
}

function scoreCompanyNumber(company: Company, qNum: string): SearchResult | null {
  if (!qNum) return null;

  if (company.companyNumberNorm === qNum) {
    return { company, score: 0, reason: 'number-exact' };
  }
  if (company.companyNumberNorm.startsWith(qNum)) {
    return { company, score: 0.05, reason: 'number-prefix' };
  }
  if (company.companyNumberNorm.includes(qNum)) {
    return { company, score: 0.1, reason: 'number-substring' };
  }
  return null;
}

function scoreName(company: Company, q: string): SearchResult | null {
  if (!q) return null;

  if (company.nameNorm === q) {
    return { company, score: 0.15, reason: 'name-exact' };
  }
  if (company.oldNameNorm === q) {
    return { company, score: 0.2, reason: 'old-exact' };
  }
  if (company.nameNorm.startsWith(q)) {
    return { company, score: 0.25, reason: 'name-prefix' };
  }
  if (company.oldNameNorm.startsWith(q)) {
    return { company, score: 0.3, reason: 'old-prefix' };
  }
  return null;
}

function sortResults(results: SearchResult[]): SearchResult[] {
  return results.sort((a, b) => {
    if (a.score !== b.score) return a.score - b.score;
    const nameCmp = a.company.name.localeCompare(b.company.name);
    if (nameCmp !== 0) return nameCmp;
    return a.company.companyNumber.localeCompare(b.company.companyNumber);
  });
}

export function searchCompanies(
  companies: Company[],
  fuse: Fuse<Company>,
  rawQuery: string,
  filters: SearchFilters,
): SearchResult[] {
  const filtered = companies.filter((c) => matchesFilters(c, filters));
  const trimmed = rawQuery.trim();

  if (!trimmed) {
    return filtered.map((company) => ({
      company,
      score: 0,
      reason: 'filter',
    }));
  }

  const q = normalizeSearchText(trimmed);
  const qNum = normalizeCompanyNumber(trimmed);
  const numberMode = qNum.length >= 6 && /\d/.test(qNum);

  // Company-number exact/prefix/substring pre-pass.
  if (numberMode) {
    const numberMatches = filtered
      .map((company) => scoreCompanyNumber(company, qNum))
      .filter((r): r is SearchResult => r !== null);

    if (numberMatches.length > 0) {
      return sortResults(numberMatches);
    }
  }

  if (q.length < 2) return [];

  const byId = new Map(filtered.map((c) => [c.id, c]));
  const fuseResults = fuse.search(q);
  const results: SearchResult[] = [];

  for (const fuseResult of fuseResults) {
    const company = byId.get(fuseResult.item.id);
    if (!company) continue;

    const nameMatch = scoreName(company, q);
    if (nameMatch) {
      results.push(nameMatch);
      continue;
    }

    const fuseScore = fuseResult.score ?? 1;
    results.push({
      company,
      score: 0.4 + fuseScore * 0.6,
      reason: 'fuzzy',
    });
  }

  return sortResults(results);
}