Stage - 1
ok i will use deep seek but first lets divide it into stages and then for the first stage gimme a proper prompt

You are a senior frontend engineer and search/UX designer helping me build a 3-hour take-home project for FileSure (filesure.in).

CONTEXT:

FileSure holds official Indian company/LLP records, including master data, directors, financials, filings, and MCA documents.

I must build a public company search page over a provided list of 600 made-up companies.

The target audience is CAs, lawyers, and business owners.

Design matters just as much as code. The application should look like a real feature that could go live on filesure.in tomorrow. It must be clean, trustworthy, professional, and responsive on both mobile and desktop.

Avoid flashy, generic AI-template designs.

FUNCTIONAL REQUIREMENTS:
1. Search by company name, old name, or company number (CIN/LLPIN), including spelling mistakes and fuzzy matches.
2. Show enough information to distinguish similar companies, including current name, old name, company number, state, and status.
3. Filter by state and status.
4. Provide a clear empty/default state and a no-match state explaining what users should try next.
5. Allow users to download the company list as CSV.
6. Deploy on a free hosting platform, preferably Vercel or Netlify.
7. Use React + Vite + TypeScript + Tailwind CSS.


YOUR TASK FOR THIS STAGE:

Give me a concise but concrete Stage 1 plan covering the following:

1. DATA AUDIT AND NORMALIZATION
- Confirm the fields available: current name, old name, company number, state, status, and anything else.
- Propose normalization rules for trimming whitespace, handling capitalization, missing/blank values, and multiple old names separated by commas or slashes.
- Explain how to format and normalize CIN/LLPIN values by converting to uppercase and removing spaces and hyphens.
- Explain how to clean up inconsistent status and state values.
- Suggest an exact TypeScript type for a Company record.
2. SEARCH ARCHITECTURE (FUSE.JS OR EQUIVALENT)
- Propose the exact Fuse.js configuration, including keys, weights, threshold, distance, ignoreLocation, minMatchCharLength, and includeScore.
- Explain how to make company-number searches reliable using exact matching, substring matching, and fuzzy fallback.
- Explain how name and old-name searches should use fuzzy matching.
- Explain how to rank search results.
- Ensure companies with nearly identical names remain distinguishable.
3. UI/UX SPECIFICATION

Provide desktop and mobile layout wireframes using text or ASCII.

Explain what each result row/card should display and the priority order of information.

Specify:
- Search bar behavior.
- State and status filters.
- Active filter chips.
- Clear-all functionality.
- Result count.
- Empty/default state.
- No-match state.
- Suggested next actions when no results are found.
- CSV download button placement.
Recommend typography, colors, spacing, and visual styling appropriate for compliance professionals.

The design should feel like a trustworthy Indian corporate information platform.

4. APP SCAFFOLD AND FILE STRUCTURE

Recommend a React + Vite + TypeScript + Tailwind project structure.

Explain how the 600-company dataset should be stored, preferably in public/companies.json or CSV, and loaded into the application.

Define the initial component breakdown, including:
- SearchBar
- Filters
- ResultList
- CompanyCard / CompanyRow
- EmptyState
- NoResults
- Header
- Pagination (if needed)
Provide the initial scaffold files and code needed to get a running application skeleton:
- package.json
- Vite configuration
- Tailwind setup
- index.css
- App.tsx skeleton
- Company data loader
- First-pass Fuse.js search utility with the proposed configuration
Keep the code practical and ready to implement.

5. TEST CHECKLIST

Provide 10–12 concrete test cases I should verify, including:
- Misspelled company name.
- Old company name search.
- Company number with spaces.
- Company number without spaces.
- Similar company names.
- State and status filter combination.
- Empty search query.
- No-match query.
- Very long query and special characters.
- CSV download.
- Mobile viewport responsiveness.
- Missing or inconsistent dataset values.
6. RISKS AND TRADE-OFFS

Explain likely mistakes and edge cases involving:
- Fuse.js fuzzy matching.
- Search ranking.
- Filtering.
- CSV download and escaping.
- Duplicate company records.
- Missing values.
- Mobile layout.
- Performance and unnecessary re-rendering.
IMPORTANT INSTRUCTIONS:
- Keep the response focused, actionable, and specific to this FileSure project.
- Do not give me a generic frontend development tutorial.
- Prioritize implementation decisions that make sense within a strict 3-hour deadline.
- Do not overengineer the application.
- Clearly distinguish essential features from optional enhancements.
- If the dataset sample is missing essential fields, ask only the necessary clarifying questions. Otherwise, state your assumptions and proceed.
- Provide working code rather than vague pseudocode wherever possible.
- The final result should be something I can implement directly after reviewing your plan.

We need answer to the user. Need produce Stage 1 plan concise concrete for FileSure. Need inspect dataset. We have companies.csv content. Need answer covering data audit normalization, exact TS type, Fuse config, company number search reliability, ranking, distinguish similar names. UI/UX ASCII wireframes desktop mobile, row priority, search behavior filters chips clear count empty/no match next actions CSV placement, typography colors spacing styling. App scaffold file structure, storage loading, component breakdown, initial scaffold files and code: package.json Vite config Tailwind setup index.css App.tsx skeleton data loader first-pass Fuse utility. Test checklist 10-12, risks tradeoffs. Need not overengineer. Need mention assumptions. Need maybe ask clarifying if missing essential fields? Dataset fields: company_number,name,old_name,state,incorporated,status,paid_up_capital_inr. No sample missing? Need note statuses observed: Active, Strike Off, Amalgamated, Under Liquidation. States observed: Uttar Pradesh, Rajasthan, Tamil Nadu, West Bengal, Karnataka, Telangana, Maharashtra, Kerala, Gujarat, Delhi. Company numbers format: U + 5 digits + 2 letters + 4 digits + PTC/PLC + 6 digits? Example U63241UP2023PTC100000. Need normalize uppercase remove spaces hyphens. old_name single mostly, sometimes blank; "Pvt Ltd" vs "Private Limited" inconsistent, need normalize old names for search? Need preserve display old name, maybe oldNameNormalized. Missing old_name blank. Paid capital numeric. Need exact TS type.

Need maybe include normalization functions. Need propose CSV loading via fetch('/companies.csv') and parse? Could store public/companies.json for speed. But user says preferably companies.json or CSV. Need recommend public/companies.json because parsed and typed; if CSV provided, convert at build/script. But initial code loader fetch /companies.json. Maybe mention if only CSV, use papaparse? But no need add dependency? We can provide code for JSON. Need include package.json dependencies: react, react-dom, fuse.js; dev vite, typescript, @vitejs/plugin-react, tailwindcss, postcss, autoprefixer. Tailwind v3? Use stable. Vite config. Tailwind setup. index.css. App skeleton with search, filters, chips, count, CSV button. Need maybe include SearchBar? But code skeleton can be in App. Need Fuse utility. Need data loader. Need types.

Need ensure code compiles. Need provide practical. Could include main.tsx? User didn't list but scaffold. Need maybe include companies.json path. Need include types.ts, lib/normalize.ts, lib/search.ts, lib/csv.ts, hooks/useCompanies? Need concise. Need code for normalize. Need exact Fuse config. Need include score ranking with exact/substring boosts. Need distinguish similar names: display number, old name, state, status, incorporated; add search match reason maybe "matched old name"; dedupe? Dataset has duplicate names but different numbers/state; don't merge. Need sort by ranking: exact normalized company number; exact name; prefix; old name exact; Fuse score; status? Need mention deterministic tie-breakers: exact company number first, then exact name, then old name exact, then prefix, then Fuse score, then incorporated desc? Or name? Need avoid merging duplicate names. Use unique id = normalized company number. Results key companyNumber. Need show duplicate name records separately.

Need Fuse config exact. Keys: name, oldName, companyNumber, maybe state/status? But filters separate, not fuzzy search for state/status. Need include companyNumber in keys with weight? Fuse fuzzy on company number could produce junk. Better search architecture: split query. If query looks like company number (contains digits and length >= 6 or regex /^[A-Z0-9-]+$/ after normalize), do exact/substring first then fuzzy fallback only if no exact/substring. For general query: Fuse on name and oldName, keys weights: name 0.7 oldName 0.25 companyNumber 0.05? But company number fuzzy fallback. Need exact config:
const fuse = new Fuse(companies, {
keys: [
{ name: 'nameNorm', weight: 0.65 },
{ name: 'oldNameNorm', weight: 0.25 },
{ name: 'companyNumberNorm', weight: 0.10 },
],
threshold: 0.35,
distance: 100,
ignoreLocation: true,
minMatchCharLength: 3,
includeScore: true,
shouldSort: true,
findAllMatches: false,
useExtendedSearch: false,
});
But if minMatchCharLength 3 and query shorter? Could block 2-char? Need maybe 2. Fuse minMatchCharLength 2 to allow "BP"? For company search, 3 is okay? But user may type "TS"? Hmm. Need mention minMatchCharLength: 2, threshold 0.35. For old names with Pvt Ltd normalized. Need separate exact/substring pre-pass. Need Fuse config with keys normalized fields. Need include score. Need include ignoreLocation true. Distance 100. includeScore true. threshold 0.35. Maybe threshold 0.4 for fuzzy? For professional, 0.35. Need "spelling mistakes" e.g. "Bluepak" vs Bluepeak threshold. Fuse threshold 0.35 works.

Need ranking: compute normalized query. If company number query: exact companyNumberNorm === q -> rank 0; startsWith -> 1; includes -> 2; Fuse fallback. For name: exact nameNorm === q -> 0; oldNameNorm exact -> 0.5; prefix -> 1; word prefix? Then Fuse score. Need combine with base score and filters. Need formula:
type Ranked = { company; score; matchType }
function scoreResult(company, q) {
const qn = normalizeQuery(q)
const cnum = company.companyNumberNorm
if (cnum === qn) return 0
if (cnum.startsWith(qn)) return 0.05
if (cnum.includes(qn)) return 0.1
const n = company.nameNorm
if (n === qn) return 0.15
if (n.startsWith(qn)) return 0.2
const old = company.oldNameNorm
if (old === qn) return 0.25
if (old.startsWith(qn)) return 0.3
// Fuse score 0..1 -> 0.4 + score*0.6
return 0.4 + fuseScore * 0.6
}
But if no Fuse result? not included. Need use Fuse result map.

Need "nearly identical names remain distinguishable": display full current name, company number monospace, old name label, state, status badge; not truncate company number; sort identical names by state/status maybe; show "2 matches for this name" no. Maybe row min height. Include old name in muted line. Use number as unique key. Avoid grouping.

Need UI wireframes ASCII. Desktop:
Header: FileSure logo left, "Company Search" nav? maybe.
Main max-w 6xl. Hero title "Search Indian company and LLP records" subtitle.
Search bar with icon, clear, CSV button right. Filters row: State select, Status select, active chips, Clear all. Result count + sort? no sort.
Result list table-like cards.
Row:
[Name bold] [Status badge]
CIN: U... monospace | State | Incorporated | Paid-up capital
Formerly: Old Name (if any)
Maybe "Company number" copy? no.

Mobile: stacked, search full width, filters horizontal scroll or two selects, cards.

Need include empty/default state: before query/filters? "Search 600 company records" with sample chips "Try: Bluepeak, U63241UP2023PTC100000, Everline Foods" and note "Use company name, former name, or CIN/LLPIN." But if no query and no filters, show all? Requirement clear empty/default. For search page, default could show all companies paginated? Or default state with all? Need decide. For compliance, default showing 600 records may be useful. But user wants clear empty/default. I'd do default = show all 600 if no query/filters with result count and hint. But "empty/default state" maybe default no query. If default shows all, no empty state. Could show all and small "Showing all 600 companies. Start typing..." That's clear. Or show empty state with no results until query. But filters state/status should work with no query. If default no query no filters, showing all is okay and CSV. Need no-match state only when query/filters produce zero. Empty/default state: if no query and no filters, show all records plus hint? Hmm "clear empty/default state" means default state before search. Could show "Search by name, former name, or company number" with sample chips and all? For 600, showing all is not empty. But might be acceptable: default state includes intro and all 600. However requirement "Provide a clear empty/default state and no-match state". Better: default when no query and no filters: show an "empty/default" panel with search guidance and sample chips; do not list all 600 until query or filter. But then CSV download still all. But for filters, selecting state shows results. This is cleaner. But for compliance, users expect list? Hmm. We can specify default state: no query and no filters → guidance panel with 3 sample searches and "or choose a state/status filter"; result count "600 records available". The result list hidden. If query empty but filters active → show filtered results. That satisfies empty/default. Need maybe allow "Show all" link optional? For 3-hour, default guidance only. But filters active with empty query show filtered. Good.

