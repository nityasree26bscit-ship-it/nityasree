import { useMemo, useState } from 'react';
import {
  Baby,
  CheckCircle2,
  ChevronRight,
  FileBadge2,
  FileCheck2,
  FileText,
  GraduationCap,
  Heart,
  HeartPulse,
  ShieldCheck,
} from 'lucide-react';
import { DocumentCategory, DocumentChecklist, DocumentTemplate } from '../types';
import {
  DOCUMENT_TEMPLATES,
  LANGUAGES,
  createChecklistFromTemplate,
} from '../data/templates';
import { getDocumentInfoByTemplateId } from '../data/documentInfo';
import { DocumentInfoCard } from './DocumentInfoCard';

interface TemplatesScreenProps {
  defaultTargetLanguage?: string;
  onCreateChecklist: (checklist: DocumentChecklist) => void;
}

type CategoryFilter = 'All' | 'Birth' | 'Marriage' | 'Education' | 'Other';

const FEATURED_CATEGORIES = [
  {
    id: 'birth-certificate',
    label: 'Birth Certificate',
    shortDesc: 'Vital birth record for visas, ID & residency',
    badge: 'Civil Record',
    colorClass: 'doc-cat-blue',
    icon: Baby,
  },
  {
    id: 'marriage-certificate',
    label: 'Marriage Certificate',
    shortDesc: 'Official union record for spousal & legal filings',
    badge: 'Civil Record',
    colorClass: 'doc-cat-teal',
    icon: Heart,
  },
  {
    id: 'academic-transcript',
    label: 'Educational Certificates',
    shortDesc: 'Degrees, diplomas, mark sheets & transcripts',
    badge: 'Education',
    colorClass: 'doc-cat-indigo',
    icon: GraduationCap,
  },
] as const;

function getCategoryIcon(category: DocumentCategory, id?: string) {
  if (id === 'birth-certificate') return <Baby size={20} />;
  if (id === 'marriage-certificate') return <Heart size={20} />;
  switch (category) {
    case 'Civil Records':
      return <FileBadge2 size={20} />;
    case 'Identity & Travel':
      return <FileCheck2 size={20} />;
    case 'Education':
      return <GraduationCap size={20} />;
    case 'Legal & Police':
      return <ShieldCheck size={20} />;
    case 'Medical':
      return <HeartPulse size={20} />;
    default:
      return <FileText size={20} />;
  }
}

