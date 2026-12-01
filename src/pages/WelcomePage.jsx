import { ChevronRight, Lock, ShieldCheck, ShoppingBag, Sprout } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AppShell from '../components/AppShell';
import MotionPage from '../components/MotionPage';
import { useLanguage } from '../context/LanguageContext';

export default function WelcomePage() {
  const { language, t } = useLanguage();
  const navigate = useNavigate();

  return (
    <AppShell>
      <MotionPage className="p-4 flex-1 flex flex-col justify-center">
        <div className="rounded-3xl bg-white shadow-xl border border-slate-200 overflow-hidden">
          {/* App Welcome Banner */}
          <div className="bg-gradient-to-br from-forest via-emerald-800 to-emerald-950 text-white px-5 pt-6 pb-7 relative overflow-hidden">
            <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-leaf/20 blur-xl" />
            <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-200 relative z-10">
              {t('startupBadge', 'Direct Farm Marketplace')}
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight mt-1 relative z-10">
              {t('startupTitle', 'Welcome to Namma Vivasayi')}
            </h1>
            <p className="text-xs text-emerald-100 mt-1.5 leading-relaxed relative z-10">
              {t('startupSubtitle', 'Select how you want to enter the app')}
            </p>
          </div>

          {/* Role Selection Cards */}
          <div className="p-4 bg-slate-50 space-y-3">
            {/* Farmer */}
            <button
              type="button"
              onClick={() => navigate('/auth/farmer')}
              className="w-full group rounded-2xl bg-white border border-slate-200 hover:border-forest p-4 flex items-center gap-3.5 text-left shadow-sm transition active:scale-[0.98]"
            >
              <div className="h-12 w-12 rounded-2xl bg-emerald-100 text-forest flex items-center justify-center shrink-0 group-hover:bg-forest group-hover:text-white transition">
                <Sprout className="h-6 w-6" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-base font-extrabold text-ink">{t('roleFarmer', 'Farmer')}</span>
                  <span className="text-xs font-semibold text-forest">
                    {language === 'en' ? 'விவசாயி' : 'Farmer'}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                  {t('roleFarmerSub')}
                </p>
              </div>
              <ChevronRight className="h-5 w-5 text-slate-400 group-hover:text-forest shrink-0" />
            </button>

            {/* Customer */}
            <button
              type="button"
              onClick={() => navigate('/auth/customer')}
              className="w-full group rounded-2xl bg-white border border-slate-200 hover:border-harvest p-4 flex items-center gap-3.5 text-left shadow-sm transition active:scale-[0.98]"
            >
              <div className="h-12 w-12 rounded-2xl bg-amber-100 text-harvest flex items-center justify-center shrink-0 group-hover:bg-harvest group-hover:text-white transition">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-base font-extrabold text-ink">{t('roleCustomer', 'Customer')}</span>
                  <span className="text-xs font-semibold text-harvest">
                    {language === 'en' ? 'வாடிக்கையாளர்' : 'Customer'}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                  {t('roleCustomerSub')}
                </p>
              </div>
              <ChevronRight className="h-5 w-5 text-slate-400 group-hover:text-harvest shrink-0" />
            </button>

            {/* Admin */}
            <button
              type="button"
              onClick={() => navigate('/admin')}
              className="w-full group rounded-2xl bg-white border border-slate-200 hover:border-slate-800 p-4 flex items-center gap-3.5 text-left shadow-sm transition active:scale-[0.98]"
            >
              <div className="h-12 w-12 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 group-hover:bg-slate-900 group-hover:text-white transition">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-base font-extrabold text-ink">{t('roleAdmin', 'Admin')}</span>
                  <span className="text-xs font-semibold text-slate-600">
                    {language === 'en' ? 'அட்மின்' : 'Admin'}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                  {t('roleAdminSub')}
                </p>
              </div>
              <Lock className="h-4 w-4 text-slate-400 group-hover:text-slate-900 shrink-0" />
            </button>
          </div>
        </div>
      </MotionPage>
    </AppShell>
  );
}
