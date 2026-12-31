import { useMemo, useState } from 'react';
import { Check, Globe2, Search, X } from 'lucide-react';
import { LANGUAGE_OPTIONS, LanguageGroup } from '../data/languages';

interface LanguageScreenProps {
  selectedLanguage: string;
  onSelectLanguage: (language: string) => void;
}

type GroupFilter = 'All' | LanguageGroup;

export function LanguageScreen({
  selectedLanguage,
  onSelectLanguage,
}: LanguageScreenProps) {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<GroupFilter>('All');
  const [draft, setDraft] = useState(selectedLanguage);

  const selectedObj = useMemo(
    () => LANGUAGE_OPTIONS.find((l) => l.name === draft) || null,
    [draft]
  );

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matches = LANGUAGE_OPTIONS.filter((lang) => {
      if (group !== 'All' && lang.group !== group) return false;
      if (!q) return true;
      return (
        lang.name.toLowerCase().includes(q) ||
        lang.nativeName.toLowerCase().includes(q) ||
        lang.code.toLowerCase().includes(q)
      );
    });

    const groups: LanguageGroup[] = ['Indian', 'International'];
    return groups
      .map((g) => ({
        group: g,
        items: matches.filter((m) => m.group === g),
      }))
      .filter((entry) => entry.items.length > 0);
  }, [query, group]);

  const handleConfirm = () => {
    onSelectLanguage(draft);
  };

  return (
    <>
      <section className="lang-summary-card">
        <div className="lang-summary-icon">
          <Globe2 size={22} />
        </div>
        <div style={{ minWidth: 0, flex: 1 }}>
          <p className="lang-summary-label">Preferred Language</p>
          <h2 className="lang-summary-value">
            {selectedObj ? `${selectedObj.name} · ${selectedObj.nativeName}` : draft}
          </h2>
        </div>
        <button
          type="button"
          className="btn btn-primary lang-save-btn"
          onClick={handleConfirm}
          disabled={draft === selectedLanguage}
        >
          {draft === selectedLanguage ? 'Saved' : 'Save'}
        </button>
      </section>

      <div className="search-box">
        <Search size={17} className="search-icon" />
        <input
          className="search-input"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search Indian or international language..."
          aria-label="Search languages"
        />
        {query && (
          <button
            type="button"
            className="mini-btn"
            style={{ position: 'absolute', right: 8 }}
            onClick={() => setQuery('')}
            aria-label="Clear search"
          >
            <X size={16} />
          </button>
        )}
      </div>

      <div className="chip-row" role="tablist" aria-label="Language region filter">
        {(['All', 'Indian', 'International'] as GroupFilter[]).map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={group === item}
            className={`chip ${group === item ? 'active' : ''}`}
            onClick={() => setGroup(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {filteredGroups.length === 0 ? (
        <div className="card empty-state">
          <Globe2 size={28} />
          <h3>No languages found</h3>
          <p>Try searching by English name or native script.</p>
        </div>
      ) : (
        filteredGroups.map(({ group: sectionName, items }) => (
          <section key={sectionName} className="phase-block">
            <div className="phase-header">
              <h3 className="phase-title">{sectionName} Languages</h3>
              <span className="phase-count">{items.length}</span>
            </div>
            <div className="lang-list">
              {items.map((lang) => {
                const isSelected = draft === lang.name;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    className={`lang-card ${isSelected ? 'selected' : ''}`}
                    onClick={() => setDraft(lang.name)}
                    aria-pressed={isSelected}
                  >
                    <div className="lang-code-badge">{lang.code.toUpperCase()}</div>
                    <div className="lang-text">
                      <span className="lang-name">{lang.name}</span>
                      <span className="lang-native">{lang.nativeName}</span>
                    </div>
                    <span className={`lang-check ${isSelected ? 'checked' : ''}`}>
                      {isSelected && <Check size={14} strokeWidth={3} />}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        ))
      )}

      <button
        type="button"
        className="btn btn-primary"
        style={{ width: '100%', height: 48, marginTop: 4 }}
        onClick={handleConfirm}
      >
        <Check size={17} strokeWidth={2.5} />
        Use {draft} as Preferred Language
      </button>
    </>
  );
}
