'use client';

import {
  Check,
  Copy,
  Download,
  FileText,
  HelpCircle,
  LayoutDashboard,
  LayoutGrid,
  LogOut,
  Menu,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Settings,
  Trash2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { ResumePreviewSheet } from '../components/resume/ResumePreviewSheet';
import { ScaledResumeThumbnail } from '../components/resume/ScaledResumeThumbnail';
import { ThemeToggle } from '../components/ui/ThemeToggle';
import { useAuth } from '../context/AuthContext';
import { TEMPLATES, getTemplateById } from '../data/templates';
import { getApiErrorMessage, resumeService } from '../services/api';

function formatRelativeDate(iso) {
  const date = new Date(iso);
  const diffMs = Date.now() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function getCompletionLabel(completion) {
  if (completion >= 85) return 'Ready to export';
  if (completion >= 50) return 'In progress';
  return 'Draft started';
}

export default function DashboardView() {
  const { user, logout, updateProfile } = useAuth();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [resumes, setResumes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const [openMenuId, setOpenMenuId] = useState(null);
  const [renameTarget, setRenameTarget] = useState(null);
  const [renameValue, setRenameValue] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [printResume, setPrintResume] = useState(null);

  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newTemplateId, setNewTemplateId] = useState(user?.defaultTemplate || 'executive-slate');
  const [creating, setCreating] = useState(false);

  const [profileName, setProfileName] = useState(user?.name || '');
  const [profileRole, setProfileRole] = useState(user?.roleTitle || '');
  const [profileTemplate, setProfileTemplate] = useState(user?.defaultTemplate || 'executive-slate');
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsSaved, setSettingsSaved] = useState(false);
  const [settingsError, setSettingsError] = useState(null);

  useEffect(() => {
    if (user) {
      setProfileName(user.name);
      setProfileRole(user.roleTitle || '');
      setProfileTemplate(user.defaultTemplate || 'executive-slate');
    }
  }, [user]);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    setLoadError(null);
    resumeService
      .list()
      .then((items) => {
        if (active) setResumes(items);
      })
      .catch((err) => {
        if (active) setLoadError(getApiErrorMessage(err, 'Failed to load your resumes.'));
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!openMenuId) return undefined;
    const close = () => setOpenMenuId(null);
    window.addEventListener('click', close);
    return () => window.removeEventListener('click', close);
  }, [openMenuId]);

  const filteredResumes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return resumes;
    return resumes.filter((r) => {
      const tpl = getTemplateById(r.templateId);
      return (
        r.title.toLowerCase().includes(q) ||
        tpl.name.toLowerCase().includes(q) ||
        r.data.personal.jobTitle.toLowerCase().includes(q)
      );
    });
  }, [resumes, searchQuery]);

  const avgCompletion = useMemo(() => {
    if (resumes.length === 0) return 0;
    const sum = resumes.reduce((acc, r) => acc + r.completion, 0);
    return Math.round(sum / resumes.length);
  }, [resumes]);

  const handleCreateResume = async (e, quickTemplateId) => {
    if (e) e.preventDefault();
    const tplId = quickTemplateId || newTemplateId;
    const tpl = getTemplateById(tplId);
    setCreating(true);
    try {
      const created = await resumeService.create({
        title: newTitle.trim() || `${tpl.name} Resume`,
        templateId: tpl.id,
        accentColor: tpl.defaultAccent,
      });
      setResumes((prev) => [created, ...prev]);
      setCreateModalOpen(false);
      setNewTitle('');
      router.push(`/editor/${created.id}`);
    } catch (err) {
      setLoadError(getApiErrorMessage(err, 'Could not create resume.'));
    } finally {
      setCreating(false);
    }
  };

  const handleDuplicate = async (resume) => {
    try {
      const copy = await resumeService.duplicate(resume.id);
      setResumes((prev) => [copy, ...prev]);
    } catch (err) {
      setLoadError(getApiErrorMessage(err, 'Failed to duplicate resume.'));
    }
  };

  const handleRenameSubmit = async (e) => {
    e.preventDefault();
    if (!renameTarget || !renameValue.trim()) return;
    try {
      const updated = await resumeService.update(renameTarget.id, { title: renameValue.trim() });
      setResumes((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
      setRenameTarget(null);
    } catch (err) {
      setLoadError(getApiErrorMessage(err, 'Failed to rename resume.'));
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      await resumeService.remove(deleteTarget.id);
      setResumes((prev) => prev.filter((r) => r.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch (err) {
      setLoadError(getApiErrorMessage(err, 'Failed to delete resume.'));
    }
  };

  const handleDownloadPdf = (resume) => {
    setPrintResume(resume);
    window.setTimeout(() => {
      window.print();
    }, 120);
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSettingsError(null);
    setSettingsSaved(false);
    if (profileName.trim().length < 2) {
      setSettingsError('Full name must be at least 2 characters.');
      return;
    }
    setSavingSettings(true);
    try {
      await updateProfile({
        name: profileName.trim(),
        roleTitle: profileRole.trim(),
        defaultTemplate: profileTemplate,
      });
      setSettingsSaved(true);
    } catch (err) {
      setSettingsError(getApiErrorMessage(err, 'Failed to save settings.'));
    } finally {
      setSavingSettings(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    router.replace('/');
  };

  const firstName = user?.name?.split(' ')[0] || 'there';

  const sidebarItems = [
    { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { key: 'resumes', label: 'My Resumes', icon: FileText },
  ];

  const sidebarSecondary = [
    { key: 'settings', label: 'Account Settings', icon: Settings },
    { key: 'help', label: 'Help & Support', icon: HelpCircle },
  ];

  const sidebarNav = (
    <div className="flex flex-col h-full justify-between py-5 px-3">
      <div>
        <div className="px-3 pb-5 mb-4 border-b border-[#E2E8F0] dark:border-slate-800 flex items-center justify-between gap-2">
          <Link
            href="/"
            className="font-display text-[18px] font-semibold tracking-tight text-[#0F172A] dark:text-slate-100"
          >
            Draftwell
          </Link>
        </div>

        <nav aria-label="Dashboard navigation" className="space-y-1">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  setActiveTab(item.key);
                  setMobileMenuOpen(false);
                }}
                className={`relative w-full flex items-center gap-2.5 px-3 py-2 text-[13.5px] font-medium rounded-lg transition-colors ${
                  active
                    ? 'text-[#2563EB] dark:text-blue-400'
                    : 'text-[#475569] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-slate-100 hover:bg-[#F8FAFC] dark:hover:bg-slate-800'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="dashboardSidebarActive"
                    transition={{ duration: 0.16, ease: 'easeOut' }}
                    className="absolute inset-0 bg-[#EFF6FF] dark:bg-blue-950/60 rounded-lg"
                  />
                )}
                <Icon className="w-4 h-4 shrink-0 relative z-10" />
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}

          <Link
            href="/templates"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-[13.5px] font-medium text-[#475569] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-slate-100 hover:bg-[#F8FAFC] dark:hover:bg-slate-800 rounded-lg transition-colors"
          >
            <LayoutGrid className="w-4 h-4 shrink-0" />
            <span>Resume Templates</span>
          </Link>

          {sidebarSecondary.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  setActiveTab(item.key);
                  setMobileMenuOpen(false);
                }}
                className={`relative w-full flex items-center gap-2.5 px-3 py-2 text-[13.5px] font-medium rounded-lg transition-colors ${
                  active
                    ? 'text-[#2563EB] dark:text-blue-400'
                    : 'text-[#475569] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-slate-100 hover:bg-[#F8FAFC] dark:hover:bg-slate-800'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="dashboardSidebarActive"
                    transition={{ duration: 0.16, ease: 'easeOut' }}
                    className="absolute inset-0 bg-[#EFF6FF] dark:bg-blue-950/60 rounded-lg"
                  />
                )}
                <Icon className="w-4 h-4 shrink-0 relative z-10" />
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="pt-4 border-t border-[#E2E8F0] dark:border-slate-800 space-y-2">
        <ThemeToggle showLabel className="w-full justify-start" />

        <div className="px-3 py-1.5">
          <p className="text-[13px] font-medium text-[#0F172A] dark:text-slate-100 truncate">
            {user?.name}
          </p>
          <p className="text-[12px] text-[#64748B] dark:text-slate-400 truncate">{user?.email}</p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-3 py-2 text-[13.5px] font-medium text-[#475569] dark:text-slate-400 hover:text-[#DC2626] dark:hover:text-red-400 hover:bg-[#FEF2F2] dark:hover:bg-red-950/40 rounded-lg transition-colors"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  const renderResumeList = (items, showSearch = false) => {
    if (isLoading) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-4 flex gap-4 animate-pulse"
            >
              <div className="w-[88px] h-[124px] bg-[#F1F5F9] dark:bg-slate-800 rounded-md shrink-0" />
              <div className="flex-1 space-y-2.5 py-1">
                <div className="h-4 bg-[#F1F5F9] dark:bg-slate-800 rounded w-3/4" />
                <div className="h-3 bg-[#F1F5F9] dark:bg-slate-800 rounded w-1/2" />
                <div className="h-3 bg-[#F1F5F9] dark:bg-slate-800 rounded w-2/3 mt-4" />
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (items.length === 0) {
      return (
        <div className="bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-10 text-center">
          <h3 className="font-display text-[17px] font-semibold text-[#0F172A] dark:text-slate-100">
            {searchQuery.trim() ? 'No matching resumes found' : 'No resumes yet'}
          </h3>
          <p className="mt-1.5 text-[14px] text-[#64748B] dark:text-slate-400 max-w-[400px] mx-auto">
            {searchQuery.trim()
              ? 'Try another search term or clear your query.'
              : 'Create your first structured resume from a professional A4 template.'}
          </p>
          {searchQuery.trim() ? (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-5 px-4 py-2 text-[13.5px] font-medium text-[#0F172A] dark:text-slate-100 border border-[#E2E8F0] dark:border-slate-700 rounded-lg hover:bg-[#F8FAFC] dark:hover:bg-slate-800"
            >
              Clear search
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setCreateModalOpen(true)}
              className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg"
            >
              <Plus className="w-4 h-4" />
              Create New Resume
            </button>
          )}
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {showSearch && (
          <div className="relative max-w-[360px]">
            <Search className="w-4 h-4 text-[#64748B] dark:text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter resumes by title or template..."
              aria-label="Filter resumes"
              className="w-full pl-10 pr-4 py-2 text-[13.5px] bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-700 rounded-lg text-[#0F172A] dark:text-slate-100 placeholder:text-[#94A3B8] dark:placeholder:text-slate-500 focus:outline-none focus:border-[#2563EB]"
            />
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {items.map((resume) => {
            const tpl = getTemplateById(resume.templateId);
            const menuOpen = openMenuId === resume.id;
            return (
              <motion.article
                key={resume.id}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.14 }}
                className="bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 hover:border-[#CBD5E1] dark:hover:border-slate-700 rounded-xl p-4 flex gap-4 transition-colors relative"
              >
                <Link
                  href={`/editor/${resume.id}`}
                  aria-label={`Edit ${resume.title}`}
                  className="w-[88px] shrink-0 border border-[#E2E8F0] dark:border-slate-700 rounded-md overflow-hidden bg-white self-start"
                >
                  <ScaledResumeThumbnail
                    data={resume.data}
                    templateId={resume.templateId}
                    accentColor={resume.accentColor}
                  />
                </Link>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/editor/${resume.id}`}
                        className="font-display text-[15px] font-semibold text-[#0F172A] dark:text-slate-100 hover:text-[#2563EB] dark:hover:text-blue-400 truncate"
                      >
                        {resume.title}
                      </Link>

                      <div className="relative shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenMenuId(menuOpen ? null : resume.id);
                          }}
                          aria-label={`More options for ${resume.title}`}
                          aria-expanded={menuOpen}
                          className="p-1 text-[#64748B] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-slate-100 rounded-md hover:bg-[#F8FAFC] dark:hover:bg-slate-800"
                        >
                          <MoreHorizontal className="w-4 h-4" />
                        </button>

                        {menuOpen && (
                          <div
                            onClick={(e) => e.stopPropagation()}
                            className="absolute right-0 mt-1 w-40 bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700 rounded-lg shadow-sm py-1 z-20"
                          >
                            <button
                              type="button"
                              onClick={() => {
                                setOpenMenuId(null);
                                setRenameTarget(resume);
                                setRenameValue(resume.title);
                              }}
                              className="w-full px-3 py-1.5 text-left text-[13px] text-[#334155] dark:text-slate-200 hover:bg-[#F8FAFC] dark:hover:bg-slate-800 flex items-center gap-2"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                              Rename
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setOpenMenuId(null);
                                handleDuplicate(resume);
                              }}
                              className="w-full px-3 py-1.5 text-left text-[13px] text-[#334155] dark:text-slate-200 hover:bg-[#F8FAFC] dark:hover:bg-slate-800 flex items-center gap-2"
                            >
                              <Copy className="w-3.5 h-3.5" />
                              Duplicate
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setOpenMenuId(null);
                                setDeleteTarget(resume);
                              }}
                              className="w-full px-3 py-1.5 text-left text-[13px] text-[#DC2626] dark:text-red-400 hover:bg-[#FEF2F2] dark:hover:bg-red-950/40 flex items-center gap-2"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Delete
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    <p className="mt-1 text-[12px] text-[#64748B] dark:text-slate-400 truncate">
                      {tpl.name} · Updated {formatRelativeDate(resume.updatedAt)}
                    </p>

                    <div className="mt-3">
                      <div className="flex items-center justify-between text-[12px] mb-1">
                        <span
                          className={
                            resume.completion >= 85
                              ? 'text-[#16A34A] dark:text-emerald-400 font-medium'
                              : 'text-[#64748B] dark:text-slate-400'
                          }
                        >
                          {getCompletionLabel(resume.completion)}
                        </span>
                        <span className="font-mono text-[#0F172A] dark:text-slate-100 tabular-nums">
                          {resume.completion}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-[#F1F5F9] dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${resume.completion}%`,
                            backgroundColor: resume.completion >= 85 ? '#16A34A' : '#2563EB',
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-3.5 pt-3 border-t border-[#E2E8F0] dark:border-slate-800 flex items-center gap-2">
                    <Link
                      href={`/editor/${resume.id}`}
                      className="flex-1 text-center px-3 py-1.5 text-[12.5px] font-medium text-[#0F172A] dark:text-slate-100 bg-[#F8FAFC] dark:bg-slate-800 hover:bg-[#F1F5F9] dark:hover:bg-slate-700 border border-[#E2E8F0] dark:border-slate-700 rounded-lg transition-colors whitespace-nowrap"
                    >
                      Edit
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDownloadPdf(resume)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-[12.5px] font-medium text-[#334155] dark:text-slate-200 hover:text-[#0F172A] dark:hover:text-white bg-white dark:bg-slate-900 hover:bg-[#F8FAFC] dark:hover:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 rounded-lg transition-colors whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5" />
                      PDF
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] text-[#0F172A] dark:text-slate-100 flex">
      <aside className="hidden lg:block w-[248px] shrink-0 bg-white dark:bg-[#0F172A] border-r border-[#E2E8F0] dark:border-slate-800 sticky top-0 h-screen">
        {sidebarNav}
      </aside>

      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-[#0F172A]/40 dark:bg-black/70"
          onClick={() => setMobileMenuOpen(false)}
        >
          <aside
            className="w-[260px] h-full bg-white dark:bg-[#0F172A] border-r border-[#E2E8F0] dark:border-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarNav}
          </aside>
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="lg:hidden bg-white dark:bg-[#0F172A] border-b border-[#E2E8F0] dark:border-slate-800 px-4 h-14 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="p-2 -ml-2 text-[#0F172A] dark:text-slate-100 rounded-lg hover:bg-[#F8FAFC] dark:hover:bg-slate-800"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="font-display text-[17px] font-semibold text-[#0F172A] dark:text-slate-100">
              Draftwell
            </span>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setCreateModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium text-white bg-[#2563EB] rounded-lg"
            >
              <Plus className="w-3.5 h-3.5" />
              New Resume
            </button>
          </div>
        </header>

        <main className="flex-1 max-w-[1140px] w-full mx-auto px-4 sm:px-8 py-8 space-y-8">
          {loadError && (
            <div
              role="alert"
              className="px-4 py-3 text-[13.5px] text-[#B91C1C] dark:text-red-300 bg-[#FEF2F2] dark:bg-red-950/40 border border-[#FECACA] dark:border-red-900/60 rounded-lg flex items-center justify-between"
            >
              <span>{loadError}</span>
              <button
                type="button"
                onClick={() => setLoadError(null)}
                className="text-[12.5px] font-medium underline"
              >
                Dismiss
              </button>
            </div>
          )}

          {activeTab === 'dashboard' && (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="font-display text-[24px] sm:text-[28px] font-semibold tracking-tight text-[#0F172A] dark:text-slate-100">
                    Good morning, {firstName}
                  </h1>
                  <p className="mt-1 text-[14.5px] text-[#64748B] dark:text-slate-400">
                    Manage your tailored resumes, track completion, and export print-ready A4 PDFs.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setCreateModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[14px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  Create New Resume
                </button>
              </div>

              <section
                aria-label="Resume statistics"
                className="bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E2E8F0] dark:divide-slate-800"
              >
                <div className="p-4 sm:p-5">
                  <p className="text-[12.5px] text-[#64748B] dark:text-slate-400">Total Resumes</p>
                  <p className="mt-1 font-display text-[22px] font-semibold text-[#0F172A] dark:text-slate-100 tabular-nums">
                    {resumes.length}
                  </p>
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-[12.5px] text-[#64748B] dark:text-slate-400">
                    Average Completion
                  </p>
                  <p className="mt-1 font-display text-[22px] font-semibold text-[#0F172A] dark:text-slate-100 tabular-nums">
                    {avgCompletion}%
                  </p>
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-[12.5px] text-[#64748B] dark:text-slate-400">Last Modified</p>
                  <p className="mt-1 font-display text-[17px] font-semibold text-[#0F172A] dark:text-slate-100 tabular-nums truncate">
                    {resumes[0] ? formatRelativeDate(resumes[0].updatedAt) : '—'}
                  </p>
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-[12.5px] text-[#64748B] dark:text-slate-400">Account Plan</p>
                  <p className="mt-1 font-display text-[17px] font-semibold text-[#0F172A] dark:text-slate-100">
                    {user?.plan || 'Free'}
                  </p>
                </div>
              </section>

              <section aria-labelledby="recent-resumes-heading">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <h2
                    id="recent-resumes-heading"
                    className="font-display text-[17px] font-semibold text-[#0F172A] dark:text-slate-100"
                  >
                    Recently Edited Resumes
                  </h2>
                  {resumes.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setActiveTab('resumes')}
                      className="text-[13px] font-medium text-[#2563EB] dark:text-blue-400 hover:text-[#1D4ED8] dark:hover:text-blue-300"
                    >
                      View all ({resumes.length})
                    </button>
                  )}
                </div>
                {renderResumeList(resumes.slice(0, 6), false)}
              </section>

              <section aria-labelledby="recommended-templates-heading" className="pt-2">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div>
                    <h2
                      id="recommended-templates-heading"
                      className="font-display text-[17px] font-semibold text-[#0F172A] dark:text-slate-100"
                    >
                      Recommended Templates
                    </h2>
                    <p className="text-[13.5px] text-[#64748B] dark:text-slate-400">
                      Start a role-specific draft using an ATS-tested layout.
                    </p>
                  </div>
                  <Link
                    href="/templates"
                    className="text-[13px] font-medium text-[#2563EB] dark:text-blue-400 hover:text-[#1D4ED8] dark:hover:text-blue-300 whitespace-nowrap"
                  >
                    Explore gallery
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {TEMPLATES.slice(0, 3).map((tpl) => (
                    <div
                      key={tpl.id}
                      className="bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-4 flex items-center gap-4"
                    >
                      <div className="w-[62px] shrink-0 border border-[#E2E8F0] dark:border-slate-700 rounded-md overflow-hidden bg-white">
                        <ScaledResumeThumbnail
                          data={tpl.sampleData}
                          templateId={tpl.id}
                          accentColor={tpl.defaultAccent}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11.5px] text-[#64748B] dark:text-slate-400">
                          {tpl.category} · {tpl.style}
                        </p>
                        <h3 className="font-display text-[14.5px] font-semibold text-[#0F172A] dark:text-slate-100 truncate mt-0.5">
                          {tpl.name}
                        </h3>
                        <button
                          type="button"
                          disabled={creating}
                          onClick={() => handleCreateResume(undefined, tpl.id)}
                          className="mt-2.5 text-[12.5px] font-medium text-[#2563EB] dark:text-blue-400 hover:text-[#1D4ED8] dark:hover:text-blue-300"
                        >
                          Use template →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {activeTab === 'resumes' && (
            <section className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="font-display text-[24px] font-semibold tracking-tight text-[#0F172A] dark:text-slate-100">
                    My Resumes
                  </h1>
                  <p className="mt-1 text-[14px] text-[#64748B] dark:text-slate-400">
                    All saved CVs and role-specific resume variants in your workspace.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setCreateModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[14px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  Create New Resume
                </button>
              </div>
              {renderResumeList(filteredResumes, true)}
            </section>
          )}

          {activeTab === 'settings' && (
            <section className="max-w-[600px] space-y-6">
              <div>
                <h1 className="font-display text-[24px] font-semibold tracking-tight text-[#0F172A] dark:text-slate-100">
                  Account Settings
                </h1>
                <p className="mt-1 text-[14px] text-[#64748B] dark:text-slate-400">
                  Update your profile details and default template for new resumes.
                </p>
              </div>

              <form
                onSubmit={handleSaveSettings}
                className="bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-6 space-y-4"
              >
                {settingsError && (
                  <p className="text-[13px] text-[#B91C1C] dark:text-red-300 bg-[#FEF2F2] dark:bg-red-950/40 border border-[#FECACA] dark:border-red-900/60 rounded-lg px-3.5 py-2.5">
                    {settingsError}
                  </p>
                )}
                {settingsSaved && (
                  <p className="inline-flex items-center gap-1.5 w-full text-[13px] text-[#16A34A] dark:text-emerald-300 bg-[#F0FDF4] dark:bg-emerald-950/40 border border-[#BBF7D0] dark:border-emerald-900/60 rounded-lg px-3.5 py-2.5">
                    <Check className="w-4 h-4" />
                    Settings saved to your account.
                  </p>
                )}

                <div>
                  <label
                    htmlFor="set-name"
                    className="block text-[13px] font-medium text-[#0F172A] dark:text-slate-200 mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="set-name"
                    type="text"
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-[14px] bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700 rounded-lg text-[#0F172A] dark:text-slate-100 focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="set-email"
                    className="block text-[13px] font-medium text-[#0F172A] dark:text-slate-200 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="set-email"
                    type="email"
                    disabled
                    value={user?.email || ''}
                    className="w-full px-3.5 py-2.5 text-[14px] bg-[#F8FAFC] dark:bg-slate-800 text-[#64748B] dark:text-slate-400 border border-[#E2E8F0] dark:border-slate-700 rounded-lg"
                  />
                </div>

                <div>
                  <label
                    htmlFor="set-role"
                    className="block text-[13px] font-medium text-[#0F172A] dark:text-slate-200 mb-1.5"
                  >
                    Default Target Role Title
                  </label>
                  <input
                    id="set-role"
                    type="text"
                    value={profileRole}
                    onChange={(e) => setProfileRole(e.target.value)}
                    placeholder="e.g. Senior Product Manager"
                    className="w-full px-3.5 py-2.5 text-[14px] bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700 rounded-lg text-[#0F172A] dark:text-slate-100 focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="set-template"
                    className="block text-[13px] font-medium text-[#0F172A] dark:text-slate-200 mb-1.5"
                  >
                    Default Template
                  </label>
                  <select
                    id="set-template"
                    value={profileTemplate}
                    onChange={(e) => setProfileTemplate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-[14px] bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700 rounded-lg text-[#0F172A] dark:text-slate-100 focus:outline-none focus:border-[#2563EB]"
                  >
                    {TEMPLATES.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name} ({t.category})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={savingSettings}
                    className="px-4 py-2.5 text-[14px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 rounded-lg transition-colors"
                  >
                    {savingSettings ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </section>
          )}

          {activeTab === 'help' && (
            <section className="max-w-[720px] space-y-6">
              <div>
                <h1 className="font-display text-[24px] font-semibold tracking-tight text-[#0F172A] dark:text-slate-100">
                  Help & Support
                </h1>
                <p className="mt-1 text-[14px] text-[#64748B] dark:text-slate-400">
                  Quick guidance on ATS formatting, keyboard shortcuts, and PDF export settings.
                </p>
              </div>

              <div className="bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-xl divide-y divide-[#E2E8F0] dark:divide-slate-800">
                <div className="p-5">
                  <h2 className="font-display text-[15.5px] font-semibold text-[#0F172A] dark:text-slate-100">
                    Exporting a clean A4 PDF without browser headers
                  </h2>
                  <p className="mt-1.5 text-[14px] text-[#64748B] dark:text-slate-400 leading-[1.6]">
                    Click Download PDF from the Dashboard or Editor toolbar, select &ldquo;Save as
                    PDF&rdquo; as the destination, and uncheck &ldquo;Headers and footers&rdquo; in
                    your browser print dialog. Draftwell automatically formats the page to exact
                    210 × 297 mm dimensions.
                  </p>
                </div>
                <div className="p-5">
                  <h2 className="font-display text-[15.5px] font-semibold text-[#0F172A] dark:text-slate-100">
                    Editor keyboard shortcuts
                  </h2>
                  <p className="mt-1.5 text-[14px] text-[#64748B] dark:text-slate-400 leading-[1.6]">
                    Use <span className="font-mono text-[#0F172A] dark:text-slate-200">Ctrl/Cmd + Z</span> to undo and{' '}
                    <span className="font-mono text-[#0F172A] dark:text-slate-200">Ctrl/Cmd + Shift + Z</span> to redo
                    changes anywhere inside the Resume Editor.
                  </p>
                </div>
                <div className="p-5">
                  <h2 className="font-display text-[15.5px] font-semibold text-[#0F172A] dark:text-slate-100">
                    Best template for Applicant Tracking Systems
                  </h2>
                  <p className="mt-1.5 text-[14px] text-[#64748B] dark:text-slate-400 leading-[1.6]">
                    Choose <strong>ATS Precision</strong> or <strong>Executive Slate</strong> for
                    strict single-column reading order when applying through Workday, Taleo, or
                    Greenhouse portals.
                  </p>
                </div>
              </div>
            </section>
          )}
        </main>
      </div>

      {/* Create Resume Modal */}
      <AnimatePresence>
        {createModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 dark:bg-black/70 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-resume-title"
            onClick={() => setCreateModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.16 }}
              className="w-full max-w-[460px] bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h2
                  id="create-resume-title"
                  className="font-display text-[18px] font-semibold text-[#0F172A] dark:text-slate-100"
                >
                  Create New Resume
                </h2>
                <button
                  type="button"
                  onClick={() => setCreateModalOpen(false)}
                  aria-label="Close modal"
                  className="p-1.5 text-[#64748B] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={(e) => handleCreateResume(e)} className="space-y-4">
                <div>
                  <label
                    htmlFor="new-res-title"
                    className="block text-[13px] font-medium text-[#0F172A] dark:text-slate-200 mb-1.5"
                  >
                    Resume Title
                  </label>
                  <input
                    id="new-res-title"
                    type="text"
                    autoFocus
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. Product Manager — Stripe 2026"
                    className="w-full px-3.5 py-2.5 text-[14px] bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700 rounded-lg text-[#0F172A] dark:text-slate-100 focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="new-res-tpl"
                    className="block text-[13px] font-medium text-[#0F172A] dark:text-slate-200 mb-1.5"
                  >
                    Starting Template
                  </label>
                  <select
                    id="new-res-tpl"
                    value={newTemplateId}
                    onChange={(e) => setNewTemplateId(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-[14px] bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700 rounded-lg text-[#0F172A] dark:text-slate-100 focus:outline-none focus:border-[#2563EB]"
                  >
                    {TEMPLATES.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name} — {t.category} ({t.style})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setCreateModalOpen(false)}
                    className="px-4 py-2 text-[13.5px] font-medium text-[#334155] dark:text-slate-300 border border-[#E2E8F0] dark:border-slate-700 rounded-lg hover:bg-[#F8FAFC] dark:hover:bg-slate-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={creating}
                    className="px-4 py-2 text-[13.5px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 rounded-lg"
                  >
                    {creating ? 'Creating...' : 'Create & Open Editor'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rename Modal */}
      <AnimatePresence>
        {renameTarget && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 dark:bg-black/70 p-4"
            role="dialog"
            aria-modal="true"
            onClick={() => setRenameTarget(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.16 }}
              className="w-full max-w-[400px] bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="font-display text-[17px] font-semibold text-[#0F172A] dark:text-slate-100 mb-3">
                Rename Resume
              </h2>
              <form onSubmit={handleRenameSubmit} className="space-y-4">
                <input
                  type="text"
                  autoFocus
                  value={renameValue}
                  onChange={(e) => setRenameValue(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-[14px] bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700 rounded-lg text-[#0F172A] dark:text-slate-100 focus:outline-none focus:border-[#2563EB]"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setRenameTarget(null)}
                    className="px-3.5 py-2 text-[13.5px] font-medium text-[#334155] dark:text-slate-300 border border-[#E2E8F0] dark:border-slate-700 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-[13.5px] font-medium text-white bg-[#2563EB] rounded-lg"
                  >
                    Save Title
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteTarget && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 dark:bg-black/70 p-4"
            role="dialog"
            aria-modal="true"
            onClick={() => setDeleteTarget(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.16 }}
              className="w-full max-w-[400px] bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="font-display text-[17px] font-semibold text-[#0F172A] dark:text-slate-100">
                Delete &ldquo;{deleteTarget.title}&rdquo;?
              </h2>
              <p className="mt-2 text-[13.5px] text-[#64748B] dark:text-slate-400">
                This action permanently removes the resume from your workspace and cannot be undone.
              </p>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setDeleteTarget(null)}
                  className="px-3.5 py-2 text-[13.5px] font-medium text-[#334155] dark:text-slate-300 border border-[#E2E8F0] dark:border-slate-700 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleDeleteConfirm}
                  className="px-4 py-2 text-[13.5px] font-medium text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-lg"
                >
                  Delete Resume
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hidden Print Target for Dashboard PDF Download */}
      {printResume && (
        <div className="hidden print:block">
          <ResumePreviewSheet
            id="resume-print-sheet"
            data={printResume.data}
            templateId={printResume.templateId}
            accentColor={printResume.accentColor}
          />
        </div>
      )}
    </div>
  );
}
