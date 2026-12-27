import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Textarea } from './ui/textarea';

const EMAIL = 'callirgos.josue2015@gmail.com';

export function ContactDialog({ open, onOpenChange, isDark, t }: { open: boolean; onOpenChange: (open: boolean) => void; isDark: boolean; t: (key: string) => string }) {
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const outline = isDark ? 'dark:bg-transparent dark:border-[#5f6368] text-white dark:hover:bg-[#3c4043] hover:text-white' : '';

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* sin permiso de portapapeles: el correo sigue a la vista y se puede seleccionar */ }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={isDark ? 'bg-[#303134] text-white border-[#5f6368]' : ''}>
        <DialogHeader>
          <DialogTitle>{t('contactTitle')}</DialogTitle>
          <DialogDescription className={isDark ? 'text-[#bdc1c6]' : 'text-gray-600'}>{t('sendHint')}</DialogDescription>
        </DialogHeader>
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="select-all break-all">{EMAIL}</span>
          <Button type="button" variant="outline" size="sm" className={outline} onClick={copy}>
            {copied ? <Check /> : <Copy />}
            <span aria-live="polite">{copied ? t('copied') : t('copyEmail')}</span>
          </Button>
        </div>
        <Textarea
          aria-label={t('contactPlaceholder')}
          placeholder={t('contactPlaceholder')}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`min-h-[150px] ${isDark ? 'bg-[#202124] border-[#5f6368] text-white' : ''}`}
        />
        <DialogFooter>
          <Button variant="outline" className={outline} onClick={() => onOpenChange(false)}>{t('cancel')}</Button>
          <Button asChild className={isDark ? 'bg-[#8ab4f8] text-black hover:bg-[#aecbfa]' : 'bg-[#1a73e8] hover:bg-[#1765cc]'}>
            <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(t('contactSubject'))}&body=${encodeURIComponent(message)}`}>{t('send')}</a>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
