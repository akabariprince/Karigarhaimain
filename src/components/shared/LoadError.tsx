import { RotateCw } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { Button } from '../ui/Button';

export function LoadError({ onRetry }: { onRetry: () => void }) {
  const { t } = useLanguage();
  return (
    <div
      role="alert"
      className="mt-9 flex flex-col items-center gap-5 rounded-3xl border border-line bg-panel px-5 py-12 text-center"
    >
      <p className="font-display text-xl font-semibold text-text">{t.ui.loadError}</p>
      <Button variant="ghost" onClick={onRetry}>
        <RotateCw className="h-4 w-4" />
        {t.ui.retry}
      </Button>
    </div>
  );
}
