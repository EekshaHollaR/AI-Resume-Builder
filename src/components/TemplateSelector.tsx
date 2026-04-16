import { TemplateType } from '@/types/resume';
import { cn } from '@/lib/utils';

interface TemplateSelectorProps {
  selected: TemplateType;
  onChange: (t: TemplateType) => void;
}

const templates: { value: TemplateType; label: string; desc: string }[] = [
  { value: 'classic', label: 'Classic', desc: 'Traditional & conservative' },
  { value: 'modern', label: 'Modern', desc: 'Clean with accent colors' },
  { value: 'minimal', label: 'Minimal', desc: 'Maximum whitespace' },
];

export function TemplateSelector({ selected, onChange }: TemplateSelectorProps) {
  return (
    <div className="flex gap-2">
      {templates.map((t) => (
        <button
          key={t.value}
          onClick={() => onChange(t.value)}
          className={cn(
            'flex-1 rounded-lg border-2 p-3 text-left transition-all',
            selected === t.value
              ? 'border-primary bg-primary/5'
              : 'border-border hover:border-primary/40'
          )}
        >
          <div className="text-sm font-semibold text-foreground">{t.label}</div>
          <div className="text-xs text-muted-foreground">{t.desc}</div>
        </button>
      ))}
    </div>
  );
}
