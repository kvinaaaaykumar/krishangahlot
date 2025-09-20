import React, { useState } from 'react';
import logo from '../assets/logo.png';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'hi' ? 'en' : 'hi';
    i18n.changeLanguage(newLang);
  };

  return (
    <>
      <nav className="bg-[#ff7e54] fixed hover:bg-[#e6704a] focus:ring-4 focus:ring-[#ff7e54] w-full top-0 left-0 z-50 md:p-4 lg:p-4">
        <div className="container mx-auto flex justify-between items-center p-[15px] lg:p-2">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <Link to={'/'} className="text-white">
              <img src={logo} alt="Logo" className="h-10" />
            </Link>
            <Link
              to={'/'}
              className="text-white text-2xl md:text-3xl font-bold"
            >
              {t('name')}
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 font-semibold">
            <Link to={'/'} className="text-white hover:text-gray-200 text-lg">{t('nav1')}</Link>
            <Link to={'/AboutPage'} className="text-white hover:text-gray-200 text-lg">{t('nav2')}</Link>
            <Link to={"/GalleryPage"} className="text-white hover:text-gray-200 text-lg">{t('nav3')}</Link>
            <Link to={"/Community"} className="text-white hover:text-gray-200 text-lg">{t('nav4')}</Link>
            <Link to={"/ContactPage"} className="text-white hover:text-gray-200 text-lg">{t('nav5')}</Link>
            <span
              className="cursor-pointer text-white hover:text-gray-200 text-lg"
              onClick={toggleLanguage}
            >
              {t('toggleLanguage')}
            </span>
          </div>

          {/* Mobile Button */}
          <div className="md:hidden">
            <button
              id="menu-btn"
              className="text-white focus:outline-none"
              onClick={toggleMobileMenu}
            >
              {mobileMenuOpen ? (
                <AiOutlineClose className="w-7 h-7" />
              ) : (
                <AiOutlineMenu className="w-7 h-7" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <div
          className={`fixed inset-0 bg-black bg-opacity-50 transition-opacity duration-300 md:hidden ${
            mobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
          onClick={toggleMobileMenu}
        ></div>

        {/* Mobile Menu Panel (Slide from Left) */}
        <div
          className={`fixed top-0 left-0 h-full w-3/4 sm:w-1/2 bg-[#ff7e54] shadow-lg transform transition-transform duration-300 md:hidden flex flex-col pt-20 space-y-6 px-6 ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <Link to={'/'} className="text-white text-xl font-semibold" onClick={toggleMobileMenu}>{t('nav1')}</Link>
          <Link to={'/AboutPage'} className="text-white text-xl font-semibold" onClick={toggleMobileMenu}>{t('nav2')}</Link>
          <Link to={"/GalleryPage"} className="text-white text-xl font-semibold" onClick={toggleMobileMenu}>{t('nav3')}</Link>
          <Link to={"/Community"} className="text-white text-xl font-semibold" onClick={toggleMobileMenu}>{t('nav4')}</Link>
          <Link to={"/ContactPage"} className="text-white text-xl font-semibold" onClick={toggleMobileMenu}>{t('nav5')}</Link>
          <span
            className="cursor-pointer text-white text-xl font-semibold"
            onClick={() => { toggleLanguage(); toggleMobileMenu(); }}
          >
            {t('toggleLanguage')}
          </span>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
