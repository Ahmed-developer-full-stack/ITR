import Sidebar from '../components/Sidebar';
import { Outlet } from 'react-router-dom';
import Footer from '@/components/Footer';

const DashboardLayout = () => {
  return (
    <div className="min-h-screen bg-[#A4B1FF]">
      <Sidebar />
      <main className="md:mr-80 min-h-screen">
        <Outlet />
        <Footer />
      </main>
    </div>
  );
};

export default DashboardLayout;