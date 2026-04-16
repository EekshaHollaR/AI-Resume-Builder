import { ResumeData } from '@/types/resume';

export function ModernTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="font-sans text-foreground">
      {/* Header */}
      <div className="bg-primary text-primary-foreground rounded-lg p-5 mb-5">
        <h1 className="text-2xl font-bold">{data.fullName || 'Your Name'}</h1>
        <div className="flex gap-4 text-xs mt-1 opacity-90">
          {data.email && <span>{data.email}</span>}
          {data.phone && <span>{data.phone}</span>}
        </div>
        {data.summary && <p className="text-xs mt-3 leading-relaxed opacity-85">{data.summary}</p>}
      </div>

      <div className="grid grid-cols-3 gap-5">
        {/* Sidebar */}
        <div className="col-span-1 space-y-4">
          {data.skills.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase text-primary mb-2 tracking-wider">Skills</h2>
              <div className="flex flex-wrap gap-1">
                {data.skills.map((skill) => (
                  <span key={skill} className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full">{skill}</span>
                ))}
              </div>
            </section>
          )}

          {data.education.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase text-primary mb-2 tracking-wider">Education</h2>
              {data.education.map((edu) => (
                <div key={edu.id} className="mb-2">
                  <div className="text-xs font-semibold">{edu.degree}</div>
                  <div className="text-[10px] text-muted-foreground">{edu.school}</div>
                  <div className="text-[10px] text-muted-foreground">{edu.startDate} – {edu.endDate}</div>
                </div>
              ))}
            </section>
          )}
        </div>

        {/* Main Content */}
        <div className="col-span-2 space-y-4">
          {data.experience.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase text-primary mb-2 tracking-wider">Experience</h2>
              {data.experience.map((exp) => (
                <div key={exp.id} className="mb-3 border-l-2 border-primary/30 pl-3">
                  <div className="text-xs font-bold">{exp.position}</div>
                  <div className="text-[10px] text-muted-foreground">{exp.company} | {exp.startDate} – {exp.endDate}</div>
                  {exp.description && <p className="text-xs mt-1 leading-relaxed">{exp.description}</p>}
                </div>
              ))}
            </section>
          )}

          {data.projects.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase text-primary mb-2 tracking-wider">Projects</h2>
              {data.projects.map((proj) => (
                <div key={proj.id} className="mb-3 border-l-2 border-primary/30 pl-3">
                  <div className="text-xs font-bold">{proj.name}</div>
                  {proj.technologies && <div className="text-[10px] text-muted-foreground">{proj.technologies}</div>}
                  {proj.description && <p className="text-xs mt-1">{proj.description}</p>}
                </div>
              ))}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