Need no-match state: "No companies match '...'" plus suggestions: check spelling, search by CIN without spaces, try former name, remove filters, clear all. Buttons: Clear search, Clear filters, Show all companies? optional. Need implement.

Need CSV download: export current filtered results? Requirement "download company list as CSV." Could mean all list or current result. Better button "Download CSV" downloads currently visible filtered results; if no query and no filters, all 600. Label with count? "Download CSV (600)"? Place top right of results toolbar, near count. Need mention escape CSV, BOM for Excel, quote fields, CRLF. Need include code.

Need scaffold. Need code. Need maybe include src/types.ts, src/lib/normalize.ts, src/lib/search.ts, src/lib/csv.ts, src/lib/loadCompanies.ts, src/components/.... But user asks provide initial scaffold files and code needed to get running skeleton: package.json, Vite config, Tailwind setup, index.css, App.tsx skeleton, Company data loader, first-pass Fuse utility. Need include enough. Could provide package.json, vite.config.ts, tailwind.config.js, postcss.config.js, index.css, main.tsx, App.tsx, types, normalize, search, loadCompanies, csv. Maybe components not full? Need skeleton. Need code practical. Need ensure App.tsx uses components? Could include inline minimal components? But they asked component breakdown. Provide component names and maybe App skeleton with imports. Need code for App.tsx skeleton with state and rendering. Could be longer but desired oververbosity 5. Need not include every component file? "Provide initial scaffold files and code needed to get a running application skeleton" - likely need code. We can include essential files. Need keep focused.

Need maybe use Tailwind CSS v3 config. package.json:
{
"name":"filesure-company-search",
"private": true,
"version":"0.1.0",
"type":"module",
"scripts":{"dev":"vite","build":"tsc -b && vite build","preview":"vite preview"},
"dependencies":{"fuse.js":"^7.0.0","react":"^18.3.1","react-dom":"^18.3.1"},
"devDependencies":{"@types/react":"^18.3.3","@types/react-dom":"^18.3.0","@vitejs/plugin-react":"^4.3.1","autoprefixer":"^10.4.19","postcss":"^8.4.39","tailwindcss":"^3.4.4","typescript":"^5.5.3","vite":"^5.3.4"}
}
Need maybe tsc -b requires tsconfig. Could script "build":"tsc && vite build" but need tsconfig. Include tsconfig? Maybe mention standard. But package. Could include tsconfig minimal? Not requested but needed. Could include tsconfig.json maybe short.

Vite config:
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({ plugins:[react()] })

Tailwind:
export default { content:['./index.html','./src/**/*.{ts,tsx}'], theme:{extend:{fontFamily:{sans:['Inter','ui-sans-serif','system-ui']}, colors:{brand:{...}}}}, plugins:[] }
Postcss.

index.css:
@tailwind base; @tailwind components; @tailwind utilities;
@layer base { body { @apply bg-slate-50 text-slate-900 antialiased; } }
Need typography.

Types:
export type CompanyStatus = 'Active' | 'Strike Off' | 'Amalgamated' | 'Under Liquidation' | string;
export interface Company {
id: string; // companyNumberNorm
companyNumber: string; // display normalized uppercase no spaces/hyphens
companyNumberNorm: string;
name: string;
nameNorm: string;
oldName: string | null;
oldNameNorm: string;
state: string;
status: CompanyStatus;
incorporated: string | null;
paidUpCapitalInr: number | null;
}
Need maybe searchText? no.

