import { Download, Globe2, HelpCircle, LogOut, Moon, RotateCcw, Shield, Sparkles, Sun, User } from 'lucide-react';
import { DocumentChecklist, ThemeMode, UserProfile } from '../types';

interface SettingsScreenProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  checklists: DocumentChecklist[];
  user: UserProfile;
  preferredLanguage: string;
  onOpenLanguage: () => void;
  onOpenHelp: () => void;
  onResetSampleData: () => void;
  onShowWelcome: () => void;
  onSignOut: () => void;
  onNotify: (message: string) => void;
}

export function SettingsScreen({
  theme,
  onToggleTheme,
  checklists,
  user,
  preferredLanguage,
  onOpenLanguage,
  onOpenHelp,
  onResetSampleData,
  onShowWelcome,
  onSignOut,
  onNotify,
}: SettingsScreenProps) {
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

  return (
    <>
      <div className="section-header">
        <h2 className="section-title" style={{ fontSize: 15 }}>
          Account &amp; Preferences
        </h2>
      </div>

      <section className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
          <div className="template-icon" style={{ borderRadius: 999 }}>
            <User size={20} />
          </div>
          <div style={{ minWidth: 0 }}>
            <p className="setting-title" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {user.name}
            </p>
            <p className="setting-sub" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {user.email}
            </p>
          </div>
        </div>
        <button type="button" className="btn btn-secondary" style={{ height: 38 }} onClick={onSignOut}>
          <LogOut size={15} />
          Sign Out
        </button>
      </section>

      <section className="card" style={{ padding: '4px 15px' }}>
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
            <h3 className="card-title">Privacy First & Offline Ready</h3>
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
