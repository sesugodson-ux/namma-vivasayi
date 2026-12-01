import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { CROPS, FARMERS, ORDERS, resolveCropImage } from '../data/mockData';

const STORAGE_KEY = 'namma-vivasayi-app-v1';
const SESSION_KEY = 'namma-vivasayi-session-v1';
export const ADMIN_PASSCODE = '969801';

const AppStateContext = createContext(null);

function createPendingSeedProducts() {
  return [
    {
      id: 'pending-crop-1',
      name: 'Mappillai Samba Rice',
      nameTa: 'மாப்பிள்ளை சம்பா அரிசி',
      category: 'Grains & Rice',
      image: resolveCropImage('rice'),
      farmerId: 'f1',
      farmerName: FARMERS.f1.name,
      district: FARMERS.f1.district,
      pattaNumber: FARMERS.f1.pattaNumber,
      farmerCode: FARMERS.f1.farmerCode,
      price: 92,
      stock: 180,
      dateSown: '2026-07-05',
      procurementDate: '2026-11-28',
      harvest: '2026-11-28',
      fertilizersUsed: 'Panchagavya & Vermicompost',
      status: 'pending',
      createdAt: '2026-11-30T09:15:00.000Z',
    },
    {
      id: 'pending-crop-2',
      name: 'Naatu Murungakkai (Drumstick)',
      nameTa: 'நாட்டு முருங்கைக்காய்',
      category: 'Vegetables',
      image: resolveCropImage('greens'),
      farmerId: 'f2',
      farmerName: FARMERS.f2.name,
      district: FARMERS.f2.district,
      pattaNumber: FARMERS.f2.pattaNumber,
      farmerCode: FARMERS.f2.farmerCode,
      price: 58,
      stock: 95,
      dateSown: '2026-06-12',
      procurementDate: '2026-11-30',
      harvest: '2026-11-30',
      fertilizersUsed: 'Farmyard Manure & Neem Cake',
      status: 'pending',
      createdAt: '2026-11-30T11:30:00.000Z',
    },
  ];
}

function createDefaultData() {
  const farmers = Object.values(FARMERS).map((farmer, index) => ({
    ...farmer,
    role: 'farmer',
    email: index === 0 ? 'murugan@nammavivasayi.in' : `${farmer.id}@nammavivasayi.in`,
    village: farmer.village || farmer.district,
    pattaNumber: farmer.pattaNumber || `DEMO-${farmer.id.toUpperCase()}-PATTA`,
    farmerCode: farmer.farmerCode || `UZ-${farmer.id.toUpperCase()}-100${index}`,
  }));

  const users = [
    ...farmers,
    {
      id: 'demo-customer',
      email: 'customer@nammavivasayi.in',
      role: 'customer',
      name: 'Priya Sundaram',
      address: '12 Market Road, Adyar, Chennai, Tamil Nadu 600020',
    },
  ];

  const approvedProducts = CROPS.map((product) => ({
    ...product,
    category: product.category || 'Vegetables',
    status: 'approved',
    dateSown: product.dateSown || '2026-08-01',
    procurementDate: product.procurementDate || product.harvest || '2026-11-20',
    fertilizersUsed: product.fertilizersUsed || 'Organic Compost',
  }));

  const products = [...createPendingSeedProducts(), ...approvedProducts];

  const orders = ORDERS.map((order) => {
    const product = CROPS.find((item) => item.id === order.cropId);
    const farmer = FARMERS[order.farmerId];
    return {
      ...order,
      farmerName: farmer?.name || 'Tamil Nadu Farmer',
      productName: product?.name || order.productName || 'Farm Produce',
      productNameTa: product?.nameTa || '',
      cropImage: product?.image || resolveCropImage(product?.name),
    };
  });

  return { users, products, orders };
}

function readPersistedData() {
  const defaults = createDefaultData();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaults));
      return defaults;
    }
    const parsed = JSON.parse(raw);
    const users = Array.isArray(parsed.users) && parsed.users.length
      ? parsed.users.filter((u) => ['farmer', 'customer'].includes(u.role))
      : defaults.users;
    const products = Array.isArray(parsed.products) && parsed.products.length
      ? parsed.products.map((p) => ({ ...p, status: p.status || 'approved' }))
      : defaults.products;
    const orders = Array.isArray(parsed.orders) && parsed.orders.length
      ? parsed.orders
      : defaults.orders;
    return { users, products, orders };
  } catch (error) {
    console.error('Failed to restore Namma Vivasayi app data from localStorage:', error);
    return defaults;
  }
}

function readSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return { currentUserId: null, adminUnlocked: false };
    const parsed = JSON.parse(raw);
    return {
      currentUserId: parsed.currentUserId || null,
      adminUnlocked: Boolean(parsed.adminUnlocked),
    };
  } catch {
    return { currentUserId: null, adminUnlocked: false };
  }
}

