import { Outlet, useLocation } from 'react-router';
import Header from '@/components/layout/Header';
import  Background from '@/components/layout/Background';
import Footer from '@/components/layout/Footer';

function AppLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen p-1 flex flex-col gap-2 relative">
      <Background />
      <Header />
      <main className='flex-1'>
        <Outlet />
      </main>
      {location.pathname !== '/login' && location.pathname !== '/signup' && <Footer />}
    </div>
  );
}

export default AppLayout;
