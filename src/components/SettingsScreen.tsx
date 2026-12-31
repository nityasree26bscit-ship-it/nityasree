import { useState } from 'react';
import {
  ArrowRight,
  BookmarkCheck,
  CheckCircle2,
  Clock,
  Download,
  Globe2,
  HelpCircle,
  LogOut,
  Moon,
  Pencil,
  RotateCcw,
  Settings,
  Shield,
  Sparkles,
  Sun,
  User,
} from 'lucide-react';
import {
  DocumentChecklist,
  SavedChecklistSnapshot,
  ThemeMode,
  UserProfile,
} from '../types';
import { updateLocalUserProfile } from '../utils/storage';

interface SettingsScreenProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  checklists: DocumentChecklist[];
  savedSnapshots: SavedChecklistSnapshot[];
  user: UserProfile;
  preferredLanguage: string;
  onUpdateProfile: (user: UserProfile) => void;
  onOpenLanguage: () => void;
  onOpenSaved: () => void;
  onOpenHelp: () => void;
  onOpenSettings: () => void;
  onResetSampleData: () => void;
  onShowWelcome: () => void;
  onSignOut: () => void;
  onNotify: (message: string) => void;
}

export function SettingsScreen({
  theme,
  onToggleTheme,
  checklists,
  savedSnapshots,
  user,
  preferredLanguage,
  onUpdateProfile,
  onOpenLanguage,
  onOpenSaved,
  onOpenHelp,
  onOpenSettings,
  onResetSampleData,
  onShowWelcome,
  onSignOut,
  onNotify,
}: SettingsScreenProps) {
  const [editing, setEditing] = useState(false);
  const [nameDraft, setNameDraft] = useState(user.name);
  const [emailDraft, setEmailDraft] = useState(user.email);
  const [error, setError] = useState<string | null>(null);

  const startEdit = () => {
    setNameDraft(user.name);
    setEmailDraft(user.email);
    setError(null);
    setEditing(true);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const result = updateLocalUserProfile(user.email, nameDraft, emailDraft);
    if (result.error || !result.user) {
      setError(result.error || 'Could not update profile.');
      return;
    }
    onUpdateProfile(result.user);
    setEditing(false);
    onNotify('Profile updated');
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(checklists, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transcheck-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Backup exported as JSON');
  };

  const recentSaved = savedSnapshots.slice(0, 3);

  return (
    <>
      <div className="section-header">
        <h2 className="section-title" style={{ fontSize: 15 }}>
          User Profile
        </h2>
      </div>

      <section className="card form-stack" aria-label="Profile details">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
            <div className="template-icon" style={{ width: 48, height: 48, borderRadius: 999 }}>
              <User size={22} />
            </div>
            <div style={{ minWidth: 0 }}>
              <p
                className="setting-title"
                style={{
                  fontSize: 16,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {user.name}
              </p>
              <p
                className="setting-sub"
                style={{
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {user.email}
              </p>
            </div>
          </div>

          {!editing && (
            <button
              type="button"
              className="btn btn-secondary"
              style={{ height: 36, padding: '0 12px', fontSize: 13 }}
              onClick={startEdit}
            >
              <Pencil size={14} />
              Edit
            </button>
          )}
        </div>

        {editing ? (
          <form className="form-stack" onSubmit={handleSaveProfile} style={{ paddingTop: 4 }}>
            <div className="field">
              <label htmlFor="profile-name">Full Name</label>
              <input
                id="profile-name"
                className="input"
                type="text"
                value={nameDraft}
                onChange={(e) => setNameDraft(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="profile-email">Email Address</label>
              <input
                id="profile-email"
                className="input"
                type="email"
                value={emailDraft}
                onChange={(e) => setEmailDraft(e.target.value)}
                required
              />
            </div>

            {error && (
              <div className="auth-error" role="alert">
                {error}
              </div>
            )}

            <div className="btn-row">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setEditing(false);
                  setError(null);
                }}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Save Changes
              </button>
            </div>
          </form>
        ) : (
          <div className="btn-row">
            <button
              type="button"
              className="btn btn-secondary"
              style={{ height: 38, fontSize: 13 }}
              onClick={onSignOut}
            >
              <LogOut size={15} />
              Sign Out
            </button>
          </div>
        )}
      </section>

      <section className="card form-stack" aria-label="Saved checklists on profile">
        <div className="section-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <BookmarkCheck size={17} color="var(--primary)" />
            <h3 className="section-title">
              Saved Checklists ({savedSnapshots.length})
            </h3>
          </div>
          <button type="button" className="text-link" onClick={onOpenSaved}>
            View All
            <ArrowRight size={14} />
          </button>
        </div>

        {recentSaved.length === 0 ? (
          <p style={{ margin: 0, fontSize: 13, color: 'var(--text-muted)' }}>
            No checklists saved yet. Open any checklist and tap <strong>Save</strong> to see it here.
          </p>
        ) : (
          <div className="saved-items-list" style={{ borderTop: 'none', paddingTop: 0 }}>
            {recentSaved.map((snap) => {
              const isComplete = snap.percent === 100 && snap.missingCount === 0;
              return (
                <button
                  key={snap.id}
                  type="button"
                  className="search-result-row"
                  onClick={onOpenSaved}
                >
                  <div
                    className={`search-result-icon ${isComplete ? 'service' : ''}`}
                  >
                    {isComplete ? <CheckCircle2 size={15} /> : <Clock size={15} />}
                  </div>
                  <div className="search-result-body">
                    <span className="search-result-title">{snap.title}</span>
                    <span className="search-result-sub">
                      {snap.percent}% · {snap.completedCount}/{snap.totalCount} done · {snap.savedAt}
                    </span>
                  </div>
                  <ArrowRight size={14} color="var(--text-muted)" />
                </button>
              );
            })}
          </div>
        )}
      </section>

      <div className="section-header">
        <h3 className="section-title">Preferences &amp; Support</h3>
      </div>

      <section className="card" style={{ padding: '4px 15px' }}>
        <div className="setting-row">
          <div>
            <p className="setting-title">App Settings</p>
            <p className="setting-sub">
              Language, notifications, privacy &amp; account
            </p>
          </div>
          <button type="button" className="btn btn-secondary" style={{ height: 38 }} onClick={onOpenSettings}>
            <Settings size={16} />
            Open
          </button>
        </div>

        <div className="setting-row">
          <div>
            <p className="setting-title">Preferred Language</p>
            <p className="setting-sub">
              Default target: {preferredLanguage}
            </p>
          </div>
          <button type="button" className="btn btn-secondary" style={{ height: 38 }} onClick={onOpenLanguage}>
            <Globe2 size={16} />
            Change
          </button>
        </div>

        <div className="setting-row">
          <div>
            <p className="setting-title">Appearance</p>
            <p className="setting-sub">
              Currently using {theme === 'dark' ? 'Dark' : 'Light'} mode
            </p>
          </div>
          <button type="button" className="btn btn-secondary" style={{ height: 38 }} onClick={onToggleTheme}>
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </div>

        <div className="setting-row">
          <div>
            <p className="setting-title">Export Checklists</p>
            <p className="setting-sub">
              Download all {checklists.length} packets as a JSON backup
            </p>
          </div>
          <button type="button" className="btn btn-secondary" style={{ height: 38 }} onClick={handleExport}>
            <Download size={16} />
            Export
          </button>
        </div>

        <div className="setting-row">
          <div>
            <p className="setting-title">Welcome Screen</p>
            <p className="setting-sub">
              Revisit the Transcheck introduction screen
            </p>
          </div>
          <button type="button" className="btn btn-secondary" style={{ height: 38 }} onClick={onShowWelcome}>
            <Sparkles size={16} />
            View
          </button>
        </div>

        <div className="setting-row">
          <div>
            <p className="setting-title">Help &amp; Support</p>
            <p className="setting-sub">
              Frequently asked questions &amp; contact support
            </p>
          </div>
          <button type="button" className="btn btn-secondary" style={{ height: 38 }} onClick={onOpenHelp}>
            <HelpCircle size={16} />
            Open
          </button>
        </div>

        <div className="setting-row">
          <div>
            <p className="setting-title">Reset Sample Data</p>
            <p className="setting-sub">
              Restore the default example translation packets
            </p>
          </div>
          <button type="button" className="btn btn-secondary" style={{ height: 38 }} onClick={onResetSampleData}>
            <RotateCcw size={16} />
            Reset
          </button>
        </div>
      </section>

      <section className="card guide-card">
        <div className="guide-head">
          <div className="template-icon" style={{ width: 34, height: 34 }}>
            <Shield size={18} />
          </div>
          <div>
            <h3 className="card-title">Privacy First &amp; Offline Ready</h3>
            <p className="card-meta" style={{ marginTop: 2 }}>
              Transcheck v1.0.0
            </p>
          </div>
        </div>
        <p className="guide-body">
          All checklists, notes, and preferences are stored locally on your device. No personal or public document data is uploaded to any external server.
        </p>
      </section>
    </>
  );
}
