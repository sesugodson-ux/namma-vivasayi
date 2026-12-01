import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Calendar,
  CheckCircle2,
  CreditCard,
  Leaf,
  MapPin,
  Minus,
  Plus,
  Tag,
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import MotionPage from '../../components/MotionPage';
import SafeImage from '../../components/SafeImage';
import { useAppState } from '../../context/AppStateContext';
import { useLanguage } from '../../context/LanguageContext';
import { DISTRICT_TAMIL } from '../../data/mockData';

export default function CropDetailCheckoutPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { language, t } = useLanguage();
  const { currentUser, users, products, placeDirectOrder, showToast } = useAppState();

  const crop = useMemo(
    () => products.find((p) => p.id === id && p.status === 'approved'),
    [products, id],
  );

  const farmer = useMemo(
    () => (crop ? users.find((u) => u.id === crop.farmerId) : null),
    [users, crop],
  );

  const [orderQty, setOrderQty] = useState(1);
  const [checkoutError, setCheckoutError] = useState('');
  const [paidOrder, setPaidOrder] = useState(null);

  if (!crop) {
    return (
      <MotionPage className="p-4 flex-1 flex flex-col items-center justify-center text-center space-y-3">
        <p className="text-sm font-bold text-slate-600">{t('cropNotFound')}</p>
        <button
          type="button"
          onClick={() => navigate('/customer/market')}
          className="btn-primary text-xs px-4 py-2.5 rounded-xl"
        >
          <ArrowLeft className="h-4 w-4" />
          {t('backToMarket')}
        </button>
      </MotionPage>
    );
  }

  const farmerName = crop.farmerName || farmer?.name || 'Tamil Nadu Farmer';
  const districtLabel = language === 'ta' && DISTRICT_TAMIL[crop.district]
    ? DISTRICT_TAMIL[crop.district]
    : crop.district;

  const handlePayNow = () => {
    setCheckoutError('');
    try {
      const created = placeDirectOrder(crop.id, orderQty);
      setPaidOrder(created);
      showToast({
        tone: 'success',
        message: t('demoPaymentApprovedMsg'),
      });
    } catch (err) {
      setCheckoutError(t(err.message || 'invalidQuantity'));
    }
  };

  return (
    <MotionPage className="p-4 space-y-4">
      <button
        type="button"
        onClick={() => navigate('/customer/market')}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-forest"
      >
        <ArrowLeft className="h-4 w-4" />
        {t('backToMarket')}
      </button>

      {/* Crop Hero Card */}
      <div className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm">
        <div className="relative h-52 bg-slate-100">
          <SafeImage src={crop.image} alt={crop.name} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur px-2.5 py-1 text-[10px] font-bold text-forest shadow-sm">
            <BadgeCheck className="h-3.5 w-3.5 text-leaf" />
            {t('verifiedFarmer')}
          </span>
          <span className="absolute top-3 right-3 rounded-full bg-gold px-3 py-1 text-sm font-extrabold text-ink shadow-sm">
            ₹{crop.price}/{t('kg')}
          </span>
          <div className="absolute bottom-3 left-4 right-4 text-white">
            <h1 className="text-xl font-extrabold leading-tight">
              {language === 'ta' && crop.nameTa ? crop.nameTa : crop.name}
            </h1>
            <p className="text-xs text-white/85 flex items-center gap-1 mt-1">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span>{farmerName} · {districtLabel}</span>
            </p>
          </div>
        </div>

        {/* Farmer & Crop Transparency Details */}
        <div className="p-4 space-y-3">
          <p className="text-xs font-extrabold uppercase tracking-wider text-forest">
            {t('farmerTransparency')}
          </p>

          {(crop.desc || crop.descTa) && (
            <p className="text-xs text-slate-600 leading-relaxed">
              {language === 'ta' && crop.descTa ? crop.descTa : crop.desc}
            </p>
          )}

          <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3 grid grid-cols-2 gap-2.5 text-[11px]">
            <div>
              <span className="text-slate-400 font-semibold block">{t('pattaVerifyLabel')}</span>
              <span className="font-mono font-bold text-ink">
                {crop.pattaNumber || farmer?.pattaNumber || '—'}
              </span>
            </div>
            <div>
              <span className="text-slate-400 font-semibold block">{t('farmerIdVerifyLabel')}</span>
              <span className="font-mono font-bold text-ink">
                {crop.farmerCode || farmer?.farmerCode || '—'}
              </span>
            </div>
            <div className="flex items-center gap-1 text-slate-600">
              <Calendar className="h-3.5 w-3.5 text-forest shrink-0" />
              <span>{t('sownLabel')}: {crop.dateSown || '—'}</span>
            </div>
            <div className="flex items-center gap-1 text-slate-600">
              <Calendar className="h-3.5 w-3.5 text-harvest shrink-0" />
              <span>{t('harvestLabel')}: {crop.procurementDate || crop.harvest}</span>
            </div>
            <div className="col-span-2 flex items-center gap-1.5 text-slate-700">
              <Leaf className="h-3.5 w-3.5 text-forest shrink-0" />
              <span className="font-medium">
                {t('fertilizerLabel')}: {crop.fertilizersUsed || 'Organic'}
              </span>
            </div>
            {crop.category && (
              <div className="col-span-2 flex items-center gap-1.5 text-slate-700">
                <Tag className="h-3.5 w-3.5 text-harvest shrink-0" />
                <span className="font-medium">{crop.category}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Demo Checkout Panel */}
      <div className="rounded-3xl bg-white border border-slate-200 p-4 shadow-sm space-y-4">
        {!paidOrder ? (
          <>
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-ink">{t('checkoutSheetTitle')}</h2>
              <span className="text-xs font-bold text-forest">
                {crop.stock} {t('kg')} {t('stockLabel')}
              </span>
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-slate-200 p-3">
              <span className="text-xs font-bold text-slate-700">{t('selectQuantityKg')}</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setOrderQty((q) => Math.max(1, q - 1))}
                  className="h-9 w-9 rounded-xl bg-slate-100 text-ink flex items-center justify-center active:scale-95"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <input
                  type="number"
                  min={1}
                  max={crop.stock}
                  value={orderQty}
                  onChange={(e) => {
                    const val = parseInt(e.target.value, 10);
                    if (Number.isNaN(val)) setOrderQty(1);
                    else setOrderQty(Math.min(crop.stock, Math.max(1, val)));
                  }}
                  className="w-14 text-center font-extrabold text-base text-ink outline-none"
                />
                <button
                  type="button"
                  onClick={() => setOrderQty((q) => Math.min(crop.stock, q + 1))}
                  className="h-9 w-9 rounded-xl bg-emerald-100 text-forest flex items-center justify-center active:scale-95"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 p-3 text-xs space-y-1">
              <p className="font-bold text-slate-500">{t('deliverTo')}</p>
              <p className="font-semibold text-ink">{currentUser?.address}</p>
            </div>

            {checkoutError && (
              <p className="text-xs font-semibold text-rose-600">{checkoutError}</p>
            )}

            <div className="flex items-center justify-between pt-1">
              <div>
                <p className="text-[11px] font-semibold text-slate-500">{t('totalPayable')}</p>
                <p className="text-2xl font-extrabold text-forest">₹{orderQty * crop.price}</p>
              </div>
              <button
                type="button"
                disabled={crop.stock < 1}
                onClick={handlePayNow}
                className="btn-gold px-6 py-3.5 rounded-2xl text-sm font-extrabold shadow-md disabled:opacity-50"
              >
                <CreditCard className="h-4 w-4" />
                {t('payNow')}
              </button>
            </div>
          </>
        ) : (
          <div className="py-2 text-center space-y-4">
            <div className="h-14 w-14 rounded-full bg-emerald-100 text-forest flex items-center justify-center mx-auto">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-mono font-bold text-slate-400">
                {paidOrder.id} · ₹{paidOrder.total}
              </p>
              <h2 className="text-base font-extrabold text-ink">{t('demoPaymentApprovedTitle')}</h2>
              <p className="text-sm font-bold text-forest px-2 leading-snug">
                {t('demoPaymentApprovedMsg')}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => navigate('/customer/market')}
                className="btn-ghost py-3 rounded-2xl text-xs"
              >
                {t('keepShopping')}
              </button>
              <button
                type="button"
                onClick={() => navigate('/customer/orders')}
                className="btn-primary py-3 rounded-2xl text-xs"
              >
                {t('viewMyOrders')}
              </button>
            </div>
          </div>
        )}
      </div>
    </MotionPage>
  );
}
