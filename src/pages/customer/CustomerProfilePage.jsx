import { useMemo } from 'react';
import { LogOut, MapPin, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import MotionPage from '../../components/MotionPage';
import { useAppState } from '../../context/AppStateContext';
import { useLanguage } from '../../context/LanguageContext';

export default function CustomerProfilePage() {
  const { t } = useLanguage();
  const { currentUser, orders, logout } = useAppState();
  const navigate = useNavigate();

  const myOrders = useMemo(
    () => orders.filter((o) => o.customerId === currentUser?.id),
    [orders, currentUser?.id],
  );
  const totalSpent = useMemo(
    () => myOrders.reduce((sum, o) => sum + (Number(o.total) || 0), 0),
    [myOrders],
  );

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <MotionPage className="p-4 space-y-4">
      <div className="rounded-3xl bg-white border border-slate-200 p-5 shadow-sm space-y-4">
        <div className="flex items-center gap-3.5">
          <div className="h-14 w-14 rounded-2xl bg-amber-100 text-harvest flex items-center justify-center shrink-0">
            <User className="h-7 w-7" />
          </div>
          <div className="min-w-0">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-100 text-harvest">
              {t('roleCustomer')}
            </span>
            <h1 className="text-lg font-extrabold text-ink mt-1 truncate">
              {currentUser?.name}
            </h1>
            <p className="text-xs text-slate-500 truncate">{currentUser?.email}</p>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-1">
          <p className="text-[11px] font-bold text-slate-500 flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-forest" />
            {t('deliveryAddress')}
          </p>
          <p className="text-xs font-semibold text-ink leading-relaxed">
            {currentUser?.address}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200/70 p-3.5">
            <p className="text-[11px] font-semibold text-forest">{t('ordersPlacedCount')}</p>
            <p className="text-2xl font-extrabold text-ink mt-0.5">{myOrders.length}</p>
          </div>
          <div className="rounded-2xl bg-amber-50 border border-amber-200/70 p-3.5">
            <p className="text-[11px] font-semibold text-harvest">{t('totalSpentLabel')}</p>
            <p className="text-2xl font-extrabold text-ink mt-0.5">₹{totalSpent}</p>
          </div>
        </div>

        <p className="text-xs text-slate-500 text-center bg-slate-50 rounded-xl p-2.5">
          {t('directSupportNote')}
        </p>

        <button
          type="button"
          onClick={handleLogout}
          className="w-full btn-ghost border-rose-200 text-rose-600 hover:bg-rose-50 py-3 rounded-2xl"
        >
          <LogOut className="h-4 w-4" />
          {t('switchRoleBtn')}
        </button>
      </div>
    </MotionPage>
  );
}