export function TemplatesScreen({
  defaultTargetLanguage = 'English',
  onCreateChecklist,
}: TemplatesScreenProps) {
  const [filter, setFilter] = useState<CategoryFilter>('All');
  const [highlightedId, setHighlightedId] = useState<string>('birth-certificate');
  const [selected, setSelected] = useState<DocumentTemplate | null>(null);
  const [title, setTitle] = useState('');
  const [sourceLanguage, setSourceLanguage] = useState('Tamil');
  const [targetLanguage, setTargetLanguage] = useState(
    LANGUAGES.includes(defaultTargetLanguage) ? defaultTargetLanguage : 'English'
  );
  const [authority, setAuthority] = useState('');
  const [dueDate, setDueDate] = useState('');

  const pickTemplate = (template: DocumentTemplate) => {
    setHighlightedId(template.id);
    setSelected(template);
    setTitle(template.title === 'Blank Custom Checklist' ? '' : template.title);
    setAuthority(template.authorityHint);
  };

  const handleFeaturedClick = (templateId: string) => {
    const found = DOCUMENT_TEMPLATES.find((t) => t.id === templateId);
    if (found) {
      pickTemplate(found);
    }
  };

  const filteredTemplates = useMemo(() => {
    return DOCUMENT_TEMPLATES.filter((t) => {
      if (filter === 'All') return true;
      if (filter === 'Birth') return t.id === 'birth-certificate';
      if (filter === 'Marriage') return t.id === 'marriage-certificate';
      if (filter === 'Education') return t.category === 'Education';
      return (
        t.id !== 'birth-certificate' &&
        t.id !== 'marriage-certificate' &&
        t.category !== 'Education'
      );
    });
  }, [filter]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    const checklist = createChecklistFromTemplate(selected, {
      title,
      sourceLanguage,
      targetLanguage,
      authority,
      dueDate,
    });
    onCreateChecklist(checklist);
  };

  if (selected) {
    const info = getDocumentInfoByTemplateId(selected.id);
    return (
      <>
        <DocumentInfoCard info={info} />
        <form className="card form-stack" onSubmit={handleSubmit}>
        <div className="section-header">
          <h2 className="section-title" style={{ fontSize: 16 }}>
            Configure Document Checklist
          </h2>
          <button
            type="button"
            className="text-link"
            onClick={() => setSelected(null)}
          >
            Change Document
          </button>
        </div>

        <p style={{ margin: 0, fontSize: 13, color: 'var(--text-muted)' }}>
          Selected category: <strong>{selected.title}</strong> ({selected.items.length} pre-built checks).
        </p>

        <div className="field">
          <label htmlFor="tpl-title">Packet name</label>
          <input
            id="tpl-title"
            className="input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Birth Certificate — Embassy"
            required
          />
        </div>

        <div className="form-row-2">
          <div className="field">
            <label htmlFor="tpl-src">Source language</label>
            <select
              id="tpl-src"
              className="select"
              value={sourceLanguage}
              onChange={(e) => setSourceLanguage(e.target.value)}
            >
              {LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="tpl-dst">Target language</label>
            <select
              id="tpl-dst"
              className="select"
              value={targetLanguage}
              onChange={(e) => setTargetLanguage(e.target.value)}
            >
              {LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="field">
          <label htmlFor="tpl-auth">Receiving authority</label>
          <input
            id="tpl-auth"
            className="input"
            value={authority}
            onChange={(e) => setAuthority(e.target.value)}
            placeholder="e.g., Consulate, University, Court"
          />
        </div>

        <div className="field">
          <label htmlFor="tpl-due">Target submission date (optional)</label>
          <input
            id="tpl-due"
            className="input"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>

        <div className="btn-row" style={{ marginTop: 4 }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setSelected(null)}
          >
            Back
          </button>
          <button type="submit" className="btn btn-primary">
            Create Checklist
          </button>
        </div>
      </form>
      </>
    );
  }

  return (
    <>
      <section aria-label="Primary document categories">
        <div className="section-header">
          <h2 className="section-title" style={{ fontSize: 15 }}>
            Document Categories
          </h2>
        </div>
        <p style={{ margin: '4px 0 12px', fontSize: 13, color: 'var(--text-muted)' }}>
          Select your required public document to start a verified translation checklist.
        </p>

        <div className="doc-cat-grid">
          {FEATURED_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = highlightedId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                className={`doc-cat-card ${isActive ? 'selected' : ''}`}
                onClick={() => handleFeaturedClick(cat.id)}
              >
                <div className={`doc-cat-icon ${cat.colorClass}`}>
                  <Icon size={22} />
                </div>
                <div className="doc-cat-body">
                  <div className="doc-cat-top">
                    <h3 className="doc-cat-title">{cat.label}</h3>
                    {isActive && (
                      <CheckCircle2 size={16} className="doc-cat-check" />
                    )}
                  </div>
                  <p className="doc-cat-desc">{cat.shortDesc}</p>
                  <span className="pill pill-neutral" style={{ marginTop: 6 }}>
                    {cat.badge}
                  </span>
                </div>
                <ChevronRight
                  size={18}
                  color="var(--text-muted)"
                  style={{ flexShrink: 0 }}
                />
              </button>
            );
          })}
        </div>
      </section>

      <div className="chip-row" role="tablist" aria-label="Filter document categories">
        {(['All', 'Birth', 'Marriage', 'Education', 'Other'] as CategoryFilter[]).map(
          (item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={filter === item}
              className={`chip ${filter === item ? 'active' : ''}`}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          )
        )}
      </div>

      <div className="section-header">
        <h3 className="section-title">All Document Templates</h3>
        <span className="phase-count">{filteredTemplates.length}</span>
      </div>

      <div className="list-stack">
        {filteredTemplates.map((template) => (
          <button
            key={template.id}
            type="button"
            className="card template-card"
            onClick={() => pickTemplate(template)}
          >
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div className="template-icon">
                {getCategoryIcon(template.category, template.id)}
              </div>
              <div>
                <h3 className="card-title">{template.title}</h3>
                <p className="card-meta" style={{ marginTop: 3 }}>
                  {template.subtitle}
                </p>
                <span className="pill pill-neutral" style={{ marginTop: 8 }}>
                  {template.items.length} checks · {template.category}
                </span>
              </div>
            </div>
            <ChevronRight
              size={18}
              color="var(--text-muted)"
              style={{ marginTop: 10, flexShrink: 0 }}
            />
          </button>
        ))}
      </div>
    </>
  );
}
