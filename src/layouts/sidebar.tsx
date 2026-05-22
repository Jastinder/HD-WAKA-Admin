import { useNavigate } from 'react-router-dom';
import { NavLink, Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import logo from "../assets/img/logo.svg";

const Sidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  const pages = [
    {
      id: 'Dashboard',
      title: 'Dashboard',
      link: '/dashboard',
      icon: 'akar-icons:grid',
    },
    {
      id: 'Users',
      title: 'Users',
      link: '#',
      icon: 'lucide:users',
    },
    {
      id: 'Drivers',
      title: 'Drivers',
      link: '#',
      icon: 'lucide:users',
    },
    {
      id: 'Profile',
      title: 'Profile Settings',
      link: '#',
      icon: 'uiw:setting-o',
    },
  ];

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigate("/");
    window.location.reload();
  };

  return (
    <aside className={`fixed gap-4 inset-y-0 left-0 z-20 w-256 flex-col justify-between bg-[#F2F6FA] p-6 transition-transform duration-300 ease-in-out lg:translate-x-0 lg:fixed lg:flex ${isOpen ? 'translate-x-0 flex' : '-translate-x-full hidden lg:flex'
      }`}>
      <div className="shrink-0 flex justify-center">
        <Link to="/dashboard" className="inline-flex items-center justify-center" onClick={onClose}>
          <img src={logo} alt="Logo" className="h-20 w-auto object-contain" />
        </Link>
      </div>
      <div className="overflow-y-auto no-scrollbar flex-1">
        {pages.map((page) => (
          page.link === '#' ? (
            <button
              key={page.id}
              onClick={onClose}
              className="my-2 group flex w-full items-center gap-3 rounded-4 px-4 py-14 text-14! text-para font-medium transition hover:bg-primary/10 hover:text-primary"
            >
              <Icon icon={page.icon} width="18" height="18" />
              <span>{page.title}</span>
            </button>
          ) : (
            <NavLink
              key={page.id}
              to={page.link}
              onClick={onClose}
              className={({ isActive }) =>
                `my-2 group flex items-center gap-3 rounded-4 px-4 py-14 text-14! text-para font-medium transition ${isActive
                  ? 'bg-primary text-white'
                  : 'hover:bg-primary/10 hover:text-primary'
                }`
              }
            >
              <Icon icon={page.icon} width="18" height="18" />
              <span>{page.title}</span>
            </NavLink>
          )
        ))}
      </div>

      <button
        type="button"
        onClick={() => {
          handleLogout();
          onClose();
        }}
        className="h-50 flex items-center justify-center gap-3 rounded-4 border text-para font-medium! border-black/10 bg-white px-4 py-3 text-14! hover:border-primary/10 hover:bg-primary/10 hover:text-primary"
      >
        <Icon icon="solar:logout-outline" width="20" height="20" />
        Log Out
      </button>
    </aside>
  );
};
export default Sidebar;
