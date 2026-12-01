import { useMemo, useState } from 'react';
import {
  BadgeCheck,
  BellRing,
  Calendar,
  Check,
  CheckCheck,
  ClipboardCheck,
  Leaf,
  MapPin,
  Package,
  ShieldCheck,
  Tag,
  X,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AppShell from '../../components/AppShell';
import MotionPage from '../../components/MotionPage';
import SafeImage from '../../components/SafeImage';
import { useAppState } from '../../context/AppStateContext';
import { useLanguage } from '../../context/LanguageContext';

export default function AdminDashboardPage() {
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const {
    users,
    products,
    orders,
    approveProduct,
    rejectProduct,
    confirmOrder,
    markOrderDelivered,
    logout,
    showToast,
  } = useAppState();

  const [activeTab, setActiveTab] = useState('approvals');

  const pendingProducts = useMemo(
    () => products.filter((p) => p.status === 'pending'),
    [products],
  );
  const liveProducts = useMemo(
    () => products.filter((p) => p.status === 'approved'),
    [products],
  );
  const placedOrdersCount = useMemo(
    () => orders.filter((o) => o.status === 'placed').length,
    [orders],
  );

  const adminTabs = [
    { id: 'approvals', label: t('tabApprovals', 'Approvals'), icon: ClipboardCheck, badge: pendingProducts.length },
    { id: 'orders', label: t('tabOrders', 'Orders'), icon: Package, badge: placedOrdersCount },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleApprove = (cropId) => {
    approveProduct(cropId);
    showToast({ tone: 'success', message: t('cropApprovedToast') });
  };

  const handleReject = (cropId) => {
    rejectProduct(cropId);
    showToast({ tone: 'error', message: t('cropRejectedToast') });
  };

  const handleConfirmOrder = (orderId) => {
    confirmOrder(orderId);
    showToast({ tone: 'success', message: t('orderConfirmedToast') });
  };

  const handleMarkCompleted = (orderId) => {
    markOrderDelivered(orderId);
    showToast({ tone: 'success', message: t('orderCompletedToast') });
  };

  const getOrderStatusLabel = (status) => {
    if (status === 'placed') return t('statusPlaced');
    if (status === 'confirmed') return t('statusConfirmed');
    if (status === 'ready') return t('statusReady');
    return t('statusCompleted');
  };

  return (
    <AppShell
      tabs={adminTabs}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      showLogout
      onLogout={handleLogout}
      roleBadge={t('roleAdmin', 'Admin')}
    >
      <MotionPage className="p-4 flex-1">
        {activeTab === 'approvals' && (
          <div className="space-y-5">
            {/* Pending Verification Queue */}
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-forest" />
                  <h2 className="text-sm font-extrabold text-ink">
                    {t('pendingApprovalsHeading')}
                  </h2>
                </div>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-harvest">
                  {pendingProducts.length}
                </span>
              </div>

              {pendingProducts.length === 0 ? (
                <div className="rounded-3xl bg-white border border-slate-200 p-6 text-center space-y-2">
                  <BadgeCheck className="h-9 w-9 text-emerald-500 mx-auto" />
                  <p className="text-xs font-semibold text-slate-500">
                    {t('noPendingApprovals')}
                  </p>
                </div>
              ) : (
                pendingProducts.map((crop) => {
                  const farmer = users.find((u) => u.id === crop.farmerId);
                  const patta = crop.pattaNumber || farmer?.pattaNumber || '—';
                  const farmerCode = crop.farmerCode || farmer?.farmerCode || '—';
                  const farmerName = crop.farmerName || farmer?.name || 'Farmer';
                  const district = crop.district || farmer?.village || farmer?.district || '';

                  return (
                    <div
                      key={crop.id}
                      className="rounded-3xl bg-white border border-amber-200/80 p-4 shadow-sm space-y-3"
                    >
                      <div className="flex gap-3">
                        <SafeImage
                          src={crop.image}
                          alt={crop.name}
                          className="h-16 w-16 rounded-2xl object-cover shrink-0 bg-slate-100"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <h3 className="text-base font-extrabold text-ink truncate">
                              {language === 'ta' && crop.nameTa ? crop.nameTa : crop.name}
                            </h3>
                            {crop.category && (
                              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                                <Tag className="h-2.5 w-2.5" />
                                {crop.category}
                              </span>
                            )}
                          </div>
                          <p className="text-xs font-semibold text-slate-600 flex items-center gap-1 mt-0.5">
                            <MapPin className="h-3 w-3 text-forest shrink-0" />
                            <span className="truncate">{farmerName} · {district}</span>
                          </p>
                          <p className="text-sm font-extrabold text-forest mt-1">
                            ₹{crop.price}/{t('kg')} · {crop.stock} {t('kg')}
                          </p>
                        </div>
                      </div>

                      <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3 grid grid-cols-2 gap-2 text-[11px]">
                        <div>
                          <span className="text-slate-400 font-semibold block">
                            {t('pattaVerifyLabel')}
                          </span>
                          <span className="font-mono font-bold text-ink">{patta}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 font-semibold block">
                            {t('farmerIdVerifyLabel')}
                          </span>
                          <span className="font-mono font-bold text-ink">{farmerCode}</span>
                        </div>
                        <div className="flex items-center gap-1 text-slate-600">
                          <Calendar className="h-3 w-3 text-forest shrink-0" />
                          <span>{t('sownLabel')}: {crop.dateSown || '—'}</span>
                        </div>
                        <div className="flex items-center gap-1 text-slate-600">
                          <Calendar className="h-3 w-3 text-harvest shrink-0" />
                          <span>{t('harvestLabel')}: {crop.procurementDate || crop.harvest}</span>
                        </div>
                        <div className="col-span-2 flex items-center gap-1 text-slate-700 pt-0.5">
                          <Leaf className="h-3 w-3 text-forest shrink-0" />
                          <span className="font-medium">
                            {t('fertilizerLabel')}: {crop.fertilizersUsed || '—'}
                          </span>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => handleReject(crop.id)}
                          className="btn-ghost border-rose-200 text-rose-600 hover:bg-rose-50 px-4 py-2.5 rounded-xl text-xs"
                        >
                          <X className="h-4 w-4" />
                          {t('rejectBtn')}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleApprove(crop.id)}
                          className="flex-1 btn-primary py-2.5 rounded-xl text-xs"
                        >
                          <Check className="h-4 w-4" />
                          {t('approveBtn')}
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </section>

            {/* Live Published Crops Summary */}
            <section className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-extrabold text-ink">{t('liveCropsHeading')}</h2>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-forest">
                  {liveProducts.length}
                </span>
              </div>

              <div className="space-y-2">
                {liveProducts.map((crop) => (
                  <div
                    key={crop.id}
                    className="rounded-2xl bg-white border border-slate-200 p-3 flex items-center gap-3"
                  >
                    <SafeImage
                      src={crop.image}
                      alt={crop.name}
                      className="h-11 w-11 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-extrabold text-ink truncate">
                        {language === 'ta' && crop.nameTa ? crop.nameTa : crop.name}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">
                        {crop.farmerName} · ₹{crop.price}/{t('kg')} · {crop.stock} {t('kg')}
                      </p>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-forest shrink-0">
                      {t('statusLive')}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-ink">{t('adminOrdersHeading')}</h2>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-200 text-ink">
                {orders.length}
              </span>
            </div>

            {orders.length === 0 ? (
              <div className="rounded-3xl bg-white border border-slate-200 p-6 text-center text-xs text-slate-500">
                {t('noOrdersInQueue')}
              </div>
            ) : (
              orders.map((order) => {
                const farmer = users.find((u) => u.id === order.farmerId);
                const farmerName = order.farmerName || farmer?.name || 'Farmer';

                return (
                  <div
                    key={order.id}
                    className="rounded-3xl bg-white border border-slate-200 p-4 shadow-sm space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <span className="text-[11px] font-mono font-bold text-slate-400">
                          {order.id} · {order.date}
                        </span>
                        <h3 className="text-sm font-extrabold text-ink truncate mt-0.5">
                          {language === 'ta' && order.productNameTa ? order.productNameTa : order.productName}
                        </h3>
                        <p className="text-xs text-slate-600 mt-0.5">
                          {order.customerName} → <span className="font-semibold">{farmerName}</span>
                        </p>
                        <p className="text-xs font-extrabold text-forest mt-0.5">
                          {order.qty} {t('kg')} · ₹{order.total}
                        </p>
                      </div>

                      <span
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 text-right ${
                          order.status === 'placed'
                            ? 'bg-amber-100 text-harvest'
                            : order.status === 'confirmed'
                              ? 'bg-sky-100 text-sky-700'
                              : order.status === 'ready'
                                ? 'bg-emerald-100 text-forest'
                                : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {getOrderStatusLabel(order.status)}
                      </span>
                    </div>

                    {order.customerAddress && (
                      <p className="text-[11px] text-slate-500 bg-slate-50 rounded-xl px-3 py-2">
                        {order.customerAddress}
                      </p>
                    )}

                    {order.status === 'placed' && (
                      <button
                        type="button"
                        onClick={() => handleConfirmOrder(order.id)}
                        className="w-full btn-primary py-2.5 rounded-xl text-xs"
                      >
                        <BellRing className="h-4 w-4" />
                        {t('confirmNotifyFarmerBtn')}
                      </button>
                    )}

                    {order.status === 'ready' && (
                      <button
                        type="button"
                        onClick={() => handleMarkCompleted(order.id)}
                        className="w-full btn-gold py-2.5 rounded-xl text-xs font-extrabold"
                      >
                        <CheckCheck className="h-4 w-4" />
                        {t('markCompletedBtn')}
                      </button>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}
      </MotionPage>
    </AppShell>
  );
}
