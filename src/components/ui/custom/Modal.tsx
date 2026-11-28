import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { Button } from './Button';
export function Modal({ title, onClose, children, side = false }: { title: string; onClose: () => void; children: ReactNode; side?: boolean }) {
 useEffect(() => { const handler = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); }; document.addEventListener('keydown', handler); const previous = document.body.style.overflow; document.body.style.overflow = 'hidden'; return () => { document.removeEventListener('keydown', handler); document.body.style.overflow = previous; }; }, [onClose]);
 return <div className={`overlay ${side ? 'overlay-side' : ''}`} onClick={onClose}><section role="dialog" aria-modal="true" aria-label={title} className={side ? 'drawer' : 'modal'} onClick={event => event.stopPropagation()}><header><h2>{title}</h2><Button variant="ghost" aria-label="Fechar" onClick={onClose}><X size={20} /></Button></header>{children}</section></div>;
}
