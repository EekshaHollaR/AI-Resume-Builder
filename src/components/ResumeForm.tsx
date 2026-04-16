import { ResumeData, Education, WorkExperience, Project } from '@/types/resume';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { SkillInput } from './SkillInput';
import { Plus, Trash2, User, Briefcase, GraduationCap, FolderOpen } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';


function generateId() {
  return Math.random().toString(36).substring(2, 11);
}

interface ResumeFormProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

export function ResumeForm({ data, onChange }: ResumeFormProps) {
  const update = <K extends keyof ResumeData>(key: K, value: ResumeData[K]) => {
    onChange({ ...data, [key]: value });
  };

  const addEducation = () => {
    update('education', [
      ...data.education,
      { id: generateId(), school: '', degree: '', field: '', startDate: '', endDate: '', description: '' },
    ]);
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    update(
      'education',
      data.education.map((e) => (e.id === id ? { ...e, [field]: value } : e))
    );
  };

  const removeEducation = (id: string) => {
    update('education', data.education.filter((e) => e.id !== id));
  };

  const addExperience = () => {
    update('experience', [
      ...data.experience,
      { id: generateId(), company: '', position: '', startDate: '', endDate: '', description: '' },
    ]);
  };

  const updateExperience = (id: string, field: keyof WorkExperience, value: string) => {
    update(
      'experience',
      data.experience.map((e) => (e.id === id ? { ...e, [field]: value } : e))
    );
  };

  const removeExperience = (id: string) => {
    update('experience', data.experience.filter((e) => e.id !== id));
  };

  const addProject = () => {
    update('projects', [
      ...data.projects,
      { id: generateId(), name: '', description: '', technologies: '', link: '' },
    ]);
  };

  const updateProject = (id: string, field: keyof Project, value: string) => {
    update(
      'projects',
      data.projects.map((p) => (p.id === id ? { ...p, [field]: value } : p))
    );
  };

  const removeProject = (id: string) => {
    update('projects', data.projects.filter((p) => p.id !== id));
  };

  return (
    <Tabs defaultValue="personal" className="w-full">
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="personal" className="gap-1 text-xs">
          <User className="h-3.5 w-3.5" /> Personal
        </TabsTrigger>
        <TabsTrigger value="experience" className="gap-1 text-xs">
          <Briefcase className="h-3.5 w-3.5" /> Experience
        </TabsTrigger>
        <TabsTrigger value="education" className="gap-1 text-xs">
          <GraduationCap className="h-3.5 w-3.5" /> Education
        </TabsTrigger>
        <TabsTrigger value="projects" className="gap-1 text-xs">
          <FolderOpen className="h-3.5 w-3.5" /> Projects
        </TabsTrigger>
      </TabsList>

      <TabsContent value="personal" className="space-y-4 pt-4">
        <div className="space-y-2">
          <Label>Full Name</Label>
          <Input placeholder="John Doe" value={data.fullName} onChange={(e) => update('fullName', e.target.value)} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label>Email</Label>
            <Input placeholder="john@example.com" value={data.email} onChange={(e) => update('email', e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Phone</Label>
            <Input placeholder="+1 234 567 890" value={data.phone} onChange={(e) => update('phone', e.target.value)} />
          </div>
        </div>
        <div className="space-y-2">
          <Label>Skills</Label>
          <SkillInput skills={data.skills} onChange={(s) => update('skills', s)} />
        </div>
        <div className="space-y-2">
          <Label>Professional Summary</Label>
          <Textarea
            placeholder="A brief professional summary..."
            value={data.summary}
            onChange={(e) => update('summary', e.target.value)}
            rows={3}
          />
        </div>
      </TabsContent>

      <TabsContent value="experience" className="space-y-4 pt-4">
        {data.experience.map((exp) => (
          <div key={exp.id} className="rounded-lg border border-border p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-foreground">Work Experience</span>
              <Button variant="ghost" size="icon" onClick={() => removeExperience(exp.id)}>
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Input placeholder="Company" value={exp.company} onChange={(e) => updateExperience(exp.id, 'company', e.target.value)} />
              <Input placeholder="Position" value={exp.position} onChange={(e) => updateExperience(exp.id, 'position', e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Input placeholder="Start Date" value={exp.startDate} onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)} />
              <Input placeholder="End Date" value={exp.endDate} onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)} />
            </div>
            <Textarea placeholder="Description of responsibilities..." value={exp.description} onChange={(e) => updateExperience(exp.id, 'description', e.target.value)} rows={3} />
          </div>
        ))}
        <Button variant="outline" onClick={addExperience} className="w-full gap-2">
          <Plus className="h-4 w-4" /> Add Experience
        </Button>
      </TabsContent>

      <TabsContent value="education" className="space-y-4 pt-4">
        {data.education.map((edu) => (
          <div key={edu.id} className="rounded-lg border border-border p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-foreground">Education</span>
              <Button variant="ghost" size="icon" onClick={() => removeEducation(edu.id)}>
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </div>
            <Input placeholder="School / University" value={edu.school} onChange={(e) => updateEducation(edu.id, 'school', e.target.value)} />
            <div className="grid grid-cols-2 gap-3">
              <Input placeholder="Degree" value={edu.degree} onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)} />
              <Input placeholder="Field of Study" value={edu.field} onChange={(e) => updateEducation(edu.id, 'field', e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Input placeholder="Start Date" value={edu.startDate} onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)} />
              <Input placeholder="End Date" value={edu.endDate} onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)} />
            </div>
            <Textarea placeholder="Description..." value={edu.description} onChange={(e) => updateEducation(edu.id, 'description', e.target.value)} rows={2} />
          </div>
        ))}
        <Button variant="outline" onClick={addEducation} className="w-full gap-2">
          <Plus className="h-4 w-4" /> Add Education
        </Button>
      </TabsContent>

      <TabsContent value="projects" className="space-y-4 pt-4">
        {data.projects.map((proj) => (
          <div key={proj.id} className="rounded-lg border border-border p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-foreground">Project</span>
              <Button variant="ghost" size="icon" onClick={() => removeProject(proj.id)}>
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Input placeholder="Project Name" value={proj.name} onChange={(e) => updateProject(proj.id, 'name', e.target.value)} />
              <Input placeholder="Link (optional)" value={proj.link} onChange={(e) => updateProject(proj.id, 'link', e.target.value)} />
            </div>
            <Input placeholder="Technologies used" value={proj.technologies} onChange={(e) => updateProject(proj.id, 'technologies', e.target.value)} />
            <Textarea placeholder="Description..." value={proj.description} onChange={(e) => updateProject(proj.id, 'description', e.target.value)} rows={2} />
          </div>
        ))}
        <Button variant="outline" onClick={addProject} className="w-full gap-2">
          <Plus className="h-4 w-4" /> Add Project
        </Button>
      </TabsContent>
    </Tabs>
  );
}
