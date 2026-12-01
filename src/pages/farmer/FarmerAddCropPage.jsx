import { useState } from 'react';
import { Sprout } from 'lucide-react';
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
    <MotionPage className="p-4">
      <div className="rounded-3xl bg-white border border-slate-200 p-4 shadow-sm">
        <h1 className="text-lg font-extrabold text-ink">{t('addCropTitle')}</h1>
        <p className="text-xs text-slate-500 mt-0.5">{t('addCropSubtitle')}</p>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          <label className="block">
            <span className="text-xs font-bold text-slate-700">{t('cropName')}</span>
            <input
              type="text"
              required
              value={cropForm.name}
              onChange={(e) => updateCropField('name', e.target.value)}
              placeholder={t('cropNamePlaceholder')}
              className="input mt-1"
            />
          </label>

          <label className="block">
            <span className="text-xs font-bold text-slate-700">{t('cropCategory')}</span>
            <select
              value={cropForm.category}
              onChange={(e) => updateCropField('category', e.target.value)}
              className="input mt-1"
            >
              {CATEGORY_OPTIONS.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {t(cat.labelKey, cat.value)}
                </option>
              ))}
            </select>
          </label>

          <div>
            <span className="text-xs font-bold text-slate-700 block mb-1.5">
              {t('cropPhotoPreset')}
            </span>
            <div className="grid grid-cols-3 gap-2">
              {CROP_IMAGE_PRESETS.map((preset) => {
                const selected = cropForm.image === preset.url;
                return (
                  <button
                    key={preset.key}
                    type="button"
                    onClick={() => updateCropField('image', preset.url)}
                    className={`rounded-xl overflow-hidden border-2 text-left transition ${
                      selected ? 'border-forest ring-2 ring-forest/20' : 'border-slate-200'
                    }`}
                  >
                    <SafeImage
                      src={preset.url}
                      alt={preset.label}
                      className="h-12 w-full object-cover"
                    />
                    <p className="text-[10px] font-semibold px-1.5 py-1 truncate bg-white text-slate-700">
                      {language === 'ta' ? preset.labelTa : preset.label}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <label className="block">
              <span className="text-xs font-bold text-slate-700">{t('dateSown')}</span>
              <input
                type="date"
                required
                value={cropForm.dateSown}
                onChange={(e) => updateCropField('dateSown', e.target.value)}
                className="input mt-1"
              />
            </label>
            <label className="block">
              <span className="text-xs font-bold text-slate-700">{t('procurementDate')}</span>
              <input
                type="date"
                required
                value={cropForm.procurementDate}
                onChange={(e) => updateCropField('procurementDate', e.target.value)}
                className="input mt-1"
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
              className="input mt-1"
            />
          </label>

          <div className="grid grid-cols-2 gap-2.5">
            <label className="block">
              <span className="text-xs font-bold text-slate-700">{t('pricePerKg')}</span>
              <input
                type="number"
                min="1"
                step="1"
                required
                value={cropForm.price}
                onChange={(e) => updateCropField('price', e.target.value)}
                placeholder="65"
                className="input mt-1 font-bold text-forest"
              />
            </label>
            <label className="block">
              <span className="text-xs font-bold text-slate-700">{t('totalQuantityKg')}</span>
              <input
                type="number"
                min="1"
                step="1"
                required
                value={cropForm.stock}
                onChange={(e) => updateCropField('stock', e.target.value)}
                placeholder="150"
                className="input mt-1 font-bold"
              />
            </label>
          </div>

          {formError && (
            <p className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
              {formError}
            </p>
          )}

          <button type="submit" className="w-full btn-primary py-3.5 rounded-2xl">
            <Sprout className="h-4 w-4" />
            {t('submitForApproval')}
          </button>
        </form>
      </div>
    </MotionPage>
  );
}
