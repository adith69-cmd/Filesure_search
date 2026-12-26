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