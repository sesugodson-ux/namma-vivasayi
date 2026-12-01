import { useMemo } from 'react';
import { Package, Store, User } from 'lucide-react';
import { Outlet, useNavigate } from 'react-router-dom';
import AppShell from '../components/AppShell';
import { useAppState } from '../context/AppStateContext';
import { useLanguage } from '../context/LanguageContext';

export default function CustomerLayout() {
  const { t } = useLanguage();
  const { currentUser, orders, logout } = useAppState();
  const navigate = useNavigate();

  const activeOrdersCount = useMemo(
    () => orders.filter((o) => o.customerId === currentUser?.id && o.status !== 'delivered').length,
    [orders, currentUser?.id],
  );

  const tabs = [
    {
      id: 'market',
      to: '/customer/market',
      matchPrefix: '/customer/crop',
      label: t('tabMarket', 'Market'),
      icon: Store,
    },
    {
      id: 'orders',
      to: '/customer/orders',
      label: t('tabMyOrders', 'My Orders'),
      icon: Package,
      badge: activeOrdersCount,
    },
    {
      id: 'profile',
      to: '/customer/profile',
      label: t('tabProfile', 'Profile'),
      icon: User,
    },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <AppShell
      tabs={tabs}
      showLogout
      onLogout={handleLogout}
      roleBadge={t('roleCustomer', 'Customer')}
    >
      <Outlet />
    </AppShell>
  );
}
