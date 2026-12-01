import { useState } from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { Navigate, useNavigate } from 'react-router-dom';
import AppShell from '../../components/AppShell';
import MotionPage from '../../components/MotionPage';
import { useAppState } from '../../context/AppStateContext';
import { useLanguage } from '../../context/LanguageContext';

export default function AdminLoginPage() {
  const { t } = useLanguage();
  const { adminUnlocked, unlockAdmin } = useAppState();
  const navigate = useNavigate();

  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');

  if (adminUnlocked) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    const cleaned = passcode.replace(/\D/g, '').slice(0, 6);
    if (cleaned.length !== 6) {
      setError(t('enterSixDigits'));
      return;
    }
    const ok = unlockAdmin(cleaned);
    if (!ok) {
      setError(t('incorrectAdminPasscode'));
      return;
    }
    navigate('/admin/dashboard', { replace: true });
  };

  return (
    <AppShell>
      <MotionPage className="p-4 flex-1 flex flex-col justify-center">
        <div className="rounded-3xl bg-white border border-slate-200 shadow-xl overflow-hidden">
          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 text-white p-5">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-300 hover:text-white mb-3"
            >
              <ArrowLeft className="h-4 w-4" />
              {t('back')}
            </button>
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                <ShieldCheck className="h-6 w-6 text-gold" />
              </div>
              <div>
                <h1 className="text-lg font-extrabold">{t('adminPasscodeTitle')}</h1>
                <p className="text-xs text-slate-300 mt-0.5">{t('adminPasscodeSubtitle')}</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-5 space-y-4 bg-slate-50">
            <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-2.5">
              <label className="block">
                <span className="text-xs font-bold text-slate-600 uppercase tracking-wide">
                  {t('adminPasscodePlaceholder', 'Enter 6-digit passcode')}
                </span>
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={6}
                  autoFocus
                  value={passcode}
                  onChange={(e) => {
                    setPasscode(e.target.value.replace(/\D/g, '').slice(0, 6));
                    setError('');
                  }}
                  placeholder="••••••"
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center font-mono text-2xl font-extrabold tracking-[0.45em] text-ink outline-none focus:border-forest focus:bg-white focus:ring-2 focus:ring-forest/20"
                />
              </label>
              {error && (
                <p className="text-xs font-semibold text-rose-600 text-center">{error}</p>
              )}
            </div>

            <button type="submit" className="w-full btn-primary py-3.5 rounded-2xl text-sm font-bold shadow-md">
              <ShieldCheck className="h-4 w-4" />
              {t('unlockAdmin')}
            </button>
          </form>
        </div>
      </MotionPage>
    </AppShell>
  );
}
