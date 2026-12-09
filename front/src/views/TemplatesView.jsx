'use client';

import { ArrowLeft, Check, Search } from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { TopNav } from '../components/layout/TopNav';
import { ScaledResumeThumbnail } from '../components/resume/ScaledResumeThumbnail';
import { TemplatePreviewModal } from '../components/templates/TemplatePreviewModal';
import { useAuth } from '../context/AuthContext';
import { TEMPLATES } from '../data/templates';
import { resumeService } from '../services/api';

const CATEGORIES = [
  'All',
  'Professional',
  'Modern',
  'Minimal',
  'Creative',
  'Academic',
  'ATS-friendly',
];

const STYLES = ['All styles', 'Single-column', 'Two-column', 'Serif editorial'];

export default function TemplatesView() {
  const { user } = useAuth();
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStyle, setSelectedStyle] = useState('All styles');
  const [sortBy, setSortBy] = useState('popular');
  const [selectedTemplateId, setSelectedTemplateId] = useState(user?.defaultTemplate || null);
  const [previewTemplate, setPreviewTemplate] = useState(null);
  const [creatingId, setCreatingId] = useState(null);
  const [actionError, setActionError] = useState(null);

  const filteredTemplates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TEMPLATES.filter((tpl) => {
      if (selectedCategory !== 'All' && tpl.category !== selectedCategory) return false;
      if (selectedStyle !== 'All styles' && tpl.style !== selectedStyle) return false;
      if (q) {
        const haystack =
          `${tpl.name} ${tpl.description} ${tpl.category} ${tpl.style} ${tpl.recommendedFor}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    }).sort((a, b) =>
      sortBy === 'popular' ? b.popularity - a.popularity : b.releaseOrder - a.releaseOrder
    );
  }, [searchQuery, selectedCategory, selectedStyle, sortBy]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedStyle('All styles');
    setSortBy('popular');
  };

  const handleUseTemplate = async (template) => {
    setActionError(null);
    setSelectedTemplateId(template.id);

    if (!user) {
      router.push(`/register?template=${template.id}`);
      return;
    }

    setCreatingId(template.id);
    try {
      const created = await resumeService.create({
        title: `${template.name} Resume`,
        templateId: template.id,
        accentColor: template.defaultAccent,
      });
      setPreviewTemplate(null);
      router.push(`/editor/${created.id}`);
    } catch {
      setActionError('Unable to create resume from this template. Please try again.');
    } finally {
      setCreatingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] text-[#0F172A] dark:text-slate-100 flex flex-col">
      <TopNav />

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-10 lg:py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E2E8F0] dark:border-slate-800">
          <div>
            {user && (
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#64748B] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-slate-100 mb-3"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to Dashboard
              </Link>
            )}
            <h1 className="font-display text-[28px] sm:text-[34px] font-semibold tracking-tight text-[#0F172A] dark:text-slate-100">
              Choose Your Resume Template
            </h1>
            <p className="mt-2 text-[15px] text-[#64748B] dark:text-slate-400 max-w-[620px]">
              Browse production-ready A4 layouts designed for clear visual hierarchy. Select any
              template to start drafting or switch styles later inside the editor.
            </p>
          </div>
          <p className="text-[13px] text-[#64748B] dark:text-slate-400 tabular-nums shrink-0">
            Showing {filteredTemplates.length} of {TEMPLATES.length} templates
          </p>
        </div>

        <div className="py-6 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-[400px]">
              <Search className="w-4 h-4 text-[#64748B] dark:text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search templates by name, role, or style..."
                aria-label="Search templates"
                className="w-full pl-10 pr-4 py-2 text-[14px] bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-700 rounded-lg text-[#0F172A] dark:text-slate-100 placeholder:text-[#94A3B8] dark:placeholder:text-slate-500 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <label htmlFor="style-filter" className="text-[13px] text-[#64748B] dark:text-slate-400">
                  Style
                </label>
                <select
                  id="style-filter"
                  value={selectedStyle}
                  onChange={(e) => setSelectedStyle(e.target.value)}
                  className="px-3 py-2 text-[13.5px] bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-700 rounded-lg text-[#0F172A] dark:text-slate-100 focus:outline-none focus:border-[#2563EB]"
                >
                  {STYLES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor="sort-filter" className="text-[13px] text-[#64748B] dark:text-slate-400">
                  Sort
                </label>
                <select
                  id="sort-filter"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 text-[13.5px] bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-700 rounded-lg text-[#0F172A] dark:text-slate-100 focus:outline-none focus:border-[#2563EB]"
                >
                  <option value="popular">Most Popular</option>
                  <option value="newest">Newest</option>
                </select>
              </div>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter templates by category"
            className="flex items-center gap-1.5 overflow-x-auto pb-1"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative px-3.5 py-1.5 text-[13px] font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 border ${
                    active
                      ? 'text-white dark:text-slate-900 border-[#0F172A] dark:border-slate-100'
                      : 'bg-white dark:bg-[#0F172A] text-[#64748B] dark:text-slate-400 border-[#E2E8F0] dark:border-slate-800 hover:text-[#0F172A] dark:hover:text-slate-100 hover:border-[#CBD5E1] dark:hover:border-slate-700'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="templateCategoryActive"
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                      className="absolute inset-0 bg-[#0F172A] dark:bg-slate-100 rounded-[7px]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {actionError && (
          <div
            role="alert"
            className="mb-6 px-4 py-3 text-[13.5px] text-[#B91C1C] dark:text-red-300 bg-[#FEF2F2] dark:bg-red-950/40 border border-[#FECACA] dark:border-red-900/60 rounded-lg"
          >
            {actionError}
          </div>
        )}

        {filteredTemplates.length === 0 ? (
          <div className="bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-12 text-center">
            <h2 className="font-display text-[18px] font-semibold text-[#0F172A] dark:text-slate-100">
              No templates match your current filters
            </h2>
            <p className="mt-2 text-[14px] text-[#64748B] dark:text-slate-400 max-w-[420px] mx-auto">
              Try broadening your search keywords or resetting the category and style filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 px-4 py-2 text-[13.5px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTemplates.map((tpl) => {
              const isSelected = selectedTemplateId === tpl.id;
              return (
                <motion.article
                  key={tpl.id}
                  layout
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  className={`bg-white dark:bg-[#0F172A] rounded-xl p-4 flex flex-col transition-colors border ${
                    isSelected
                      ? 'border-[#2563EB] dark:border-blue-500 ring-2 ring-[#2563EB]/15'
                      : 'border-[#E2E8F0] dark:border-slate-800 hover:border-[#CBD5E1] dark:hover:border-slate-700'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setPreviewTemplate(tpl)}
                    aria-label={`Preview ${tpl.name} template`}
                    className="block w-full text-left border border-[#E2E8F0] dark:border-slate-700 rounded-lg overflow-hidden bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <ScaledResumeThumbnail
                      data={tpl.sampleData}
                      templateId={tpl.id}
                      accentColor={tpl.defaultAccent}
                    />
                  </button>

                  <div className="pt-4 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[12px] text-[#64748B] dark:text-slate-400">
                        <div className="flex items-center gap-2 truncate">
                          <span>{tpl.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{tpl.style}</span>
                        </div>
                        {isSelected && (
                          <span className="inline-flex items-center gap-1 font-medium text-[#2563EB] dark:text-blue-400 shrink-0">
                            <Check className="w-3.5 h-3.5" />
                            Selected
                          </span>
                        )}
                      </div>
                      <h2 className="font-display text-[17px] font-semibold text-[#0F172A] dark:text-slate-100 mt-1">
                        {tpl.name}
                      </h2>
                      <p className="mt-1 text-[13.5px] leading-[1.55] text-[#64748B] dark:text-slate-400">
                        {tpl.description}
                      </p>
                      <p className="mt-2 text-[12px] text-[#64748B] dark:text-slate-500">
                        Best for: {tpl.recommendedFor}
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5 pt-2 border-t border-[#E2E8F0] dark:border-slate-800">
                      <button
                        type="button"
                        onClick={() => setPreviewTemplate(tpl)}
                        className="flex-1 px-3.5 py-2 text-[13.5px] font-medium text-[#0F172A] dark:text-slate-100 bg-white dark:bg-slate-800 hover:bg-[#F8FAFC] dark:hover:bg-slate-700 border border-[#E2E8F0] dark:border-slate-700 rounded-lg transition-colors whitespace-nowrap"
                      >
                        Preview
                      </button>
                      <button
                        type="button"
                        disabled={creatingId === tpl.id}
                        onClick={() => handleUseTemplate(tpl)}
                        className="flex-1 px-3.5 py-2 text-[13.5px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap"
                      >
                        {creatingId === tpl.id ? 'Creating...' : 'Use Template'}
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </main>

      <TemplatePreviewModal
        template={previewTemplate}
        isSelected={Boolean(previewTemplate && selectedTemplateId === previewTemplate.id)}
        isBusy={Boolean(previewTemplate && creatingId === previewTemplate.id)}
        onClose={() => setPreviewTemplate(null)}
        onUseTemplate={handleUseTemplate}
      />
    </div>
  );
}