Normalization:
normalizeCompanyNumber(v): String(v??'').toUpperCase().replace(/[^A-Z0-9]/g,'')
normalizeText: trim, collapse whitespace, lowercase, replace & with ' and ', remove punctuation? For search, replace(/[^\p{L}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim().toLowerCase(). Need handle (India) and Pvt Ltd. For search normalize legal suffixes? Important: "Private Limited" vs "Pvt Ltd" old names. Could normalize legal suffix in search? If query "Everline Foods Pvt Ltd" vs old_name "Everline Foods Pvt Ltd" yes. But current names all "Private Limited". To improve old name search, normalize legal suffixes: replace pvt ltd -> private limited, pvt. ltd. -> private limited, ltd -> limited, pvt -> private. But if we normalize both name and oldName, okay. Need not alter display. Function:
const LEGAL = [
[/\bpvt.?\s*ltd.?\b/g,'private limited'],
[/\bpvt.?\b/g,'private'],
[/\bltd.?\b/g,'limited'],
]
normalizeSearchText lower, normalize punctuation, apply replacements, collapse. But be careful "Pvt Ltd" old names become "private limited". Good.

cleanState: trim, title case? Dataset states consistent. Map abbreviations? TG -> Telangana? Could map TG to Telangana, UP etc if present. Since dataset has full names, just trim and map known abbreviations; keep unknown. cleanStatus: trim, map variants: Strike off -> Strike Off, Struck Off -> Strike Off, Under liquidation -> Under Liquidation, Active etc. Use set.

splitOldNames: old_name may contain commas or slashes. For display, preserve original? Need multiple old names separated by commas/slashes. Normalize for search combine with space. Could store oldNames: string[] maybe. But user suggested exact TS type. Maybe include oldNames: string[] and oldNameNorm. But row display can join. Need handle multiple old names. Type:
oldName: string | null; oldNames: string[]; oldNameNorm: string;
For simplicity, oldNames array, oldNameDisplay = oldNames.join(', '). But CSV has old_name string. Need include both? Type can include oldNames: string[]. Exact type:
export interface Company {
id: string;
companyNumber: string;
companyNumberNorm: string;
name: string;
nameNorm: string;
oldNames: string[];
oldNameNorm: string;
state: string;
status: CompanyStatus;
incorporated: string | null;
paidUpCapitalInr: number | null;
}
Need display oldNames. Good. oldNameNorm join normalized oldNames with space.

Need normalizeCompany from raw. Need code.

Search utility:
import Fuse from 'fuse.js'; import type { Company } from '../types'; import { normalizeSearchText, normalizeCompanyNumber } from './normalize';
Need create fuse once per companies. createCompanyFuse(companies).
Config:
const fuse = new Fuse(companies, {
includeScore: true,
threshold: 0.35,
distance: 100,
ignoreLocation: true,
minMatchCharLength: 2,
shouldSort: false, // we rank
keys: [
{ name: 'nameNorm', weight: 0.65 },
{ name: 'oldNameNorm', weight: 0.25 },
{ name: 'companyNumberNorm', weight: 0.10 },
],
});
searchCompanies(companies, fuse, query, filters) maybe. Need handle query empty: filter only. Need return ranked. Need exact/substring company number. Need use fuse.search(q) only if query length >= 2? If q length 1, maybe return []? But user may type one char; could show no results. For performance, min query length 2. Need maybe for query length <2 and no filters: default state. If filters only, filter all.

Implementation:
export interface SearchFilters { state: string; status: string; }
export interface SearchResult { company: Company; score: number; reason: 'number-exact'|'number-prefix'|'number-substring'|'name-exact'|'name-prefix'|'old-exact'|'old-prefix'|'fuzzy'|'filter'; }
function filterCompanies(companies, filters) { ... }
function rankCompany(c, qNorm, qNum, fuseScore?) ...
Need get Fuse scores map. Use fuse.search(q) returns {item, score}; map by id. But if query is company number, exact/substring pre-pass should not rely on Fuse. Could still run Fuse fallback if exact/substring yields < maybe? Simpler: if query looks like company number (normalized length >= 6 and /[0-9]/.test(q) or /^[A-Z0-9]+$/), first exact/substring over all; if any, return ranked exact/substring; else run Fuse. But if query contains letters and digits, maybe company number. For general query, run Fuse and also exact/substring over name/oldName? To rank exact name higher, can precompute candidates from Fuse only; but exact name should appear in Fuse with score 0. Good. For substring not at beginning? Fuse handles with ignoreLocation. But exact name may be in Fuse. Need exact company number pre-pass separately because Fuse on number may fuzzy. So:

text
export function searchCompanies(companies, fuse, rawQuery, filters) {
 const filtered = applyFilters(companies, filters);
 if (!rawQuery.trim()) return filtered.map(c=>({company:c, score:0, reason:'filter'}));
 const q = normalizeSearchText(rawQuery);
 const qNum = normalizeCompanyNumber(rawQuery);
 const numberMode = qNum.length >= 6 && /\d/.test(qNum);
 if (numberMode) {
   const exact = filtered.filter(c => c.companyNumberNorm === qNum).map...
   const prefix = filtered.filter(c => c.companyNumberNorm.startsWith(qNum) && c.companyNumberNorm !== qNum)
   const contains = filtered.filter(c => c.companyNumberNorm.includes(qNum) && !startsWith && !==)
   if (exact.length+prefix.length+contains.length > 0) return [...];
 }
 if (q.length < 2) return [];
 const fuseResults = fuse.search(q);
 const byId = new Map(filtered.map(c=>[c.id,c]));
 return fuseResults
   .filter(r=>byId.has(r.item.id))
   .map(r => ({ company: byId.get(r.item.id)!, score: rankScore(...), reason:'fuzzy' }))
   .sort(compare)
}
But Fuse object built over all companies; then filter by byId. If filters, Fuse result may include filtered-out, okay. Need ensure exact name old name ranking. Could pre-pass exact name/old name before Fuse to ensure. But Fuse score 0. Maybe okay. For ranking, use computeRank:

text
function rankCompany(c, q, qNum, fuseScore=1) {
 if (c.companyNumberNorm === qNum) return 0;
 if (c.companyNumberNorm.startsWith(qNum)) return 0.05;
 if (c.companyNumberNorm.includes(qNum)) return 0.1;
 if (c.nameNorm === q) return 0.15;
 if (c.oldNameNorm === q) return 0.2;
 if (c.nameNorm.startsWith(q)) return 0.25;
 if (c.oldNameNorm.startsWith(q)) return 0.3;
 return 0.4 + (fuseScore ?? 1) * 0.6;
}
Need qNum only if numberMode. If qNum empty, comparisons false? c.companyNumberNorm === '' false? startsWith('') true! Need guard. So if (qNum && ...). Good.

But if general query q "bluepeak", Fuse score maybe 0.1 -> 0.46; exact name 0.15. Good. Need sort by score then name then companyNumber. Need deterministic.

Need looksLikeCompanyNumber: const qNum = normalizeCompanyNumber(rawQuery); const numberMode = qNum.length >= 6 && /\d/.test(qNum); But CIN length 21; query "U63241" length 6 yes. Good.

Need loadCompanies:

text
export async function loadCompanies(): Promise<Company[]> {
 const res = await fetch('/companies.json');
 if (!res.ok) throw new Error('Failed to load companies');
 const raw = await res.json() as RawCompany[];
 return raw.map(normalizeCompany).filter(c=>c.companyNumberNorm && c.name);
}
Need RawCompany type. Need normalizeCompany code. Include state default 'Unknown', status default 'Unknown'. But filters should include observed states/statuses. Need not show Unknown? Could.

Need CSV utility:

text
export function downloadCsv(companies: Company[], filename='filesure-companies.csv') {
 const headers=['company_number','name','old_name','state','incorporated','status','paid_up_capital_inr'];
 const rows=companies.map(c=>[c.companyNumber,c.name,c.oldNames.join('; '),c.state,c.incorporated??'',c.status,c.paidUpCapitalInr??'']);
 const esc=(v:unknown)=>{const s=String(v??''); return /[",\n]/.test(s)?`"${s.replace(/"/g,'""')}"`:s;};
 const csv='\uFEFF'+[headers,...rows].map(r=>r.map(esc).join(',')).join('\r\n');
 const blob=new Blob([csv],{type:'text/csv;charset=utf-8;'});
 const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download=filename; a.click(); URL.revokeObjectURL(url);
}
Need App.tsx skeleton. Could implement full enough. Need import React, useEffect, useMemo, useState; loadCompanies, createCompanyFuse, searchCompanies, downloadCsv, normalizeSearchText? Need state query, stateFilter, statusFilter, companies, loading, error. fuse = useMemo(()=>createCompanyFuse(companies),[companies]). states = useMemo(()=>Array.from(new Set(companies.map(c=>c.state))).sort(),[companies]). statuses similarly. hasCriteria = query.trim() || stateFilter || statusFilter; results = useMemo(()=> hasCriteria ? searchCompanies(companies,fuse,query,{state:stateFilter,status:statusFilter}) : [], [companies,fuse,query,stateFilter,statusFilter,hasCriteria]). Need if no criteria default state. But if filters active, searchCompanies with empty query returns filtered. Good. resultCompanies = results.map(r=>r.company). Download uses resultCompanies if hasCriteria else companies? But if default state, download all. CSV button in toolbar. Need clearAll. Need active chips. Need render. Need maybe use CompanyRow inline. Need SearchBar inline? Could keep App skeleton with simple components inline to run. But component breakdown says SearchBar etc. Could include inline functions in App for skeleton? Better include src/components/SearchBar.tsx, Filters.tsx, ResultList.tsx, CompanyRow.tsx, EmptyState.tsx, NoResults.tsx, Header.tsx. But code length. User asked "initial scaffold files and code needed to get a running application skeleton". Could give App.tsx with inline minimal components and mention split. But they requested component breakdown. Hmm. Need balance. Provide file structure and code for core files. App.tsx can contain inline components for skeleton to run; later split. But maybe better provide App.tsx with imports from components? That requires many files. Could provide components as short snippets? Need not all. But "including: SearchBar Filters ResultList CompanyCard CompanyRow EmptyState NoResults Header Pagination" define initial breakdown. Then scaffold code includes App with inline Header, SearchBar, etc? That may violate component breakdown? We can say "For 3-hour build, keep components in App.tsx initially; split if time." But they asked file structure. Good.

Need include public/companies.json assumption: convert CSV to JSON with script. Maybe include scripts/csv-to-json.mjs? Not necessary but helpful. Need mention exact fields. Could include a one-liner node -e? Hmm.

Need test checklist 12 cases. Need risks. Need distinguish essential vs optional. Need mention optional: pagination, virtualization, URL params, debouncing, analytics. Essential: normalization, Fuse, filters, CSV, states. Need no overengineering. Need mention 600 records small; no pagination needed; render all filtered results, but if result > 100 maybe "Show more" optional. Actually 600 rows could be okay but mobile maybe heavy; use pagination optional. For strict 3h, no pagination; show all with CSS? 600 cards is heavy but okay. But default state hides all, so only search results. If filter state/status maybe many; still okay. Could add simple "Show 50" optional. But requirement includes Pagination if needed. We can say not essential; if time, client-side page size 50.

Need perhaps include exact Fuse config in code. Need mention Fuse threshold 0.35 and ignoreLocation true; company number exact pre-pass. Need mention minMatchCharLength: 2 to allow short CIN prefix; but for 1 char, no search. Need mention distance: 100; includeScore: true; shouldSort: false because custom ranking. Need mention keys weights. Need mention useExtendedSearch: false. Need mention findAllMatches: false. Good.

Need data audit: fields available: company_number, name, old_name, state, incorporated (YYYY-MM-DD), status, paid_up_capital_inr. 600 rows? It says provided list of 600 made-up companies. We can assume 600. Observed statuses. Need note old_name mostly blank; some present. Company number 21 chars? Let's count U63241UP2023PTC100000: U(1)+63241(5)=6+UP(2)=8+2023(4)=12+PTC(3)=15+100000(6)=21. Yes. LLPIN format maybe? None in sample? All PTC/PLC; no LLPIN. But support. Need state values full names. Need paid up capital number. Need old_name may be "Everline Foods Pvt Ltd" and "Harbourly Electricals Private Limited"; inconsistent suffix. Need normalize legal suffix for search. Need multiple old names separated by comma/slash; sample none multiple? But handle.

Need "If dataset sample missing essential fields, ask clarifying" We have all essential. State assumptions. Good.

Need exact TypeScript type. Include RawCompany and Company.

Need UI styling: Typography Inter/system; colors: slate neutrals, navy/blue brand #0F3D5C or FileSure? Need not know brand. Use trustworthy Indian corporate: deep navy #0B2B3C, teal accent #0F766E, status colors: Active emerald, Strike Off slate/red? Amalgamated amber, Under Liquidation rose. Avoid flashy. Spacing 4/8, max width 1120px, cards border slate-200, shadow-sm, radius 12. Company number monospace font-mono. Status badge uppercase? No, small pill. Use bg-white, border-slate-200. Search bar 48px height. Mobile 16px font to avoid zoom. Good.

Need ASCII wireframes. Desktop:

text
┌──────────────────────────────────────────────────────────────┐
│ FileSure   Company Search                         [Download CSV]│
├──────────────────────────────────────────────────────────────┤
│ Search Indian company & LLP records                          │
│ [🔍 Search by name, former name, or CIN/LLPIN.............] │
│ State [All ▾]  Status [All ▾]  [Active chips] [Clear all]    │
│ 42 companies found                         Download CSV (42) │
├──────────────────────────────────────────────────────────────┤
│ Bluepeak Infra India Limited                    [Active]     │
│ CIN U26441RJ1988PLC100137 · Rajasthan · 1988-03-18 · ₹15.0L │
│ Formerly: —                                                  │
├──────────────────────────────────────────────────────────────┤
...
Mobile:

text
┌────────────────────────────┐
│ FileSure        [CSV]      │
│ Company Search             │
│ [Search.................]  │
│ State [All ▾]              │
│ Status [All ▾]             │
│ [Active chips] [Clear]     │
│ 42 found                   │
│ ┌────────────────────────┐ │
│ │ Name            [Active]│ │
│ │ CIN U... monospace     │ │
│ │ Rajasthan · 1988       │ │
│ │ Formerly: Old Name     │ │
│ └────────────────────────┘ │
└────────────────────────────┘
Need result row priority: 1 current name, 2 company number, 3 status, 4 state, 5 old name, 6 incorporated, 7 paid-up. Actually status should be near name. Good.

Need CSV button placement: desktop top-right header/results toolbar; mobile top-right header icon/button. Download current filtered result set, or all if default. Good.

Need App code. Need include components? Let's craft final with sections. Need not too verbose but enough. Desired oververbosity 5. But code will be long. Need include code blocks. Need ensure no markdown issues. Need include exact code.

Need think about App.tsx code compile. Let's write:

src/types.ts:

text
export type CompanyStatus = 'Active' | 'Strike Off' | 'Amalgamated' | 'Under Liquidation' | 'Unknown' | string;

export interface RawCompany {
 company_number: string;
 name: string;
 old_name?: string | null;
 state?: string | null;
 incorporated?: string | null;
 status?: string | null;
 paid_up_capital_inr?: number | string | null;
}

export interface Company {
 id: string;
 companyNumber: string;
 companyNumberNorm: string;
 name: string;
 nameNorm: string;
 oldNames: string[];
 oldNameNorm: string;
 state: string;
 status: CompanyStatus;
 incorporated: string | null;
 paidUpCapitalInr: number | null;
}

export interface SearchFilters { state: string; status: string; }
export type MatchReason = 'number-exact'|'number-prefix'|'number-substring'|'name-exact'|'old-exact'|'name-prefix'|'old-prefix'|'fuzzy'|'filter';
export interface SearchResult { company: Company; score: number; reason: MatchReason; }
Need RawCompany old_name optional.

src/lib/normalize.ts:

text
const LEGAL_SUFFIX_RULES: [RegExp,string][] = [
 [/\\bpvt\\.?\\s*ltd\\.?\\b/g, 'private limited'],
 [/\\bpvt\\.?\\b/g, 'private'],
 [/\\bltd\\.?\\b/g, 'limited'],
];
export function normalizeCompanyNumber(value: unknown): string {
 return String(value ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '');
}
export function normalizeSearchText(value: unknown): string {
 let s = String(value ?? '').toLowerCase().trim();
 s = s.replace(/&/g, ' and ');
 s = s.replace(/[^\p{L}\p{N}\s]/gu, ' ');
 s = s.replace(/\s+/g, ' ').trim();
 for (const [re, rep] of LEGAL_SUFFIX_RULES) s = s.replace(re, rep);
 return s.replace(/\s+/g, ' ').trim();
}
Potential issue: applying pvt ltd then pvt then ltd. For "pvt ltd": first to private limited, then pvt rule no effect, ltd rule no effect. For "pvt. ltd." works? \bpvt\.?\s*ltd\.?\b after punctuation removed? We remove punctuation before? In function, we remove punctuation first ([^\p{L}\p{N}\s] to space), so "pvt. ltd." becomes "pvt ltd". Good. Then rules. For "Pvt Ltd" lower. Good.

splitOldNames:

text
export function splitOldNames(value: unknown): string[] {
 return String(value ?? '').split(/[,/|;]+/).map(s=>s.trim()).filter(Boolean);
}
State/status:

text
const STATE_ALIASES: Record<string,string> = { TG:'Telangana', UP:'Uttar Pradesh', ... };
export function cleanState(value: unknown): string { const s=String(value??'').trim(); if(!s) return 'Unknown'; return STATE_ALIASES[s.toUpperCase()] ?? s; }
const STATUS_ALIASES: Record<string,string> = { 'strike off':'Strike Off', 'struck off':'Strike Off', 'under liquidation':'Under Liquidation', 'amalgamated':'Amalgamated', 'active':'Active' };
export function cleanStatus(value: unknown): CompanyStatus { const s=String(value??'').trim(); return STATUS_ALIASES[s.toLowerCase()] ?? (s || 'Unknown'); }
Need import CompanyStatus? Could use string. Fine.

normalizeCompany:

text
export function normalizeCompany(raw: RawCompany): Company | null {
 const companyNumber = normalizeCompanyNumber(raw.company_number);
 const name = String(raw.name ?? '').trim();
 if (!companyNumber || !name) return null;
 const oldNames = splitOldNames(raw.old_name);
 const oldNameNorm = oldNames.map(normalizeSearchText).join(' ');
 const paid = raw.paid_up_capital_inr === null || raw.paid_up_capital_inr === '' || raw.paid_up_capital_inr === undefined ? null : Number(String(raw.paid_up_capital_inr).replace(/[^0-9.-]/g,''));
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
  paidUpCapitalInr: Number.isFinite(paid) ? paid : null,
 };
}
Need Number.isFinite(paid) where paid is number|null; TS error? Number.isFinite(paid) accepts number? It accepts number, null not? Actually Number.isFinite(number: unknown): boolean in lib? It accepts number? In TS Number.isFinite(number: unknown): boolean? I think Number.isFinite(number: number): boolean? Actually lib.es2015.core isFinite(number: unknown): boolean maybe. To be safe paidUpCapitalInr: paid !== null && Number.isFinite(paid) ? paid : null. Good.

src/lib/loadCompanies.ts:

text
import type { RawCompany, Company } from '../types';
import { normalizeCompany } from './normalize';
export async function loadCompanies(): Promise<Company[]> {
 const res = await fetch('/companies.json');
 if (!res.ok) throw new Error(`Failed to load companies.json (${res.status})`);
 const raw = await res.json() as RawCompany[];
 return raw.map(normalizeCompany).filter((c): c is Company => c !== null);
}
src/lib/search.ts:

text
import Fuse from 'fuse.js';
import type { Company, SearchFilters, SearchResult, MatchReason } from '../types';
import { normalizeCompanyNumber, normalizeSearchText } from './normalize';

export function createCompanyFuse(companies: Company[]) {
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
Type of fuse return Fuse<Company>. Good.

applyFilters, rankScore, searchCompanies:

text
function matchesFilters(c: Company, filters: SearchFilters) {
 return (!filters.state || c.state === filters.state) && (!filters.status || c.status === filters.status);
}
function scoreNumber(c, qNum) { if(!qNum) return null; if(c.companyNumberNorm===qNum) return {score:0, reason:'number-exact' as const}; if(c.companyNumberNorm.startsWith(qNum)) return {score:0.05, reason:'number-prefix' as const}; if(c.companyNumberNorm.includes(qNum)) return {score:0.1, reason:'number-substring' as const}; return null; }
function scoreName(c,q) { if(!q) return null; if(c.nameNorm===q) return {score:0.15, reason:'name-exact' as const}; if(c.oldNameNorm===q) return {score:0.2, reason:'old-exact' as const}; if(c.nameNorm.startsWith(q)) return {score:0.25, reason:'name-prefix' as const}; if(c.oldNameNorm.startsWith(q)) return {score:0.3, reason:'old-prefix' as const}; return null; }
export function searchCompanies(companies: Company[], fuse: Fuse<Company>, rawQuery: string, filters: SearchFilters): SearchResult[] {
 const filtered = companies.filter(c=>matchesFilters(c,filters));
 const trimmed = rawQuery.trim();
 if (!trimmed) return filtered.map(company=>({company, score:0, reason:'filter' as const}));
 const q = normalizeSearchText(trimmed);
 const qNum = normalizeCompanyNumber(trimmed);
 const numberMode = qNum.length >= 6 && /\d/.test(qNum);
 if (numberMode) {
  const numberMatches = filtered.map(company => {
    const s = scoreNumber(company, qNum);
    return s ? { company, ...s } : null;
  }).filter(Boolean) as SearchResult[];
  if (numberMatches.length) return sortResults(numberMatches);
 }
 if (q.length < 2) return [];
 const byId = new Map(filtered.map(c=>[c.id,c]));
 const fuseResults = fuse.search(q);
 const results: SearchResult[] = [];
 for (const r of fuseResults) {
  const company = byId.get(r.item.id);
  if (!company) continue;
  const nameScore = scoreName(company, q);
  if (nameScore) { results.push({ company, ...nameScore }); continue; }
  const fuseScore = r.score ?? 1;
  results.push({ company, score: 0.4 + fuseScore * 0.6, reason:'fuzzy' });
 }
 return sortResults(results);
}
function sortResults(results: SearchResult[]) {
 return results.sort((a,b)=> a.score - b.score || a.company.name.localeCompare(b.company.name) || a.company.companyNumber.localeCompare(b.company.companyNumber));
}
Potential issue: numberMatches only exact/prefix/substring. If numberMode and no matches, proceed to Fuse with q normalized search text (which includes company number normalized? normalizeSearchText("U63241UP") removes? It lowercases, punctuation, legal suffix. It yields "u63241up". Fuse companyNumberNorm is uppercase; Fuse is case-insensitive? Fuse doesn't lowercase? It normalizes? Fuse uses string; case-insensitive by default? Fuse v6 has isCaseSensitive: false default. Good. But normalizeSearchText lowercases while companyNumberNorm uppercase. Fuse isCaseSensitive false default. Good. But q includes "u63241up2023ptc100000" lower; Fuse keys uppercase; okay. For number fallback, fine.
Need if numberMode exact matches exist, return only number matches and not names. Good.

Potential issue: Fuse config shouldSort:false but fuse.search returns sorted? It may not sort; okay custom. Need includeScore. Good.

src/lib/csv.ts: code.

App.tsx: Need include imports. Need maybe no components. Let's draft:

text
import { useEffect, useMemo, useState } from 'react';
import type { Company } from './types';
import { loadCompanies } from './lib/loadCompanies';
import { createCompanyFuse, searchCompanies } from './lib/search';
import { downloadCsv } from './lib/csv';

const STATUS_ORDER = ['Active','Strike Off','Amalgamated','Under Liquidation'];

export default function App() {
 const [companies,setCompanies]=useState<Company[]>([]);
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState<string|null>(null);
 const [query,setQuery]=useState('');
 const [stateFilter,setStateFilter]=useState('');
 const [statusFilter,setStatusFilter]=useState('');
 useEffect(()=>{ loadCompanies().then(setCompanies).catch(e=>setError(e.message)).finally(()=>setLoading(false)); },[]);
 const fuse=useMemo(()=>createCompanyFuse(companies),[companies]);
 const states=useMemo(()=>Array.from(new Set(companies.map(c=>c.state))).filter(Boolean).sort(),[companies]);
 const statuses=useMemo(()=>Array.from(new Set(companies.map(c=>c.status))).filter(Boolean).sort((a,b)=> STATUS_ORDER.indexOf(a)-STATUS_ORDER.indexOf(b) || a.localeCompare(b)),[companies]);
 const hasCriteria=Boolean(query.trim() || stateFilter || statusFilter);
 const results=useMemo(()=> hasCriteria ? searchCompanies(companies,fuse,query,{state:stateFilter,status:statusFilter}) : [], [companies,fuse,query,stateFilter,statusFilter,hasCriteria]);
 const resultCompanies=useMemo(()=> results.map(r=>r.company), [results]);
 const exportCompanies = hasCriteria ? resultCompanies : companies;
 const clearAll=()=>{setQuery('');setStateFilter('');setStatusFilter('');};
 if (loading) return <div className="p-8 text-slate-600">Loading company records…</div>;
 if (error) return <div className="p-8 text-rose-700">Could not load companies: {error}</div>;
 return (
  <div className="min-h-screen bg-slate-50">
   <header className="border-b border-slate-200 bg-white">
    <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
     <div><div className="text-lg font-semibold tracking-tight text-slate-900">FileSure</div><div className="text-xs text-slate-500">Company & LLP records</div></div>
     <button onClick={()=>downloadCsv(exportCompanies)} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Download CSV</button>
    </div>
   </header>
   <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
    <div className="mb-6">
     <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">Search Indian company and LLP records</h1>
     <p className="mt-2 max-w-2xl text-sm text-slate-600">Search by current name, former name, or CIN/LLPIN. Use filters to narrow by state and status.</p>
    </div>
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row">
       <div className="relative flex-1">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">⌕</span>
        <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search name, former name, or CIN/LLPIN" className="h-12 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-10 text-base text-slate-900 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100 sm:text-sm" />
        {query && <button onClick={()=>setQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">×</button>}
       </div>
       <div className="grid grid-cols-2 gap-3 sm:flex">
        <select value={stateFilter} onChange={e=>setStateFilter(e.target.value)} className="h-12 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-700"><option value="">All states</option>{states.map(s=><option key={s} value={s}>{s}</option>)}</select>
        <select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)} className="h-12 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-700"><option value="">All statuses</option>{statuses.map(s=><option key={s} value={s}>{s}</option>)}</select>
       </div>
      </div>
      {(stateFilter || statusFilter || query) && (
       <div className="mt-3 flex flex-wrap items-center gap-2">
        {query && <Chip label={`“${query}”`} onClear={()=>setQuery('')} />}
        {stateFilter && <Chip label={`State: ${stateFilter}`} onClear={()=>setStateFilter('')} />}
        {statusFilter && <Chip label={`Status: ${statusFilter}`} onClear={()=>setStatusFilter('')} />}
        <button onClick={clearAll} className="text-sm font-medium text-teal-700 hover:text-teal-800">Clear all</button>
       </div>
      )}
    </div>
    <div className="mt-6 flex items-center justify-between">
      <div className="text-sm text-slate-600">{hasCriteria ? `${results.length} ${results.length===1?'company':'companies'} found` : `${companies.length} records available`}</div>
      {hasCriteria && <button onClick={()=>downloadCsv(resultCompanies)} className="text-sm font-medium text-teal-700 hover:text-teal-800">Download CSV ({resultCompanies.length})</button>}
    </div>
    {!hasCriteria ? <EmptyState companiesCount={companies.length} onSample={setQuery} /> : results.length === 0 ? <NoResults query={query} hasFilters={Boolean(stateFilter||statusFilter)} onClearAll={clearAll} onClearSearch={()=>setQuery('')} /> : (
      <div className="mt-4 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {results.map(({company}) => <CompanyRow key={company.id} company={company} />)}
      </div>
    )}
   </main>
  </div>
 );
}
function Chip({label,onClear}:{label:string;onClear:()=>void}) { return <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">{label}<button onClick={onClear} className="text-slate-400 hover:text-slate-600">×</button></span>; }
function CompanyRow({company}:{company:Company}) { return <div className="p-4 sm:p-5"><div className="flex items-start justify-between gap-3"><div className="min-w-0"><div className="font-semibold text-slate-900">{company.name}</div><div className="mt-1 font-mono text-xs text-slate-600">{company.companyNumber}</div></div><StatusBadge status={company.status} /></div><div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600"><span>{company.state}</span><span>Incorporated {company.incorporated ?? '—'}</span><span>Paid-up ₹{company.paidUpCapitalInr?.toLocaleString('en-IN') ?? '—'}</span></div>{company.oldNames.length > 0 && <div className="mt-2 text-sm text-slate-500">Formerly: {company.oldNames.join('; ')}</div>}</div>; }
function StatusBadge({status}:{status:string}) { const cls= status==='Active'?'bg-emerald-50 text-emerald-700 border-emerald-200': status==='Strike Off'?'bg-slate-100 text-slate-700 border-slate-200': status==='Amalgamated'?'bg-amber-50 text-amber-700 border-amber-200': status==='Under Liquidation'?'bg-rose-50 text-rose-700 border-rose-200':'bg-slate-100 text-slate-600 border-slate-200'; return <span className={`shrink-0 rounded-full border px-2.5 py-1 text-xs font-medium ${cls}`}>{status}</span>; }
function EmptyState({companiesCount,onSample}:{companiesCount:number;onSample:(q:string)=>void}) { return <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center"><div className="text-base font-semibold text-slate-900">Start with a company name, former name, or CIN/LLPIN</div><p className="mx-auto mt-2 max-w-md text-sm text-slate-600">Try a spelling you know, or search by company number. You can also filter by state or status.</p><div className="mt-4 flex flex-wrap justify-center gap-2"><button onClick={()=>onSample('Bluepeak')} className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-700 hover:bg-slate-50">Bluepeak</button><button onClick={()=>onSample('U63241UP2023PTC100000')} className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-700 hover:bg-slate-50">U63241UP2023PTC100000</button><button onClick={()=>onSample('Everline Foods')} className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-700 hover:bg-slate-50">Everline Foods</button></div><p className="mt-4 text-xs text-slate-500">{companiesCount} company records available.</p></div>; }
function NoResults({query,hasFilters,onClearAll,onClearSearch}:{query:string;hasFilters:boolean;onClearAll:()=>void;onClearSearch:()=>void}) { return <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-8 text-center"><div className="text-base font-semibold text-slate-900">No companies found{query ? ` for “${query}”` : ''}</div><p className="mx-auto mt-2 max-w-md text-sm text-slate-600">Check the spelling, try the former name, or remove a filter. CIN/LLPIN searches work best without spaces or hyphens.</p><div className="mt-4 flex flex-wrap justify-center gap-2"><button onClick={onClearSearch} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Clear search</button><button onClick={onClearAll} className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800">Clear all filters</button></div></div>; }
Need hasFilters used? In NoResults not used? It is destructured but not used? Actually hasFilters not used; TS noUnused? If tsconfig noUnusedLocals false. Could remove. Use maybe text. Fine.

Need Chip button type? Not in form, okay. setQuery passed to onSample expects string; okay.

Need App uses downloadCsv from lib. Good.

Need src/lib/csv.ts:

text
import type { Company } from '../types';
const HEADERS = ['company_number','name','old_name','state','incorporated','status','paid_up_capital_inr'];
function escapeCsv(value: unknown) { const s = String(value ?? ''); return /[",\r\n]/.test(s) ? `"${s.replace(/"/g,'""')}"` : s; }
export function downloadCsv(companies: Company[], filename='filesure-companies.csv') {
 const rows = companies.map(c => [c.companyNumber, c.name, c.oldNames.join('; '), c.state, c.incorporated ?? '', c.status, c.paidUpCapitalInr ?? '']);
 const csv = '\uFEFF' + [HEADERS, ...rows].map(r => r.map(escapeCsv).join(',')).join('\r\n');
 const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
 const url = URL.createObjectURL(blob);
 const a = document.createElement('a');
 a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
}
Need src/main.tsx:

text
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
Need index.html:

text
<div id="root"></div><script type="module" src="/src/main.tsx"></script>
Maybe include.

Need public/companies.json conversion: mention run script:

text
node -e "const fs=require('fs'); const csv=fs.readFileSync('companies.csv','utf8').trim().split(/\r?\n/); const [h,...rows]=csv; const headers=h.split(','); const out=rows.map(r=>Object.fromEntries(r.split(',').map((v,i)=>[headers[i],v]))); fs.writeFileSync('public/companies.json', JSON.stringify(out,null,2));"
But CSV contains commas in company names? No? Some names have no commas. old_name no commas except multiple? None. But simple split okay for sample. Better use papaparse optional. But not include. We can state use provided CSV converted once. Need if old_name contains comma, simple split fails. But sample no commas except maybe none. For robust, use csv-parse optional. But 3h. We can say use CSV with papaparse if directly. Recommend JSON. Good.

Need exact Fuse config in answer maybe code already.

Need test checklist. Need include 12. Need risks.

Need ensure response is not too long? It will be long due code. Desired oververbosity 5. Fine.

Need maybe mention "Dataset has 600 rows? I didn't count but assume." We can say "I audited the provided CSV sample; fields are..." No need count. Could mention "All essential fields are present; old_name is optional and inconsistent." Good.

Need "ask only necessary clarifying questions. Otherwise state assumptions." We'll state assumptions: 600 rows, CSV -> JSON at build; no pagination; no server; CSV download current result set; no authentication. Good.

Need structure final:

Assumptions
1 Data audit normalization
2 Search architecture
3 UI/UX spec with wireframes
4 Scaffold + code
5 Test checklist
6 Risks/tradeoffs

Essential vs optional maybe in each.

Need include exact TS type and functions. Good.

Need maybe include "CIN/LLPIN normalization: uppercase, remove spaces/hyphens and any non-alphanumeric." Good.

Need "status/state cleanup": map aliases. Good.

Need "multiple old names": split on , / | ;, trim, drop empties; display joined with ;; search norm joined with space. Good.

Need "missing blank": oldNames=[] oldNameNorm=''; state Unknown; status Unknown; incorporated null; paid null. Avoid "undefined". Good.

Need "dedupe duplicate records": use id=companyNumberNorm; do not dedupe by name. If duplicate company_number, keep first? Dataset might have duplicate numbers? Probably unique. But risk. Mention detect duplicate CINs in data audit; if duplicates, do not silently merge unless same number; show both? Since id must unique; if duplicate number, append index. But type id. For 600 sample, numbers unique. Risk section mention.

Need "company number searches reliable": exact -> prefix -> substring -> Fuse fallback. Good.

Need "ranking": formula and tie-breakers. Good.

Need "nearly identical names distinguish": row includes company number and state/status; no name-only grouping; status badge; old name; deterministic sort. Good.

Need "CSV escaping": BOM, quote, CRLF, join old names with semicolon; preserve original display. Good.

Need "performance": useMemo, Fuse instance once, no debounce needed for 600; if adding debounce optional. Avoid filtering Fuse results by building map. Good.

Need "mobile": 16px input font, full width, select grid, cards stacked, button top. Good.

Need "Pagination optional": 600 small; hide default; no pagination essential. If filter returns >100, optional "show more" or page size. Mention not essential.

Need "File structure": list:

text
public/companies.json
src/
  App.tsx
  main.tsx
  index.css
  types.ts
  lib/normalize.ts
  lib/loadCompanies.ts
  lib/search.ts
  lib/csv.ts
  components/SearchBar.tsx
...
Need include component breakdown with responsibilities. Good.

Need maybe mention "Tailwind setup: v3, content paths". Code. Good.

Need include tailwind.config.js, postcss.config.js. Good.

Need "Vite config" code. Good.

Need "package.json" code. Good.

Need "index.css" code. Good.

Need "tsconfig" maybe not. But if build script tsc -b, need tsconfig. Could avoid include tsconfig by script "build":"vite build"? But TypeScript build via Vite doesn't typecheck. For 3h, okay? But package with "build":"tsc && vite build" requires tsconfig. Could include minimal tsconfig. But user asked Vite config; not tsconfig. Maybe use "build":"vite build" and "typecheck":"tsc --noEmit" with tsconfig? Hmm. Need running skeleton. If no tsconfig, Vite can run TS? Vite transpiles TS without tsconfig, but React JSX? Vite plugin react handles. But TypeScript needs tsconfig for editor. Include tsconfig.json short:

text
{
 "compilerOptions": {
  "target":"ES2020","useDefineForClassFields":true,"lib":["ES2020","DOM","DOM.Iterable"],"allowJs":false,"skipLibCheck":true,"esModuleInterop":true,"allowSyntheticDefaultImports":true,"strict":true,"forceConsistentCasingInFileNames":true,"module":"ESNext","moduleResolution":"Bundler","resolveJsonModule":true,"isolatedModules":true,"noEmit":true,"jsx":"react-jsx"
 },
 "include":["src"]
}
But build script tsc && vite build with noEmit true is okay. Need maybe "build":"tsc --noEmit && vite build". Good. Include. Not too long.

Need mention index.html with root. Good.

Need final answer not too huge but code long. Let's produce. Need be precise.

Need maybe not include full App code? It is long but okay. Need ensure final not too oververbose. We can compress. But code block long. Fine.

Need maybe use Fuse<Company> type import. In search.ts:

text
export function createCompanyFuse(companies: Company[]): Fuse<Company> { return new Fuse(companies, {...}); }
Need import Fuse default and type? import Fuse from 'fuse.js'; works. For type Fuse<Company> yes.

Need potential TS error in scoreNumber return union with reason as const. Good.

Need searchCompanies filter(Boolean) as SearchResult[] okay.

Need normalizeSearchText legal suffix rules: Need ensure regex in code block with backslashes. We'll write correctly:

text
const LEGAL_SUFFIX_RULES: Array<[RegExp, string]> = [
  [/\bpvt\.?\s*ltd\.?\b/g, 'private limited'],
  [/\bpvt\.?\b/g, 'private'],
  [/\bltd\.?\b/g, 'limited'],
];
Since punctuation removed before, \.? not needed but okay. Good.

Need normalizeCompanyNumber removes non-alphanumeric; for query with spaces U63241 UP 2023 PTC 100000 -> U63241UP2023PTC100000. Good.

Need state alias map with all states? Could include observed:

text
const STATE_ALIASES: Record<string,string> = {
 'TG':'Telangana','TS':'Telangana','UP':'Uttar Pradesh','RJ':'Rajasthan','TN':'Tamil Nadu','WB':'West Bengal','KA':'Karnataka','MH':'Maharashtra','KL':'Kerala','GJ':'Gujarat','DL':'Delhi'
};
Good.

Need status aliases. Good.

Need cleanStatus returns CompanyStatus but CompanyStatus includes string. Fine.

Need RawCompany paid type. Good.

Need mention "paid_up_capital_inr display as ₹ and Indian grouping" in UI. Code uses toLocaleString. Good.

Need final. Ensure no generic tutorial. Good.
Need maybe "FileSure brand colors: deep navy #0B2B3C, teal #0F766E, slate." Good.

Need mention "No-match suggested next actions": clear search, remove filters, try CIN without spaces, try old name, use shorter term. Good.

Need "empty/default state": sample chips. Good.

Need "result count": show count. Good.

Need "active filter chips": query chip, state, status. Good.

Need "clear-all": button. Good.

Need "CSV placement": header and toolbar. Good.

Need "Pagination if needed": not essential. Good.

Need final answer.

Assumptions
The provided CSV is the full 600-row dataset and all essential fields are present.

I will convert companies.csv to public/companies.json once and load it client-side.

No backend/auth. CSV download exports the current filtered result set; if no query/filter, it exports all records.

Pagination is optional for 600 rows. Default state does not render all 600 rows; it shows guidance. Filters/search render matching rows.

1. Data audit and normalization
Fields confirmed in companies.csv
CSV field	Use
company_number	CIN/LLPIN. Primary unique key after normalization.
name	Current company name.
old_name	Former name(s), often blank. Inconsistent legal suffixes: Pvt Ltd, Private Limited.
state	Indian state. Sample uses full names.
incorporated	ISO date YYYY-MM-DD.
status	Observed: Active, Strike Off, Amalgamated, Under Liquidation.
paid_up_capital_inr	Numeric INR value.
All essential fields for the search page are present. No blocking clarification needed.

Normalization rules
Trim and collapse whitespace for all strings.

Preserve display values for name, oldNames, state, status.

Search-normalized values:

Lowercase.

Convert & to and.

Replace punctuation with spaces.

Collapse spaces.

Normalize legal suffixes for search only:

pvt ltd / pvt. ltd. → private limited

pvt → private

ltd → limited

Old names:

Split on ,, /, |, ;.

Trim, drop empties.

Display with ;.

Search-normalize all old names and join with spaces.

Company number / CIN / LLPIN:

Uppercase.

Remove spaces, hyphens, and all non-alphanumeric characters.

Example: u63241 up-2023 ptc 100000 → U63241UP2023PTC100000.

State cleanup:

Trim.

Map known abbreviations: TG/TS → Telangana, UP → Uttar Pradesh, etc.

Missing → Unknown.

Status cleanup:

Trim.

Map Struck Off → Strike Off, Under liquidation → Under Liquidation, etc.

Missing → Unknown.

Missing values:

oldNames = [], oldNameNorm = ''.

incorporated = null, paidUpCapitalInr = null.

Do not display undefined or null.

Exact TypeScript type
ts
// src/types.ts
export type CompanyStatus =
  | 'Active'
  | 'Strike Off'
  | 'Amalgamated'
  | 'Under Liquidation'
  | 'Unknown'
  | string;

export interface RawCompany {
  company_number: string;
  name: string;
  old_name?: string | null;
  state?: string | null;
  incorporated?: string | null;
  status?: string | null;
  paid_up_capital_inr?: number | string | null;
}

export interface Company {
  id: string;                 // normalized company number, unique key
  companyNumber: string;      // display CIN/LLPIN, uppercase no spaces/hyphens
  companyNumberNorm: string;  // same as companyNumber, search-safe
  name: string;
  nameNorm: string;
  oldNames: string[];
  oldNameNorm: string;
  state: string;
  status: CompanyStatus;
  incorporated: string | null;
  paidUpCapitalInr: number | null;
}

export interface SearchFilters {
  state: string;
  status: string;
}

export type MatchReason =
  | 'number-exact'
  | 'number-prefix'
  | 'number-substring'
  | 'name-exact'
  | 'old-exact'
  | 'name-prefix'
  | 'old-prefix'
  | 'fuzzy'
  | 'filter';

export interface SearchResult {
  company: Company;
  score: number;
  reason: MatchReason;
}
2. Search architecture
Fuse.js configuration
Use Fuse for fuzzy name and former-name matching. Use a separate exact/substring pre-pass for company numbers.

ts
// src/lib/search.ts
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
    shouldSort: false,       // custom ranking below
    useExtendedSearch: false,
    findAllMatches: false,
    keys: [
      { name: 'nameNorm', weight: 0.65 },
      { name: 'oldNameNorm', weight: 0.25 },
      { name: 'companyNumberNorm', weight: 0.10 },
    ],
  });
}
Company-number search reliability
Order of operations for a query that looks like a company number:

Normalize query with normalizeCompanyNumber.

Exact match: companyNumberNorm === qNum.

Prefix match: companyNumberNorm.startsWith(qNum).

Substring match: companyNumberNorm.includes(qNum).

If none, fall back to Fuse fuzzy search.

Treat query as company-number mode when normalized length ≥ 6 and it contains a digit. This catches CIN/LLPIN fragments without making normal name queries behave like numbers.

Name and old-name search
Fuse searches nameNorm and oldNameNorm with weights 0.65 and 0.25.

ignoreLocation: true is important because company names have legal suffixes and “India” in the middle.

threshold: 0.35 handles common spelling mistakes without returning wildly unrelated names.

minMatchCharLength: 2 allows short prefixes but avoids one-character noise.

Exact and prefix matches are promoted above pure fuzzy matches.

Ranking
Use a deterministic score:

Exact company number: 0

Company number prefix: 0.05

Company number substring: 0.10

Exact current name: 0.15

Exact old name: 0.20

Current-name prefix: 0.25

Old-name prefix: 0.30

Fuse fuzzy: 0.40 + fuseScore * 0.60

Tie-breakers: name, then companyNumber.

This prevents a fuzzy name match from outranking an exact CIN match.

Keeping similar names distinguishable
Never merge by name. Unique key is companyNumberNorm.

Every result row shows:

Current name
Company number in monospace
Status badge
State
Incorporated date
Paid-up capital
Former name(s), if any
Do not truncate company numbers on mobile.

Sort identical names deterministically by state/status/company number.

3. UI/UX specification
Desktop wireframe
text
┌──────────────────────────────────────────────────────────────────────┐
│ FileSure   Company & LLP records                         [Download CSV] │
├──────────────────────────────────────────────────────────────────────┤
│ Search Indian company and LLP records                                │
│ Search by current name, former name, or CIN/LLPIN.                   │
│                                                                      │
│ ┌──────────────────────────────────────────────┐ ┌──────┐ ┌──────┐  │
│ │ 🔍 Search name, former name, or CIN/LLPIN   │ │State▾│ │Status▾│  │
│ └──────────────────────────────────────────────┘ └──────┘ └──────┘  │
│ [“Bluepeak” ×] [State: Karnataka ×] [Status: Active ×]  Clear all    │
│                                                                      │
│ 42 companies found                         Download CSV (42)         │
├──────────────────────────────────────────────────────────────────────┤
│ Bluepeak Infra India Limited                              [Active]   │
│ U26441RJ1988PLC100137 · Rajasthan · 1988-03-18 · ₹15,00,000          │
│ Formerly: —                                                          │
├──────────────────────────────────────────────────────────────────────┤
│ Bluepeak Chemicals Private Limited                        [Active]   │
│ U61825MH1991PTC101233 · Maharashtra · 1991-09-28 · ₹3,88,00,000      │
│ Formerly: —                                                          │
└──────────────────────────────────────────────────────────────────────┘
Mobile wireframe
text
┌──────────────────────────────┐
│ FileSure              [CSV]  │
│ Company & LLP records        │
├──────────────────────────────┤
│ Search Indian company records│
│ [🔍 Search name / CIN.....]  │
│ State [All ▾]                │
│ Status [All ▾]               │
│ [Bluepeak ×] [Clear all]     │
│ 42 companies found           │
├──────────────────────────────┤
│ ┌──────────────────────────┐ │
│ │ Bluepeak Infra India Ltd │ │
│ │                    Active│ │
│ │ U26441RJ1988PLC100137    │ │
│ │ Rajasthan · 1988-03-18   │ │
│ │ ₹15,00,000               │ │
│ │ Formerly: —              │ │
│ └──────────────────────────┘ │
└──────────────────────────────┘
Result row priority
Current name — strongest visual weight.

Company number — monospace, always visible.

Status badge — right-aligned on desktop, top-right on mobile.

State, incorporated date, paid-up capital — compact metadata line.

Former name(s) — muted, prefixed with Formerly:.

Search bar behavior
Full-width on mobile; expands on desktop.

Placeholder: Search name, former name, or CIN/LLPIN.

Clear × appears when non-empty.

Input font size 16px on mobile to prevent iOS zoom.

Search on change is fine for 600 rows. Debounce is optional, not essential.

If query is 1 character and no filters, show default/no-results guidance rather than noisy fuzzy matches.

Filters and chips
State select: All states + sorted unique states.

Status select: All statuses + sorted statuses in business order: Active, Strike Off, Amalgamated, Under Liquidation.

Active chips for query, state, status. Each chip has ×.

Clear all resets query and both filters.

Result count
Default: 600 records available.

With criteria: 42 companies found or 1 company found.

Empty/default state
When no query and no filters:

Show guidance panel.

Sample chips: Bluepeak, U63241UP2023PTC100000, Everline Foods.

Text: Start with a company name, former name, or CIN/LLPIN.

Mention filters are available.

No-match state
Show:

No companies found for “…”

Suggestions:

Check spelling.

Try the former name.

Search CIN/LLPIN without spaces or hyphens.

Remove a state/status filter.

Buttons: Clear search, Clear all filters.

CSV download placement
Desktop: header top-right and results toolbar.

Mobile: header top-right compact button.

Label with count when filtered: Download CSV (42).

Export current filtered results; if no criteria, export all records.

Visual styling
Typography: Inter/system sans. Company number: monospace.

Colors: slate neutrals, deep navy #0B2B3C, teal accent #0F766E.

Status badges:

Active: emerald

Strike Off: slate

Amalgamated: amber

Under Liquidation: rose

Spacing: 4/8px scale, max width 1120px, cards rounded-2xl, border slate-200, subtle shadow.

Avoid gradients, neon, generic AI-dashboard look. Use clean compliance-platform density.

4. App scaffold and file structure
text
public/
  companies.json
src/
  App.tsx
  main.tsx
  index.css
  types.ts
  lib/
    normalize.ts
    loadCompanies.ts
    search.ts
    csv.ts
  components/
    Header.tsx
    SearchBar.tsx
    Filters.tsx
    ResultList.tsx
    CompanyRow.tsx
    EmptyState.tsx
    NoResults.tsx
    Pagination.tsx        // optional
For a strict 3-hour build, keep Header, SearchBar, Filters, CompanyRow, EmptyState, and NoResults inline in App.tsx first, then split if time. The code below is a runnable skeleton.

package.json
json
{
  "name": "filesure-company-search",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc --noEmit && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "fuse.js": "^7.0.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@types/react": "^18.3.3",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.1",
    "autoprefixer": "^10.4.19",
    "postcss": "^8.4.39",
    "tailwindcss": "^3.4.4",
    "typescript": "^5.5.3",
    "vite": "^5.3.4"
  }
}
vite.config.ts
ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
tsconfig.json
json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "allowJs": false,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx"
  },
  "include": ["src"]
}
tailwind.config.js
js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        brand: {
          navy: '#0B2B3C',
          teal: '#0F766E',
        },
      },
    },
  },
  plugins: [],
};
postcss.config.js
js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
src/index.css
css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-slate-50 text-slate-900 antialiased;
  }
}
src/main.tsx
tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
src/lib/normalize.ts
ts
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
src/lib/loadCompanies.ts
ts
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
src/lib/search.ts
ts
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
src/lib/csv.ts
ts
import type { Company } from '../types';

