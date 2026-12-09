'use client';

import { Check, X, ZoomIn, ZoomOut } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { ResumePreviewSheet } from '../resume/ResumePreviewSheet';

export function TemplatePreviewModal({
  template,
  isSelected = false,
  isBusy = false,
  onClose,
  onUseTemplate,
}) {
  const [zoom, setZoom] = useState(0.85);

  useEffect(() => {
    if (!template) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [template, onClose]);

  return (
    <AnimatePresence>
      {template && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 dark:bg-black/75 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="template-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="w-full max-w-[1040px] max-h-[92vh] bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-[#E2E8F0] dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-[#0F172A]">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[12px] text-[#64748B] dark:text-slate-400">
                  <span>{template.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{template.style}</span>
                  <span aria-hidden="true">·</span>
                  <span>A4 (210 × 297 mm)</span>
                </div>
                <h2
                  id="template-modal-title"
                  className="font-display text-[18px] font-semibold text-[#0F172A] dark:text-slate-100 mt-0.5 truncate"
                >
                  {template.name}
                </h2>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <div className="hidden sm:flex items-center border border-[#E2E8F0] dark:border-slate-700 rounded-lg bg-[#F8FAFC] dark:bg-slate-800 p-0.5">
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(0.55, Number((z - 0.1).toFixed(2))))}
                    aria-label="Zoom out preview"
                    className="p-1.5 text-[#475569] dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white rounded-md"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <span className="px-2 text-[12px] font-mono tabular-nums text-[#334155] dark:text-slate-200">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(1.15, Number((z + 0.1).toFixed(2))))}
                    aria-label="Zoom in preview"
                    className="p-1.5 text-[#475569] dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white rounded-md"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => onUseTemplate(template)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap"
                >
                  {isSelected && <Check className="w-4 h-4" />}
                  {isBusy ? 'Creating...' : isSelected ? 'Use Selected Template' : 'Use Template'}
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close template preview"
                  className="p-2 text-[#64748B] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white border border-[#E2E8F0] dark:border-slate-700 rounded-lg hover:bg-[#F8FAFC] dark:hover:bg-slate-800"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto bg-[#F1F5F9] dark:bg-[#0B1120] p-6 sm:p-8 flex justify-center">
              <div
                className="origin-top border border-[#E2E8F0] dark:border-slate-700 shadow-xs bg-white transition-transform duration-150"
                style={{
                  width: `${794 * zoom}px`,
                  height: `${1123 * zoom}px`,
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
                    data={template.sampleData}
                    templateId={template.id}
                    accentColor={template.defaultAccent}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