function createId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function generateOtp() {
  if (globalThis.crypto?.getRandomValues) {
    const buf = new Uint32Array(1);
    globalThis.crypto.getRandomValues(buf);
    return String(buf[0] % 1000000).padStart(6, '0');
  }
  return String(Math.floor(Math.random() * 1000000)).padStart(6, '0');
}

export function AppStateProvider({ children }) {
  const [data, setData] = useState(readPersistedData);
  const initialSession = useMemo(readSession, []);
  const [currentUserId, setCurrentUserId] = useState(initialSession.currentUserId);
  const [adminUnlocked, setAdminUnlocked] = useState(initialSession.adminUnlocked);
  const [otpChallenge, setOtpChallenge] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Failed to persist Namma Vivasayi app data:', error);
    }
  }, [data]);

  useEffect(() => {
    try {
      sessionStorage.setItem(
        SESSION_KEY,
        JSON.stringify({ currentUserId, adminUnlocked }),
      );
    } catch {
      // Ignore storage failures
    }
  }, [currentUserId, adminUnlocked]);

  const dismissToast = useCallback(() => setToast(null), []);

  const showToast = useCallback((nextToast) => {
    const id = Date.now();
    setToast({ id, ...nextToast });
    if (!nextToast.persistent) {
      setTimeout(() => {
        setToast((current) => (current?.id === id ? null : current));
      }, nextToast.duration || 4500);
    }
  }, []);

  const currentUser = useMemo(
    () => data.users.find((u) => u.id === currentUserId) || null,
    [data.users, currentUserId],
  );

  const farmers = useMemo(
    () => data.users.filter((u) => u.role === 'farmer'),
    [data.users],
  );

  const unlockAdmin = useCallback((code) => {
    if (String(code).trim() !== ADMIN_PASSCODE) {
      return false;
    }
    setCurrentUserId(null);
    setOtpChallenge(null);
    setAdminUnlocked(true);
    return true;
  }, []);

  const logout = useCallback(() => {
    setOtpChallenge(null);
    setCurrentUserId(null);
    setAdminUnlocked(false);
  }, []);

  const signUp = useCallback((details) => {
    const role = details.role;
    if (!['farmer', 'customer'].includes(role)) throw new Error('invalidAccountRole');
    const email = details.email.trim().toLowerCase();
    if (data.users.some((u) => u.email.toLowerCase() === email)) {
      throw new Error('emailAlreadyRegistered');
    }

    const user = {
      id: createId(role),
      role,
      email,
      name: details.name.trim(),
      ...(role === 'farmer'
        ? {
            age: String(details.age).trim(),
            village: details.village.trim(),
            district: details.village.trim(),
            pattaNumber: details.pattaNumber.trim(),
            farmerCode: details.farmerCode.trim(),
          }
        : {
            address: details.address.trim(),
          }),
    };

    setData((prev) => ({
      ...prev,
      users: [...prev.users, user],
    }));
    setAdminUnlocked(false);
    setCurrentUserId(user.id);
    setOtpChallenge(null);
    return user;
  }, [data.users]);

  const sendEmailOtp = useCallback((emailAddress, expectedRole) => {
    const email = emailAddress.trim().toLowerCase();
    const user = data.users.find((u) => u.email.toLowerCase() === email);
    if (!user) throw new Error('accountNotFound');
    if (expectedRole && user.role !== expectedRole) throw new Error('wrongRoleAccount');

    const code = generateOtp();
    setOtpChallenge({ email, code, expiresAt: Date.now() + 5 * 60 * 1000 });
    return code;
  }, [data.users]);

  const verifyEmailOtp = useCallback((emailAddress, code, expectedRole) => {
    const email = emailAddress.trim().toLowerCase();
    if (!otpChallenge || otpChallenge.email !== email || otpChallenge.expiresAt < Date.now()) {
      setOtpChallenge(null);
      return { ok: false, reason: 'otpExpired' };
    }
    if (otpChallenge.code !== String(code).trim()) {
      return { ok: false, reason: 'invalidOtp' };
    }
    const user = data.users.find((u) => u.email.toLowerCase() === email);
    if (!user) return { ok: false, reason: 'accountNotFound' };
    if (expectedRole && user.role !== expectedRole) return { ok: false, reason: 'wrongRoleAccount' };

    setAdminUnlocked(false);
    setCurrentUserId(user.id);
    setOtpChallenge(null);
    return { ok: true, user };
  }, [data.users, otpChallenge]);

  const addProduct = useCallback((details) => {
    if (currentUser?.role !== 'farmer') throw new Error('farmerLoginRequired');
    const price = Number(details.price);
    const stock = Number(details.stock);
    if (
      !details.name?.trim()
      || !details.dateSown
      || !details.procurementDate
      || !details.fertilizersUsed?.trim()
      || !Number.isFinite(price)
      || price <= 0
      || !Number.isInteger(stock)
      || stock < 1
    ) {
      throw new Error('invalidCropForm');
    }

    const product = {
      id: createId('crop'),
      name: details.name.trim(),
      nameTa: details.nameTa?.trim() || details.name.trim(),
      category: details.category || 'Vegetables',
      image: resolveCropImage(details.name, details.image),
      farmerId: currentUser.id,
      farmerName: currentUser.name,
      district: currentUser.village || currentUser.district || 'Tamil Nadu',
      pattaNumber: currentUser.pattaNumber || '',
      farmerCode: currentUser.farmerCode || '',
      dateSown: details.dateSown,
      procurementDate: details.procurementDate,
      harvest: details.procurementDate,
      fertilizersUsed: details.fertilizersUsed.trim(),
      price,
      stock,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    setData((prev) => {
      const next = {
        ...prev,
        products: [product, ...prev.products],
      };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Effect will also persist
      }
      return next;
    });
    return product;
  }, [currentUser]);

  const markOrderReady = useCallback((orderId) => {
    setData((prev) => ({
      ...prev,
      orders: prev.orders.map((order) => (
        order.id === orderId && order.farmerId === currentUser?.id && order.status === 'confirmed'
          ? { ...order, status: 'ready', readyAt: new Date().toISOString() }
          : order
      )),
    }));
  }, [currentUser]);

  const placeDirectOrder = useCallback((productId, qty) => {
    if (currentUser?.role !== 'customer') throw new Error('customerLoginRequired');
    const product = data.products.find((p) => p.id === productId);
    if (!product || product.status !== 'approved') throw new Error('productNotAvailable');
    const quantity = Number(qty);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > product.stock) {
      throw new Error('invalidQuantity');
    }

    const order = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      cropId: product.id,
      productName: product.name,
      productNameTa: product.nameTa || product.name,
      cropImage: product.image || resolveCropImage(product.name),
      farmerId: product.farmerId,
      farmerName: product.farmerName || farmers.find((f) => f.id === product.farmerId)?.name || 'Farmer',
      qty: quantity,
      unitPrice: product.price,
      total: quantity * product.price,
      status: 'placed',
      customerId: currentUser.id,
      customerEmail: currentUser.email,
      customerName: currentUser.name,
      customerAddress: currentUser.address,
      date: new Date().toISOString().slice(0, 10),
      createdAt: new Date().toISOString(),
      paymentStatus: 'demo-approved',
    };

    setData((prev) => ({
      ...prev,
      products: prev.products.map((p) => (
        p.id === product.id ? { ...p, stock: Math.max(0, p.stock - quantity) } : p
      )),
      orders: [order, ...prev.orders],
    }));

    return order;
  }, [currentUser, data.products, farmers]);

  const approveProduct = useCallback((productId) => {
    if (!adminUnlocked) return;
    setData((prev) => ({
      ...prev,
      products: prev.products.map((p) => (
        p.id === productId ? { ...p, status: 'approved', approvedAt: new Date().toISOString() } : p
      )),
    }));
  }, [adminUnlocked]);

  const rejectProduct = useCallback((productId) => {
    if (!adminUnlocked) return;
    setData((prev) => ({
      ...prev,
      products: prev.products.map((p) => (
        p.id === productId ? { ...p, status: 'rejected' } : p
      )),
    }));
  }, [adminUnlocked]);

  const confirmOrder = useCallback((orderId) => {
    if (!adminUnlocked) return;
    setData((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (
        o.id === orderId && o.status === 'placed'
          ? { ...o, status: 'confirmed', confirmedAt: new Date().toISOString() }
          : o
      )),
    }));
  }, [adminUnlocked]);

  const markOrderDelivered = useCallback((orderId) => {
    if (!adminUnlocked) return;
    setData((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (
        o.id === orderId && o.status === 'ready'
          ? { ...o, status: 'delivered', deliveredAt: new Date().toISOString() }
          : o
      )),
    }));
  }, [adminUnlocked]);

  const value = {
    currentUser,
    adminUnlocked,
    otpChallenge,
    toast,
    showToast,
    dismissToast,
    users: data.users,
    farmers,
    products: data.products,
    orders: data.orders,
    unlockAdmin,
    logout,
    signUp,
    sendEmailOtp,
    verifyEmailOtp,
    addProduct,
    markOrderReady,
    placeDirectOrder,
    approveProduct,
    rejectProduct,
    confirmOrder,
    markOrderDelivered,
  };

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) throw new Error('useAppState must be used within an AppStateProvider');
  return context;
}
