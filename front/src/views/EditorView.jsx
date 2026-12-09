'use client';

import {
  AlertCircle,
  ArrowLeft,
  Award,
  Briefcase,
  Check,
  Download,
  Eye,
  FileText,
  FolderGit2,
  GraduationCap,
  Languages,
  Loader2,
  Redo2,
  Sparkles,
  Undo2,
  User,
  Users,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useParams, useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ResumeSectionForm } from '../components/editor/ResumeSectionForm';
import { ResumePreviewSheet } from '../components/resume/ResumePreviewSheet';
import { ThemeToggle } from '../components/ui/ThemeToggle';
import { ACCENT_COLORS, TEMPLATES } from '../data/templates';
import { getApiErrorMessage, resumeService } from '../services/api';

const SECTIONS = [
  { key: 'personal', label: 'Personal Information', icon: User },
  { key: 'summary', label: 'Professional Summary', icon: FileText },
  { key: 'experience', label: 'Work Experience', icon: Briefcase },
  { key: 'education', label: 'Education', icon: GraduationCap },
  { key: 'skills', label: 'Skills', icon: Sparkles },
  { key: 'projects', label: 'Projects', icon: FolderGit2 },
  { key: 'certifications', label: 'Certifications', icon: Award },
  { key: 'languages', label: 'Languages', icon: Languages },
  { key: 'references', label: 'References', icon: Users },
];

