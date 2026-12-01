import { useMemo } from 'react';
import { Home as HomeIcon, PackageCheck, PlusCircle } from 'lucide-react';
import { Outlet, useNavigate } from 'react-router-dom';
import AppShell from '../components/AppShell';
import { useAppState } from '../context/AppStateContext';
import { useLanguage } from '../context/LanguageContext';

export default function FarmerLayout() {
  const { t } = useLanguage();
  const { currentUser, orders, logout } = useAppState();
  const navigate = useNavigate();

  const confirmedOrdersCount = useMemo(
    () => orders.filter((o) => o.farmerId === currentUser?.id && o.status === 'confirmed').length,
    [orders, currentUser?.id],
  );

  const tabs = [
    { id: 'home', to: '/farmer/home', label: t('tabHome', 'Home'), icon: HomeIcon },
    { id: 'add-crop', to: '/farmer/add-crop', label: t('tabAddCrop', 'Add Crop'), icon: PlusCircle },
    { id: 'status', to: '/farmer/status', label: t('tabStatus', 'Status'), icon: PackageCheck, badge: confirmedOrdersCount },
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
      roleBadge={t('roleFarmer', 'Farmer')}
    >
      <Outlet />
    </AppShell>
  );
}
