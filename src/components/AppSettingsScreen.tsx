import {
  ArrowRight,
  Bell,
  Globe2,
  Lock,
  LogOut,
  Moon,
  Shield,
  Sun,
  User,
} from 'lucide-react';
import { AppPreferences, AppTab, ThemeMode, UserProfile } from '../types';

interface AppSettingsScreenProps {
  user: UserProfile;
  theme: ThemeMode;
  preferredLanguage: string;
  prefs: AppPreferences;
  onToggleTheme: () => void;
  onUpdatePrefs: (next: AppPreferences) => void;
  onNavigate: (tab: AppTab) => void;
  onLogout: () => void;
  onNotify: (message: string) => void;
}

function ToggleSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={`toggle-switch ${checked ? 'on' : ''}`}
      onClick={() => onChange(!checked)}
    >
      <span className="toggle-thumb" />
    </button>
  );
}

export function AppSettingsScreen({
  user,
  theme,
  preferredLanguage,
  prefs,
  onToggleTheme,
  onUpdatePrefs,
  onNavigate,
  onLogout,
  onNotify,
}: AppSettingsScreenProps) {
  const update = (key: keyof AppPreferences, value: boolean, label: string) => {
    const next = { ...prefs, [key]: value };
    onUpdatePrefs(next);
    onNotify(`${label} ${value ? 'enabled' : 'disabled'}`);
  };

  return (
    <>
      <div className="section-header">
        <h2 className="section-title" style={{ fontSize: 16 }}>
          App Settings
        </h2>
      </div>

      {/* Language */}
      <section className="card" style={{ padding: '4px 15px' }} aria-label="Language settings">
        <div className="settings-section-label">
          <Globe2 size={14} />
          <span>Language</span>
        </div>
        <div className="setting-row">
          <div>
            <p className="setting-title">Preferred Language</p>
            <p className="setting-sub">Currently set to {preferredLanguage}</p>
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ height: 36, fontSize: 13 }}
            onClick={() => onNavigate('language')}
          >
            Change
          </button>
        </div>
        <div className="setting-row">
          <div>
            <p className="setting-title">Appearance</p>
            <p className="setting-sub">{theme === 'dark' ? 'Dark' : 'Light'} mode active</p>
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ height: 36, fontSize: 13 }}
            onClick={onToggleTheme}
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </div>
      </section>

      {/* Notifications */}
      <section className="card" style={{ padding: '4px 15px' }} aria-label="Notification settings">
        <div className="settings-section-label">
          <Bell size={14} />
          <span>Notifications</span>
        </div>
        <div className="setting-row">
          <div>
            <p className="setting-title">Pending Checklist Reminders</p>
            <p className="setting-sub">Alerts for incomplete required steps</p>
          </div>
          <ToggleSwitch
            checked={prefs.notifyPending}
            onChange={(v) => update('notifyPending', v, 'Pending reminders')}
            label="Toggle pending checklist reminders"
          />
        </div>
        <div className="setting-row">
          <div>
            <p className="setting-title">Deadline Alerts</p>
            <p className="setting-sub">Warn when target dates are within 7 days</p>
          </div>
          <ToggleSwitch
            checked={prefs.notifyDeadlines}
            onChange={(v) => update('notifyDeadlines', v, 'Deadline alerts')}
            label="Toggle deadline alerts"
          />
        </div>
        <div className="setting-row">
          <div>
            <p className="setting-title">Missing Document Alerts</p>
            <p className="setting-sub">Highlight items flagged as missing</p>
          </div>
          <ToggleSwitch
            checked={prefs.notifyMissing}
            onChange={(v) => update('notifyMissing', v, 'Missing document alerts')}
            label="Toggle missing document alerts"
          />
        </div>
      </section>

      {/* Privacy */}
      <section className="card" style={{ padding: '4px 15px' }} aria-label="Privacy settings">
        <div className="settings-section-label">
          <Lock size={14} />
          <span>Privacy &amp; Security</span>
        </div>
        <div className="setting-row">
          <div>
            <p className="setting-title">Offline Local-Only Storage</p>
            <p className="setting-sub">Keep all document checklists on this device</p>
          </div>
          <ToggleSwitch
            checked={prefs.localOnlyPrivacy}
            onChange={(v) => update('localOnlyPrivacy', v, 'Local-only privacy')}
            label="Toggle local-only storage"
          />
        </div>
        <div className="setting-row">
          <div>
            <p className="setting-title">Backup Reminder</p>
            <p className="setting-sub">Remind to export JSON checklist backups</p>
          </div>
          <ToggleSwitch
            checked={prefs.autoBackupReminder}
            onChange={(v) => update('autoBackupReminder', v, 'Backup reminder')}
            label="Toggle backup reminder"
          />
        </div>
      </section>

      {/* Account Settings & Logout */}
      <section className="card" style={{ padding: '4px 15px' }} aria-label="Account settings">
        <div className="settings-section-label">
          <User size={14} />
          <span>Account Settings</span>
        </div>
        <div className="setting-row">
          <div style={{ minWidth: 0 }}>
            <p className="setting-title" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {user.name}
            </p>
            <p className="setting-sub" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {user.email}
            </p>
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ height: 36, fontSize: 13 }}
            onClick={() => onNavigate('profile')}
          >
            Profile
            <ArrowRight size={14} />
          </button>
        </div>
        <div className="setting-row">
          <div>
            <p className="setting-title">Help &amp; Support</p>
            <p className="setting-sub">FAQs and contact support</p>
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ height: 36, fontSize: 13 }}
            onClick={() => onNavigate('help')}
          >
            Open
          </button>
        </div>
      </section>

      <button
        type="button"
        className="btn btn-danger"
        style={{ width: '100%', height: 48 }}
        onClick={onLogout}
      >
        <LogOut size={17} />
        Logout
      </button>

      <p style={{ margin: '0 0 4px', textAlign: 'center', fontSize: 12, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
        <Shield size={13} />
        <span>Transcheck v1.0.0 · Private &amp; Offline Ready</span>
      </p>
    </>
  );
}
