import { useMemo } from 'react';
import { CheckCircle2, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import MotionPage from '../../components/MotionPage';
import SafeImage from '../../components/SafeImage';
import { useAppState } from '../../context/AppStateContext';
import { useLanguage } from '../../context/LanguageContext';

const TRACKER_STEPS = [
  { key: 'placed', labelKey: 'stepPlaced' },
  { key: 'confirmed', labelKey: 'stepConfirmed' },
  { key: 'ready', labelKey: 'stepReady' },
  { key: 'delivered', labelKey: 'stepCompleted' },
];

export default function CustomerOrdersPage() {
  const { language, t } = useLanguage();
  const { currentUser, orders } = useAppState();
  const navigate = useNavigate();

  const myOrders = useMemo(
    () => orders.filter((o) => o.customerId === currentUser?.id),
    [orders, currentUser?.id],
  );

  return (
    <MotionPage className="p-4 space-y-3.5">
      {myOrders.length === 0 ? (
        <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center space-y-3">
          <Package className="h-10 w-10 text-slate-300 mx-auto" />
          <p className="text-xs font-medium text-slate-500">{t('noOrdersYet')}</p>
          <button
            type="button"
            onClick={() => navigate('/customer/market')}
            className="btn-primary text-xs px-4 py-2.5 rounded-xl"
          >
            {t('browseMarket')}
          </button>
        </div>
      ) : (
        myOrders.map((order) => {
          const currentStepIndex = Math.max(
            0,
            TRACKER_STEPS.findIndex((s) => s.key === order.status),
          );
          return (
            <div
              key={order.id}
              className="rounded-3xl bg-white border border-slate-200 p-4 shadow-sm space-y-3.5"
            >
              <div className="flex items-center gap-3">
                <SafeImage
                  src={order.cropImage}
                  alt={order.productName}
                  className="h-14 w-14 rounded-2xl object-cover shrink-0 bg-slate-100"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono font-bold text-slate-400">
                      {order.id}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      {order.date}
                    </span>
                  </div>
                  <h2 className="text-sm font-extrabold text-ink truncate">
                    {language === 'ta' && order.productNameTa ? order.productNameTa : order.productName}
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {order.qty} {t('kg')} ·{' '}
                    <span className="font-extrabold text-forest">₹{order.total}</span>
                  </p>
                </div>
              </div>

              {/* 4-Step Live Order Tracker */}
              <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3 space-y-2">
                {TRACKER_STEPS.map((step, idx) => {
                  const completed = idx <= currentStepIndex;
                  const active = idx === currentStepIndex;
                  return (
                    <div key={step.key} className="flex items-center gap-2.5">
                      <div
                        className={`h-5 w-5 rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold ${
                          completed
                            ? 'bg-forest text-white'
                            : 'bg-slate-200 text-slate-500'
                        }`}
                      >
                        {completed ? <CheckCircle2 className="h-3.5 w-3.5" /> : idx + 1}
                      </div>
                      <span
                        className={`text-xs leading-tight ${
                          active
                            ? 'font-extrabold text-forest'
                            : completed
                              ? 'font-semibold text-ink'
                              : 'font-medium text-slate-400'
                        }`}
                      >
                        {t(step.labelKey)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })
      )}
    </MotionPage>
  );
}
