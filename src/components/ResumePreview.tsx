import { useRef } from 'react';
import { ResumeData, TemplateType } from '@/types/resume';
import { ClassicTemplate } from './templates/ClassicTemplate';
import { ModernTemplate } from './templates/ModernTemplate';
import { MinimalTemplate } from './templates/MinimalTemplate';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';

interface ResumePreviewProps {
  data: ResumeData;
  template: TemplateType;
}

export function ResumePreview({ data, template }: ResumePreviewProps) {
  const previewRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (!previewRef.current) return;
    const html2pdf = (await import('html2pdf.js')).default;
    html2pdf()
      .set({
        margin: 0,
        filename: `${data.fullName || 'resume'}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' },
      })
      .from(previewRef.current)
      .save();
  };

  const TemplateComponent = {
    classic: ClassicTemplate,
    modern: ModernTemplate,
    minimal: MinimalTemplate,
  }[template];

  return (
    <div className="space-y-3">
      <div className="flex justify-end">
        <Button onClick={handleDownload} size="sm" className="gap-2">
          <Download className="h-4 w-4" /> Download PDF
        </Button>
      </div>
      <div
        ref={previewRef}
        className="bg-white text-black rounded-lg shadow-lg p-8 min-h-[600px]"
        style={{ aspectRatio: '8.5/11' }}
      >
        <TemplateComponent data={data} />
      </div>
    </div>
  );
}
