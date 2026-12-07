'use client';
import { useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { Eye, EyeOff } from 'lucide-react';

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string; icon: ReactNode; hint?: string; toggle?: boolean };

export default function Field({ label, icon, hint, toggle, id, type = 'text', ...rest }: Props) {
  const [show, setShow] = useState(false);
  const t = toggle ? (show ? 'text' : 'password') : type;
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      <div className="relative">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-pink-soft">{icon}</span>
        <input id={id} type={t} className={`input pl-12 ${toggle ? 'pr-12' : ''}`} {...rest} />
        {toggle && (
          <button type="button" onClick={() => setShow((v) => !v)} aria-label={show ? 'Ocultar senha' : 'Mostrar senha'} className="absolute right-1.5 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full text-ink/60 hover:text-pink">
            {show ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>
      {hint && <p className="mt-1.5 text-xs text-ink/55">{hint}</p>}
    </div>
  );
}