export default function EditorView() {
  const params = useParams();
  const id = typeof params?.id === 'string' ? params.id : Array.isArray(params?.id) ? params.id[0] : '';
  const router = useRouter();

  const [resume, setResume] = useState(null);
  const [snapshot, setSnapshot] = useState(null);
  const [history, setHistory] = useState([]);
  const [future, setFuture] = useState([]);

  const [activeSection, setActiveSection] = useState('personal');
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);

  const [saveStatus, setSaveStatus] = useState('saved');
  const [zoom, setZoom] = useState(0.68);
  const [fullPreview, setFullPreview] = useState(false);
  const [mobilePane, setMobilePane] = useState('edit');

  const saveTimerRef = useRef(null);
  const latestSnapshotRef = useRef(null);

  useEffect(() => {
    if (!id) return undefined;
    let active = true;
    setLoading(true);
    setLoadError(null);
    resumeService
      .get(id)
      .then((doc) => {
        if (!active) return;
        const initial = {
          title: doc.title,
          templateId: doc.templateId,
          accentColor: doc.accentColor,
          data: doc.data,
        };
        setResume(doc);
        setSnapshot(initial);
        latestSnapshotRef.current = initial;
        setHistory([]);
        setFuture([]);
        setSaveStatus('saved');
      })
      .catch((err) => {
        if (active) setLoadError(getApiErrorMessage(err, 'Unable to load resume.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  const persistSnapshot = useCallback(
    async (snap) => {
      if (!id) return;
      setSaveStatus('saving');
      try {
        const updated = await resumeService.update(id, {
          title: snap.title,
          templateId: snap.templateId,
          accentColor: snap.accentColor,
          data: snap.data,
        });
        setResume(updated);
        setSaveStatus('saved');
      } catch {
        setSaveStatus('error');
      }
    },
    [id]
  );

  const commitChange = useCallback(
    (next) => {
      setSnapshot((prev) => {
        if (prev) {
          setHistory((h) => [...h.slice(-39), prev]);
          setFuture([]);
        }
        return next;
      });
      latestSnapshotRef.current = next;
      setSaveStatus('unsaved');

      if (saveTimerRef.current) {
        window.clearTimeout(saveTimerRef.current);
      }
      saveTimerRef.current = window.setTimeout(() => {
        persistSnapshot(next);
      }, 700);
    },
    [persistSnapshot]
  );

  const handleUndo = useCallback(() => {
    setHistory((h) => {
      if (h.length === 0 || !snapshot) return h;
      const previous = h[h.length - 1];
      setFuture((f) => [snapshot, ...f]);
      setSnapshot(previous);
      latestSnapshotRef.current = previous;
      setSaveStatus('unsaved');
      if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
      saveTimerRef.current = window.setTimeout(() => persistSnapshot(previous), 700);
      return h.slice(0, -1);
    });
  }, [snapshot, persistSnapshot]);

  const handleRedo = useCallback(() => {
    setFuture((f) => {
      if (f.length === 0 || !snapshot) return f;
      const next = f[0];
      setHistory((h) => [...h, snapshot]);
      setSnapshot(next);
      latestSnapshotRef.current = next;
      setSaveStatus('unsaved');
      if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
      saveTimerRef.current = window.setTimeout(() => persistSnapshot(next), 700);
      return f.slice(1);
    });
  }, [snapshot, persistSnapshot]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        if (e.shiftKey) {
          e.preventDefault();
          handleRedo();
        } else {
          e.preventDefault();
          handleUndo();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleUndo, handleRedo]);

  useEffect(() => {
    const onBeforeUnload = (e) => {
      if (saveStatus === 'unsaved' || saveStatus === 'saving') {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [saveStatus]);

  useEffect(() => {
    return () => {
      if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    };
  }, []);

  const handleBackToDashboard = async () => {
    if (saveTimerRef.current) {
      window.clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }
    if (saveStatus === 'unsaved' && latestSnapshotRef.current) {
      await persistSnapshot(latestSnapshotRef.current);
    }
    router.push('/dashboard');
  };

  const getSectionCount = (key, data) => {
    switch (key) {
      case 'experience':
        return data.experience.length ? `${data.experience.length}` : null;
      case 'education':
        return data.education.length ? `${data.education.length}` : null;
      case 'skills':
        return data.skills.length ? `${data.skills.length}` : null;
      case 'projects':
        return data.projects.length ? `${data.projects.length}` : null;
      case 'certifications':
        return data.certifications.length ? `${data.certifications.length}` : null;
      case 'languages':
        return data.languages.length ? `${data.languages.length}` : null;
      case 'references':
        return data.references.length ? `${data.references.length}` : null;
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] flex items-center justify-center">
        <div className="flex items-center gap-2.5 text-[14px] text-[#64748B] dark:text-slate-400">
          <Loader2 className="w-4 h-4 animate-spin text-[#2563EB]" />
          <span>Loading resume editor...</span>
        </div>
      </div>
    );
  }

  if (loadError || !snapshot || !resume) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] flex items-center justify-center p-4">
        <div className="max-w-[420px] w-full bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-6 text-center">
          <h1 className="font-display text-[18px] font-semibold text-[#0F172A] dark:text-slate-100">
            Could not open resume
          </h1>
          <p className="mt-2 text-[14px] text-[#64748B] dark:text-slate-400">
            {loadError || 'This resume does not exist or belongs to another account.'}
          </p>
          <button
            type="button"
            onClick={() => router.push('/dashboard')}
            className="mt-5 px-4 py-2 text-[13.5px] font-medium text-white bg-[#2563EB] rounded-lg"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#0B1120] text-[#0F172A] dark:text-slate-100 overflow-hidden">
      <header className="h-14 shrink-0 bg-white dark:bg-[#0F172A] border-b border-[#E2E8F0] dark:border-slate-800 px-3 sm:px-5 flex items-center justify-between gap-3 z-30">
        <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
          <button
            type="button"
            onClick={handleBackToDashboard}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[13px] font-medium text-[#475569] dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white hover:bg-[#F8FAFC] dark:hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back to Dashboard</span>
          </button>

          <div className="h-5 w-px bg-[#E2E8F0] dark:bg-slate-800 hidden sm:block" />

          <input
            type="text"
            aria-label="Resume title"
            value={snapshot.title}
            onChange={(e) => commitChange({ ...snapshot, title: e.target.value })}
            className="font-display text-[14.5px] font-semibold text-[#0F172A] dark:text-slate-100 bg-transparent border border-transparent hover:border-[#E2E8F0] dark:hover:border-slate-700 focus:border-[#2563EB] focus:bg-white dark:focus:bg-slate-900 rounded-md px-2 py-1 min-w-[120px] max-w-[260px] truncate focus:outline-none"
          />

          <div className="hidden md:flex items-center gap-1.5 text-[12.5px] shrink-0">
            {saveStatus === 'saving' && (
              <span className="inline-flex items-center gap-1.5 text-[#64748B] dark:text-slate-400">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Saving...
              </span>
            )}
            {saveStatus === 'saved' && (
              <span className="inline-flex items-center gap-1 text-[#16A34A] dark:text-emerald-400">
                <Check className="w-3.5 h-3.5" />
                Saved
              </span>
            )}
            {saveStatus === 'unsaved' && (
              <span className="text-[#64748B] dark:text-slate-400">Unsaved changes</span>
            )}
            {saveStatus === 'error' && (
              <button
                type="button"
                onClick={() => persistSnapshot(snapshot)}
                className="inline-flex items-center gap-1 text-[#DC2626] dark:text-red-400 underline"
              >
                <AlertCircle className="w-3.5 h-3.5" />
                Save failed — Retry
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:flex items-center border border-[#E2E8F0] dark:border-slate-700 rounded-lg bg-[#F8FAFC] dark:bg-slate-800 p-0.5">
            <button
              type="button"
              disabled={history.length === 0}
              onClick={handleUndo}
              title="Undo (Ctrl+Z)"
              aria-label="Undo"
              className="p-1.5 text-[#475569] dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white disabled:opacity-35 rounded-md"
            >
              <Undo2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={future.length === 0}
              onClick={handleRedo}
              title="Redo (Ctrl+Shift+Z)"
              aria-label="Redo"
              className="p-1.5 text-[#475569] dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white disabled:opacity-35 rounded-md"
            >
              <Redo2 className="w-4 h-4" />
            </button>
          </div>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => {
              if (window.innerWidth < 1024) {
                setMobilePane((p) => (p === 'edit' ? 'preview' : 'edit'));
              } else {
                setFullPreview((p) => !p);
              }
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium border rounded-lg transition-colors whitespace-nowrap ${
              fullPreview || mobilePane === 'preview'
                ? 'bg-[#0F172A] dark:bg-slate-100 text-white dark:text-slate-900 border-[#0F172A] dark:border-slate-100'
                : 'bg-white dark:bg-slate-900 text-[#0F172A] dark:text-slate-100 border-[#E2E8F0] dark:border-slate-700 hover:bg-[#F8FAFC] dark:hover:bg-slate-800'
            }`}
          >
            <Eye className="w-4 h-4" />
            <span>{fullPreview ? 'Exit Preview' : 'Preview'}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[13px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Download PDF</span>
            <span className="sm:hidden">PDF</span>
          </button>
        </div>
      </header>

      <div className="lg:hidden bg-white dark:bg-[#0F172A] border-b border-[#E2E8F0] dark:border-slate-800 px-4 py-2 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-1 p-1 bg-[#F1F5F9] dark:bg-slate-800 rounded-lg">
          <button
            type="button"
            onClick={() => setMobilePane('edit')}
            className={`px-3 py-1 text-[12.5px] font-medium rounded-md ${
              mobilePane === 'edit'
                ? 'bg-white dark:bg-slate-900 text-[#0F172A] dark:text-slate-100 shadow-xs'
                : 'text-[#64748B] dark:text-slate-400'
            }`}
          >
            Edit Content
          </button>
          <button
            type="button"
            onClick={() => setMobilePane('preview')}
            className={`px-3 py-1 text-[12.5px] font-medium rounded-md ${
              mobilePane === 'preview'
                ? 'bg-white dark:bg-slate-900 text-[#0F172A] dark:text-slate-100 shadow-xs'
                : 'text-[#64748B] dark:text-slate-400'
            }`}
          >
            Live Preview
          </button>
        </div>
        <span className="text-[12px] text-[#64748B] dark:text-slate-400">
          {saveStatus === 'saving' ? 'Saving...' : saveStatus === 'saved' ? 'Saved' : 'Unsaved'}
        </span>
      </div>

      <div className="flex-1 min-h-0 flex">
        {!fullPreview && (
          <>
            <aside
              aria-label="Resume sections"
              className="w-[228px] shrink-0 bg-white dark:bg-[#0F172A] border-r border-[#E2E8F0] dark:border-slate-800 overflow-y-auto py-4 px-2.5 hidden xl:block"
            >
              <nav className="space-y-1">
                {SECTIONS.map((sec) => {
                  const Icon = sec.icon;
                  const active = activeSection === sec.key;
                  const count = getSectionCount(sec.key, snapshot.data);
                  return (
                    <button
                      key={sec.key}
                      type="button"
                      onClick={() => setActiveSection(sec.key)}
                      className={`relative w-full flex items-center justify-between gap-2 px-3 py-2 text-[13px] font-medium rounded-lg transition-colors text-left ${
                        active
                          ? 'text-[#2563EB] dark:text-blue-400'
                          : 'text-[#475569] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-slate-100 hover:bg-[#F8FAFC] dark:hover:bg-slate-800'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="editorSectionPill"
                          transition={{ duration: 0.16, ease: 'easeOut' }}
                          className="absolute inset-0 bg-[#EFF6FF] dark:bg-blue-950/60 rounded-lg"
                        />
                      )}
                      <span className="flex items-center gap-2.5 min-w-0 relative z-10">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{sec.label}</span>
                      </span>
                      {count && (
                        <span className="text-[11.5px] font-mono tabular-nums text-[#64748B] dark:text-slate-400 shrink-0 relative z-10">
                          {count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </aside>

            <section
              aria-label="Resume section editor"
              className={`flex-1 min-w-0 flex flex-col bg-[#F8FAFC] dark:bg-[#0B1120] border-r border-[#E2E8F0] dark:border-slate-800 ${
                mobilePane === 'preview' ? 'hidden lg:flex' : 'flex'
              }`}
            >
              <div className="xl:hidden bg-white dark:bg-[#0F172A] border-b border-[#E2E8F0] dark:border-slate-800 px-3 py-2 flex items-center gap-1.5 overflow-x-auto shrink-0">
                {SECTIONS.map((sec) => {
                  const active = activeSection === sec.key;
                  return (
                    <button
                      key={sec.key}
                      type="button"
                      onClick={() => setActiveSection(sec.key)}
                      className={`px-3 py-1.5 text-[12.5px] font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors ${
                        active
                          ? 'bg-[#0F172A] dark:bg-slate-100 text-white dark:text-slate-900'
                          : 'text-[#64748B] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-slate-100 bg-[#F8FAFC] dark:bg-slate-800'
                      }`}
                    >
                      {sec.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex-1 overflow-y-auto p-5 sm:p-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSection}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.14 }}
                    className="max-w-[660px] mx-auto"
                  >
                    <ResumeSectionForm
                      section={activeSection}
                      data={snapshot.data}
                      onChange={(nextData) => commitChange({ ...snapshot, data: nextData })}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </section>
          </>
        )}

        <section
          aria-label="Live A4 resume preview"
          className={`${
            fullPreview
              ? 'flex-1'
              : mobilePane === 'preview'
                ? 'flex-1 lg:w-[46%] xl:w-[45%] lg:flex-none'
                : 'hidden lg:flex lg:w-[46%] xl:w-[45%] lg:flex-none'
          } flex flex-col bg-[#F1F5F9] dark:bg-slate-950 min-w-0`}
        >
          <div className="bg-white dark:bg-[#0F172A] border-b border-[#E2E8F0] dark:border-slate-800 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2.5">
              <label
                htmlFor="editor-template-select"
                className="text-[12px] font-medium text-[#64748B] dark:text-slate-400"
              >
                Template
              </label>
              <select
                id="editor-template-select"
                value={snapshot.templateId}
                onChange={(e) => commitChange({ ...snapshot, templateId: e.target.value })}
                className="px-2.5 py-1.5 text-[12.5px] font-medium bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 rounded-lg text-[#0F172A] dark:text-slate-100 focus:outline-none focus:border-[#2563EB]"
              >
                {TEMPLATES.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>

              <div className="hidden sm:flex items-center gap-1.5 pl-2 border-l border-[#E2E8F0] dark:border-slate-800">
                {ACCENT_COLORS.map((color) => {
                  const selected = snapshot.accentColor === color.value;
                  return (
                    <button
                      key={color.value}
                      type="button"
                      onClick={() => commitChange({ ...snapshot, accentColor: color.value })}
                      title={`Accent: ${color.name}`}
                      aria-label={`Set accent color to ${color.name}`}
                      aria-pressed={selected}
                      className={`w-5 h-5 rounded-full transition-transform ${
                        selected
                          ? 'ring-2 ring-offset-2 dark:ring-offset-slate-900 ring-[#0F172A] dark:ring-slate-100 scale-105'
                          : 'hover:scale-105'
                      }`}
                      style={{ backgroundColor: color.value }}
                    />
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center border border-[#E2E8F0] dark:border-slate-700 rounded-lg bg-[#F8FAFC] dark:bg-slate-800 p-0.5">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.45, Number((z - 0.08).toFixed(2))))}
                  aria-label="Zoom out"
                  className="p-1 text-[#475569] dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white rounded"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <span className="px-2 text-[11.5px] font-mono tabular-nums text-[#334155] dark:text-slate-200">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(1.1, Number((z + 0.08).toFixed(2))))}
                  aria-label="Zoom in"
                  className="p-1 text-[#475569] dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white rounded"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-auto p-6 sm:p-8 flex justify-center items-start">
            <div
              className="border border-[#CBD5E1] dark:border-slate-700 shadow-sm bg-white shrink-0"
              style={{
                width: `${794 * zoom}px`,
                minHeight: `${1123 * zoom}px`,
              }}
            >
              <div
                className="origin-top-left"
                style={{
                  width: '794px',
                  transform: `scale(${zoom})`,
                }}
              >
                <ResumePreviewSheet
                  id="resume-print-sheet"
                  data={snapshot.data}
                  templateId={snapshot.templateId}
                  accentColor={snapshot.accentColor}
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
