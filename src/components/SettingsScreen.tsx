import { Download, Moon, RotateCcw, Shield, Sparkles, Sun } from 'lucide-react';
import { DocumentChecklist, ThemeMode } from '../types';

interface SettingsScreenProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  checklists: DocumentChecklist[];
  onResetSampleData: () => void;
  onShowWelcome: () => void;
  onNotify: (message: string) => void;
}

export function SettingsScreen({
  theme,
  onToggleTheme,
  checklists,
  onResetSampleData,
  onShowWelcome,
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
          Preferences & Data
        </h2>
      </div>

      <section className="card" style={{ padding: '4px 15px' }}>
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
