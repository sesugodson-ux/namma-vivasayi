import { useMemo } from 'react';
import { Calendar, CheckCircle2, Clock, Leaf, Tag, Truck } from 'lucide-react';
import MotionPage from '../../components/MotionPage';
import SafeImage from '../../components/SafeImage';
import { useAppState } from '../../context/AppStateContext';
import { useLanguage } from '../../context/LanguageContext';

export default function FarmerStatusPage() {
  const { language, t } = useLanguage();
  const { currentUser, products, orders, markOrderReady, showToast } = useAppState();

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

  const handleMarkReady = (orderId) => {
    markOrderReady(orderId);
    showToast({ tone: 'success', message: t('orderMarkedReadyToast') });
  };

  return (
    <MotionPage className="p-4 space-y-5">
      {/* Admin-Confirmed Customer Orders */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h1 className="text-sm font-extrabold text-ink">{t('adminConfirmedOrders')}</h1>
          <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-100 text-harvest">
            {myOrders.length}
          </span>
        </div>

        {myOrders.length === 0 ? (
          <div className="rounded-2xl bg-white border border-slate-200 p-4 text-xs text-slate-500 text-center">
            {t('noConfirmedOrders')}
          </div>
        ) : (
          myOrders.map((order) => (
            <div
              key={order.id}
              className="rounded-2xl bg-white border border-slate-200 p-3.5 shadow-sm space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-[11px] font-mono font-bold text-slate-400">
                    {order.id}
                  </span>
                  <h2 className="text-sm font-extrabold text-ink truncate">
                    {language === 'ta' && order.productNameTa ? order.productNameTa : order.productName}
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {order.customerName} · {order.qty} {t('kg')} ·{' '}
                    <span className="font-bold text-forest">₹{order.total}</span>
                  </p>
                  {order.customerAddress && (
                    <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                      {order.customerAddress}
                    </p>
                  )}
                </div>

                <span
                  className={`text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 ${
                    order.status === 'confirmed'
                      ? 'bg-amber-100 text-harvest'
                      : order.status === 'ready'
                        ? 'bg-emerald-100 text-forest'
                        : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {order.status === 'confirmed'
                    ? t('stepConfirmed')
                    : order.status === 'ready'
                      ? t('orderReadyBadge')
                      : t('orderCompletedBadge')}
                </span>
              </div>

              {order.status === 'confirmed' && (
                <button
                  type="button"
                  onClick={() => handleMarkReady(order.id)}
                  className="w-full btn-primary py-2.5 rounded-xl text-xs"
                >
                  <Truck className="h-4 w-4" />
                  {t('markReadyBtn')}
                </button>
              )}
            </div>
          ))
        )}
      </section>

      {/* Submitted Crops List */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-ink">{t('mySubmittedCrops')}</h2>
          <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-forest">
            {myProducts.length}
          </span>
        </div>

        {myProducts.length === 0 ? (
          <div className="rounded-2xl bg-white border border-slate-200 p-4 text-xs text-slate-500 text-center">
            {t('noCropsYet')}
          </div>
        ) : (
          myProducts.map((crop) => {
            const isLive = crop.status === 'approved';
            const isPending = crop.status === 'pending';
            return (
              <div
                key={crop.id}
                className="rounded-2xl bg-white border border-slate-200 p-3.5 shadow-sm flex gap-3"
              >
                <SafeImage
                  src={crop.image}
                  alt={crop.name}
                  className="h-16 w-16 rounded-xl object-cover shrink-0 bg-slate-100"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-extrabold text-ink truncate">
                      {language === 'ta' && crop.nameTa ? crop.nameTa : crop.name}
                    </h3>
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                        isLive
                          ? 'bg-emerald-100 text-forest'
                          : isPending
                            ? 'bg-amber-100 text-harvest'
                            : 'bg-rose-100 text-rose-700'
                      }`}
                    >
                      {isLive ? (
                        <CheckCircle2 className="h-3 w-3" />
                      ) : (
                        <Clock className="h-3 w-3" />
                      )}
                      {isLive
                        ? t('statusLive')
                        : isPending
                          ? t('statusPendingApproval')
                          : t('statusRejected')}
                    </span>
                  </div>

                  <p className="text-xs font-bold text-forest mt-1">
                    ₹{crop.price}/{t('kg')} · {crop.stock} {t('kg')} {t('stockLabel')}
                  </p>

                  <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-500">
                    {crop.category && (
                      <span className="inline-flex items-center gap-1">
                        <Tag className="h-3 w-3" />
                        {crop.category}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {t('harvestLabel')}: {crop.procurementDate || crop.harvest}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Leaf className="h-3 w-3" />
                      {crop.fertilizersUsed}
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </section>
    </MotionPage>
  );
}
