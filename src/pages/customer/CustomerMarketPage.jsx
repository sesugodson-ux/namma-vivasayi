import { useMemo, useState } from 'react';
import { BadgeCheck, Calendar, Leaf, MapPin, Search, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import MotionPage from '../../components/MotionPage';
import SafeImage from '../../components/SafeImage';
import { useAppState } from '../../context/AppStateContext';
import { useLanguage } from '../../context/LanguageContext';
import { DISTRICT_TAMIL, DISTRICTS } from '../../data/mockData';

export default function CustomerMarketPage() {
  const { language, t } = useLanguage();
  const { users, products } = useAppState();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [districtFilter, setDistrictFilter] = useState('all');

  const approvedCrops = useMemo(
    () => products.filter((p) => p.status === 'approved'),
    [products],
  );

  const availableDistricts = useMemo(() => {
    const dynamic = approvedCrops.map((c) => c.district).filter(Boolean);
    return Array.from(new Set([...DISTRICTS, ...dynamic]));
  }, [approvedCrops]);

  const filteredCrops = useMemo(() => {
    const q = search.trim().toLowerCase();
    return approvedCrops.filter((crop) => {
      const farmer = users.find((u) => u.id === crop.farmerId);
      const farmerName = (crop.farmerName || farmer?.name || '').toLowerCase();
      const matchesDistrict = districtFilter === 'all' || crop.district === districtFilter;
      const matchesQuery =
        !q
        || crop.name.toLowerCase().includes(q)
        || (crop.nameTa || '').toLowerCase().includes(q)
        || farmerName.includes(q)
        || (crop.district || '').toLowerCase().includes(q);
      return matchesDistrict && matchesQuery;
    });
  }, [approvedCrops, districtFilter, search, users]);

  return (
    <MotionPage className="p-4 space-y-3.5">
      {/* Search & District Filter Bar */}
      <div className="space-y-2.5">
        <div className="relative">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('searchCropsPlaceholder')}
            className="input pl-10 rounded-2xl shadow-sm"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          <button
            type="button"
            onClick={() => setDistrictFilter('all')}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-bold transition ${
              districtFilter === 'all'
                ? 'bg-forest text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-600'
            }`}
          >
            {t('allDistricts')}
          </button>
          {availableDistricts.map((dist) => {
            const active = districtFilter === dist;
            const label = language === 'ta' && DISTRICT_TAMIL[dist] ? DISTRICT_TAMIL[dist] : dist;
            return (
              <button
                key={dist}
                type="button"
                onClick={() => setDistrictFilter(dist)}
                className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-bold transition ${
                  active
                    ? 'bg-forest text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <p className="text-[11px] font-semibold text-slate-500 px-0.5">
          {filteredCrops.length} {t('approvedProduceCount')}
        </p>
      </div>

      {/* Vertical Mobile Crop Feed */}
      {filteredCrops.length === 0 ? (
        <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center text-xs text-slate-500">
          {t('noMatchingCrops')}
        </div>
      ) : (
        <div className="space-y-3.5">
          {filteredCrops.map((crop) => {
            const farmer = users.find((u) => u.id === crop.farmerId);
            const farmerName = crop.farmerName || farmer?.name || 'Tamil Nadu Farmer';
            const inStock = crop.stock > 0;

            return (
              <article
                key={crop.id}
                onClick={() => navigate(`/customer/crop/${crop.id}`)}
                className="cursor-pointer rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:border-emerald-300 transition"
              >
                <div className="relative h-44 bg-slate-100">
                  <SafeImage
                    src={crop.image}
                    alt={crop.name}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur px-2.5 py-1 text-[10px] font-bold text-forest shadow-sm">
                    <BadgeCheck className="h-3.5 w-3.5 text-leaf" />
                    {t('verifiedFarmer')}
                  </span>
                  <span className="absolute top-3 right-3 rounded-full bg-gold px-3 py-1 text-xs font-extrabold text-ink shadow-sm">
                    ₹{crop.price}/{t('kg')}
                  </span>
                  <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                    <h2 className="text-lg font-extrabold leading-tight">
                      {language === 'ta' && crop.nameTa ? crop.nameTa : crop.name}
                    </h2>
                    <p className="text-xs text-white/85 flex items-center gap-1 mt-0.5">
                      <MapPin className="h-3 w-3 shrink-0" />
                      <span>
                        {farmerName} · {language === 'ta' && DISTRICT_TAMIL[crop.district]
                          ? DISTRICT_TAMIL[crop.district]
                          : crop.district}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="p-3.5 space-y-3">
                  <div className="flex flex-wrap gap-2 text-[11px] text-slate-600">
                    <span className="inline-flex items-center gap-1 bg-slate-100 px-2.5 py-1 rounded-lg font-medium">
                      <Calendar className="h-3 w-3 text-forest" />
                      {t('harvestLabel')}: {crop.procurementDate || crop.harvest}
                    </span>
                    {crop.fertilizersUsed && (
                      <span className="inline-flex items-center gap-1 bg-emerald-50 text-forest px-2.5 py-1 rounded-lg font-medium">
                        <Leaf className="h-3 w-3" />
                        {crop.fertilizersUsed}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <div>
                      <p className="text-[11px] text-slate-500 font-medium">{t('stockLabel')}</p>
                      <p className="text-sm font-extrabold text-ink">
                        {inStock ? `${crop.stock} ${t('kg')}` : t('outOfStock')}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={!inStock}
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/customer/crop/${crop.id}`);
                      }}
                      className={`px-5 py-2.5 rounded-2xl text-xs font-extrabold transition active:scale-95 inline-flex items-center gap-1.5 ${
                        inStock
                          ? 'bg-forest text-white hover:bg-emerald-800 shadow-sm'
                          : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      <ShoppingBag className="h-4 w-4" />
                      {inStock ? t('orderNow') : t('outOfStock')}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </MotionPage>
  );
}
