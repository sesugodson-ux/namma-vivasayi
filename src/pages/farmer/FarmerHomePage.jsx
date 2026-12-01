import { useMemo } from 'react';
import { BadgeCheck, ClipboardList, MapPin, PlusCircle, Sprout } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import MotionPage from '../../components/MotionPage';
import { useAppState } from '../../context/AppStateContext';
import { useLanguage } from '../../context/LanguageContext';

export default function FarmerHomePage() {
  const { t } = useLanguage();
  const { currentUser, products, orders } = useAppState();
  const navigate = useNavigate();

  const myProducts = useMemo(
    () => products.filter((p) => p.farmerId === currentUser?.id),
    [products, currentUser?.id],
  );
  const myOrders = useMemo(
    () => orders.filter(
      (o) => o.farmerId === currentUser?.id && ['confirmed', 'ready', 'delivered'].includes(o.status),
    ),
    [orders, currentUser?.id],
  );

  const liveCount = myProducts.filter((p) => p.status === 'approved').length;
  const pendingCount = myProducts.filter((p) => p.status === 'pending').length;
  const confirmedCount = myOrders.filter((o) => o.status === 'confirmed').length;
  const readyCount = myOrders.filter((o) => o.status === 'ready' || o.status === 'delivered').length;

  return (
    <MotionPage className="p-4 space-y-4">
      {/* Digital Farmer ID Card */}
      <div className="rounded-3xl bg-gradient-to-br from-forest via-emerald-800 to-emerald-950 text-white p-5 shadow-lg relative overflow-hidden">
        <div className="absolute -right-8 -bottom-10 h-36 w-36 rounded-full bg-leaf/20 blur-xl" />
        <div className="flex items-start justify-between gap-2 relative z-10">
          <div>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/15 text-emerald-200">
              <BadgeCheck className="h-3.5 w-3.5 text-gold" />
              {t('farmerIdCard')}
            </span>
            <h1 className="text-xl font-extrabold mt-2.5 tracking-tight">
              {currentUser?.name}
            </h1>
            <p className="text-xs text-emerald-200 flex items-center gap-1 mt-0.5">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span>{currentUser?.village || currentUser?.district || 'Tamil Nadu'}</span>
            </p>
          </div>
          <div className="h-11 w-11 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
            <Sprout className="h-6 w-6 text-gold" />
          </div>
        </div>

        <div className="mt-4 pt-3.5 border-t border-white/15 grid grid-cols-2 gap-3 relative z-10">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-emerald-200/80 font-semibold">
              {t('pattaShort')}
            </p>
            <p className="text-xs font-bold font-mono mt-0.5 truncate">
              {currentUser?.pattaNumber || '—'}
            </p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-emerald-200/80 font-semibold">
              {t('uzhavarShort')}
            </p>
            <p className="text-xs font-bold font-mono mt-0.5 truncate">
              {currentUser?.farmerCode || '—'}
            </p>
          </div>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-2xl bg-white border border-slate-200 p-3.5 shadow-sm">
          <p className="text-[11px] font-semibold text-slate-500">{t('liveListingsStat')}</p>
          <p className="text-2xl font-extrabold text-forest mt-1">{liveCount}</p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-3.5 shadow-sm">
          <p className="text-[11px] font-semibold text-slate-500">{t('pendingStat')}</p>
          <p className="text-2xl font-extrabold text-harvest mt-1">{pendingCount}</p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-3.5 shadow-sm">
          <p className="text-[11px] font-semibold text-slate-500">{t('confirmedOrdersStat')}</p>
          <p className="text-2xl font-extrabold text-amber-600 mt-1">{confirmedCount}</p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-3.5 shadow-sm">
          <p className="text-[11px] font-semibold text-slate-500">{t('readyDispatchedStat')}</p>
          <p className="text-2xl font-extrabold text-emerald-600 mt-1">{readyCount}</p>
        </div>
      </div>

      {/* Quick Navigation Actions */}
      <div className="space-y-2.5">
        <button
          type="button"
          onClick={() => navigate('/farmer/add-crop')}
          className="w-full rounded-2xl bg-white border border-emerald-200 hover:border-forest p-4 flex items-center gap-3.5 text-left shadow-sm transition active:scale-[0.98]"
        >
          <div className="h-11 w-11 rounded-2xl bg-emerald-100 text-forest flex items-center justify-center shrink-0">
            <PlusCircle className="h-5 w-5" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-extrabold text-ink">{t('quickAddCrop')}</p>
            <p className="text-xs text-slate-500 truncate">{t('quickAddCropSub')}</p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => navigate('/farmer/status')}
          className="w-full rounded-2xl bg-white border border-slate-200 hover:border-harvest p-4 flex items-center gap-3.5 text-left shadow-sm transition active:scale-[0.98]"
        >
          <div className="h-11 w-11 rounded-2xl bg-amber-100 text-harvest flex items-center justify-center shrink-0">
            <ClipboardList className="h-5 w-5" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-extrabold text-ink">{t('quickCheckOrders')}</p>
            <p className="text-xs text-slate-500 truncate">{t('quickCheckOrdersSub')}</p>
          </div>
        </button>
      </div>
    </MotionPage>
  );
}
