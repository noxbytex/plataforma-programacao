export default function PasswordStrength({ password }: { password: string }) {
  if (!password) return null;
  const ok = password.length >= 8 && /[A-Za-z]/.test(password) && /\d/.test(password);
  const strong = ok && (password.length >= 12 || /[^A-Za-z0-9]/.test(password) || (/[a-z]/.test(password) && /[A-Z]/.test(password)));
  const level = !ok ? 1 : strong ? 3 : 2;
  const label = ['', 'Fraca: use 8+ caracteres com letras e números', 'Boa', 'Forte'][level];
  const color = ['', 'bg-red-400', 'bg-amber-300', 'bg-emerald-400'][level];
  return (
    <div className="mt-2" aria-live="polite">
      <div className="flex gap-1.5">
        {[1, 2, 3].map((n) => <span key={n} className={`h-1.5 flex-1 rounded-full ${n <= level ? color : 'bg-white/10'}`} />)}
      </div>
      <p className="mt-1 text-xs text-ink/60">{label}</p>
    </div>
  );
}
