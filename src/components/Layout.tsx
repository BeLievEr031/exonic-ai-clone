import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const Layout = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-[70px]">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
