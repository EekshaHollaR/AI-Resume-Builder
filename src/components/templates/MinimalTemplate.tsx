import { ResumeData } from '@/types/resume';

export function MinimalTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="font-sans text-foreground space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-light tracking-tight">{data.fullName || 'Your Name'}</h1>
        <div className="flex gap-3 text-xs text-muted-foreground">
          {data.email && <span>{data.email}</span>}
          {data.phone && <span>{data.phone}</span>}
        </div>
      </div>

      {data.summary && (
        <p className="text-xs leading-relaxed text-muted-foreground">{data.summary}</p>
      )}

      <hr className="border-border" />

      {data.skills.length > 0 && (
        <section>
          <h2 className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-2">Skills</h2>
          <p className="text-xs">{data.skills.join(', ')}</p>
        </section>
      )}

      {data.experience.length > 0 && (
        <section>
          <h2 className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-3">Experience</h2>
          {data.experience.map((exp) => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between">
                <span className="text-xs font-medium">{exp.position} — {exp.company}</span>
                <span className="text-[10px] text-muted-foreground">{exp.startDate} – {exp.endDate}</span>
              </div>
              {exp.description && <p className="text-xs mt-1 leading-relaxed text-muted-foreground">{exp.description}</p>}
            </div>
          ))}
        </section>
      )}

      {data.education.length > 0 && (
        <section>
          <h2 className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-3">Education</h2>
          {data.education.map((edu) => (
            <div key={edu.id} className="mb-3">
              <div className="flex justify-between">
                <span className="text-xs font-medium">{edu.degree} in {edu.field}</span>
                <span className="text-[10px] text-muted-foreground">{edu.startDate} – {edu.endDate}</span>
              </div>
              <div className="text-xs text-muted-foreground">{edu.school}</div>
            </div>
          ))}
        </section>
      )}

      {data.projects.length > 0 && (
        <section>
          <h2 className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-3">Projects</h2>
          {data.projects.map((proj) => (
            <div key={proj.id} className="mb-3">
              <span className="text-xs font-medium">{proj.name}</span>
              {proj.technologies && <span className="text-[10px] text-muted-foreground"> — {proj.technologies}</span>}
              {proj.description && <p className="text-xs mt-1 text-muted-foreground">{proj.description}</p>}
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
