import React from 'react'
import { Container, Logo, LogoutBtn } from '../../index'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

function Header() {
  const authStatus = useSelector((state) => state.auth.status)
  const navigate = useNavigate()
  const location = useLocation()

const navItems = [
  {
    name: 'Home',
    slug: '/',
    active: true,
  },
  {
    name: 'Dashboard',
    slug: '/dashboard', // ✅ make sure you have this route later
    active: authStatus,
  },
  {
    name: 'Market',
    slug: '/coins', // ✅ corrected from '/market'
    active: authStatus,
  },
  {
    name: 'Portfolio',
    slug: '/wallet', // ✅ corrected from '/portfolio'
    active: authStatus,
  },
  {
    name: 'Login',
    slug: '/login',
    active: !authStatus,
  },
  {
    name: 'Signup',
    slug: '/signup',
    active: !authStatus,
  },
]


  return (
    <header className='py-3 shadow bg-gray-500'>
      <Container>
        <nav className='flex items-center justify-between flex-wrap'>
          {/* Logo */}
          <div className='mr-4'>
            <Link to='/'>
              <Logo width='70px' />
            </Link>
          </div>

          {/* Navigation Links */}
          <ul className='flex flex-wrap items-center gap-3 ml-auto'>
            {navItems.map(
              (item) =>
                item.active && (
                  <li key={item.name}>
                    <button
                      onClick={() => navigate(item.slug)}
                      className={`inline-block px-6 py-2 duration-200 rounded-full ${
                        location.pathname === item.slug
                          ? 'bg-blue-300 text-white'
                          : 'hover:bg-blue-100'
                      }`}
                    >
                      {item.name}
                    </button>
                  </li>
                )
            )}

            {/* Logout button for logged-in users */}
            {authStatus && (
              <li>
                <LogoutBtn />
              </li>
            )}
          </ul>
        </nav>
      </Container>
    </header>
  )
}

export default Header
