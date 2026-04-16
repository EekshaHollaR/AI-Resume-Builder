import { ResumeData } from '@/types/resume';

export function ClassicTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="font-serif text-foreground space-y-5">
      {/* Header */}
      <div className="text-center border-b-2 border-foreground pb-4">
        <h1 className="text-2xl font-bold tracking-wide uppercase">{data.fullName || 'Your Name'}</h1>
        <div className="flex justify-center gap-4 text-xs text-muted-foreground mt-1">
          {data.email && <span>{data.email}</span>}
          {data.phone && <span>{data.phone}</span>}
        </div>
      </div>

      {/* Summary */}
      {data.summary && (
        <section>
          <h2 className="text-sm font-bold uppercase border-b border-border pb-1 mb-2">Professional Summary</h2>
          <p className="text-xs leading-relaxed">{data.summary}</p>
        </section>
      )}

      {/* Skills */}
      {data.skills.length > 0 && (
        <section>
          <h2 className="text-sm font-bold uppercase border-b border-border pb-1 mb-2">Skills</h2>
          <p className="text-xs">{data.skills.join(' • ')}</p>
        </section>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <section>
          <h2 className="text-sm font-bold uppercase border-b border-border pb-1 mb-2">Work Experience</h2>
          {data.experience.map((exp) => (
            <div key={exp.id} className="mb-3">
              <div className="flex justify-between items-baseline">
                <span className="text-xs font-bold">{exp.position}</span>
                <span className="text-[10px] text-muted-foreground">{exp.startDate} – {exp.endDate}</span>
              </div>
              <div className="text-xs italic text-muted-foreground">{exp.company}</div>
              {exp.description && <p className="text-xs mt-1 leading-relaxed">{exp.description}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <section>
          <h2 className="text-sm font-bold uppercase border-b border-border pb-1 mb-2">Education</h2>
          {data.education.map((edu) => (
            <div key={edu.id} className="mb-3">
              <div className="flex justify-between items-baseline">
                <span className="text-xs font-bold">{edu.degree} in {edu.field}</span>
                <span className="text-[10px] text-muted-foreground">{edu.startDate} – {edu.endDate}</span>
              </div>
              <div className="text-xs italic text-muted-foreground">{edu.school}</div>
              {edu.description && <p className="text-xs mt-1">{edu.description}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <section>
          <h2 className="text-sm font-bold uppercase border-b border-border pb-1 mb-2">Projects</h2>
          {data.projects.map((proj) => (
            <div key={proj.id} className="mb-3">
              <span className="text-xs font-bold">{proj.name}</span>
              {proj.technologies && <span className="text-[10px] text-muted-foreground ml-2">({proj.technologies})</span>}
              {proj.description && <p className="text-xs mt-1">{proj.description}</p>}
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
