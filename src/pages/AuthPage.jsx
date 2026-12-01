import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, KeyRound, Mail, ShoppingBag, Sprout, UserCheck } from 'lucide-react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import AppShell from '../components/AppShell';
import MotionPage from '../components/MotionPage';
import { useAppState } from '../context/AppStateContext';
import { useLanguage } from '../context/LanguageContext';

export default function AuthPage() {
  const { role } = useParams();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { users, signUp, sendEmailOtp, verifyEmailOtp, showToast } = useAppState();

  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  const [error, setError] = useState('');
  const [signInEmail, setSignInEmail] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState('');

  const [form, setForm] = useState({
    name: '',
    age: '',
    village: '',
    pattaNumber: '',
    farmerCode: '',
    address: '',
    email: '',
    password: '',
  });

  if (role !== 'farmer' && role !== 'customer') {
    return <Navigate to="/" replace />;
  }

  const isFarmer = role === 'farmer';
  const targetHome = isFarmer ? '/farmer/home' : '/customer/market';
  const roleUsers = users.filter((u) => u.role === role).slice(0, 3);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError('');
  };

  const handleSendOtp = (event) => {
    event.preventDefault();
    setError('');
    if (!signInEmail.trim()) {
      setError(t('fillAllFields'));
      return;
    }
    try {
      const code = sendEmailOtp(signInEmail, role);
      setOtpSent(true);
      setOtpInput('');
      showToast({
        tone: 'otp',
        persistent: true,
        title: t('otpToastTitle'),
        message: `${signInEmail.trim().toLowerCase()} — ${t('otpToastHint')}`,
        otpCode: code,
        actionLabel: t('fillOtp'),
        onAction: () => setOtpInput(code),
      });
    } catch (err) {
      setError(t(err.message || 'accountNotFound'));
    }
  };

  const handleVerifyOtp = (event) => {
    event.preventDefault();
    setError('');
    const cleaned = otpInput.replace(/\D/g, '').slice(0, 6);
    if (cleaned.length !== 6) {
      setError(t('enterSixDigits'));
      return;
    }
    const result = verifyEmailOtp(signInEmail, cleaned, role);
    if (!result.ok) {
      setError(t(result.reason || 'invalidOtp'));
      return;
    }
    navigate(targetHome, { replace: true });
  };

  const handleSignUp = (event) => {
    event.preventDefault();
    setError('');

    const hasCommon = form.name.trim() && form.email.trim() && form.password.trim();
    const hasRoleFields = isFarmer
      ? form.age.trim() && form.village.trim() && form.pattaNumber.trim() && form.farmerCode.trim()
      : form.address.trim();

    if (!hasCommon || !hasRoleFields) {
      setError(t('fillAllFields'));
      return;
    }

    try {
      signUp({ ...form, role });
      navigate(targetHome, { replace: true });
    } catch (err) {
      setError(t(err.message || 'fillAllFields'));
    }
  };

  return (
    <AppShell showLogout onLogout={() => navigate('/')}>
      <MotionPage className="p-4 space-y-4">
        {/* Role Header Card */}
        <div className="rounded-3xl bg-white border border-slate-200 p-4 shadow-sm">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-forest mb-3"
          >
            <ArrowLeft className="h-4 w-4" />
            {t('back')}
          </button>

          <div className="flex items-center gap-3">
            <div
              className={`h-12 w-12 rounded-2xl flex items-center justify-center shrink-0 ${
                isFarmer ? 'bg-emerald-100 text-forest' : 'bg-amber-100 text-harvest'
              }`}
            >
              {isFarmer ? <Sprout className="h-6 w-6" /> : <ShoppingBag className="h-6 w-6" />}
            </div>
            <div className="min-w-0">
              <h1 className="text-lg font-extrabold text-ink truncate">
                {isFarmer ? t('farmerAuthTitle') : t('customerAuthTitle')}
              </h1>
              <p className="text-xs text-slate-500 leading-snug">
                {mode === 'signin' ? t('signInSubtitle') : t('signUpSubtitle')}
              </p>
            </div>
          </div>

          {/* Segmented Auth Mode Toggle */}
          <div className="mt-4 grid grid-cols-2 rounded-2xl bg-slate-100 p-1">
            {[
              { id: 'signin', label: t('signInTab') },
              { id: 'signup', label: t('signUpTab') },
            ].map((item) => {
              const active = mode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setMode(item.id);
                    setError('');
                  }}
                  className={`relative py-2 rounded-xl text-xs font-bold transition ${
                    active ? 'text-ink' : 'text-slate-500'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="auth-mode-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-white shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Form Card */}
        <div className="rounded-3xl bg-white border border-slate-200 p-4 shadow-sm">
          {mode === 'signin' ? (
            <div className="space-y-4">
              {!otpSent ? (
                <form onSubmit={handleSendOtp} className="space-y-3.5">
                  <label className="block">
                    <span className="text-xs font-bold text-slate-700">{t('emailAddress')}</span>
                    <div className="mt-1.5 relative">
                      <Mail className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        required
                        value={signInEmail}
                        onChange={(e) => {
                          setSignInEmail(e.target.value);
                          setError('');
                        }}
                        placeholder={isFarmer ? 'murugan@nammavivasayi.in' : 'customer@nammavivasayi.in'}
                        className="input pl-10"
                      />
                    </div>
                  </label>

                  {roleUsers.length > 0 && (
                    <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3">
                      <p className="text-[11px] font-bold text-slate-500 mb-2">
                        {t('demoAccountHint')}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {roleUsers.map((u) => (
                          <button
                            key={u.id}
                            type="button"
                            onClick={() => {
                              setSignInEmail(u.email);
                              setError('');
                            }}
                            className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white border border-slate-200 hover:border-forest text-slate-700 transition active:scale-95"
                          >
                            {u.email}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {error && (
                    <p className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                      {error}
                    </p>
                  )}

                  <button type="submit" className="w-full btn-primary py-3 rounded-2xl">
                    <KeyRound className="h-4 w-4" />
                    {t('sendOtp')}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp} className="space-y-3.5">
                  <div className="flex items-center justify-between text-xs bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
                    <span className="font-semibold text-forest truncate">{signInEmail}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setOtpSent(false);
                        setOtpInput('');
                        setError('');
                      }}
                      className="font-bold text-harvest shrink-0 ml-2"
                    >
                      {t('useDifferentEmail')}
                    </button>
                  </div>

                  <label className="block">
                    <span className="text-xs font-bold text-slate-700">{t('enterOtpLabel')}</span>
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      autoFocus
                      value={otpInput}
                      onChange={(e) => {
                        setOtpInput(e.target.value.replace(/\D/g, '').slice(0, 6));
                        setError('');
                      }}
                      placeholder="000000"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center font-mono text-2xl font-extrabold tracking-[0.4em] text-ink outline-none focus:border-forest focus:bg-white focus:ring-2 focus:ring-forest/20"
                    />
                  </label>

                  {error && (
                    <p className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                      {error}
                    </p>
                  )}

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={handleSendOtp}
                      className="btn-ghost py-3 px-4 rounded-2xl text-xs"
                    >
                      {t('resendOtp')}
                    </button>
                    <button type="submit" className="flex-1 btn-primary py-3 rounded-2xl">
                      <UserCheck className="h-4 w-4" />
                      {t('verifyOtp')}
                    </button>
                  </div>
                </form>
              )}
            </div>
          ) : (
            <form onSubmit={handleSignUp} className="space-y-3">
              <label className="block">
                <span className="text-xs font-bold text-slate-700">{t('fullName')}</span>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  className="input mt-1"
                />
              </label>

              {isFarmer ? (
                <>
                  <div className="grid grid-cols-3 gap-2.5">
                    <label className="block col-span-1">
                      <span className="text-xs font-bold text-slate-700">{t('age')}</span>
                      <input
                        type="number"
                        min="18"
                        max="100"
                        required
                        value={form.age}
                        onChange={(e) => updateField('age', e.target.value)}
                        className="input mt-1"
                      />
                    </label>
                    <label className="block col-span-2">
                      <span className="text-xs font-bold text-slate-700">{t('villageDistrict')}</span>
                      <input
                        type="text"
                        required
                        value={form.village}
                        onChange={(e) => updateField('village', e.target.value)}
                        placeholder="Lalgudi, Tiruchirappalli"
                        className="input mt-1"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <label className="block">
                      <span className="text-xs font-bold text-slate-700">{t('pattaNumber')}</span>
                      <input
                        type="text"
                        required
                        value={form.pattaNumber}
                        onChange={(e) => updateField('pattaNumber', e.target.value)}
                        placeholder="TRY/LRS/2291"
                        className="input mt-1"
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs font-bold text-slate-700">{t('farmerIdLabel')}</span>
                      <input
                        type="text"
                        required
                        value={form.farmerCode}
                        onChange={(e) => updateField('farmerCode', e.target.value)}
                        placeholder="UZ-TRY-4021"
                        className="input mt-1"
                      />
                    </label>
                  </div>
                </>
              ) : (
                <label className="block">
                  <span className="text-xs font-bold text-slate-700">{t('deliveryAddress')}</span>
                  <textarea
                    rows={2}
                    required
                    value={form.address}
                    onChange={(e) => updateField('address', e.target.value)}
                    placeholder="Door No, Street, City, District, Pincode"
                    className="input mt-1 resize-none"
                  />
                </label>
              )}

              <label className="block">
                <span className="text-xs font-bold text-slate-700">{t('emailAddress')}</span>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="name@example.com"
                  className="input mt-1"
                />
              </label>

              <label className="block">
                <span className="text-xs font-bold text-slate-700">{t('password')}</span>
                <input
                  type="password"
                  required
                  minLength={4}
                  value={form.password}
                  onChange={(e) => updateField('password', e.target.value)}
                  placeholder="••••••"
                  className="input mt-1"
                />
              </label>

              {error && (
                <p className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                  {error}
                </p>
              )}

              <button type="submit" className="w-full btn-primary py-3.5 rounded-2xl mt-1">
                {isFarmer ? t('createFarmerAccount') : t('createCustomerAccount')}
              </button>
            </form>
          )}
        </div>
      </MotionPage>
    </AppShell>
  );
}
