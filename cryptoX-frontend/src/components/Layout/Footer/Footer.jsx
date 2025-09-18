import React from 'react'
import { Link } from 'react-router-dom'
import Logo from '../Logo'

function Footer() {
  return (
    <section className="relative overflow-hidden py-10 bg-gray-800 text-white border-t-2 border-t-gray-600">
      <div className="relative z-10 mx-auto max-w-7xl px-4">
        <div className="-m-6 flex flex-wrap">
          {/* Brand Info */}
          <div className="w-full p-6 md:w-1/2 lg:w-5/12">
            <div className="flex h-full flex-col justify-between">
              <div className="mb-4 inline-flex items-center">
                <Logo width="100px" />
              </div>
              <p className="text-sm text-gray-400">
                CryptoX is your trusted platform for tracking and managing your crypto & stock portfolio securely and efficiently.
              </p>
              <p className="mt-4 text-sm text-gray-500">
                &copy; {new Date().getFullYear()} CryptoX. All rights reserved by Shivaprasad.
              </p>
            </div>
          </div>

          {/* CryptoX Links */}
          <div className="w-full p-6 md:w-1/2 lg:w-2/12">
            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase text-gray-400 tracking-wide">Platform</h3>
              <ul>
                <li className="mb-3">
                  <Link to="/" className="text-base text-gray-300 hover:text-white">Home</Link>
                </li>
                <li className="mb-3">
                  <Link to="/portfolio" className="text-base text-gray-300 hover:text-white">Portfolio</Link>
                </li>
                <li>
                  <Link to="/markets" className="text-base text-gray-300 hover:text-white">Markets</Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Resources */}
          <div className="w-full p-6 md:w-1/2 lg:w-2/12">
            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase text-gray-400 tracking-wide">Resources</h3>
              <ul>
                <li className="mb-3">
                  <Link to="/blog" className="text-base text-gray-300 hover:text-white">Blog</Link>
                </li>
                <li className="mb-3">
                  <Link to="/faq" className="text-base text-gray-300 hover:text-white">FAQs</Link>
                </li>
                <li>
                  <Link to="/support" className="text-base text-gray-300 hover:text-white">Support</Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Legal */}
          <div className="w-full p-6 md:w-1/2 lg:w-3/12">
            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase text-gray-400 tracking-wide">Legal</h3>
              <ul>
                <li className="mb-3">
                  <Link to="/terms" className="text-base text-gray-300 hover:text-white">Terms & Conditions</Link>
                </li>
                <li className="mb-3">
                  <Link to="/privacy" className="text-base text-gray-300 hover:text-white">Privacy Policy</Link>
                </li>
                <li>
                  <Link to="/security" className="text-base text-gray-300 hover:text-white">Security</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Footer
