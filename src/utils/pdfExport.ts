import { DocumentChecklist, SavedChecklistSnapshot } from '../types';
import { getChecklistStats, getItemStatus } from './storage';

interface PdfItem {
  title: string;
  phase: string;
  status: 'completed' | 'pending' | 'missing';
  note?: string;
}

interface PdfPayload {
  title: string;
  category: string;
  sourceLanguage: string;
  targetLanguage: string;
  authority?: string;
  dueDate?: string;
  completedCount: number;
  pendingCount: number;
  missingCount: number;
  totalCount: number;
  percent: number;
  items: PdfItem[];
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildReportHtml(data: PdfPayload): string {
  const completed = data.items.filter((i) => i.status === 'completed');
  const pending = data.items.filter((i) => i.status !== 'completed');
  const generatedAt = new Date().toLocaleString([], {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const renderRows = (list: PdfItem[], emptyMessage: string) => {
    if (list.length === 0) {
      return `<tr><td colspan="3" class="empty">${escapeHtml(emptyMessage)}</td></tr>`;
    }
    return list
      .map((item) => {
        const badgeClass =
          item.status === 'completed'
            ? 'badge-done'
            : item.status === 'missing'
            ? 'badge-missing'
            : 'badge-pending';
        const label =
          item.status === 'completed'
            ? 'COMPLETED'
            : item.status === 'missing'
            ? 'MISSING'
            : 'PENDING';
        const noteHtml = item.note
          ? `<div class="note">Note: ${escapeHtml(item.note)}</div>`
          : '';
        return `
          <tr>
            <td><span class="badge ${badgeClass}">${label}</span></td>
            <td><strong>${escapeHtml(item.title)}</strong>${noteHtml}</td>
            <td class="phase">${escapeHtml(item.phase)}</td>
          </tr>
        `;
      })
      .join('');
  };

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Transcheck — ${escapeHtml(data.title)}</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 32px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #0f172a;
      background: #ffffff;
    }
    .header {
      background: #0f4c81;
      color: #ffffff;
      padding: 20px 24px;
      border-radius: 12px;
      margin-bottom: 20px;
    }
    .brand {
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      opacity: 0.85;
      margin: 0 0 4px;
    }
    h1 {
      margin: 0;
      font-size: 22px;
      line-height: 1.25;
    }
    .meta {
      margin: 8px 0 0;
      font-size: 13px;
      opacity: 0.92;
    }
    .summary {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
      margin-bottom: 18px;
    }
    .stat {
      border: 1px solid #cbd5e1;
      border-radius: 10px;
      padding: 12px;
      text-align: center;
      background: #f8fafc;
    }
    .stat-num {
      font-size: 20px;
      font-weight: 700;
      color: #0f4c81;
    }
    .stat-done .stat-num { color: #0d9488; }
    .stat-missing .stat-num { color: #b91c1c; }
    .stat-label {
      font-size: 11px;
      color: #475569;
      margin-top: 2px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .bar-track {
      height: 10px;
      background: #e2e8f0;
      border-radius: 999px;
      overflow: hidden;
      margin-bottom: 24px;
    }
    .bar-fill {
      height: 100%;
      width: ${data.percent}%;
      background: ${data.percent === 100 ? '#0d9488' : '#0f4c81'};
    }
    h2 {
      font-size: 15px;
      margin: 22px 0 8px;
      color: #0f4c81;
      border-bottom: 2px solid #e2e8f0;
      padding-bottom: 6px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 13px;
      margin-bottom: 8px;
    }
    th, td {
      border-bottom: 1px solid #e2e8f0;
      padding: 9px 10px;
      text-align: left;
      vertical-align: top;
    }
    th {
      background: #f1f5f9;
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #475569;
    }
    .badge {
      display: inline-block;
      padding: 3px 8px;
      border-radius: 999px;
      font-size: 10px;
      font-weight: 700;
      white-space: nowrap;
    }
    .badge-done { background: #e6f7f5; color: #0d9488; }
    .badge-pending { background: #e8f1f8; color: #0f4c81; }
    .badge-missing { background: #fee2e2; color: #b91c1c; }
    .phase { color: #475569; white-space: nowrap; }
    .note { font-size: 11.5px; color: #475569; margin-top: 3px; }
    .empty { color: #64748b; font-style: italic; text-align: center; padding: 14px; }
    .footer {
      margin-top: 28px;
      padding-top: 10px;
      border-top: 1px solid #e2e8f0;
      font-size: 11px;
      color: #64748b;
      display: flex;
      justify-content: space-between;
    }
    @media print {
      body { padding: 12px; }
      .header { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .badge, .stat, .bar-fill, .bar-track, th {
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
    }
  </style>
</head>
<body>
  <div class="header">
    <p class="brand">Transcheck — Public Document Translation Checklist</p>
    <h1>${escapeHtml(data.title)}</h1>
    <p class="meta">
      Category: ${escapeHtml(data.category)} &nbsp;|&nbsp;
      Languages: ${escapeHtml(data.sourceLanguage)} → ${escapeHtml(data.targetLanguage)}
      ${data.authority ? ` &nbsp;|&nbsp; Authority: ${escapeHtml(data.authority)}` : ''}
      ${data.dueDate ? ` &nbsp;|&nbsp; Target Date: ${escapeHtml(data.dueDate)}` : ''}
    </p>
  </div>

  <div class="summary">
    <div class="stat">
      <div class="stat-num">${data.percent}%</div>
      <div class="stat-label">Completion</div>
    </div>
    <div class="stat stat-done">
      <div class="stat-num">${data.completedCount}</div>
      <div class="stat-label">Completed</div>
    </div>
    <div class="stat">
      <div class="stat-num">${data.pendingCount}</div>
      <div class="stat-label">Pending</div>
    </div>
    <div class="stat stat-missing">
      <div class="stat-num">${data.missingCount}</div>
      <div class="stat-label">Missing</div>
    </div>
  </div>

  <div class="bar-track"><div class="bar-fill"></div></div>

  <h2>Completed Tasks (${completed.length})</h2>
  <table>
    <thead>
      <tr>
        <th style="width: 110px;">Status</th>
        <th>Requirement</th>
        <th style="width: 120px;">Phase</th>
      </tr>
    </thead>
    <tbody>
      ${renderRows(completed, 'No tasks completed yet.')}
    </tbody>
  </table>

  <h2>Pending &amp; Missing Requirements (${pending.length})</h2>
  <table>
    <thead>
      <tr>
        <th style="width: 110px;">Status</th>
        <th>Requirement</th>
        <th style="width: 120px;">Phase</th>
      </tr>
    </thead>
    <tbody>
      ${renderRows(pending, 'All requirements are completed!')}
    </tbody>
  </table>

  <div class="footer">
    <span>Generated with Transcheck</span>
    <span>${escapeHtml(generatedAt)}</span>
  </div>
</body>
</html>`;
}

function openPdfWindow(html: string, filename: string): boolean {
  const popup = window.open('', '_blank', 'width=860,height=720');
  if (popup) {
    popup.document.open();
    popup.document.write(html);
    popup.document.close();
    popup.focus();
    window.setTimeout(() => {
      popup.print();
    }, 300);
    return true;
  }

  // Fallback download if browser blocks pop-ups
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${filename}.html`;
  a.click();
  URL.revokeObjectURL(url);
  return false;
}

export function downloadChecklistAsPdf(checklist: DocumentChecklist): boolean {
  const stats = getChecklistStats(checklist);
  const html = buildReportHtml({
    title: checklist.title,
    category: checklist.category,
    sourceLanguage: checklist.sourceLanguage,
    targetLanguage: checklist.targetLanguage,
    authority: checklist.authority,
    dueDate: checklist.dueDate,
    completedCount: stats.completed,
    pendingCount: stats.pending,
    missingCount: stats.missing,
    totalCount: stats.total,
    percent: stats.percent,
    items: checklist.items.map((item) => ({
      title: item.title,
      phase: item.phase,
      status: getItemStatus(item),
      note: item.note,
    })),
  });
  const slug = checklist.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  return openPdfWindow(html, `transcheck-${slug || 'checklist'}`);
}

export function downloadSnapshotAsPdf(snapshot: SavedChecklistSnapshot): boolean {
  const html = buildReportHtml({
    title: snapshot.title,
    category: snapshot.category,
    sourceLanguage: snapshot.sourceLanguage,
    targetLanguage: snapshot.targetLanguage,
    completedCount: snapshot.completedCount,
    pendingCount: snapshot.pendingCount,
    missingCount: snapshot.missingCount,
    totalCount: snapshot.totalCount,
    percent: snapshot.percent,
    items: snapshot.items.map((item) => ({
      title: item.title,
      phase: item.phase,
      status: item.status,
    })),
  });
  const slug = snapshot.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  return openPdfWindow(html, `transcheck-saved-${slug || 'checklist'}`);
}
