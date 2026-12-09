'use client';

import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';

function makeId(prefix) {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
}

function moveItem(list, index, direction) {
  const target = index + direction;
  if (target < 0 || target >= list.length) return list;
  const copy = [...list];
  const [item] = copy.splice(index, 1);
  copy.splice(target, 0, item);
  return copy;
}

const inputClass =
  'w-full px-3 py-2 text-[13.5px] bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700 rounded-lg text-[#0F172A] dark:text-slate-100 placeholder:text-[#94A3B8] dark:placeholder:text-slate-500 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15';

const labelClass = 'block text-[12.5px] font-medium text-[#334155] dark:text-slate-300 mb-1';

const cardClass =
  'bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-3.5';

const emptyCardClass =
  'border border-dashed border-[#CBD5E1] dark:border-slate-700 rounded-xl p-8 text-center bg-white dark:bg-[#0F172A]';

export function ResumeSectionForm({ section, data, onChange }) {
  if (section === 'personal') {
    const p = data.personal;
    const emailInvalid =
      p.email.trim().length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email.trim());
    const nameMissing = p.fullName.trim().length === 0;

    const updatePersonal = (field, value) => {
      onChange({
        ...data,
        personal: { ...p, [field]: value },
      });
    };

    return (
      <div className="space-y-5">
        <div>
          <h2 className="font-display text-[17px] font-semibold text-[#0F172A] dark:text-slate-100">
            Personal Information
          </h2>
          <p className="text-[13px] text-[#64748B] dark:text-slate-400 mt-0.5">
            Contact details and headline shown at the top of your resume.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="p-fullname" className={labelClass}>
              Full Name <span className="text-[#DC2626] dark:text-red-400">*</span>
            </label>
            <input
              id="p-fullname"
              type="text"
              value={p.fullName}
              onChange={(e) => updatePersonal('fullName', e.target.value)}
              placeholder="e.g. Claire Bennett"
              className={`${inputClass} ${nameMissing ? 'border-[#D97706] dark:border-amber-500' : ''}`}
            />
            {nameMissing && (
              <p className="mt-1 text-[12px] text-[#B45309] dark:text-amber-400">
                Full name is required on your resume header.
              </p>
            )}
          </div>

          <div>
            <label htmlFor="p-jobtitle" className={labelClass}>
              Professional Title
            </label>
            <input
              id="p-jobtitle"
              type="text"
              value={p.jobTitle}
              onChange={(e) => updatePersonal('jobTitle', e.target.value)}
              placeholder="e.g. Senior Product Manager"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="p-email" className={labelClass}>
              Email Address
            </label>
            <input
              id="p-email"
              type="email"
              value={p.email}
              onChange={(e) => updatePersonal('email', e.target.value)}
              placeholder="claire@example.com"
              className={`${inputClass} ${emailInvalid ? 'border-[#DC2626] dark:border-red-500' : ''}`}
            />
            {emailInvalid && (
              <p className="mt-1 text-[12px] text-[#DC2626] dark:text-red-400">
                Enter a valid email format.
              </p>
            )}
          </div>

          <div>
            <label htmlFor="p-phone" className={labelClass}>
              Phone Number
            </label>
            <input
              id="p-phone"
              type="tel"
              value={p.phone}
              onChange={(e) => updatePersonal('phone', e.target.value)}
              placeholder="+1 (415) 555-0142"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="p-location" className={labelClass}>
              Location
            </label>
            <input
              id="p-location"
              type="text"
              value={p.location}
              onChange={(e) => updatePersonal('location', e.target.value)}
              placeholder="San Francisco, CA"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="p-linkedin" className={labelClass}>
              LinkedIn Profile
            </label>
            <input
              id="p-linkedin"
              type="text"
              value={p.linkedin}
              onChange={(e) => updatePersonal('linkedin', e.target.value)}
              placeholder="linkedin.com/in/clairebennett"
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="p-website" className={labelClass}>
              Website or Portfolio
            </label>
            <input
              id="p-website"
              type="text"
              value={p.website}
              onChange={(e) => updatePersonal('website', e.target.value)}
              placeholder="clairebennett.io"
              className={inputClass}
            />
          </div>
        </div>
      </div>
    );
  }

  if (section === 'summary') {
    const wordCount = data.summary.trim() ? data.summary.trim().split(/\s+/).length : 0;
    return (
      <div className="space-y-4">
        <div>
          <h2 className="font-display text-[17px] font-semibold text-[#0F172A] dark:text-slate-100">
            Professional Summary
          </h2>
          <p className="text-[13px] text-[#64748B] dark:text-slate-400 mt-0.5">
            Write 2–4 concise sentences highlighting core domain expertise and measurable outcomes.
          </p>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label htmlFor="summary-text" className={labelClass}>
              Summary Statement
            </label>
            <span className="text-[12px] text-[#64748B] dark:text-slate-400 tabular-nums">
              {wordCount} words
            </span>
          </div>
          <textarea
            id="summary-text"
            rows={6}
            value={data.summary}
            onChange={(e) => onChange({ ...data, summary: e.target.value })}
            placeholder="e.g. Product leader with 7+ years scaling B2B SaaS workflows and billing infrastructure..."
            className={`${inputClass} leading-relaxed resize-y`}
          />
          {data.summary.trim().length > 0 && data.summary.trim().length < 30 && (
            <p className="mt-1.5 text-[12px] text-[#B45309] dark:text-amber-400">
              Aim for at least 30 characters so recruiters get clear context.
            </p>
          )}
        </div>
      </div>
    );
  }

  if (section === 'experience') {
    const addExperience = () => {
      const next = {
        id: makeId('exp'),
        company: '',
        role: '',
        location: '',
        startDate: '',
        endDate: '',
        current: false,
        highlights: [''],
      };
      onChange({ ...data, experience: [...data.experience, next] });
    };

    const updateExp = (idx, patch) => {
      const copy = [...data.experience];
      copy[idx] = { ...copy[idx], ...patch };
      onChange({ ...data, experience: copy });
    };

    const removeExp = (idx) => {
      onChange({ ...data, experience: data.experience.filter((_, i) => i !== idx) });
    };

    return (
      <div className="space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-[17px] font-semibold text-[#0F172A] dark:text-slate-100">
              Work Experience
            </h2>
            <p className="text-[13px] text-[#64748B] dark:text-slate-400 mt-0.5">
              List positions in reverse chronological order. Use action verbs and concrete metrics.
            </p>
          </div>
          <button
            type="button"
            onClick={addExperience}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-[13px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Role
          </button>
        </div>

        {data.experience.length === 0 ? (
          <div className={emptyCardClass}>
            <p className="text-[14px] text-[#64748B] dark:text-slate-400">
              No work experience entries yet.
            </p>
            <button
              type="button"
              onClick={addExperience}
              className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium text-[#2563EB] dark:text-blue-400 border border-[#2563EB]/30 dark:border-blue-500/40 hover:bg-[#EFF6FF] dark:hover:bg-blue-950/40 rounded-lg"
            >
              <Plus className="w-3.5 h-3.5" />
              Add your first role
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {data.experience.map((exp, idx) => {
              const missingRoleOrCompany = !exp.role.trim() || !exp.company.trim();
              return (
                <div key={exp.id} className={cardClass}>
                  <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#E2E8F0] dark:border-slate-800">
                    <span className="text-[13px] font-semibold text-[#0F172A] dark:text-slate-100 truncate">
                      {exp.role.trim() || exp.company.trim()
                        ? `${exp.role || 'Role'} ${exp.company ? `at ${exp.company}` : ''}`
                        : `Position ${idx + 1}`}
                    </span>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() =>
                          onChange({ ...data, experience: moveItem(data.experience, idx, -1) })
                        }
                        aria-label={`Move position ${idx + 1} up`}
                        className="p-1.5 text-[#64748B] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white disabled:opacity-30 rounded-md hover:bg-[#F8FAFC] dark:hover:bg-slate-800"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === data.experience.length - 1}
                        onClick={() =>
                          onChange({ ...data, experience: moveItem(data.experience, idx, 1) })
                        }
                        aria-label={`Move position ${idx + 1} down`}
                        className="p-1.5 text-[#64748B] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white disabled:opacity-30 rounded-md hover:bg-[#F8FAFC] dark:hover:bg-slate-800"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeExp(idx)}
                        aria-label={`Delete position ${idx + 1}`}
                        className="p-1.5 text-[#64748B] dark:text-slate-400 hover:text-[#DC2626] dark:hover:text-red-400 rounded-md hover:bg-[#FEF2F2] dark:hover:bg-red-950/40"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {missingRoleOrCompany && (
                    <p className="text-[12px] text-[#B45309] dark:text-amber-400">
                      Both role title and company name should be filled in.
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className={labelClass}>Role / Job Title</label>
                      <input
                        type="text"
                        value={exp.role}
                        onChange={(e) => updateExp(idx, { role: e.target.value })}
                        placeholder="Senior Product Manager"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Company</label>
                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) => updateExp(idx, { company: e.target.value })}
                        placeholder="Northstar Ledger"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Location</label>
                      <input
                        type="text"
                        value={exp.location}
                        onChange={(e) => updateExp(idx, { location: e.target.value })}
                        placeholder="San Francisco, CA"
                        className={inputClass}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className={labelClass}>Start Date</label>
                        <input
                          type="text"
                          value={exp.startDate}
                          onChange={(e) => updateExp(idx, { startDate: e.target.value })}
                          placeholder="Mar 2023"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>End Date</label>
                        <input
                          type="text"
                          disabled={exp.current}
                          value={exp.current ? 'Present' : exp.endDate}
                          onChange={(e) => updateExp(idx, { endDate: e.target.value })}
                          placeholder="Present"
                          className={`${inputClass} disabled:bg-[#F8FAFC] dark:disabled:bg-slate-800 disabled:text-[#64748B] dark:disabled:text-slate-400`}
                        />
                      </div>
                    </div>
                  </div>

                  <label className="inline-flex items-center gap-2 text-[12.5px] text-[#334155] dark:text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={exp.current}
                      onChange={(e) =>
                        updateExp(idx, {
                          current: e.target.checked,
                          endDate: e.target.checked ? 'Present' : '',
                        })
                      }
                      className="w-4 h-4 rounded border-[#CBD5E1] dark:border-slate-700 text-[#2563EB]"
                    />
                    <span>I currently work in this role</span>
                  </label>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[12.5px] font-medium text-[#334155] dark:text-slate-300">
                        Key Achievements & Responsibilities
                      </span>
                      <button
                        type="button"
                        onClick={() => updateExp(idx, { highlights: [...exp.highlights, ''] })}
                        className="text-[12px] font-medium text-[#2563EB] dark:text-blue-400 hover:text-[#1D4ED8] dark:hover:text-blue-300"
                      >
                        + Add bullet
                      </button>
                    </div>

                    {exp.highlights.map((bullet, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-2">
                        <textarea
                          rows={2}
                          value={bullet}
                          onChange={(e) => {
                            const nextBullets = [...exp.highlights];
                            nextBullets[bIdx] = e.target.value;
                            updateExp(idx, { highlights: nextBullets });
                          }}
                          placeholder="Launched multi-currency billing adopted by 4,200+ customers..."
                          className={`${inputClass} flex-1 resize-y`}
                        />
                        {exp.highlights.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              updateExp(idx, {
                                highlights: exp.highlights.filter((_, i) => i !== bIdx),
                              })
                            }
                            aria-label="Remove bullet"
                            className="p-2 text-[#64748B] dark:text-slate-400 hover:text-[#DC2626] dark:hover:text-red-400 rounded-md hover:bg-[#FEF2F2] dark:hover:bg-red-950/40"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  if (section === 'education') {
    const addEducation = () => {
      const next = {
        id: makeId('edu'),
        institution: '',
        degree: '',
        field: '',
        location: '',
        startDate: '',
        endDate: '',
        gpa: '',
      };
      onChange({ ...data, education: [...data.education, next] });
    };

    const updateEdu = (idx, patch) => {
      const copy = [...data.education];
      copy[idx] = { ...copy[idx], ...patch };
      onChange({ ...data, education: copy });
    };

    const removeEdu = (idx) => {
      onChange({ ...data, education: data.education.filter((_, i) => i !== idx) });
    };

    return (
      <div className="space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-[17px] font-semibold text-[#0F172A] dark:text-slate-100">
              Education
            </h2>
            <p className="text-[13px] text-[#64748B] dark:text-slate-400 mt-0.5">
              Degrees, universities, and relevant academic honors.
            </p>
          </div>
          <button
            type="button"
            onClick={addEducation}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-[13px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Education
          </button>
        </div>

        {data.education.length === 0 ? (
          <div className={emptyCardClass}>
            <p className="text-[14px] text-[#64748B] dark:text-slate-400">
              No education entries added yet.
            </p>
            <button
              type="button"
              onClick={addEducation}
              className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium text-[#2563EB] dark:text-blue-400 border border-[#2563EB]/30 dark:border-blue-500/40 hover:bg-[#EFF6FF] dark:hover:bg-blue-950/40 rounded-lg"
            >
              <Plus className="w-3.5 h-3.5" />
              Add degree
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {data.education.map((edu, idx) => (
              <div key={edu.id} className={cardClass}>
                <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0] dark:border-slate-800">
                  <span className="text-[13px] font-semibold text-[#0F172A] dark:text-slate-100 truncate">
                    {edu.institution.trim() || `Education ${idx + 1}`}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() =>
                        onChange({ ...data, education: moveItem(data.education, idx, -1) })
                      }
                      aria-label={`Move education ${idx + 1} up`}
                      className="p-1.5 text-[#64748B] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white disabled:opacity-30 rounded-md"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === data.education.length - 1}
                      onClick={() =>
                        onChange({ ...data, education: moveItem(data.education, idx, 1) })
                      }
                      aria-label={`Move education ${idx + 1} down`}
                      className="p-1.5 text-[#64748B] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white disabled:opacity-30 rounded-md"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeEdu(idx)}
                      aria-label={`Delete education ${idx + 1}`}
                      className="p-1.5 text-[#64748B] dark:text-slate-400 hover:text-[#DC2626] dark:hover:text-red-400 rounded-md"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {!edu.institution.trim() && (
                  <p className="text-[12px] text-[#B45309] dark:text-amber-400">
                    Institution name is required.
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Institution</label>
                    <input
                      type="text"
                      value={edu.institution}
                      onChange={(e) => updateEdu(idx, { institution: e.target.value })}
                      placeholder="University of Washington"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Degree</label>
                    <input
                      type="text"
                      value={edu.degree}
                      onChange={(e) => updateEdu(idx, { degree: e.target.value })}
                      placeholder="B.S."
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Field of Study</label>
                    <input
                      type="text"
                      value={edu.field}
                      onChange={(e) => updateEdu(idx, { field: e.target.value })}
                      placeholder="Computer Science"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Location</label>
                    <input
                      type="text"
                      value={edu.location}
                      onChange={(e) => updateEdu(idx, { location: e.target.value })}
                      placeholder="Seattle, WA"
                      className={inputClass}
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className={labelClass}>Start</label>
                      <input
                        type="text"
                        value={edu.startDate}
                        onChange={(e) => updateEdu(idx, { startDate: e.target.value })}
                        placeholder="2016"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>End</label>
                      <input
                        type="text"
                        value={edu.endDate}
                        onChange={(e) => updateEdu(idx, { endDate: e.target.value })}
                        placeholder="2020"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>GPA</label>
                      <input
                        type="text"
                        value={edu.gpa}
                        onChange={(e) => updateEdu(idx, { gpa: e.target.value })}
                        placeholder="3.8"
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (section === 'skills') {
    const addGroup = () => {
      const next = {
        id: makeId('sk'),
        category: '',
        items: [],
      };
      onChange({ ...data, skills: [...data.skills, next] });
    };

    const updateGroup = (idx, patch) => {
      const copy = [...data.skills];
      copy[idx] = { ...copy[idx], ...patch };
      onChange({ ...data, skills: copy });
    };

    const removeGroup = (idx) => {
      onChange({ ...data, skills: data.skills.filter((_, i) => i !== idx) });
    };

    return (
      <div className="space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-[17px] font-semibold text-[#0F172A] dark:text-slate-100">
              Skills
            </h2>
            <p className="text-[13px] text-[#64748B] dark:text-slate-400 mt-0.5">
              Group skills by category and separate individual skills with commas.
            </p>
          </div>
          <button
            type="button"
            onClick={addGroup}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-[13px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Skill Group
          </button>
        </div>

        {data.skills.length === 0 ? (
          <div className={emptyCardClass}>
            <p className="text-[14px] text-[#64748B] dark:text-slate-400">
              No skill groups added yet.
            </p>
            <button
              type="button"
              onClick={addGroup}
              className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium text-[#2563EB] dark:text-blue-400 border border-[#2563EB]/30 dark:border-blue-500/40 hover:bg-[#EFF6FF] dark:hover:bg-blue-950/40 rounded-lg"
            >
              <Plus className="w-3.5 h-3.5" />
              Add skills
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {data.skills.map((group, idx) => (
              <div key={group.id} className={cardClass}>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex-1">
                    <label className={labelClass}>Category Name</label>
                    <input
                      type="text"
                      value={group.category}
                      onChange={(e) => updateGroup(idx, { category: e.target.value })}
                      placeholder="e.g. Engineering & Tools"
                      className={inputClass}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeGroup(idx)}
                    aria-label="Remove skill group"
                    className="mt-5 p-2 text-[#64748B] dark:text-slate-400 hover:text-[#DC2626] dark:hover:text-red-400 rounded-md"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div>
                  <label className={labelClass}>Skills (comma-separated)</label>
                  <input
                    type="text"
                    value={group.items.join(', ')}
                    onChange={(e) =>
                      updateGroup(idx, {
                        items: e.target.value
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    placeholder="JavaScript, React, Node.js, Figma, Product Strategy"
                    className={inputClass}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (section === 'projects') {
    const addProject = () => {
      const next = {
        id: makeId('prj'),
        name: '',
        role: '',
        link: '',
        startDate: '',
        endDate: '',
        description: '',
      };
      onChange({ ...data, projects: [...data.projects, next] });
    };

    const updateProj = (idx, patch) => {
      const copy = [...data.projects];
      copy[idx] = { ...copy[idx], ...patch };
      onChange({ ...data, projects: copy });
    };

    return (
      <div className="space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-[17px] font-semibold text-[#0F172A] dark:text-slate-100">
              Projects
            </h2>
            <p className="text-[13px] text-[#64748B] dark:text-slate-400 mt-0.5">
              Notable initiatives, open-source work, publications, or case studies.
            </p>
          </div>
          <button
            type="button"
            onClick={addProject}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-[13px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Project
          </button>
        </div>

        {data.projects.length === 0 ? (
          <div className={emptyCardClass}>
            <p className="text-[14px] text-[#64748B] dark:text-slate-400">
              No projects listed yet.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {data.projects.map((proj, idx) => (
              <div key={proj.id} className={cardClass}>
                <div className="flex items-center justify-between pb-2 border-b border-[#E2E8F0] dark:border-slate-800">
                  <span className="text-[13px] font-semibold text-[#0F172A] dark:text-slate-100">
                    {proj.name.trim() || `Project ${idx + 1}`}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({ ...data, projects: data.projects.filter((_, i) => i !== idx) })
                    }
                    aria-label="Delete project"
                    className="p-1.5 text-[#64748B] dark:text-slate-400 hover:text-[#DC2626] dark:hover:text-red-400 rounded-md"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass}>Project Name</label>
                    <input
                      type="text"
                      value={proj.name}
                      onChange={(e) => updateProj(idx, { name: e.target.value })}
                      placeholder="OpenGrid Layout Spec"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Your Role</label>
                    <input
                      type="text"
                      value={proj.role}
                      onChange={(e) => updateProj(idx, { role: e.target.value })}
                      placeholder="Creator & Maintainer"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Link</label>
                    <input
                      type="text"
                      value={proj.link}
                      onChange={(e) => updateProj(idx, { link: e.target.value })}
                      placeholder="github.com/username/project"
                      className={inputClass}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className={labelClass}>Start</label>
                      <input
                        type="text"
                        value={proj.startDate}
                        onChange={(e) => updateProj(idx, { startDate: e.target.value })}
                        placeholder="2024"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>End</label>
                      <input
                        type="text"
                        value={proj.endDate}
                        onChange={(e) => updateProj(idx, { endDate: e.target.value })}
                        placeholder="Present"
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Description</label>
                    <textarea
                      rows={2}
                      value={proj.description}
                      onChange={(e) => updateProj(idx, { description: e.target.value })}
                      placeholder="Brief summary of scope, architecture, and outcome..."
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (section === 'certifications') {
    const addCert = () => {
      const next = {
        id: makeId('cert'),
        name: '',
        issuer: '',
        date: '',
        credentialId: '',
      };
      onChange({ ...data, certifications: [...data.certifications, next] });
    };

    const updateCert = (idx, patch) => {
      const copy = [...data.certifications];
      copy[idx] = { ...copy[idx], ...patch };
      onChange({ ...data, certifications: copy });
    };

    return (
      <div className="space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-[17px] font-semibold text-[#0F172A] dark:text-slate-100">
              Certifications
            </h2>
            <p className="text-[13px] text-[#64748B] dark:text-slate-400 mt-0.5">
              Professional licenses, accreditations, and verified credentials.
            </p>
          </div>
          <button
            type="button"
            onClick={addCert}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-[13px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Certification
          </button>
        </div>

        {data.certifications.length === 0 ? (
          <div className={emptyCardClass}>
            <p className="text-[14px] text-[#64748B] dark:text-slate-400">
              No certifications added yet.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {data.certifications.map((cert, idx) => (
              <div key={cert.id} className={cardClass}>
                <div className="flex items-center justify-between pb-2 border-b border-[#E2E8F0] dark:border-slate-800">
                  <span className="text-[13px] font-semibold text-[#0F172A] dark:text-slate-100">
                    {cert.name.trim() || `Certification ${idx + 1}`}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...data,
                        certifications: data.certifications.filter((_, i) => i !== idx),
                      })
                    }
                    aria-label="Delete certification"
                    className="p-1.5 text-[#64748B] dark:text-slate-400 hover:text-[#DC2626] dark:hover:text-red-400 rounded-md"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Certification Title</label>
                    <input
                      type="text"
                      value={cert.name}
                      onChange={(e) => updateCert(idx, { name: e.target.value })}
                      placeholder="AWS Certified Solutions Architect"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Issuing Organization</label>
                    <input
                      type="text"
                      value={cert.issuer}
                      onChange={(e) => updateCert(idx, { issuer: e.target.value })}
                      placeholder="Amazon Web Services"
                      className={inputClass}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className={labelClass}>Date</label>
                      <input
                        type="text"
                        value={cert.date}
                        onChange={(e) => updateCert(idx, { date: e.target.value })}
                        placeholder="2024"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Credential ID</label>
                      <input
                        type="text"
                        value={cert.credentialId}
                        onChange={(e) => updateCert(idx, { credentialId: e.target.value })}
                        placeholder="Optional"
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (section === 'languages') {
    const addLanguage = () => {
      const next = {
        id: makeId('lang'),
        language: '',
        proficiency: 'Professional',
      };
      onChange({ ...data, languages: [...data.languages, next] });
    };

    const updateLang = (idx, patch) => {
      const copy = [...data.languages];
      copy[idx] = { ...copy[idx], ...patch };
      onChange({ ...data, languages: copy });
    };

    return (
      <div className="space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-[17px] font-semibold text-[#0F172A] dark:text-slate-100">
              Languages
            </h2>
            <p className="text-[13px] text-[#64748B] dark:text-slate-400 mt-0.5">
              Spoken or written languages and proficiency levels.
            </p>
          </div>
          <button
            type="button"
            onClick={addLanguage}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-[13px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Language
          </button>
        </div>

        {data.languages.length === 0 ? (
          <div className={emptyCardClass}>
            <p className="text-[14px] text-[#64748B] dark:text-slate-400">
              No languages added yet.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {data.languages.map((lang, idx) => (
              <div
                key={lang.id}
                className="bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-end gap-3"
              >
                <div className="flex-1">
                  <label className={labelClass}>Language</label>
                  <input
                    type="text"
                    value={lang.language}
                    onChange={(e) => updateLang(idx, { language: e.target.value })}
                    placeholder="English"
                    className={inputClass}
                  />
                </div>
                <div className="sm:w-[180px]">
                  <label className={labelClass}>Proficiency</label>
                  <select
                    value={lang.proficiency}
                    onChange={(e) => updateLang(idx, { proficiency: e.target.value })}
                    className={inputClass}
                  >
                    <option value="Native">Native</option>
                    <option value="Fluent">Fluent</option>
                    <option value="Professional">Professional</option>
                    <option value="Conversational">Conversational</option>
                    <option value="Basic">Basic</option>
                  </select>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onChange({ ...data, languages: data.languages.filter((_, i) => i !== idx) })
                  }
                  aria-label="Delete language"
                  className="p-2.5 text-[#64748B] dark:text-slate-400 hover:text-[#DC2626] dark:hover:text-red-400 border border-[#E2E8F0] dark:border-slate-700 rounded-lg self-start sm:self-auto"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  const addRef = () => {
    const next = {
      id: makeId('ref'),
      name: '',
      title: '',
      company: '',
      email: '',
      phone: '',
    };
    onChange({ ...data, references: [...data.references, next] });
  };

  const updateRef = (idx, patch) => {
    const copy = [...data.references];
    copy[idx] = { ...copy[idx], ...patch };
    onChange({ ...data, references: copy });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-[17px] font-semibold text-[#0F172A] dark:text-slate-100">
            References
          </h2>
          <p className="text-[13px] text-[#64748B] dark:text-slate-400 mt-0.5">
            Optional professional or academic referees. Leave empty if available upon request.
          </p>
        </div>
        <button
          type="button"
          onClick={addRef}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-[13px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg whitespace-nowrap shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Reference
        </button>
      </div>

      {data.references.length === 0 ? (
        <div className={emptyCardClass}>
          <p className="text-[14px] text-[#64748B] dark:text-slate-400">
            No references added yet.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {data.references.map((ref, idx) => (
            <div key={ref.id} className={cardClass}>
              <div className="flex items-center justify-between pb-2 border-b border-[#E2E8F0] dark:border-slate-800">
                <span className="text-[13px] font-semibold text-[#0F172A] dark:text-slate-100">
                  {ref.name.trim() || `Reference ${idx + 1}`}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onChange({ ...data, references: data.references.filter((_, i) => i !== idx) })
                  }
                  aria-label="Delete reference"
                  className="p-1.5 text-[#64748B] dark:text-slate-400 hover:text-[#DC2626] dark:hover:text-red-400 rounded-md"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>Full Name</label>
                  <input
                    type="text"
                    value={ref.name}
                    onChange={(e) => updateRef(idx, { name: e.target.value })}
                    placeholder="Daniel Cho"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Title</label>
                  <input
                    type="text"
                    value={ref.title}
                    onChange={(e) => updateRef(idx, { title: e.target.value })}
                    placeholder="VP of Product"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Company</label>
                  <input
                    type="text"
                    value={ref.company}
                    onChange={(e) => updateRef(idx, { company: e.target.value })}
                    placeholder="Northstar Ledger"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Email</label>
                  <input
                    type="email"
                    value={ref.email}
                    onChange={(e) => updateRef(idx, { email: e.target.value })}
                    placeholder="d.cho@example.com"
                    className={inputClass}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>Phone</label>
                  <input
                    type="tel"
                    value={ref.phone}
                    onChange={(e) => updateRef(idx, { phone: e.target.value })}
                    placeholder="+1 (415) 555-0192"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
