import { useState, useEffect } from 'react';
import { ResumeData, TemplateType, defaultResumeData } from '@/types/resume';
import { ResumeForm } from '@/components/ResumeForm';
import { ResumePreview } from '@/components/ResumePreview';
import { TemplateSelector } from '@/components/TemplateSelector';
import { ThemeToggle } from '@/components/ThemeToggle';
import { AuthModal } from '@/components/AuthModal';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/hooks/useTheme';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { Sparkles, Wand2, LogIn, LogOut, FileText } from 'lucide-react';
import type { User } from '@supabase/supabase-js';

export default function Index() {
  const { isDark, toggle } = useTheme();
  const [data, setData] = useState<ResumeData>(defaultResumeData);
  const [template, setTemplate] = useState<TemplateType>('modern');
  const [authOpen, setAuthOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [generating, setGenerating] = useState(false);
  const [improving, setImproving] = useState(false);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleGenerate = async () => {
    if (!data.fullName) {
      toast.error('Please enter at least your name');
      return;
    }
    setGenerating(true);
    try {
      const { data: fnData, error } = await supabase.functions.invoke('generate-resume', {
        body: { resumeData: data },
      });
      if (error) throw error;
      if (fnData?.resume) {
        setData((prev) => ({
          ...prev,
          summary: fnData.resume.summary || prev.summary,
          experience: fnData.resume.experience || prev.experience,
          skills: fnData.resume.skills || prev.skills,
        }));
        toast.success('Resume generated with AI!');
      }
    } catch (err: any) {
      toast.error(err.message || 'Failed to generate resume');
    } finally {
      setGenerating(false);
    }
  };

  const handleImprove = async () => {
    if (!data.summary && data.experience.length === 0) {
      toast.error('Generate a resume first or add some content');
      return;
    }
    setImproving(true);
    try {
      const { data: fnData, error } = await supabase.functions.invoke('improve-resume', {
        body: { resumeData: data },
      });
      if (error) throw error;
      if (fnData?.resume) {
        setData((prev) => ({
          ...prev,
          summary: fnData.resume.summary || prev.summary,
          experience: fnData.resume.experience || prev.experience,
        }));
        toast.success('Resume improved!');
      }
    } catch (err: any) {
      toast.error(err.message || 'Failed to improve resume');
    } finally {
      setImproving(false);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    toast.success('Signed out');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border gradient-bg text-primary-foreground backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <FileText className="h-6 w-6 text-primary" />
            <h1 className="text-lg font-bold">AI Resume Builder</h1>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle isDark={isDark} toggle={toggle} />
            {user ? (
              <Button variant="ghost" size="sm" onClick={handleSignOut} className="gap-1.5">
                <LogOut className="h-4 w-4" /> Sign Out
              </Button>
            ) : (
              <Button variant="ghost" size="sm" onClick={() => setAuthOpen(true)} className="gap-1.5">
                <LogIn className="h-4 w-4" /> Sign In
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Form */}
          <div className="space-y-5">
            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-foreground">Choose Template</h2>
              <TemplateSelector selected={template} onChange={setTemplate} />
            </div>

            <ResumeForm data={data} onChange={setData} />

            <div className="flex gap-3">
              <Button onClick={handleGenerate} disabled={generating} className="flex-1 gap-2">
                <Sparkles className="h-4 w-4" />
                {generating ? 'Generating...' : 'Generate Resume'}
              </Button>
              <Button onClick={handleImprove} disabled={improving} variant="secondary" className="flex-1 gap-2">
                <Wand2 className="h-4 w-4" />
                {improving ? 'Improving...' : 'Improve Resume'}
              </Button>
            </div>
          </div>

          {/* Right: Preview */}
          <div className="lg:sticky lg:top-20 lg:self-start">
            <ResumePreview data={data} template={template} />
          </div>
        </div>
      </main>

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} onAuth={() => {}} />
    </div>
  );
}
