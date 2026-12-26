import { useEffect, useMemo, useState, type ReactNode } from 'react';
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
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <div className="min-w-0">
            <div className="text-lg font-semibold tracking-tight text-brand-navy">
              FileSure
            </div>
            <div className="text-xs text-slate-500">
              Company & LLP Registry Search
            </div>
          </div>
          <button
            onClick={() => downloadCsv(exportCompanies)}
            className="shrink-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-sm transition hover:border-slate-400 hover:bg-slate-50 sm:text-sm"
          >
            {downloadLabel}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <section className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Search Indian company and LLP records
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
            Verify entity status, CIN/LLPIN, former names, and paid-up capital
            for due diligence, ROC checks, and vendor verification.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search company name, former name, or CIN/LLPIN"
                className="h-12 w-full rounded-xl border border-slate-300 bg-white pl-9 pr-10 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-teal focus:ring-2 focus:ring-teal-100 sm:text-sm"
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

            <div className="grid grid-cols-1 gap-3 sm:flex">
              <select
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
                className="h-12 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none focus:border-brand-teal focus:ring-2 focus:ring-teal-100"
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
                className="h-12 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none focus:border-brand-teal focus:ring-2 focus:ring-teal-100"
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
              className="mt-2 inline-flex items-center gap-1.5 text-xs text-brand-teal"
            >
              <InfoIcon />
              <span>Detected company number—spaces ignored.</span>
            </div>
          )}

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
                className="text-sm font-medium text-brand-teal hover:text-teal-800"
              >
                Clear all
              </button>
            </div>
          )}
        </section>

        <div className="mt-6 flex items-baseline justify-between gap-3">
          <div className="text-sm text-slate-600">
            {hasCriteria
              ? `${results.length} ${
                  results.length === 1 ? 'company' : 'companies'
                } found`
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

function CompanyRow({ company }: { company: Company }) {
  return (
    <article className="p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
        <h3 className="text-[15px] font-semibold leading-snug text-slate-900 sm:text-base">
          {company.name}
        </h3>
        <StatusBadge status={company.status} />
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-2">
        <span className="min-w-0 break-all font-mono text-sm font-medium text-slate-700">
          {company.companyNumber}
        </span>
        <CopyCINButton value={company.companyNumber} />
      </div>

      <p className="mt-3 text-sm leading-relaxed text-slate-600">
        {company.state}
        <span className="mx-1.5 text-slate-300">·</span>
        Incorporated {formatDate(company.incorporated)}
        <span className="mx-1.5 text-slate-300">·</span>
        Paid-up {formatINR(company.paidUpCapitalInr)}
      </p>

      {company.oldNames.length > 0 && (
        <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
          Formerly: {company.oldNames.join(' · ')}
        </p>
      )}
    </article>
  );
}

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
      className={`inline-flex h-8 shrink-0 items-center gap-1 rounded-md border px-2 text-xs font-medium transition focus:outline-none focus:ring-2 focus:ring-teal-100 ${
        copied
          ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
          : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-700'
      }`}
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
      <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy CIN'}</span>
    </button>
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
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
        Try a spelling you know, search by company number, or filter by state
        and status.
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
        Check the spelling, try the former name, or remove a filter. CIN/LLPIN
        searches work best without spaces or hyphens.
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
          className="rounded-lg bg-brand-navy px-3 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
        >
          Clear all filters
        </button>
      </div>
    </div>
  );
}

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

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">{children}</div>
    </div>
  );
}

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