const HEADERS = [
  'company_number',
  'name',
  'old_name',
  'state',
  'incorporated',
  'status',
  'paid_up_capital_inr',
];

function escapeCsv(value: unknown): string {
  const s = String(value ?? '');
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function downloadCsv(
  companies: Company[],
  filename = 'filesure-companies.csv',
): void {
  const rows = companies.map((c) => [
    c.companyNumber,
    c.name,
    c.oldNames.join('; '),
    c.state,
    c.incorporated ?? '',
    c.status,
    c.paidUpCapitalInr ?? '',
  ]);

  const csv =
    '\uFEFF' +
    [HEADERS, ...rows]
      .map((row) => row.map(escapeCsv).join(','))
      .join('\r\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');

  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
src/App.tsx runnable skeleton
tsx
import { useEffect, useMemo, useState } from 'react';
import type { Company } from './types';
import { loadCompanies } from './lib/loadCompanies';
import { createCompanyFuse, searchCompanies } from './lib/search';
import { downloadCsv } from './lib/csv';

const STATUS_ORDER = [
  'Active',
  'Strike Off',
  'Amalgamated',
  'Under Liquidation',
];

export default function App() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [query, setQuery] = useState('');
  const [stateFilter, setStateFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    loadCompanies()
      .then(setCompanies)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const fuse = useMemo(() => createCompanyFuse(companies), [companies]);

  const states = useMemo(
    () =>
      Array.from(new Set(companies.map((c) => c.state)))
        .filter(Boolean)
        .sort(),
    [companies],
  );

  const statuses = useMemo(
    () =>
      Array.from(new Set(companies.map((c) => c.status)))
        .filter(Boolean)
        .sort(
          (a, b) =>
            STATUS_ORDER.indexOf(a) - STATUS_ORDER.indexOf(b) ||
            a.localeCompare(b),
        ),
    [companies],
  );

  const hasCriteria = Boolean(query.trim() || stateFilter || statusFilter);

  const results = useMemo(
    () =>
      hasCriteria
        ? searchCompanies(companies, fuse, query, {
            state: stateFilter,
            status: statusFilter,
          })
        : [],
    [companies, fuse, query, stateFilter, statusFilter, hasCriteria],
  );

  const resultCompanies = useMemo(
    () => results.map((r) => r.company),
    [results],
  );

  const exportCompanies = hasCriteria ? resultCompanies : companies;

  const clearAll = () => {
    setQuery('');
    setStateFilter('');
    setStatusFilter('');
  };

  if (loading) {
    return <div className="p-8 text-slate-600">Loading company records…</div>;
  }

  if (error) {
    return (
      <div className="p-8 text-rose-700">
        Could not load companies: {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <div className="text-lg font-semibold tracking-tight text-slate-900">
              FileSure
            </div>
            <div className="text-xs text-slate-500">
              Company & LLP records
            </div>
          </div>
          <button
            onClick={() => downloadCsv(exportCompanies)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Download CSV
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Search Indian company and LLP records
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Search by current name, former name, or CIN/LLPIN. Use filters to
            narrow by state and status.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                ⌕
              </span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, former name, or CIN/LLPIN"
                className="h-12 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-10 text-base text-slate-900 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100 sm:text-sm"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 sm:flex">
              <select
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
                className="h-12 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-700"
              >
                <option value="">All states</option>
                {states.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="h-12 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-700"
              >
                <option value="">All statuses</option>
                {statuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {(query || stateFilter || statusFilter) && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {query && (
                <Chip label={`“${query}”`} onClear={() => setQuery('')} />
              )}
              {stateFilter && (
                <Chip
                  label={`State: ${stateFilter}`}
                  onClear={() => setStateFilter('')}
                />
              )}
              {statusFilter && (
                <Chip
                  label={`Status: ${statusFilter}`}
                  onClear={() => setStatusFilter('')}
                />
              )}
              <button
                onClick={clearAll}
                className="text-sm font-medium text-teal-700 hover:text-teal-800"
              >
                Clear all
              </button>
            </div>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div className="text-sm text-slate-600">
            {hasCriteria
              ? `${results.length} ${
                  results.length === 1 ? 'company' : 'companies'
                } found`
              : `${companies.length} records available`}
          </div>

          {hasCriteria && (
            <button
              onClick={() => downloadCsv(resultCompanies)}
              className="text-sm font-medium text-teal-700 hover:text-teal-800"
            >
              Download CSV ({resultCompanies.length})
            </button>
          )}
        </div>

        {!hasCriteria ? (
          <EmptyState companiesCount={companies.length} onSample={setQuery} />
        ) : results.length === 0 ? (
          <NoResults
            query={query}
            onClearAll={clearAll}
            onClearSearch={() => setQuery('')}
          />
        ) : (
          <div className="mt-4 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {results.map(({ company }) => (
              <CompanyRow key={company.id} company={company} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

function Chip({
  label,
  onClear,
}: {
  label: string;
  onClear: () => void;
}) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">
      {label}
      <button
        onClick={onClear}
        className="text-slate-400 hover:text-slate-600"
        aria-label={`Remove ${label}`}
      >
        ×
      </button>
    </span>
  );
}

function CompanyRow({ company }: { company: Company }) {
  return (
    <div className="p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="font-semibold text-slate-900">{company.name}</div>
          <div className="mt-1 font-mono text-xs text-slate-600">
            {company.companyNumber}
          </div>
        </div>
        <StatusBadge status={company.status} />
      </div>

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600">
        <span>{company.state}</span>
        <span>Incorporated {company.incorporated ?? '—'}</span>
        <span>
          Paid-up ₹
          {company.paidUpCapitalInr?.toLocaleString('en-IN') ?? '—'}
        </span>
      </div>

      {company.oldNames.length > 0 && (
        <div className="mt-2 text-sm text-slate-500">
          Formerly: {company.oldNames.join('; ')}
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const cls =
    status === 'Active'
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
      : status === 'Strike Off'
        ? 'bg-slate-100 text-slate-700 border-slate-200'
        : status === 'Amalgamated'
          ? 'bg-amber-50 text-amber-700 border-amber-200'
          : status === 'Under Liquidation'
            ? 'bg-rose-50 text-rose-700 border-rose-200'
            : 'bg-slate-100 text-slate-600 border-slate-200';

  return (
    <span
      className={`shrink-0 rounded-full border px-2.5 py-1 text-xs font-medium ${cls}`}
    >
      {status}
    </span>
  );
}

function EmptyState({
  companiesCount,
  onSample,
}: {
  companiesCount: number;
  onSample: (q: string) => void;
}) {
  return (
    <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
      <div className="text-base font-semibold text-slate-900">
        Start with a company name, former name, or CIN/LLPIN
      </div>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
        Try a spelling you know, or search by company number. You can also
        filter by state or status.
      </p>

      <div className="mt-4 flex flex-wrap justify-center gap-2">
        <button
          onClick={() => onSample('Bluepeak')}
          className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-700 hover:bg-slate-50"
        >
          Bluepeak
        </button>
        <button
          onClick={() => onSample('U63241UP2023PTC100000')}
          className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-700 hover:bg-slate-50"
        >
          U63241UP2023PTC100000
        </button>
        <button
          onClick={() => onSample('Everline Foods')}
          className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-700 hover:bg-slate-50"
        >
          Everline Foods
        </button>
      </div>

      <p className="mt-4 text-xs text-slate-500">
        {companiesCount} company records available.
      </p>
    </div>
  );
}

function NoResults({
  query,
  onClearAll,
  onClearSearch,
}: {
  query: string;
  onClearAll: () => void;
  onClearSearch: () => void;
}) {
  return (
    <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-8 text-center">
      <div className="text-base font-semibold text-slate-900">
        No companies found{query ? ` for “${query}”` : ''}
      </div>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
        Check the spelling, try the former name, or remove a filter. CIN/LLPIN
        searches work best without spaces or hyphens.
      </p>

      <div className="mt-4 flex flex-wrap justify-center gap-2">
        <button
          onClick={onClearSearch}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Clear search
        </button>
        <button
          onClick={onClearAll}
          className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800"
        >
          Clear all filters
        </button>
      </div>
    </div>
  );
}
Dataset storage
Recommended: public/companies.json because it loads as typed JSON without adding a CSV parser. Convert once from the provided CSV. If you must load CSV directly, add papaparse and parse on load; not worth it for 3 hours.

5. Test checklist
Misspelled company name: Bluepak → returns Bluepeak companies.

Old company name search: Everline Foods Pvt Ltd → returns Quillon Agro India Private Limited.

Company number with spaces: U63241 UP 2023 PTC 100000 → exact match.

Company number without spaces: U63241UP2023PTC100000 → exact match.

Similar company names: Bluepeak Infra India Limited vs Bluepeak Infra Private Limited remain separate rows with different CIN/state.

State + status filter combination: Karnataka + Active returns only active Karnataka companies.

Empty search query: default guidance state appears; filters still work.

No-match query: zzzzzz shows no-results state and clear actions.

Very long query and special characters: Bluepeak!!! (India) Pvt/Ltd does not crash; normalizes safely.

CSV download: downloads all/current filtered rows; open in Excel; commas/quotes escaped; old names preserved.

Mobile viewport: 375px width; search full width; selects stack; company number not truncated; cards readable.

Missing/inconsistent dataset values: blank old_name, Pvt Ltd old names, missing paid-up capital render as —; filters do not crash.

6. Risks and trade-offs
Fuse.js fuzzy matching: Too-low threshold returns noise; too-high misses typos. Keep 0.35 and promote exact/prefix matches. Do not rely on Fuse for CIN exactness.

Search ranking: Fuse score alone is not enough. Use custom score so exact CIN/name beats fuzzy. Keep tie-breakers deterministic.

Filtering: Apply filters before Fuse or intersect by ID after Fuse. The code above intersects Fuse results with the filtered map, avoiding stale Fuse results.

CSV download/escaping: Always quote fields containing commas, quotes, or newlines; use \uFEFF BOM for Excel; use \r\n. Join multiple old names with ;.

Duplicate company records: Do not dedupe by name. Use normalized company number as ID. If duplicate company numbers exist, detect in data audit; do not silently merge.

Missing values: Default to Unknown/null and render —. Never render undefined.

Mobile layout: Use 16px input font, stacked selects, no horizontal overflow, company number monospace and wrapping if needed.

Performance: 600 rows is small. Create Fuse once with useMemo; avoid re-instantiating on every keystroke. No pagination essential; optional page size 50 if filtered list is large.

Essential vs optional:

Essential: normalization, exact CIN pre-pass, Fuse config, filters, chips, clear-all, empty/no-match states, CSV, responsive rows.

Optional: pagination, URL query params, debounce, copy-CIN button, “show all records” toggle.

Stage - 2
I filled in codes for all the files but appears that main.tsx and index.css and tsconfig.json has a few errors
I need the exact error text to be certain (TS error codes like TS2307, TS5102, etc. are the fastest way to pinpoint). But given the three files you named, here are the highest-probability causes and fixes for each — check these in order.

1. main.tsx errors
Two things most likely:

A. Cannot find module './index.css' or Cannot find module './App'

index.css and App.tsx must both live in src/ next to main.tsx.

If you put index.css at project root, move it to src/index.css.

B. 'React' is declared but its value is never read (if your editor has noUnusedLocals)

With "jsx": "react-jsx", the import React from 'react' line is unnecessary. Remove it.

Corrected src/main.tsx:

tsx
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <App />,
);
Also make sure index.html exists at the project root (not in src/). Vite requires it. If it's missing, you'll get runtime errors and the TS server can't resolve the entry:

html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>FileSure — Company & LLP Search</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
2. tsconfig.json errors
Most likely one of these:

TS5102: Option 'moduleResolution' must be set to 'Bundler' when 'module' is 'ESNext' — only if you're on TypeScript < 5.0. "Bundler" needs TS 5.0+. Check npx tsc --version. Fix: upgrade (npm i -D typescript@latest) or use "moduleResolution": "Node".

File 'tsconfig.node.json' not found — only if you added "references": [{ "path": "./tsconfig.node.json" }]. Drop references, or create the file.

Cannot find name 'JSX' — usually means @types/react isn't installed or jsx isn't set to react-jsx.

Bulletproof tsconfig.json (works with TS 5.0+):

json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "types": ["vite/client"]
  },
  "include": ["src"]
}
Notes:

"types": ["vite/client"] needs vite installed (it is, per package.json). If you don't need it, you can remove that line.

Don't add "noUnusedLocals": true — it will flag legitimate unused things like the React import in some setups.

"moduleResolution": "bundler" is case-insensitive, but "Bundler" is the canonical spelling.

If you get TS2307: Cannot find module 'fuse.js' — that's a dependency, not a config issue: run npm i fuse.js and restart the TS server.

3. index.css errors
TypeScript does not typecheck CSS. So "index.css has errors" means one of:

A. VS Code shows squiggles under @tailwind base;, @tailwind components;, @tailwind utilities;

This is the built-in CSS linter saying it doesn't recognize Tailwind's at-rules. Cosmetic, not a real error. It will still build and run.

Fix: install the Tailwind CSS IntelliSense extension (or add "css.validate": false in VS Code settings if it bothers you). Don't remove the directives — they're required.

B. Build-time error (npx vite or npm run dev fails) — this means Tailwind/PostCSS isn't wired up. Confirm all three files exist:

postcss.config.js at project root:

js
export default {
  plugins: { tailwindcss: {}, autoprefixer: {} },
};
tailwind.config.js at project root:

js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {} },
  plugins: [],
};
tailwindcss, postcss, autoprefixer are in devDependencies and installed.

C. @apply inside @layer base errors at build — this means the config's content array doesn't include src/**/*.{ts,tsx}, so Tailwind can't find the bg-slate-50 / text-slate-900 classes it needs to @apply. Check tailwind.config.js content — must be exactly as above.

If you want to sidestep Tailwind @apply entirely for now, replace src/index.css with:

css
@tailwind base;
@tailwind components;
@tailwind utilities;
and move the body styling into a class on <body> in index.html. Not required, just a fallback if @apply is the blocker.

Quick triage checklist
npx tsc --version → must be 5.0+ for "Bundler".

ls src/ → must contain main.tsx, App.tsx, index.css, types.ts, lib/.

ls ./ → must contain index.html, vite.config.ts, tailwind.config.js, postcss.config.js, package.json, tsconfig.json.

npm ls fuse.js → must show a version (v7).

Restart the TS server in your editor (Cmd/Ctrl+Shift+P → "TypeScript: Restart TS Server") after any tsconfig change — VS Code caches it.

If it's still red
Paste the exact error lines (file + line + TSxxxx code if shown) for each of the three files. With those I can give you a one-line fix per error instead of a checklist. Most "mystery" errors on these three files collapse to one of: missing index.html, TS < 5.0, unused React import, or Tailwind/PostCSS not installed — the above covers all four.

stage 3
Ok lets make it more appealing to CAs, lawyers and business owners lets add one click copy cin button and Show CIN/LLPIN in monospace prominently Show a metadata line: State · Incorporated date · Paid-up capital in Indian format (₹15,00,000).
Show Formerly: old name(s) in muted text only when present.
Never hide CIN on mobile—wrap it cleanly.
Put Status badge next to the name (Active = emerald, Strike Off = slate, Under Liquidation = rose).
and lets also add CIN-aware search behavior if users pastes U63241 UP-2023-PTC-100000 (with spaces/hyphens) auto-normalize it and show a small hint: “Detected company number—spaces ignored.”
Export clarity
Label button dynamically:
No filters → Download all (600)
Filtered/search → Download results (42)
This reassures business owners they’re exporting what they see.
and the design should follow this pattern 
Calm slate/navy palette, generous spacing, crisp typography (Inter + monospace).
No neon gradients or generic AI-dashboard cards.
Clear hierarchy: Name → CIN → Status → State/Date/Capital → Former name.
Mobile: 16px input font, full-width search, stacked filters, no horizontal scrolling.

Here's the full upgrade. All changes are in three files — a new format.ts, a new clipboard.ts, and a rewritten App.tsx. Everything else (types, search, csv, normalize) is unchanged.

src/lib/format.ts (new)
ts
export function formatINR(value: number | null): string {
  if (value === null || !Number.isFinite(value)) return '—';
  return `₹${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(value)}`;
}

export function formatDate(iso: string | null): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}
Outputs: 14200000 → "₹1,42,00,000" and "2023-07-22" → "22 Jul 2023".

src/lib/clipboard.ts (new)
ts
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for insecure contexts / older browsers
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '0';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    } finally {
      ta.remove();
    }
    return ok;
  }
}
src/App.tsx (replace)
tsx
import { useEffect, useMemo, useState } from 'react';
import type { Company } from './types';
import { loadCompanies } from './lib/loadCompanies';
import { createCompanyFuse, searchCompanies } from './lib/search';
import { downloadCsv } from './lib/csv';
import { normalizeCompanyNumber } from './lib/normalize';
import { formatINR, formatDate } from './lib/format';
import { copyToClipboard } from './lib/clipboard';

const STATUS_ORDER = [
  'Active',
  'Strike Off',
  'Amalgamated',
  'Under Liquidation',
];

const CIN_PATTERN = /^[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}$/;
const LLPIN_PATTERN = /^[A-Z]{3}\d{4}$/;

function looksLikeCompanyNumber(raw: string): boolean {
  const n = normalizeCompanyNumber(raw);
  if (!n) return false;
  return CIN_PATTERN.test(n) || LLPIN_PATTERN.test(n);
}

export default function App() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [query, setQuery] = useState('');
  const [stateFilter, setStateFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    loadCompanies()
      .then(setCompanies)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const fuse = useMemo(() => createCompanyFuse(companies), [companies]);

  const states = useMemo(
    () =>
      Array.from(new Set(companies.map((c) => c.state)))
        .filter(Boolean)
        .sort(),
    [companies],
  );

  const statuses = useMemo(
    () =>
      Array.from(new Set(companies.map((c) => c.status)))
        .filter(Boolean)
        .sort(
          (a, b) =>
            STATUS_ORDER.indexOf(a) - STATUS_ORDER.indexOf(b) ||
            a.localeCompare(b),
        ),
    [companies],
  );

  const hasCriteria = Boolean(query.trim() || stateFilter || statusFilter);

  const results = useMemo(
    () =>
      hasCriteria
        ? searchCompanies(companies, fuse, query, {
            state: stateFilter,
            status: statusFilter,
          })
        : [],
    [companies, fuse, query, stateFilter, statusFilter, hasCriteria],
  );

  const exportCompanies = useMemo(
    () => (hasCriteria ? results.map((r) => r.company) : companies),
    [hasCriteria, results, companies],
  );

  const downloadLabel = hasCriteria
    ? `Download results (${exportCompanies.length})`
    : `Download all (${companies.length})`;

  const clearAll = () => {
    setQuery('');
    setStateFilter('');
    setStatusFilter('');
  };

  // CIN-aware hint: only appears when the user pasted a number with
  // separators that we stripped during normalization.
  const rawQuery = query.trim();
  const showNumberHint =
    rawQuery.length > 0 &&
    /[\s\-/]/.test(rawQuery) &&
    looksLikeCompanyNumber(rawQuery);

  if (loading) {
    return (
      <Shell>
        <div className="py-12 text-sm text-slate-600">
          Loading company records…
        </div>
      </Shell>
    );
  }

  if (error) {
    return (
      <Shell>
        <div className="py-12 text-sm text-rose-700">
          Could not load companies: {error}
        </div>
      </Shell>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header downloadLabel={downloadLabel} onDownload={() => downloadCsv(exportCompanies)} />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <section className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Search Indian company and LLP records
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
            Search by current name, former name, or CIN/LLPIN. Use filters to narrow by state and status.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, former name, or CIN/LLPIN"
                className="h-12 w-full rounded-xl border border-slate-300 bg-white pl-9 pr-10 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100 sm:text-sm"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 sm:flex">
              <select
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
                className="h-12 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              >
                <option value="">All states</option>
                {states.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="h-12 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              >
                <option value="">All statuses</option>
                {statuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {showNumberHint && (
            <div
              role="status"
              className="mt-2 inline-flex items-center gap-1.5 text-xs text-teal-700"
            >
              <InfoIcon />
              <span>Detected company number—spaces ignored.</span>
            </div>
          )}

          {(query || stateFilter || statusFilter) && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {query && <Chip label={`“${query}”`} onClear={() => setQuery('')} />}
              {stateFilter && (
                <Chip
                  label={`State: ${stateFilter}`}
                  onClear={() => setStateFilter('')}
                />
              )}
              {statusFilter && (
                <Chip
                  label={`Status: ${statusFilter}`}
                  onClear={() => setStatusFilter('')}
                />
              )}
              <button
                onClick={clearAll}
                className="text-sm font-medium text-teal-700 hover:text-teal-800"
              >
                Clear all
              </button>
            </div>
          )}
        </section>

        <div className="mt-6 flex items-baseline justify-between gap-3">
          <div className="text-sm text-slate-600">
            {hasCriteria
              ? `${results.length} ${results.length === 1 ? 'company' : 'companies'} found`
              : `${companies.length} records available`}
          </div>
        </div>

        {!hasCriteria ? (
          <EmptyState companiesCount={companies.length} onSample={setQuery} />
        ) : results.length === 0 ? (
          <NoResults
            query={query}
            onClearAll={clearAll}
            onClearSearch={() => setQuery('')}
          />
        ) : (
          <div className="mt-4 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {results.map(({ company }) => (
              <CompanyRow key={company.id} company={company} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

/* ────────────────────────── Header ────────────────────────── */

function Header({
  downloadLabel,
  onDownload,
}: {
  downloadLabel: string;
  onDownload: () => void;
}) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <div className="min-w-0">
          <div className="text-lg font-semibold tracking-tight text-slate-900">
            FileSure
          </div>
          <div className="text-xs text-slate-500">Company & LLP records</div>
        </div>
        <button
          onClick={onDownload}
          className="shrink-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-sm transition hover:border-slate-400 hover:bg-slate-50 sm:text-sm"
        >
          {downloadLabel}
        </button>
      </div>
    </header>
  );
}

/* ────────────────────────── Row ────────────────────────── */

function CompanyRow({ company }: { company: Company }) {
  return (
    <article className="p-4 sm:p-5">
      {/* Name + status badge */}
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
        <h3 className="text-[15px] font-semibold leading-snug text-slate-900 sm:text-base">
          {company.name}
        </h3>
        <StatusBadge status={company.status} />
      </div>

      {/* CIN + copy */}
      <div className="mt-2 flex items-start gap-2">
        <span className="min-w-0 break-all font-mono text-sm font-medium text-slate-700">
          {company.companyNumber}
        </span>
        <CopyCINButton value={company.companyNumber} />
      </div>

      {/* Metadata */}
      <p className="mt-3 text-sm leading-relaxed text-slate-600">
        {company.state}
        <span className="mx-1.5 text-slate-300">·</span>
        Incorporated {formatDate(company.incorporated)}
        <span className="mx-1.5 text-slate-300">·</span>
        Paid-up {formatINR(company.paidUpCapitalInr)}
      </p>

      {/* Former name — only when present */}
      {company.oldNames.length > 0 && (
        <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
          Formerly: {company.oldNames.join(' · ')}
        </p>
      )}
    </article>
  );
}

/* ────────────────────────── Badges & buttons ────────────────────────── */

function StatusBadge({ status }: { status: string }) {
  const cls =
    status === 'Active'
      ? 'bg-emerald-50 text-emerald-700 ring-emerald-200'
      : status === 'Strike Off'
        ? 'bg-slate-100 text-slate-700 ring-slate-200'
        : status === 'Amalgamated'
          ? 'bg-amber-50 text-amber-700 ring-amber-200'
          : status === 'Under Liquidation'
            ? 'bg-rose-50 text-rose-700 ring-rose-200'
            : 'bg-slate-100 text-slate-600 ring-slate-200';

  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${cls}`}
    >
      {status}
    </span>
  );
}

function CopyCINButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  const handle = async () => {
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <button
      type="button"
      onClick={handle}
      aria-label={copied ? 'CIN copied' : `Copy CIN ${value}`}
      title={copied ? 'Copied!' : 'Copy CIN'}
      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border transition focus:outline-none focus:ring-2 focus:ring-teal-100 ${
        copied
          ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
          : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-700'
      }`}
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
    </button>
  );
}

/* ────────────────────────── States ────────────────────────── */

function EmptyState({
  companiesCount,
  onSample,
}: {
  companiesCount: number;
  onSample: (q: string) => void;
}) {
  return (
    <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
      <div className="text-base font-semibold text-slate-900">
        Start with a company name, former name, or CIN/LLPIN
      </div>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
        Try a spelling you know, or search by company number. You can also
        filter by state or status.
      </p>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        <SampleChip label="Bluepeak" onClick={() => onSample('Bluepeak')} />
        <SampleChip
          label="U63241UP2023PTC100000"
          onClick={() => onSample('U63241UP2023PTC100000')}
        />
        <SampleChip
          label="Everline Foods"
          onClick={() => onSample('Everline Foods')}
        />
      </div>
      <p className="mt-4 text-xs text-slate-500">
        {companiesCount} company records available.
      </p>
    </div>
  );
}

function SampleChip({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
    >
      {label}
    </button>
  );
}

function NoResults({
  query,
  onClearAll,
  onClearSearch,
}: {
  query: string;
  onClearAll: () => void;
  onClearSearch: () => void;
}) {
  return (
    <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-8 text-center">
      <div className="text-base font-semibold text-slate-900">
        No companies found{query ? ` for “${query}”` : ''}
      </div>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
        Check the spelling, try the former name, or remove a filter.
        CIN/LLPIN searches work best without spaces or hyphens.
      </p>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        <button
          onClick={onClearSearch}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          Clear search
        </button>
        <button
          onClick={onClearAll}
          className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
        >
          Clear all filters
        </button>
      </div>
    </div>
  );
}

/* ────────────────────────── Small bits ────────────────────────── */

function Chip({ label, onClear }: { label: string; onClear: () => void }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">
      {label}
      <button
        onClick={onClear}
        className="text-slate-400 hover:text-slate-600"
        aria-label={`Remove ${label}`}
      >
        ×
      </button>
    </span>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">{children}</div>
    </div>
  );
}

/* ────────────────────────── Icons ────────────────────────── */

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
What changed and why
Copy CIN button. Inline CopyCINButton sits directly beside the monospace CIN. Clicking flips the icon to a check and tints the button emerald for 1.5s. Falls back to execCommand('copy') if navigator.clipboard is unavailable (e.g. non-HTTPS local dev). No toast — the state change is enough, which reads calmer.

CIN prominence + mobile safety. The CIN is font-mono font-medium text-slate-700 on its own line, break-all + min-w-0 so it never overflows. The copy button is shrink-0 and items-start-aligned, so if the CIN wraps to two lines the button stays pinned to the top line.

Status badge next to the name. Row is flex flex-wrap items-center gap-x-2.5 — badge sits inline with the name on desktop and wraps cleanly on mobile. Ring-based borders (ring-1 ring-inset) keep the badge crisp on the slate palette. Colors: Active → emerald, Strike Off → slate, Amalgamated → amber, Under Liquidation → rose, fallback → slate.

Metadata line. Single <p> with · separators (muted slate-300) so it wraps naturally: Rajasthan · Incorporated 18 Mar 1988 · Paid-up ₹15,00,000. formatINR uses Intl.NumberFormat('en-IN') → lakh/crore grouping; formatDate uses en-IN 22 Jul 2023.

Formerly. Only rendered when company.oldNames.length > 0. Multiple old names joined with ·, in muted slate-500.

CIN-aware hint. Triggered only when (a) the raw query contains a separator (, -, /), and (b) the normalized string matches the CIN regex [LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6} or LLPIN [A-Z]{3}\d{4}. So U63241 UP-2023-PTC-100000 → hint. Blue peak → no hint. U63241UP2023PTC100000 (no spaces) → no hint. The hint sits under the input row in teal text with an info glyph; role="status" so screen readers pick it up. The underlying search already uses the normalized value, so behavior is unchanged — the hint is purely reassurance.

Dynamic download label. One button in the header. Download all (600) when no criteria, Download results (42) when query/filter active — including (0) when filters return nothing, which is honest and consistent with the CSV it produces (headers only). The old duplicate button in the results bar is gone; one action, one place.

Palette & spacing. Slate-50 background, white cards, rounded-2xl shells, p-4 sm:p-5 rows. Input stays 16px on mobile (text-base sm:text-sm), full-width, selects stack to a 2-col grid then collapse to a row on sm:. No horizontal scroll anywhere. Typography: system/Inter sans for content, mono only for CIN.

Quick visual checks
Row on desktop:

text
Bluepeak Infra India Limited  [Active]
U26441RJ1988PLC100137  [📋]
Rajasthan · Incorporated 18 Mar 1988 · Paid-up ₹15,00,000
Formerly: Everline Foods Pvt Ltd        ← only when present
Search U63241 UP-2023-PTC-100000 → teal hint appears under the bar, results show the exact CIN match first.

Header button reads Download all (600) with no criteria; type Bluepeak → Download results (N).

Mobile 375px: input 16px, selects side-by-side, CIN wraps to two lines under break-all, copy button stays top-aligned, no horizontal overflow.

ok something broke in the index in the frontend isnt responding

Most likely one of these three. Run them in order — #1 catches ~80% of "everything broke" cases.

1. Check that the two new files actually exist
The rewritten App.tsx imports two files that didn't exist before:

bash
ls src/lib/format.ts src/lib/clipboard.ts
If either is missing, Vite shows a "Failed to resolve import" overlay and the app won't render. Recreate both exactly as given:

src/lib/format.ts — formatINR, formatDate

src/lib/clipboard.ts — copyToClipboard

If your terminal shows Failed to resolve import "./lib/format" or "./lib/clipboard", that's the bug — not the components.

2. Fix the one real type error in Shell
Shell uses React.ReactNode but React is not imported (we removed import React per the react-jsx setup). With tsc --noEmit in npm run build this fails, and some editor/TS server setups surface it as red everywhere.

Two-line fix — replace the Shell helper and the top import:

tsx
// top of App.tsx — change the first line to:
import { useEffect, useMemo, useState, type ReactNode } from 'react';

// replace the Shell function with:
function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">{children}</div>
    </div>
  );
}
Nothing else references React.*. That's the only React namespace use in the file.

3. Check the terminal + browser console for the actual error
Open two places and paste me whatever red text is there:

Terminal (where npm run dev is running):

Look for Failed to resolve import, Transform failed, Internal server error, or a Vite overlay path like http://localhost:5173/__vite_ping.

Browser (DevTools → Console, refresh the page):

Look for Uncaught SyntaxError, Failed to fetch dynamically imported module, TypeError: X is not a function, Cannot read properties of undefined.

Both matter — terminal errors mean the module graph is broken; console errors mean code is throwing at runtime.

4. Clear the Vite cache (common after a big edit)
bash
rm -rf node_modules/.vite
npm run dev
Vite aggressively caches transformed modules. After replacing App.tsx + adding two files, a stale .vite dir can serve a half-old half-new graph and produce "isn't responding" behavior with no obvious error. This alone fixes it a surprising amount of the time.

5. Confirm the old App.tsx was fully replaced, not merged
If you edited the previous App.tsx instead of pasting the new one over it, you may now have duplicate function declarations (Chip, CompanyRow, EmptyState, NoResults, StatusBadge) — var/function re-declarations silently break in Vite's transform. Quick check:

bash
grep -n "function CompanyRow" src/App.tsx
grep -n "function EmptyState" src/App.tsx
grep -n "function NoResults" src/App.tsx
Each should print one line. If any prints two, you have a merge — delete the old block and keep the new one.

6. If the page loads but buttons/typing do nothing
That means React mounted but the tree is throwing on interaction. The two new interactive handlers are CopyCINButton and the <select onChange>. Both are straightforward. The only thing that can silently break the whole tree on click is if copyToClipboard import resolved to undefined (missing file, again — see #1) or if a useState inside CopyCINButton is being called conditionally. It isn't.

To isolate, temporarily stub the copy button's handler in CompanyRow:

tsx
<CopyCINButton value={company.companyNumber} />
→ replace with:

tsx
<span className="font-mono text-xs text-slate-400">copy</span>
If the app starts responding again, the copy path is the problem (missing clipboard.ts). If it still freezes, it's the file-import graph (#1 / #4), not the button.

What I need from you if it's still broken
Paste either:

the red text from the browser console, or

the last ~20 lines of the npm run dev terminal output after a reload.

Any of these three specific strings will pinpoint it immediately:

Error you see	Cause	Fix
Failed to resolve import "./lib/format"	format.ts missing	Create it (§1)
Failed to resolve import "./lib/clipboard"	clipboard.ts missing	Create it (§1)
TS2503: Cannot find namespace 'React'	Shell uses React.ReactNode	§2 fix
Identifier 'CompanyRow' has already been declared	Merged old + new App.tsx	§5
Uncaught TypeError: ... is not a function at click	missing clipboard.ts	§1
Everything else in the new App.tsx (search wiring, hint, dynamic download label, INR/date formatting, break-all CIN wrapping) is pure render logic with no external deps — if the module graph loads, it renders.

Final TypeScript/lint/import fixes and small manual edits were applied using VS Code quick-fix and manual editing. Core architecture, feature logic, and UI were built with AI chat assistance