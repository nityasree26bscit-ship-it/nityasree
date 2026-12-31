import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  ClipboardCheck,
  ClipboardList,
  FolderOpen,
  Home,
  Moon,
  Sun,
  User,
} from 'lucide-react';
import {
  AppPreferences,
  AppTab,
  AuthMode,
  ChecklistItemStatus,
  ChecklistPhase,
  DocumentChecklist,
  SavedChecklistSnapshot,
  ThemeMode,
  UploadedDocument,
  UserProfile,
} from './types';
import { getSeedChecklists } from './data/templates';
import {
  clearCurrentUser,
  createSnapshotFromChecklist,
  loadAppPreferences,
  loadChecklists,
  loadCurrentUser,
  loadHasSeenWelcome,
  loadPreferredLanguage,
  loadSavedSnapshots,
  loadTheme,
  loadUploadedDocs,
  saveAppPreferences,
  saveChecklists,
  saveHasSeenWelcome,
  savePreferredLanguage,
  saveSnapshots,
  saveTheme,
  saveUploadedDocs,
} from './utils/storage';
import { WelcomeScreen } from './components/WelcomeScreen';
import { AuthScreen } from './components/AuthScreen';
import { HomeScreen } from './components/HomeScreen';
import { ChecklistDetailScreen } from './components/ChecklistDetailScreen';
import { TemplatesScreen } from './components/TemplatesScreen';
import { GuideScreen } from './components/GuideScreen';
import { LanguageScreen } from './components/LanguageScreen';
import { EligibilityScreen } from './components/EligibilityScreen';
import { DocumentUploadScreen } from './components/DocumentUploadScreen';
import { AssessmentScreen } from './components/AssessmentScreen';
import { MissingActionsScreen } from './components/MissingActionsScreen';
import { PriorityChecklistScreen } from './components/PriorityChecklistScreen';
import { ProgressScreen } from './components/ProgressScreen';
import { SavedChecklistsScreen } from './components/SavedChecklistsScreen';
import { ServicesInfoScreen } from './components/ServicesInfoScreen';
import { ProcessGuideScreen } from './components/ProcessGuideScreen';
import {
  NotificationsScreen,
  buildNotifications,
} from './components/NotificationsScreen';
import { HelpSupportScreen } from './components/HelpSupportScreen';
import { AppSettingsScreen } from './components/AppSettingsScreen';
import { SettingsScreen } from './components/SettingsScreen';

