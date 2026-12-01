import { useState } from 'react';
import { Calendar, CheckCircle2, Image as ImageIcon, Sprout, Tag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import MotionPage from '../../components/MotionPage';
import SafeImage from '../../components/SafeImage';
import { useAppState } from '../../context/AppStateContext';
import { useLanguage } from '../../context/LanguageContext';
import { CROP_IMAGE_PRESETS } from '../../data/mockData';

const CATEGORY_OPTIONS = [
  { value: 'Grains & Rice', labelKey: 'catGrains' },
  { value: 'Vegetables', labelKey: 'catVegetables' },
  { value: 'Fruits', labelKey: 'catFruits' },
  { value: 'Spices & Herbs', labelKey: 'catSpices' },
  { value: 'Oilseeds & Pulses', labelKey: 'catPulses' },
];

const GLASS_CARD =
  'bg-white/70 backdrop-blur-xl border border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-3xl p-5';

const GLASS_INPUT =
  'mt-2 w-full rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3.5 text-sm text-ink outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20';

export default function FarmerAddCropPage() {
  const { language, t } = useLanguage();
  const { addProduct, showToast } = useAppState();
  const navigate = useNavigate();

  const [cropForm, setCropForm] = useState({
    name: '',
    category: 'Vegetables',
    image: CROP_IMAGE_PRESETS[0]?.url || '',
    dateSown: '',
    procurementDate: '',
    fertilizersUsed: '',
    price: '',
    stock: '',
  });
  const [formError, setFormError] = useState('');

  const updateCropField = (key, value) => {
    setCropForm((prev) => ({ ...prev, [key]: value }));
    setFormError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setFormError('');
    try {
      addProduct({
        name: cropForm.name,
        category: cropForm.category,
        image: cropForm.image,
        dateSown: cropForm.dateSown,
        procurementDate: cropForm.procurementDate,
        fertilizersUsed: cropForm.fertilizersUsed,
        price: Number(cropForm.price),
        stock: Number(cropForm.stock),
      });
      showToast({ tone: 'success', message: t('cropSubmittedToast') });
      navigate('/farmer/status');
    } catch (err) {
      setFormError(t(err.message || 'invalidCropForm'));
    }
  };

  return (
        <MotionPage className="px-4 py-5">
          {/* Page Intro Header */}
          <div className="mb-5 px-1">
            <h1 className="text-xl font-extrabold tracking-tight text-ink">
              {t('addCropTitle')}
            </h1>
            <p className="text-xs font-medium text-slate-600 mt-1 leading-relaxed">
              {t('addCropSubtitle')}
            </p>
          </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Card 1: Basic Crop Info */}
              <section className={GLASS_CARD}>
                <div className="flex items-center gap-2 mb-4">
                  <span className="h-8 w-8 rounded-xl bg-emerald-100/90 text-forest flex items-center justify-center">
                    <Tag className="h-4 w-4" />
                  </span>
                  <h2 className="text-sm font-extrabold text-ink">
                    {t('basicCropInfo', 'Basic Crop Info')}
                  </h2>
                </div>

                <div className="space-y-4">
                  <label className="block">
                    <span className="text-xs font-bold text-slate-700">{t('cropName')}</span>
                    <input
                      type="text"
                      required
                      value={cropForm.name}
                      onChange={(e) => updateCropField('name', e.target.value)}
                      placeholder={t('cropNamePlaceholder')}
                      className={GLASS_INPUT}
                    />
                  </label>

                      <label className="block">
                        <span className="text-xs font-bold text-slate-700">{t('cropCategory')}</span>
                        <select
                          value={cropForm.category}
                          onChange={(e) => updateCropField('category', e.target.value)}
                          className={GLASS_INPUT}
                        >
                          {CATEGORY_OPTIONS.map((cat) => (
                            <option key={cat.value} value={cat.value}>
                              {t(cat.labelKey, cat.value)}
                            </option>
                          ))}
                        </select>
                      </label>
                  </div>
              </section>

              {/* Card 2: Crop Visual Preset (Spacious 2-Column Grid) */}
              <section className={GLASS_CARD}>
                <div className="flex items-center gap-2 mb-4">
                  <span className="h-8 w-8 rounded-xl bg-amber-100/90 text-harvest flex items-center justify-center">
                    <ImageIcon className="h-4 w-4" />
                  </span>
            <h2 className="text-sm font-extrabold text-ink">{t('cropPhotoPreset')}</h2>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            {CROP_IMAGE_PRESETS.map((preset) => {
              const selected = cropForm.image === preset.url;
              return (
                <button
                  key={preset.key}
                  type="button"
                  onClick={() => updateCropField('image', preset.url)}
                  className={`group relative rounded-2xl overflow-hidden border text-left transition active:scale-[0.98] ${
                    selected
                      ? 'border-emerald-500 ring-2 ring-emerald-500 bg-emerald-50/60 shadow-sm'
                      : 'border-white/90 bg-white/80 hover:border-emerald-300'
                  }`}
                >
                  <div className="relative h-20 w-full bg-slate-100">
                    <SafeImage
                      src={preset.url}
                      alt={preset.label}
                      className="h-full w-full object-cover"
                    />
                    {selected && (
                      <span className="absolute top-2 right-2 h-6 w-6 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>
                  <div className="px-3 py-2.5">
                    <p
                      className={`text-xs leading-snug break-words ${
                        selected ? 'font-extrabold text-forest' : 'font-semibold text-slate-700'
                      }`}
                    >
                      {language === 'ta' ? preset.labelTa : preset.label}
                    </p>
                  </div>
                </button>
                );
            })}
              </div>
            </section>

              {/* Card 3: Farming Dates, Pricing & Stock */}
              <section className={GLASS_CARD}>
                <div className="flex items-center gap-2 mb-4">
                  <span className="h-8 w-8 rounded-xl bg-emerald-100/90 text-forest flex items-center justify-center">
                    <Calendar className="h-4 w-4" />
                  </span>
                  <h2 className="text-sm font-extrabold text-ink">
                    {t('farmingDetailsTitle', 'Farming Dates, Pricing & Stock')}
                  </h2>
                </div>

                <div className="space-y-4">
                  {/* Stacked Date Inputs to prevent vertical misalignment with long Tamil labels */}
                  <div className="grid grid-cols-1 gap-4">
                    <label className="block">
                      <span className="text-xs font-bold text-slate-700">{t('dateSown')}</span>
                      <input
                        type="date"
                        required
                        value={cropForm.dateSown}
                        onChange={(e) => updateCropField('dateSown', e.target.value)}
                        className={GLASS_INPUT}
                      />
                    </label>

                      <label className="block">
                        <span className="text-xs font-bold text-slate-700">{t('procurementDate')}</span>
                        <input
                          type="date"
                          required
                          value={cropForm.procurementDate}
                          onChange={(e) => updateCropField('procurementDate', e.target.value)}
                          className={GLASS_INPUT}
                        />
                      </label>
                    </div>

                    <label className="block">
                      <span className="text-xs font-bold text-slate-700">{t('fertilizersUsed')}</span>
                      <input
                        type="text"
                        required
                        value={cropForm.fertilizersUsed}
                        onChange={(e) => updateCropField('fertilizersUsed', e.target.value)}
                        placeholder={t('fertilizersPlaceholder')}
                        className={GLASS_INPUT}
                      />
                    </label>

                    <div className="grid grid-cols-2 gap-3.5 items-end">
                      <label className="block">
                        <span className="text-xs font-bold text-slate-700 leading-snug block">
                          {t('pricePerKg')}
                        </span>
                        <input
                          type="number"
                          min="1"
                          step="1"
                          required
                          value={cropForm.price}
                          onChange={(e) => updateCropField('price', e.target.value)}
                          placeholder="65"
                          className={`${GLASS_INPUT} font-extrabold text-forest`}
                        />
                      </label>

                      <label className="block">
                        <span className="text-xs font-bold text-slate-700 leading-snug block">
                          {t('totalQuantityKg')}
                        </span>
                        <input
                          type="number"
                          min="1"
                          step="1"
                          required
                          value={cropForm.stock}
                          onChange={(e) => updateCropField('stock', e.target.value)}
                          placeholder="150"
                          className={`${GLASS_INPUT} font-extrabold`}
                        />
                      </label>
                    </div>
                  </div>
              </section>

              {formError && (
                <p className="text-xs font-semibold text-rose-700 bg-rose-50/90 backdrop-blur border border-rose-200 rounded-2xl px-4 py-3">
                  {formError}
                </p>
              )}

      <button
        type="submit"
        className="w-full btn-primary py-4 rounded-2xl text-sm font-extrabold shadow-lg shadow-emerald-950/15"
      >
        <Sprout className="h-4 w-4" />
        {t('submitForApproval')}
      </button>
    </form>
    </MotionPage >
  );
}
