import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const authStatus = useSelector((state) => state.auth.status);

  const sidebarItems = [
    { name: 'Dashboard', slug: '/', active: true },
    { name: 'Portfolio', slug: '/portfolio', active: authStatus },
    { name: 'Market', slug: '/market', active: true },
    { name: 'Transactions', slug: '/transactions', active: authStatus },
  ];

  return (
    <div className="h-screen w-60 bg-gray-800 text-white p-4 flex flex-col gap-4">
      <h2 className="text-2xl font-semibold mb-6">CryptoX</h2>
      {sidebarItems.map(
        (item) =>
          item.active && (
            <button
              key={item.name}
              onClick={() => navigate(item.slug)}
              className={`text-left px-4 py-2 rounded-lg transition ${
                location.pathname === item.slug
                  ? 'bg-gray-700'
                  : 'hover:bg-gray-700'
              }`}
            >
              {item.name}
            </button>
          )
      )}
    </div>
  );
};

export default Sidebar;