export default function App() {
  const [checklists, setChecklists] = useState<DocumentChecklist[]>(() =>
    loadChecklists()
  );
  const [uploadedDocs, setUploadedDocs] = useState<UploadedDocument[]>(() =>
    loadUploadedDocs()
  );
  const [savedSnapshots, setSavedSnapshots] = useState<SavedChecklistSnapshot[]>(
    () => loadSavedSnapshots()
  );
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());
  const [prefs, setPrefs] = useState<AppPreferences>(() => loadAppPreferences());
  const [preferredLanguage, setPreferredLanguage] = useState<string>(() =>
    loadPreferredLanguage()
  );
  const [user, setUser] = useState<UserProfile | null>(() => loadCurrentUser());
  const [showWelcome, setShowWelcome] = useState<boolean>(
    () => !loadHasSeenWelcome() && !loadCurrentUser()
  );
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [dismissedNotifIds, setDismissedNotifIds] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    saveChecklists(checklists);
  }, [checklists]);

  useEffect(() => {
    saveUploadedDocs(uploadedDocs);
  }, [uploadedDocs]);

  useEffect(() => {
    saveSnapshots(savedSnapshots);
  }, [savedSnapshots]);

  useEffect(() => {
    saveAppPreferences(prefs);
  }, [prefs]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const selectedChecklist = useMemo(
    () => checklists.find((c) => c.id === selectedId) || null,
    [checklists, selectedId]
  );

  const notifications = useMemo(() => {
    const all = buildNotifications(checklists);
    return all.filter((n) => {
      if (n.type === 'pending' && !prefs.notifyPending) return false;
      if (n.type === 'overdue' && !prefs.notifyDeadlines) return false;
      if (n.type === 'missing' && !prefs.notifyMissing) return false;
      return true;
    });
  }, [checklists, prefs]);

  const unreadNotifCount = useMemo(
    () => notifications.filter((n) => !dismissedNotifIds.includes(n.id)).length,
    [notifications, dismissedNotifIds]
  );

  const notify = (message: string) => setToast(message);

  const updateChecklist = (
    id: string,
    updater: (c: DocumentChecklist) => DocumentChecklist
  ) => {
    setChecklists((prev) =>
      prev.map((c) =>
        c.id === id ? { ...updater(c), updatedAt: new Date().toISOString() } : c
      )
    );
  };

  const handleToggleItem = (itemId: string) => {
    if (!selectedId) return;
    updateChecklist(selectedId, (c) => ({
      ...c,
      items: c.items.map((item) => {
        if (item.id !== itemId) return item;
        const nextCompleted = !item.completed;
        return {
          ...item,
          completed: nextCompleted,
          status: nextCompleted ? 'completed' : 'pending',
        };
      }),
    }));
  };

  const handleSetItemStatus = (itemId: string, status: ChecklistItemStatus) => {
    if (!selectedId) return;
    updateChecklist(selectedId, (c) => ({
      ...c,
      items: c.items.map((item) =>
        item.id === itemId
          ? {
              ...item,
              completed: status === 'completed',
              status,
            }
          : item
      ),
    }));
    notify(
      status === 'missing'
        ? 'Marked as missing'
        : status === 'completed'
        ? 'Marked as completed'
        : 'Marked as pending'
    );
  };

  const handleUpdateNote = (itemId: string, note: string) => {
    if (!selectedId) return;
    updateChecklist(selectedId, (c) => ({
      ...c,
      items: c.items.map((item) =>
        item.id === itemId ? { ...item, note: note || undefined } : item
      ),
    }));
  };

  const handleAddItem = (
    phase: ChecklistPhase,
    title: string,
    required: boolean
  ) => {
    if (!selectedId) return;
    updateChecklist(selectedId, (c) => ({
      ...c,
      items: [
        ...c.items,
        {
          id: `custom_${Date.now()}`,
          phase,
          title,
          required,
          completed: false,
          status: 'pending',
        },
      ],
    }));
  };

  const handleDeleteItem = (itemId: string) => {
    if (!selectedId) return;
    updateChecklist(selectedId, (c) => ({
      ...c,
      items: c.items.filter((item) => item.id !== itemId),
    }));
    notify('Item removed');
  };

  const handleResetChecklist = () => {
    if (!selectedId) return;
    updateChecklist(selectedId, (c) => ({
      ...c,
      items: c.items.map((item) => ({ ...item, completed: false, status: 'pending' })),
    }));
    notify('Checklist reset');
  };

  const handleDeleteChecklist = () => {
    if (!selectedId) return;
    setChecklists((prev) => prev.filter((c) => c.id !== selectedId));
    setSelectedId(null);
    notify('Checklist deleted');
  };

  const handleCreateChecklist = (checklist: DocumentChecklist) => {
    setChecklists((prev) => [checklist, ...prev]);
    setSelectedId(checklist.id);
    setActiveTab('home');
    notify('New checklist created');
  };

  const handleResetSampleData = () => {
    const seed = getSeedChecklists();
    setChecklists(seed);
    setSelectedId(null);
    notify('Sample checklists restored');
  };

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  const handleGetStarted = () => {
    saveHasSeenWelcome(true);
    setShowWelcome(false);
    if (!user) {
      setAuthMode('register');
    }
  };

  const handleShowWelcome = () => {
    setShowWelcome(true);
  };

  const handleAuthenticated = (signedInUser: UserProfile, mode: AuthMode) => {
    setUser(signedInUser);
    setShowWelcome(false);
    setActiveTab('home');
    notify(
      mode === 'register'
        ? `Welcome to Transcheck, ${signedInUser.name}!`
        : `Welcome back, ${signedInUser.name}!`
    );
  };

  const handleSignOut = () => {
    clearCurrentUser();
    setUser(null);
    setSelectedId(null);
    setAuthMode('login');
    notify('Signed out');
  };

  const handleSelectLanguage = (language: string) => {
    setPreferredLanguage(language);
    savePreferredLanguage(language);
    notify(`Preferred language set to ${language}`);
    setActiveTab('home');
  };

  const handleMarkItemDone = (checklistId: string, itemId: string) => {
    updateChecklist(checklistId, (c) => ({
      ...c,
      items: c.items.map((item) =>
        item.id === itemId
          ? { ...item, completed: true, status: 'completed' }
          : item
      ),
    }));
    notify('Action marked complete');
  };

  const handleAddUploadedDocs = (docs: UploadedDocument[]) => {
    setUploadedDocs((prev) => [...docs, ...prev]);
  };

  const handleRemoveUploadedDoc = (id: string) => {
    setUploadedDocs((prev) => prev.filter((d) => d.id !== id));
    notify('File removed');
  };

  const handleClearUploadedDocs = () => {
    setUploadedDocs([]);
    notify('Uploaded files cleared');
  };

  const handleSaveSnapshot = () => {
    if (!selectedChecklist) return;
    const snap = createSnapshotFromChecklist(selectedChecklist);
    setSavedSnapshots((prev) => [snap, ...prev]);
    notify('Checklist saved');
  };

  const handleDeleteSnapshot = (id: string) => {
    setSavedSnapshots((prev) => prev.filter((s) => s.id !== id));
    notify('Saved checklist deleted');
  };

  const isDetail = Boolean(selectedChecklist);
  const PRIMARY_TABS: AppTab[] = ['home', 'checklist', 'documents', 'profile'];
  const isSubPage = !isDetail && !PRIMARY_TABS.includes(activeTab);

  const SUB_PAGE_META: Partial<Record<AppTab, { title: string; subtitle: string; backTo: AppTab }>> = {
    language: { title: 'Language Selection', subtitle: 'Preferred language', backTo: 'home' },
    eligibility: { title: 'Eligibility Check', subtitle: 'Basic requirements', backTo: 'home' },
    upload: { title: 'Upload Documents', subtitle: 'PDF, JPG & PNG', backTo: 'home' },
    assessment: { title: 'Checklist Assessment', subtitle: 'Readiness check', backTo: 'home' },
    missing: { title: 'Missing Actions', subtitle: 'Incomplete items', backTo: 'home' },
    priority: { title: 'Priority Checklist', subtitle: 'Follow-up order', backTo: 'home' },
    progress: { title: 'Progress Tracking', subtitle: 'Completion overview', backTo: 'home' },
    saved: { title: 'Saved Checklists', subtitle: 'Saved snapshots', backTo: 'home' },
    services: { title: 'Service Information', subtitle: 'Services & procedures', backTo: 'home' },
    process: { title: 'Process Guide', subtitle: '6 simple steps', backTo: 'home' },
    guide: { title: 'Translation Guide', subtitle: 'Requirements & tips', backTo: 'home' },
    notifications: { title: 'Notifications', subtitle: 'Reminders & alerts', backTo: 'home' },
    help: { title: 'Help & Support', subtitle: 'FAQs & contact', backTo: 'profile' },
    settings: { title: 'App Settings', subtitle: 'Preferences & account', backTo: 'profile' },
  };
  const subMeta = SUB_PAGE_META[activeTab];

  if (showWelcome) {
    return (
      <div className="app-shell">
        <WelcomeScreen onGetStarted={handleGetStarted} />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="app-shell">
        <AuthScreen
          initialMode={authMode}
          onAuthenticated={handleAuthenticated}
          onBackToWelcome={handleShowWelcome}
        />
      </div>
    );
  }

  return (
    <div className="app-shell">
      <header className="top-bar">
        {isDetail ? (
          <div className="brand-row" style={{ minWidth: 0 }}>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setSelectedId(null)}
              aria-label="Back to checklists"
            >
              <ArrowLeft size={18} />
            </button>
            <div style={{ minWidth: 0 }}>
              <h1 className="brand-title" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                Checklist Details
              </h1>
              <p className="brand-subtitle">{selectedChecklist?.category}</p>
            </div>
          </div>
        ) : isSubPage && subMeta ? (
          <div className="brand-row" style={{ minWidth: 0 }}>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setActiveTab(subMeta.backTo)}
              aria-label={`Back to ${subMeta.backTo}`}
            >
              <ArrowLeft size={18} />
            </button>
            <div style={{ minWidth: 0 }}>
              <h1 className="brand-title" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {subMeta.title}
              </h1>
              <p className="brand-subtitle">{subMeta.subtitle}</p>
            </div>
          </div>
        ) : (
          <div className="brand-row">
            <div className="brand-mark">
              <ClipboardCheck size={20} strokeWidth={2.2} />
            </div>
            <div>
              <h1 className="brand-title">Transcheck</h1>
              <p className="brand-subtitle">Public Document Translation</p>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            className="icon-btn notif-bell-btn"
            onClick={() => {
              setSelectedId(null);
              setActiveTab('notifications');
            }}
            aria-label="Open notifications"
          >
            <Bell size={18} />
            {unreadNotifCount > 0 && (
              <span className="notif-badge">
                {unreadNotifCount > 9 ? '9+' : unreadNotifCount}
              </span>
            )}
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </header>

      <main className={`main-content ${isDetail ? 'no-nav' : ''}`}>
        {selectedChecklist ? (
          <ChecklistDetailScreen
            checklist={selectedChecklist}
            onToggleItem={handleToggleItem}
            onSetItemStatus={handleSetItemStatus}
            onUpdateNote={handleUpdateNote}
            onAddItem={handleAddItem}
            onDeleteItem={handleDeleteItem}
            onSaveSnapshot={handleSaveSnapshot}
            onResetChecklist={handleResetChecklist}
            onDeleteChecklist={handleDeleteChecklist}
            onNotify={notify}
          />
        ) : activeTab === 'home' ? (
          <HomeScreen
            user={user}
            checklists={checklists}
            preferredLanguage={preferredLanguage}
            savedCount={savedSnapshots.length}
            mode="dashboard"
            onOpenChecklist={(id) => setSelectedId(id)}
            onNavigate={(tab) => setActiveTab(tab)}
          />
        ) : activeTab === 'checklist' ? (
          <HomeScreen
            user={user}
            checklists={checklists}
            preferredLanguage={preferredLanguage}
            savedCount={savedSnapshots.length}
            mode="checklist"
            onOpenChecklist={(id) => setSelectedId(id)}
            onNavigate={(tab) => setActiveTab(tab)}
          />
        ) : activeTab === 'documents' ? (
          <TemplatesScreen
            defaultTargetLanguage={preferredLanguage}
            onCreateChecklist={handleCreateChecklist}
          />
        ) : activeTab === 'language' ? (
          <LanguageScreen
            selectedLanguage={preferredLanguage}
            onSelectLanguage={handleSelectLanguage}
          />
        ) : activeTab === 'eligibility' ? (
          <EligibilityScreen onNavigate={(tab) => setActiveTab(tab)} />
        ) : activeTab === 'upload' ? (
          <DocumentUploadScreen
            uploadedDocs={uploadedDocs}
            onAddDocs={handleAddUploadedDocs}
            onRemoveDoc={handleRemoveUploadedDoc}
            onClearDocs={handleClearUploadedDocs}
            onNotify={notify}
          />
        ) : activeTab === 'assessment' ? (
          <AssessmentScreen
            preferredLanguage={preferredLanguage}
            uploadedCount={uploadedDocs.length}
            onNavigate={(tab) => setActiveTab(tab)}
            onNotify={notify}
          />
        ) : activeTab === 'missing' ? (
          <MissingActionsScreen
            checklists={checklists}
            onMarkItemDone={handleMarkItemDone}
            onOpenChecklist={(id) => setSelectedId(id)}
          />
        ) : activeTab === 'priority' ? (
          <PriorityChecklistScreen
            checklists={checklists}
            onMarkItemDone={handleMarkItemDone}
            onOpenChecklist={(id) => setSelectedId(id)}
          />
        ) : activeTab === 'progress' ? (
          <ProgressScreen
            checklists={checklists}
            onOpenChecklist={(id) => setSelectedId(id)}
          />
        ) : activeTab === 'saved' ? (
          <SavedChecklistsScreen
            snapshots={savedSnapshots}
            onDeleteSnapshot={handleDeleteSnapshot}
            onOpenChecklist={(id) => {
              const exists = checklists.some((c) => c.id === id);
              if (exists) {
                setSelectedId(id);
              } else {
                notify('Original packet was deleted');
              }
            }}
            onBrowseChecklists={() => setActiveTab('checklist')}
            onNotify={notify}
          />
        ) : activeTab === 'services' ? (
          <ServicesInfoScreen onNavigate={(tab) => setActiveTab(tab)} />
        ) : activeTab === 'process' ? (
          <ProcessGuideScreen onNavigate={(tab) => setActiveTab(tab)} />
        ) : activeTab === 'notifications' ? (
          <NotificationsScreen
            notifications={notifications}
            dismissedIds={dismissedNotifIds}
            onDismiss={(id) =>
              setDismissedNotifIds((prev) => [...prev, id])
            }
            onDismissAll={() => {
              setDismissedNotifIds(notifications.map((n) => n.id));
              notify('All reminders cleared');
            }}
            onRestoreAll={() => {
              setDismissedNotifIds([]);
              notify('Reminders restored');
            }}
            onOpenChecklist={(id) => setSelectedId(id)}
          />
        ) : activeTab === 'help' ? (
          <HelpSupportScreen onNotify={notify} />
        ) : activeTab === 'settings' ? (
          <AppSettingsScreen
            user={user}
            theme={theme}
            preferredLanguage={preferredLanguage}
            prefs={prefs}
            onToggleTheme={toggleTheme}
            onUpdatePrefs={setPrefs}
            onNavigate={(tab) => setActiveTab(tab)}
            onLogout={handleSignOut}
            onNotify={notify}
          />
        ) : activeTab === 'guide' ? (
          <GuideScreen />
        ) : (
          <SettingsScreen
            theme={theme}
            onToggleTheme={toggleTheme}
            checklists={checklists}
            savedSnapshots={savedSnapshots}
            user={user}
            preferredLanguage={preferredLanguage}
            onUpdateProfile={(updated) => setUser(updated)}
            onOpenLanguage={() => setActiveTab('language')}
            onOpenSaved={() => setActiveTab('saved')}
            onOpenHelp={() => setActiveTab('help')}
            onOpenSettings={() => setActiveTab('settings')}
            onResetSampleData={handleResetSampleData}
            onShowWelcome={handleShowWelcome}
            onSignOut={handleSignOut}
            onNotify={notify}
          />
        )}
      </main>

      {!isDetail && (
        <nav className="bottom-nav" aria-label="Main navigation">
          <button
            type="button"
            className={`nav-item ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => setActiveTab('home')}
          >
            <Home size={20} />
            <span>Home</span>
          </button>
          <button
            type="button"
            className={`nav-item ${activeTab === 'checklist' ? 'active' : ''}`}
            onClick={() => setActiveTab('checklist')}
          >
            <ClipboardList size={20} />
            <span>Checklist</span>
          </button>
          <button
            type="button"
            className={`nav-item ${activeTab === 'documents' || activeTab === 'guide' ? 'active' : ''}`}
            onClick={() => setActiveTab('documents')}
          >
            <FolderOpen size={20} />
            <span>Documents</span>
          </button>
          <button
            type="button"
            className={`nav-item ${
              activeTab === 'profile' || activeTab === 'settings' || activeTab === 'help'
                ? 'active'
                : ''
            }`}
            onClick={() => setActiveTab('profile')}
          >
            <User size={20} />
            <span>Profile</span>
          </button>
        </nav>
      )}

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
