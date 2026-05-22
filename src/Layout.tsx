import { useState } from 'react';
import { Icon } from '@iconify/react';
import Sidebar from './layouts/sidebar';

const Layout = ({ children }) => {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const toggleMobileSidebar = () => {
    setIsMobileSidebarOpen(!isMobileSidebarOpen);
  };

  return (
    <div className="min-h-screen">
      <Sidebar isOpen={isMobileSidebarOpen} onClose={() => setIsMobileSidebarOpen(false)} />

      {/* Mobile menu button */}
      <button
        onClick={toggleMobileSidebar}
        className="fixed top-1 left-1 z-10 lg:hidden bg-white p-1 rounded-lg shadow-lg border border-slate-200 hover:bg-slate-50 transition"
        aria-label="Toggle sidebar"
      >
        <Icon icon='tabler:menu-2' width="20" height="20" className="text-slate-700" />
      </button>

      <main className="lg:ml-256 min-h-screen px-4 py-6 sm:px-6 xl:px-8">
        {children}
      </main>

      {/* Mobile overlay */}
      {isMobileSidebarOpen && (
        <div
          className="fixed inset-0 z-10 bg-black/60 lg:hidden"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default Layout;
