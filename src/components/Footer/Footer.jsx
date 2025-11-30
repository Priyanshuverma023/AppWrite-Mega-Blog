import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../Logo';

function Footer() {
  return (
    <section className="py-10 bg-gray-200 border-t">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap gap-6">

          <div className="w-full md:w-1/2 lg:w-5/12 p-6">
            <div className="flex flex-col h-full justify-between">
                      <Logo width="120px" variant="wordmark" />
              <p className="text-sm text-gray-600 mt-4">
                © 2023. All Rights Reserved.
              </p>
            </div>
          </div>

          <div className="w-full md:w-1/2 lg:w-2/12 p-6">
            <h3 className="uppercase text-gray-600 font-semibold mb-4 text-xs">
              Company
            </h3>
            <ul className="space-y-3">
              <li><Link className="hover:text-blue-600" to="/">Features</Link></li>
              <li><Link className="hover:text-blue-600" to="/">Pricing</Link></li>
              <li><Link className="hover:text-blue-600" to="/">Affiliate</Link></li>
              <li><Link className="hover:text-blue-600" to="/">Press Kit</Link></li>
            </ul>
          </div>

          <div className="w-full md:w-1/2 lg:w-2/12 p-6">
            <h3 className="uppercase text-gray-600 font-semibold mb-4 text-xs">
              Support
            </h3>
            <ul className="space-y-3">
              <li><Link className="hover:text-blue-600" to="/">Account</Link></li>
              <li><Link className="hover:text-blue-600" to="/">Help</Link></li>
              <li><Link className="hover:text-blue-600" to="/">Contact Us</Link></li>
              <li><Link className="hover:text-blue-600" to="/">Customer Support</Link></li>
            </ul>
          </div>

          <div className="w-full md:w-1/2 lg:w-3/12 p-6">
            <h3 className="uppercase text-gray-600 font-semibold mb-4 text-xs">
              Legals
            </h3>
            <ul className="space-y-3">
              <li><Link className="hover:text-blue-600" to="/">Terms</Link></li>
              <li><Link className="hover:text-blue-600" to="/">Privacy</Link></li>
              <li><Link className="hover:text-blue-600" to="/">Licensing</Link></li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Footer;
