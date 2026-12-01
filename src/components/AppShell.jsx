import { AnimatePresence, motion } from 'framer-motion';
import { LogOut, Sparkles, X } from 'lucide-react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAppState } from '../context/AppStateContext';
import { useLanguage } from '../context/LanguageContext';

export default function AppShell({
  children,
  tabs = [],
  activeTab,
  onTabChange,
  showLogout = false,
  onLogout,
  roleBadge = null,
}) {
  const { language, toggleLanguage, t } = useLanguage();
  const { toast, dismissToast, logout } = useAppState();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogoutClick = () => {
    if (onLogout) {
      onLogout();
    } else {
      logout();
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-950/10 via-slate-200 to-slate-300/80">
      <div className="max-w-md mx-auto min-h-screen shadow-2xl border-x border-slate-200 bg-slate-50 relative flex flex-col">
        {/* Compact Sticky Top App Bar */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-3.5 py-2.5 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-2.5 min-w-0 text-left"
          >
            <div className="h-9 w-9 rounded-xl bg-forest text-white flex items-center justify-center shrink-0 shadow-sm">
              <svg viewBox="0 0 48 48" className="h-7 w-7" fill="none" aria-hidden="true">
                <path d="M22 37V22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M22 25C12 25 10 18 11 12c7 0 12 3 12 10" fill="#D97706" />
                <path d="M22 22c0-7 5-11 12-11 1 7-2 12-12 13" fill="#86EFAC" />
                <path d="M15 37h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="37" cy="12" r="9" fill="#F59E0B" stroke="white" strokeWidth="1.5" />
                <text x="37" y="15.3" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="800">#1</text>
              </svg>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-base font-extrabold tracking-tight text-forest truncate">
                  {t('brandName')}
                </span>
                {roleBadge && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-forest uppercase tracking-wide shrink-0">
                    {roleBadge}
                  </span>
                )}
              </div>
              <p className="text-[10px] font-medium text-slate-500 truncate leading-tight">
                {t('tagline')}
              </p>
            </div>
          </button>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={t('switchLanguage')}
              className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 p-0.5 text-[11px] font-bold transition active:scale-95"
            >
              <span
                className={`px-2 py-1 rounded-full transition ${
                  language === 'ta' ? 'bg-forest text-white shadow-sm' : 'text-slate-600'
                }`}
              >
                தமிழ்
              </span>
              <span
                className={`px-2 py-1 rounded-full transition ${
                  language === 'en' ? 'bg-forest text-white shadow-sm' : 'text-slate-600'
                }`}
              >
                EN
              </span>
            </button>

            {showLogout && (
              <button
                type="button"
                onClick={handleLogoutClick}
                title={t('logout')}
                aria-label={t('logout')}
                className="h-8 w-8 rounded-full border border-slate-200 bg-white text-slate-600 hover:text-rose-600 hover:border-rose-200 flex items-center justify-center transition active:scale-95"
              >
                <LogOut className="h-4 w-4" />
              </button>
            )}
          </div>
        </header>

        {/* Instant In-App Notification Toast (OTP & Status Alerts) */}
        <div className="pointer-events-none fixed top-14 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-3">
          <AnimatePresence>
            {toast && (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, y: -16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.96 }}
                transition={{ duration: 0.22 }}
                className={`pointer-events-auto rounded-2xl border p-3 shadow-xl backdrop-blur-md flex items-start gap-2.5 ${
                  toast.tone === 'error'
                    ? 'bg-rose-950/95 border-rose-700 text-white'
                    : toast.tone === 'otp'
                      ? 'bg-emerald-950/95 border-emerald-500/60 text-white'
                      : 'bg-slate-900/95 border-slate-700 text-white'
                }`}
              >
                <div className="mt-0.5 h-7 w-7 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                  <Sparkles className="h-4 w-4 text-gold" />
                </div>
                <div className="flex-1 min-w-0">
                  {toast.title && (
                    <p className="text-xs font-bold tracking-wide text-emerald-300">{toast.title}</p>
                  )}
                  <p className="text-xs font-medium text-white/95 leading-snug">{toast.message}</p>
                  {toast.otpCode && (
                    <div className="mt-2 flex items-center gap-2">
                      <span className="font-mono text-base font-extrabold tracking-[0.25em] bg-white/15 px-2.5 py-1 rounded-lg text-gold">
                        {toast.otpCode}
                      </span>
                      {toast.onAction && (
                        <button
                          type="button"
                          onClick={toast.onAction}
                          className="text-[11px] font-bold bg-gold text-slate-950 px-2.5 py-1.5 rounded-lg active:scale-95 transition"
                        >
                          {toast.actionLabel}
                        </button>
                      )}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={dismissToast}
                  aria-label={t('close')}
                  className="text-white/60 hover:text-white p-1"
                >
                  <X className="h-4 w-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Scrollable App Viewport */}
        <main className={`flex-1 flex flex-col ${tabs.length ? 'pb-24' : 'pb-6'}`}>
          {children}
        </main>

        {/* Native Bottom Tab Navigation Bar */}
        {tabs.length > 0 && (
          <nav
            aria-label="Bottom Navigation"
            className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-2 py-1.5"
          >
            <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}>
              {tabs.map((tab) => {
                const Icon = tab.icon;
                if (tab.to) {
                  const isRouteActive =
                    location.pathname === tab.to
                    || (tab.matchPrefix && location.pathname.startsWith(tab.matchPrefix));

                  return (
                    <NavLink
                      key={tab.id}
                      to={tab.to}
                      className={`relative flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition active:scale-95 ${
                        isRouteActive ? 'text-forest' : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {isRouteActive && (
                        <span className="absolute inset-0 rounded-xl bg-emerald-50 border border-emerald-200/70 -z-10" />
                      )}
                      <div className="relative">
                        <Icon className={`h-5 w-5 ${isRouteActive ? 'stroke-[2.4]' : 'stroke-[1.9]'}`} />
                        {tab.badge > 0 && (
                          <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-harvest text-white text-[10px] font-bold flex items-center justify-center">
                            {tab.badge}
                          </span>
                        )}
                      </div>
                      <span className={`mt-0.5 text-[11px] leading-tight truncate max-w-full ${isRouteActive ? 'font-bold' : 'font-medium'}`}>
                        {tab.label}
                      </span>
                    </NavLink>
                  );
                }

                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onTabChange?.(tab.id)}
                    className={`relative flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition active:scale-95 ${
                      isActive ? 'text-forest' : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {isActive && (
                      <span className="absolute inset-0 rounded-xl bg-emerald-50 border border-emerald-200/70 -z-10" />
                    )}
                    <div className="relative">
                      <Icon className={`h-5 w-5 ${isActive ? 'stroke-[2.4]' : 'stroke-[1.9]'}`} />
                      {tab.badge > 0 && (
                        <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-harvest text-white text-[10px] font-bold flex items-center justify-center">
                          {tab.badge}
                        </span>
                      )}
                    </div>
                    <span className={`mt-0.5 text-[11px] leading-tight truncate max-w-full ${isActive ? 'font-bold' : 'font-medium'}`}>
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </div>
    </div>
  );
}
