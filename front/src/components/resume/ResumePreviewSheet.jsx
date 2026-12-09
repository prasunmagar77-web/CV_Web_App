function joinContactParts(data) {
  const { email, phone, location, website, linkedin } = data.personal;
  return [email, phone, location, website, linkedin].filter((v) => Boolean(v && v.trim()));
}

function formatDateRange(start, end, current) {
  const s = (start || '').trim();
  const e = current ? 'Present' : (end || '').trim();
  if (!s && !e) return '';
  if (s && e) return `${s} – ${e}`;
  return s || e;
}

export function ResumePreviewSheet({
  data,
  templateId,
  accentColor = '#2563EB',
  id,
}) {
  const contacts = joinContactParts(data);
  const fullName = data.personal.fullName.trim() || 'Your Name';
  const jobTitle = data.personal.jobTitle.trim() || 'Professional Title';

  if (templateId === 'modern-sidebar') {
    return (
      <div
        id={id}
        className="w-[794px] min-h-[1123px] bg-white text-[#0F172A] flex font-sans text-[12px] leading-[1.5]"
      >
        <aside className="w-[248px] shrink-0 bg-[#F8FAFC] border-r border-[#E2E8F0] px-7 py-10 flex flex-col gap-6">
          <div>
            <h1 className="font-display text-[22px] font-semibold tracking-tight text-[#0F172A] leading-tight">
              {fullName}
            </h1>
            <p className="mt-1.5 text-[12.5px] font-medium" style={{ color: accentColor }}>
              {jobTitle}
            </p>
          </div>

          {contacts.length > 0 && (
            <section>
              <h2 className="text-[10px] font-semibold tracking-[0.08em] text-[#64748B] border-b border-[#E2E8F0] pb-1.5 mb-2.5">
                Contact
              </h2>
              <ul className="space-y-1.5 text-[11px] text-[#334155] break-words">
                {contacts.map((c, idx) => (
                  <li key={idx}>{c}</li>
                ))}
              </ul>
            </section>
          )}

          {data.skills.length > 0 && (
            <section>
              <h2 className="text-[10px] font-semibold tracking-[0.08em] text-[#64748B] border-b border-[#E2E8F0] pb-1.5 mb-2.5">
                Skills
              </h2>
              <div className="space-y-3">
                {data.skills.map((group) => (
                  <div key={group.id}>
                    {group.category && (
                      <p className="text-[11px] font-semibold text-[#0F172A] mb-1">
                        {group.category}
                      </p>
                    )}
                    <p className="text-[11px] text-[#475569] leading-relaxed">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.languages.length > 0 && (
            <section>
              <h2 className="text-[10px] font-semibold tracking-[0.08em] text-[#64748B] border-b border-[#E2E8F0] pb-1.5 mb-2.5">
                Languages
              </h2>
              <ul className="space-y-1.5 text-[11px]">
                {data.languages.map((lang) => (
                  <li key={lang.id} className="flex justify-between gap-2">
                    <span className="font-medium text-[#0F172A]">{lang.language}</span>
                    <span className="text-[#64748B]">{lang.proficiency}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {data.certifications.length > 0 && (
            <section>
              <h2 className="text-[10px] font-semibold tracking-[0.08em] text-[#64748B] border-b border-[#E2E8F0] pb-1.5 mb-2.5">
                Certifications
              </h2>
              <ul className="space-y-2 text-[11px]">
                {data.certifications.map((cert) => (
                  <li key={cert.id}>
                    <p className="font-medium text-[#0F172A] leading-snug">{cert.name}</p>
                    <p className="text-[#64748B] text-[10.5px]">
                      {[cert.issuer, cert.date].filter(Boolean).join(' · ')}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>

        <main className="flex-1 px-9 py-10 space-y-6">
          {data.summary.trim() && (
            <section>
              <h2
                className="text-[11px] font-semibold tracking-[0.06em] pb-1.5 mb-2.5 border-b border-[#E2E8F0]"
                style={{ color: accentColor }}
              >
                Profile
              </h2>
              <p className="text-[12px] text-[#334155] leading-[1.6]">{data.summary}</p>
            </section>
          )}

          {data.experience.length > 0 && (
            <section>
              <h2
                className="text-[11px] font-semibold tracking-[0.06em] pb-1.5 mb-3 border-b border-[#E2E8F0]"
                style={{ color: accentColor }}
              >
                Experience
              </h2>
              <div className="space-y-4">
                {data.experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-[13px] font-semibold text-[#0F172A]">
                        {exp.role || 'Role'}
                      </h3>
                      <span className="text-[11px] text-[#64748B] tabular-nums shrink-0">
                        {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                      </span>
                    </div>
                    <p className="text-[11.5px] font-medium text-[#475569]">
                      {[exp.company, exp.location].filter(Boolean).join(' · ')}
                    </p>
                    {exp.highlights.filter((h) => h.trim()).length > 0 && (
                      <ul className="mt-1.5 space-y-1 list-disc pl-4 text-[11.5px] text-[#334155]">
                        {exp.highlights
                          .filter((h) => h.trim())
                          .map((h, i) => (
                            <li key={i}>{h}</li>
                          ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.projects.length > 0 && (
            <section>
              <h2
                className="text-[11px] font-semibold tracking-[0.06em] pb-1.5 mb-3 border-b border-[#E2E8F0]"
                style={{ color: accentColor }}
              >
                Projects
              </h2>
              <div className="space-y-3">
                {data.projects.map((proj) => (
                  <div key={proj.id}>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-[12.5px] font-semibold text-[#0F172A]">
                        {proj.name}
                        {proj.role ? ` — ${proj.role}` : ''}
                      </h3>
                      <span className="text-[11px] text-[#64748B] tabular-nums shrink-0">
                        {formatDateRange(proj.startDate, proj.endDate)}
                      </span>
                    </div>
                    {proj.description && (
                      <p className="mt-1 text-[11.5px] text-[#334155]">{proj.description}</p>
                    )}
                    {proj.link && <p className="mt-0.5 text-[10.5px] text-[#64748B]">{proj.link}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.education.length > 0 && (
            <section>
              <h2
                className="text-[11px] font-semibold tracking-[0.06em] pb-1.5 mb-3 border-b border-[#E2E8F0]"
                style={{ color: accentColor }}
              >
                Education
              </h2>
              <div className="space-y-2.5">
                {data.education.map((edu) => (
                  <div key={edu.id} className="flex items-baseline justify-between gap-3">
                    <div>
                      <p className="text-[12.5px] font-semibold text-[#0F172A]">
                        {[edu.degree, edu.field].filter(Boolean).join(' in ') || edu.institution}
                      </p>
                      <p className="text-[11.5px] text-[#475569]">
                        {[edu.institution, edu.location, edu.gpa ? `GPA ${edu.gpa}` : '']
                          .filter(Boolean)
                          .join(' · ')}
                      </p>
                    </div>
                    <span className="text-[11px] text-[#64748B] tabular-nums shrink-0">
                      {formatDateRange(edu.startDate, edu.endDate)}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.references.length > 0 && (
            <section>
              <h2
                className="text-[11px] font-semibold tracking-[0.06em] pb-1.5 mb-2.5 border-b border-[#E2E8F0]"
                style={{ color: accentColor }}
              >
                References
              </h2>
              <div className="grid grid-cols-2 gap-4 text-[11px]">
                {data.references.map((ref) => (
                  <div key={ref.id}>
                    <p className="font-semibold text-[#0F172A]">{ref.name}</p>
                    <p className="text-[#475569]">
                      {[ref.title, ref.company].filter(Boolean).join(', ')}
                    </p>
                    <p className="text-[#64748B]">{[ref.email, ref.phone].filter(Boolean).join(' · ')}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    );
  }

  if (templateId === 'academic-vita') {
    return (
      <div
        id={id}
        className="w-[794px] min-h-[1123px] bg-white text-[#0F172A] px-14 py-12 font-serif text-[12px] leading-[1.55]"
      >
        <header className="text-center border-b border-[#CBD5E1] pb-5 mb-6">
          <h1 className="text-[26px] font-semibold tracking-tight text-[#0F172A]">{fullName}</h1>
          <p className="mt-1 text-[13px] italic text-[#475569]">{jobTitle}</p>
          {contacts.length > 0 && (
            <p className="mt-2 text-[11px] text-[#64748B] font-sans">
              {contacts.join('  ·  ')}
            </p>
          )}
        </header>

        <div className="space-y-5">
          {data.summary.trim() && (
            <section>
              <h2 className="font-sans text-[11px] font-semibold tracking-[0.08em] text-[#0F172A] border-b border-[#E2E8F0] pb-1 mb-2">
                Research & Academic Profile
              </h2>
              <p className="text-[#334155]">{data.summary}</p>
            </section>
          )}

          {data.education.length > 0 && (
            <section>
              <h2 className="font-sans text-[11px] font-semibold tracking-[0.08em] text-[#0F172A] border-b border-[#E2E8F0] pb-1 mb-2.5">
                Education
              </h2>
              <div className="space-y-2.5">
                {data.education.map((edu) => (
                  <div key={edu.id} className="flex justify-between gap-4">
                    <div>
                      <p className="font-semibold text-[#0F172A]">
                        {edu.institution}
                        {edu.location ? `, ${edu.location}` : ''}
                      </p>
                      <p className="italic text-[#334155]">
                        {[edu.degree, edu.field].filter(Boolean).join(', ')}
                        {edu.gpa ? ` (${edu.gpa})` : ''}
                      </p>
                    </div>
                    <span className="font-sans text-[11px] text-[#64748B] tabular-nums shrink-0">
                      {formatDateRange(edu.startDate, edu.endDate)}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.experience.length > 0 && (
            <section>
              <h2 className="font-sans text-[11px] font-semibold tracking-[0.08em] text-[#0F172A] border-b border-[#E2E8F0] pb-1 mb-2.5">
                Appointments & Experience
              </h2>
              <div className="space-y-3.5">
                {data.experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between gap-4">
                      <p className="font-semibold text-[#0F172A]">
                        {exp.role} — <span className="font-normal italic">{exp.company}</span>
                      </p>
                      <span className="font-sans text-[11px] text-[#64748B] tabular-nums shrink-0">
                        {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                      </span>
                    </div>
                    {exp.highlights.filter((h) => h.trim()).length > 0 && (
                      <ul className="mt-1.5 list-disc pl-5 space-y-1 text-[#334155]">
                        {exp.highlights
                          .filter((h) => h.trim())
                          .map((h, i) => (
                            <li key={i}>{h}</li>
                          ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.projects.length > 0 && (
            <section>
              <h2 className="font-sans text-[11px] font-semibold tracking-[0.08em] text-[#0F172A] border-b border-[#E2E8F0] pb-1 mb-2.5">
                Selected Publications & Research Projects
              </h2>
              <div className="space-y-2.5">
                {data.projects.map((proj) => (
                  <div key={proj.id}>
                    <div className="flex justify-between gap-4">
                      <p className="font-semibold text-[#0F172A]">
                        {proj.name}
                        {proj.role ? ` (${proj.role})` : ''}
                      </p>
                      <span className="font-sans text-[11px] text-[#64748B] tabular-nums shrink-0">
                        {formatDateRange(proj.startDate, proj.endDate)}
                      </span>
                    </div>
                    {proj.description && <p className="text-[#334155] mt-0.5">{proj.description}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.skills.length > 0 && (
            <section>
              <h2 className="font-sans text-[11px] font-semibold tracking-[0.08em] text-[#0F172A] border-b border-[#E2E8F0] pb-1 mb-2">
                Methods & Technical Skills
              </h2>
              <div className="space-y-1">
                {data.skills.map((group) => (
                  <p key={group.id} className="text-[#334155]">
                    {group.category && <span className="font-semibold text-[#0F172A]">{group.category}: </span>}
                    {group.items.join(', ')}
                  </p>
                ))}
              </div>
            </section>
          )}

          {(data.certifications.length > 0 || data.languages.length > 0) && (
            <section className="grid grid-cols-2 gap-6">
              {data.certifications.length > 0 && (
                <div>
                  <h2 className="font-sans text-[11px] font-semibold tracking-[0.08em] text-[#0F172A] border-b border-[#E2E8F0] pb-1 mb-2">
                    Grants & Certifications
                  </h2>
                  <ul className="space-y-1 text-[11.5px] text-[#334155]">
                    {data.certifications.map((c) => (
                      <li key={c.id}>
                        {c.name}
                        {c.date ? ` (${c.date})` : ''}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {data.languages.length > 0 && (
                <div>
                  <h2 className="font-sans text-[11px] font-semibold tracking-[0.08em] text-[#0F172A] border-b border-[#E2E8F0] pb-1 mb-2">
                    Languages
                  </h2>
                  <ul className="space-y-1 text-[11.5px] text-[#334155]">
                    {data.languages.map((l) => (
                      <li key={l.id}>
                        {l.language} — {l.proficiency}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {data.references.length > 0 && (
            <section>
              <h2 className="font-sans text-[11px] font-semibold tracking-[0.08em] text-[#0F172A] border-b border-[#E2E8F0] pb-1 mb-2">
                Academic References
              </h2>
              <div className="grid grid-cols-2 gap-4 text-[11.5px]">
                {data.references.map((r) => (
                  <div key={r.id}>
                    <p className="font-semibold text-[#0F172A]">{r.name}</p>
                    <p className="text-[#475569]">{[r.title, r.company].filter(Boolean).join(', ')}</p>
                    <p className="text-[#64748B] font-sans text-[10.5px]">
                      {[r.email, r.phone].filter(Boolean).join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    );
  }

  if (templateId === 'minimal-grid') {
    return (
      <div
        id={id}
        className="w-[794px] min-h-[1123px] bg-white text-[#0F172A] px-12 py-11 font-sans text-[12px] leading-[1.55]"
      >
        <header className="grid grid-cols-[160px_1fr] gap-8 border-b border-[#E2E8F0] pb-6 mb-7">
          <div className="text-[11px] text-[#64748B] space-y-1 pt-1">
            {contacts.map((c, idx) => (
              <p key={idx} className="break-words">
                {c}
              </p>
            ))}
          </div>
          <div>
            <h1 className="font-display text-[28px] font-semibold tracking-tight text-[#0F172A] leading-none">
              {fullName}
            </h1>
            <p className="mt-2 text-[14px] font-medium" style={{ color: accentColor }}>
              {jobTitle}
            </p>
            {data.summary.trim() && (
              <p className="mt-3 text-[12px] text-[#475569] leading-[1.6]">{data.summary}</p>
            )}
          </div>
        </header>

        <div className="space-y-6">
          {data.experience.length > 0 && (
            <section className="space-y-4">
              <div className="grid grid-cols-[160px_1fr] gap-8">
                <h2 className="text-[11px] font-semibold tracking-[0.06em] text-[#64748B]">
                  Experience
                </h2>
                <div className="border-t border-[#E2E8F0] pt-1" />
              </div>
              {data.experience.map((exp) => (
                <div key={exp.id} className="grid grid-cols-[160px_1fr] gap-8">
                  <div className="text-[11px] text-[#64748B] tabular-nums">
                    <p>{formatDateRange(exp.startDate, exp.endDate, exp.current)}</p>
                    {exp.location && <p className="mt-0.5">{exp.location}</p>}
                  </div>
                  <div>
                    <h3 className="text-[13px] font-semibold text-[#0F172A]">
                      {exp.role || 'Role'} · <span className="font-normal text-[#475569]">{exp.company}</span>
                    </h3>
                    {exp.highlights.filter((h) => h.trim()).length > 0 && (
                      <ul className="mt-1.5 space-y-1 list-disc pl-4 text-[#334155]">
                        {exp.highlights
                          .filter((h) => h.trim())
                          .map((h, i) => (
                            <li key={i}>{h}</li>
                          ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </section>
          )}

          {data.education.length > 0 && (
            <section className="space-y-3">
              <div className="grid grid-cols-[160px_1fr] gap-8">
                <h2 className="text-[11px] font-semibold tracking-[0.06em] text-[#64748B]">
                  Education
                </h2>
                <div className="border-t border-[#E2E8F0] pt-1" />
              </div>
              {data.education.map((edu) => (
                <div key={edu.id} className="grid grid-cols-[160px_1fr] gap-8">
                  <div className="text-[11px] text-[#64748B] tabular-nums">
                    {formatDateRange(edu.startDate, edu.endDate)}
                  </div>
                  <div>
                    <p className="text-[12.5px] font-semibold text-[#0F172A]">
                      {[edu.degree, edu.field].filter(Boolean).join(' in ') || edu.institution}
                    </p>
                    <p className="text-[#475569]">
                      {[edu.institution, edu.location, edu.gpa ? `GPA ${edu.gpa}` : '']
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  </div>
                </div>
              ))}
            </section>
          )}

          {data.skills.length > 0 && (
            <section className="grid grid-cols-[160px_1fr] gap-8">
              <h2 className="text-[11px] font-semibold tracking-[0.06em] text-[#64748B]">
                Capabilities
              </h2>
              <div className="border-t border-[#E2E8F0] pt-3 space-y-1.5">
                {data.skills.map((group) => (
                  <p key={group.id} className="text-[#334155]">
                    {group.category && (
                      <span className="font-semibold text-[#0F172A]">{group.category}: </span>
                    )}
                    {group.items.join(', ')}
                  </p>
                ))}
              </div>
            </section>
          )}

          {data.projects.length > 0 && (
            <section className="space-y-3">
              <div className="grid grid-cols-[160px_1fr] gap-8">
                <h2 className="text-[11px] font-semibold tracking-[0.06em] text-[#64748B]">
                  Projects
                </h2>
                <div className="border-t border-[#E2E8F0] pt-1" />
              </div>
              {data.projects.map((proj) => (
                <div key={proj.id} className="grid grid-cols-[160px_1fr] gap-8">
                  <div className="text-[11px] text-[#64748B] tabular-nums">
                    {formatDateRange(proj.startDate, proj.endDate)}
                  </div>
                  <div>
                    <p className="font-semibold text-[#0F172A]">
                      {proj.name}
                      {proj.role ? ` — ${proj.role}` : ''}
                    </p>
                    {proj.description && <p className="text-[#334155] mt-0.5">{proj.description}</p>}
                  </div>
                </div>
              ))}
            </section>
          )}

          {(data.certifications.length > 0 || data.languages.length > 0 || data.references.length > 0) && (
            <section className="grid grid-cols-[160px_1fr] gap-8">
              <h2 className="text-[11px] font-semibold tracking-[0.06em] text-[#64748B]">
                Additional
              </h2>
              <div className="border-t border-[#E2E8F0] pt-3 space-y-2 text-[11.5px] text-[#334155]">
                {data.certifications.length > 0 && (
                  <p>
                    <span className="font-semibold text-[#0F172A]">Certifications: </span>
                    {data.certifications.map((c) => `${c.name}${c.date ? ` (${c.date})` : ''}`).join(', ')}
                  </p>
                )}
                {data.languages.length > 0 && (
                  <p>
                    <span className="font-semibold text-[#0F172A]">Languages: </span>
                    {data.languages.map((l) => `${l.language} (${l.proficiency})`).join(', ')}
                  </p>
                )}
                {data.references.length > 0 && (
                  <p>
                    <span className="font-semibold text-[#0F172A]">References: </span>
                    {data.references.map((r) => `${r.name}, ${r.company}`).join(' · ')}
                  </p>
                )}
              </div>
            </section>
          )}
        </div>
      </div>
    );
  }

  if (templateId === 'studio-folio') {
    return (
      <div
        id={id}
        className="w-[794px] min-h-[1123px] bg-white text-[#0F172A] font-sans text-[12px] leading-[1.55]"
      >
        <header className="px-11 py-9 bg-[#0F172A] text-white flex items-end justify-between gap-8">
          <div>
            <p className="text-[11px] font-medium tracking-[0.08em] text-[#94A3B8]">
              {jobTitle}
            </p>
            <h1 className="font-display text-[30px] font-semibold tracking-tight mt-1 leading-none">
              {fullName}
            </h1>
          </div>
          <div className="text-right text-[11px] text-[#CBD5E1] space-y-0.5">
            {contacts.map((c, idx) => (
              <p key={idx}>{c}</p>
            ))}
          </div>
        </header>

        <div className="px-11 py-8 space-y-6">
          {data.summary.trim() && (
            <section className="pb-5 border-b border-[#E2E8F0]">
              <p className="text-[13px] text-[#334155] leading-[1.65] max-w-[660px]">{data.summary}</p>
            </section>
          )}

          <div className="grid grid-cols-[1fr_230px] gap-9">
            <div className="space-y-6">
              {data.experience.length > 0 && (
                <section>
                  <h2
                    className="text-[11px] font-semibold tracking-[0.08em] pb-2 mb-3 border-b border-[#E2E8F0]"
                    style={{ color: accentColor }}
                  >
                    Selected Experience
                  </h2>
                  <div className="space-y-4">
                    {data.experience.map((exp) => (
                      <div key={exp.id}>
                        <div className="flex justify-between items-baseline gap-2">
                          <h3 className="text-[13px] font-semibold text-[#0F172A]">{exp.role}</h3>
                          <span className="text-[10.5px] text-[#64748B] tabular-nums shrink-0">
                            {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                          </span>
                        </div>
                        <p className="text-[11.5px] font-medium text-[#475569]">
                          {[exp.company, exp.location].filter(Boolean).join(' · ')}
                        </p>
                        {exp.highlights.filter((h) => h.trim()).length > 0 && (
                          <ul className="mt-1.5 list-disc pl-4 space-y-1 text-[11.5px] text-[#334155]">
                            {exp.highlights
                              .filter((h) => h.trim())
                              .map((h, i) => (
                                <li key={i}>{h}</li>
                              ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {data.projects.length > 0 && (
                <section>
                  <h2
                    className="text-[11px] font-semibold tracking-[0.08em] pb-2 mb-3 border-b border-[#E2E8F0]"
                    style={{ color: accentColor }}
                  >
                    Featured Projects
                  </h2>
                  <div className="space-y-3">
                    {data.projects.map((proj) => (
                      <div key={proj.id}>
                        <div className="flex justify-between items-baseline gap-2">
                          <h3 className="text-[12.5px] font-semibold text-[#0F172A]">
                            {proj.name}
                          </h3>
                          <span className="text-[10.5px] text-[#64748B] tabular-nums shrink-0">
                            {formatDateRange(proj.startDate, proj.endDate)}
                          </span>
                        </div>
                        {proj.description && (
                          <p className="mt-0.5 text-[11.5px] text-[#334155]">{proj.description}</p>
                        )}
                        {proj.link && <p className="text-[10.5px] text-[#64748B] mt-0.5">{proj.link}</p>}
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            <div className="space-y-6">
              {data.skills.length > 0 && (
                <section>
                  <h2
                    className="text-[11px] font-semibold tracking-[0.08em] pb-2 mb-3 border-b border-[#E2E8F0]"
                    style={{ color: accentColor }}
                  >
                    Disciplines & Stack
                  </h2>
                  <div className="space-y-3">
                    {data.skills.map((group) => (
                      <div key={group.id}>
                        {group.category && (
                          <p className="text-[11px] font-semibold text-[#0F172A] mb-1">
                            {group.category}
                          </p>
                        )}
                        <p className="text-[11px] text-[#475569]">{group.items.join(', ')}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {data.education.length > 0 && (
                <section>
                  <h2
                    className="text-[11px] font-semibold tracking-[0.08em] pb-2 mb-3 border-b border-[#E2E8F0]"
                    style={{ color: accentColor }}
                  >
                    Education
                  </h2>
                  <div className="space-y-2.5 text-[11px]">
                    {data.education.map((edu) => (
                      <div key={edu.id}>
                        <p className="font-semibold text-[#0F172A]">{edu.institution}</p>
                        <p className="text-[#475569]">
                          {[edu.degree, edu.field].filter(Boolean).join(' in ')}
                        </p>
                        <p className="text-[#64748B] tabular-nums">
                          {formatDateRange(edu.startDate, edu.endDate)}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {data.languages.length > 0 && (
                <section>
                  <h2
                    className="text-[11px] font-semibold tracking-[0.08em] pb-2 mb-2.5 border-b border-[#E2E8F0]"
                    style={{ color: accentColor }}
                  >
                    Languages
                  </h2>
                  <ul className="space-y-1 text-[11px] text-[#475569]">
                    {data.languages.map((l) => (
                      <li key={l.id}>
                        <span className="font-medium text-[#0F172A]">{l.language}</span> · {l.proficiency}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {data.certifications.length > 0 && (
                <section>
                  <h2
                    className="text-[11px] font-semibold tracking-[0.08em] pb-2 mb-2.5 border-b border-[#E2E8F0]"
                    style={{ color: accentColor }}
                  >
                    Certifications
                  </h2>
                  <ul className="space-y-1.5 text-[11px] text-[#475569]">
                    {data.certifications.map((c) => (
                      <li key={c.id}>
                        <p className="font-medium text-[#0F172A]">{c.name}</p>
                        <p>{[c.issuer, c.date].filter(Boolean).join(' · ')}</p>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const isATS = templateId === 'ats-precision';

  return (
    <div
      id={id}
      className="w-[794px] min-h-[1123px] bg-white text-[#0F172A] font-sans text-[12px] leading-[1.55]"
    >
      {!isATS && <div className="h-[5px] w-full" style={{ backgroundColor: accentColor }} />}

      <div className="px-12 py-10 space-y-5">
        <header className={isATS ? 'border-b border-[#0F172A] pb-4' : 'border-b border-[#E2E8F0] pb-5'}>
          <div className="flex items-baseline justify-between gap-4">
            <h1 className="font-display text-[26px] font-semibold tracking-tight text-[#0F172A] leading-tight">
              {fullName}
            </h1>
            {!isATS && (
              <span className="text-[13px] font-medium shrink-0" style={{ color: accentColor }}>
                {jobTitle}
              </span>
            )}
          </div>
          {isATS && <p className="mt-0.5 text-[13.5px] font-medium text-[#334155]">{jobTitle}</p>}
          {contacts.length > 0 && (
            <p className="mt-2 text-[11px] text-[#475569]">{contacts.join('  ·  ')}</p>
          )}
        </header>

        {data.summary.trim() && (
          <section>
            <h2
              className="text-[11px] font-semibold tracking-[0.07em] pb-1 mb-2 border-b border-[#E2E8F0]"
              style={{ color: isATS ? '#0F172A' : accentColor }}
            >
              Professional Summary
            </h2>
            <p className="text-[#334155] leading-[1.6]">{data.summary}</p>
          </section>
        )}

        {data.experience.length > 0 && (
          <section>
            <h2
              className="text-[11px] font-semibold tracking-[0.07em] pb-1 mb-3 border-b border-[#E2E8F0]"
              style={{ color: isATS ? '#0F172A' : accentColor }}
            >
              Work Experience
            </h2>
            <div className="space-y-4">
              {data.experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-[13px] font-semibold text-[#0F172A]">
                      {exp.role || 'Position Title'}
                    </h3>
                    <span className="text-[11px] text-[#64748B] tabular-nums shrink-0">
                      {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                    </span>
                  </div>
                  <p className="text-[11.5px] font-medium text-[#475569]">
                    {[exp.company, exp.location].filter(Boolean).join(' · ')}
                  </p>
                  {exp.highlights.filter((h) => h.trim()).length > 0 && (
                    <ul className="mt-1.5 list-disc pl-4 space-y-1 text-[#334155]">
                      {exp.highlights
                        .filter((h) => h.trim())
                        .map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {data.education.length > 0 && (
          <section>
            <h2
              className="text-[11px] font-semibold tracking-[0.07em] pb-1 mb-2.5 border-b border-[#E2E8F0]"
              style={{ color: isATS ? '#0F172A' : accentColor }}
            >
              Education
            </h2>
            <div className="space-y-2.5">
              {data.education.map((edu) => (
                <div key={edu.id} className="flex items-baseline justify-between gap-3">
                  <div>
                    <p className="text-[12.5px] font-semibold text-[#0F172A]">
                      {[edu.degree, edu.field].filter(Boolean).join(' in ') || edu.institution}
                    </p>
                    <p className="text-[11.5px] text-[#475569]">
                      {[edu.institution, edu.location, edu.gpa ? `GPA ${edu.gpa}` : '']
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  </div>
                  <span className="text-[11px] text-[#64748B] tabular-nums shrink-0">
                    {formatDateRange(edu.startDate, edu.endDate)}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {data.skills.length > 0 && (
          <section>
            <h2
              className="text-[11px] font-semibold tracking-[0.07em] pb-1 mb-2 border-b border-[#E2E8F0]"
              style={{ color: isATS ? '#0F172A' : accentColor }}
            >
              Skills
            </h2>
            <div className="space-y-1.5">
              {data.skills.map((group) => (
                <p key={group.id} className="text-[#334155]">
                  {group.category && (
                    <span className="font-semibold text-[#0F172A]">{group.category}: </span>
                  )}
                  {group.items.join(', ')}
                </p>
              ))}
            </div>
          </section>
        )}

        {data.projects.length > 0 && (
          <section>
            <h2
              className="text-[11px] font-semibold tracking-[0.07em] pb-1 mb-2.5 border-b border-[#E2E8F0]"
              style={{ color: isATS ? '#0F172A' : accentColor }}
            >
              Projects
            </h2>
            <div className="space-y-2.5">
              {data.projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="font-semibold text-[#0F172A]">
                      {proj.name}
                      {proj.role ? ` — ${proj.role}` : ''}
                    </p>
                    <span className="text-[11px] text-[#64748B] tabular-nums shrink-0">
                      {formatDateRange(proj.startDate, proj.endDate)}
                    </span>
                  </div>
                  {proj.description && <p className="text-[#334155] mt-0.5">{proj.description}</p>}
                  {proj.link && <p className="text-[10.5px] text-[#64748B]">{proj.link}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {(data.certifications.length > 0 || data.languages.length > 0) && (
          <section className="grid grid-cols-2 gap-6">
            {data.certifications.length > 0 && (
              <div>
                <h2
                  className="text-[11px] font-semibold tracking-[0.07em] pb-1 mb-2 border-b border-[#E2E8F0]"
                  style={{ color: isATS ? '#0F172A' : accentColor }}
                >
                  Certifications
                </h2>
                <ul className="space-y-1 text-[11.5px] text-[#334155]">
                  {data.certifications.map((cert) => (
                    <li key={cert.id}>
                      <span className="font-medium text-[#0F172A]">{cert.name}</span>
                      {cert.issuer || cert.date
                        ? ` — ${[cert.issuer, cert.date].filter(Boolean).join(', ')}`
                        : ''}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {data.languages.length > 0 && (
              <div>
                <h2
                  className="text-[11px] font-semibold tracking-[0.07em] pb-1 mb-2 border-b border-[#E2E8F0]"
                  style={{ color: isATS ? '#0F172A' : accentColor }}
                >
                  Languages
                </h2>
                <ul className="space-y-1 text-[11.5px] text-[#334155]">
                  {data.languages.map((lang) => (
                    <li key={lang.id}>
                      <span className="font-medium text-[#0F172A]">{lang.language}</span> ·{' '}
                      {lang.proficiency}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}

        {data.references.length > 0 && (
          <section>
            <h2
              className="text-[11px] font-semibold tracking-[0.07em] pb-1 mb-2 border-b border-[#E2E8F0]"
              style={{ color: isATS ? '#0F172A' : accentColor }}
            >
              References
            </h2>
            <div className="grid grid-cols-2 gap-4 text-[11.5px]">
              {data.references.map((ref) => (
                <div key={ref.id}>
                  <p className="font-semibold text-[#0F172A]">{ref.name}</p>
                  <p className="text-[#475569]">
                    {[ref.title, ref.company].filter(Boolean).join(', ')}
                  </p>
                  <p className="text-[#64748B]">{[ref.email, ref.phone].filter(Boolean).join(' · ')}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
