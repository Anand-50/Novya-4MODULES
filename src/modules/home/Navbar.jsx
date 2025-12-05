
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaUser, FaSignOutAlt, FaCog, FaBars, FaTimes, FaGlobe, FaChevronDown } from 'react-icons/fa';
import novyaLogo from './assets/NOVYA LOGO.png';
import LandVoiceControl from './LandVoiceControl';

function Navbar() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [activeLink, setActiveLink] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिंदी' },
    { code: 'te', name: 'తెలుగు' },
    { code: 'ta', name: 'தமிழ்' },
    { code: 'ml', name: 'മലയാളം' },
    { code: 'kn', name: 'ಕನ್ನಡ' },
  ];

  // Check if current language needs compact styling
  const needsCompactStyle = ['ta', 'ml', 'kn'].includes(i18n.language);

  const handleLanguageChange = (lang) => {
    i18n.changeLanguage(lang);
    setShowLangDropdown(false);
  };

  useEffect(() => {
    document.title = `${t('navbar.title')} | NOVYA - Your Smart Learning Platform`;
    
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      if (window.innerWidth > 992) {
        setIsMobileMenuOpen(false);
        setShowLangDropdown(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [t]);

  // Enhanced useEffect to check login status
  useEffect(() => {
    const checkLoginStatus = () => {
      const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
      const userData = localStorage.getItem('user');
      
      setIsLoggedIn(loggedIn);
      setUser(userData ? JSON.parse(userData) : null);
      setActiveLink(window.location.pathname);
    };

    checkLoginStatus();
    window.addEventListener('storage', checkLoginStatus);
    window.addEventListener('loginStatusChanged', checkLoginStatus);

    return () => {
      window.removeEventListener('storage', checkLoginStatus);
      window.removeEventListener('loginStatusChanged', checkLoginStatus);
    };
  }, [location.pathname]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showProfileDropdown && !event.target.closest('.position-relative')) {
        setShowProfileDropdown(false);
      }
      if (showLangDropdown && !event.target.closest('.lang-container')) {
        setShowLangDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showProfileDropdown, showLangDropdown]);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
    localStorage.removeItem('userToken');
    localStorage.removeItem('userRole');
    
    setIsLoggedIn(false);
    setUser(null);
    setShowProfileDropdown(false);
    
    window.dispatchEvent(new Event('loginStatusChanged'));
    navigate('/login');
  };

  const navItems = [
    { name: t('navbar.links.home'), path: '/' },
    { name: t('navbar.links.courses'), path: '/courses' },
    { name: t('navbar.links.freeDemo'), path: '/free-demo' },
    { name: t('navbar.links.pricing'), path: '/pricing' },
    { name: t('navbar.links.faqs'), path: '/faqs' },
    { name: t('navbar.links.contact'), path: '/contact' }
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Dynamic styles based on language
  const getNavbarWidth = () => needsCompactStyle ? '98%' : '90%';
  const getNavbarMaxWidth = () => needsCompactStyle ? '1800px' : '1400px';
  const getNavbarPadding = () => needsCompactStyle ? '0.8rem 1rem' : '1rem 2rem';
  const getNavbarGap = () => needsCompactStyle ? '0.3rem' : '1rem';

  const getLogoHeight = () => needsCompactStyle ? '45px' : '60px';
  const getLogoGap = () => needsCompactStyle ? '6px' : '12px';
  const getLogoFontSize = () => needsCompactStyle ? '1.4rem' : '1.8rem';

  const getNavPadding = () => needsCompactStyle ? '0.3rem 0.6rem' : '0.5rem 1rem';
  const getNavItemPadding = () => needsCompactStyle ? '0.35rem 0.6rem' : '0.5rem 1.2rem';
  const getNavItemFontSize = () => needsCompactStyle ? '0.78rem' : '0.95rem';
  const getNavContainerMaxWidth = () => needsCompactStyle ? 'calc(100% - 350px)' : 'calc(100% - 400px)';

  const getRightControlsMaxWidth = () => needsCompactStyle ? '280px' : '320px';
  const getRightControlsGap = () => needsCompactStyle ? '0.4rem' : '0.75rem';

  const getLangButtonWidth = () => needsCompactStyle ? '90px' : '120px';
  const getLangButtonPadding = () => needsCompactStyle ? '0.35rem 0.7rem' : '0.5rem 1rem';
  const getLangButtonFontSize = () => needsCompactStyle ? '0.75rem' : '0.9rem';
  const getLangDisplayText = () => needsCompactStyle ? (t('navbar.language') || 'Lang') : (t('navbar.language') || 'Language');

  const getProfileWidth = () => needsCompactStyle ? '100px' : '140px';
  const getProfilePadding = () => needsCompactStyle ? '0.35rem 0.7rem' : '0.5rem 1rem';
  const getProfileFontSize = () => needsCompactStyle ? '0.78rem' : '0.9rem';
  const getProfileImageSize = () => needsCompactStyle ? '28px' : '36px';
  const getProfileNameMaxWidth = () => needsCompactStyle ? '50px' : '80px';

  const getLoginButtonWidth = () => needsCompactStyle ? '100px' : '140px';
  const getLoginButtonPadding = () => needsCompactStyle ? '6px 14px' : '10px 24px';
  const getLoginButtonFontSize = () => needsCompactStyle ? '0.82rem' : '1rem';

  const getElementHeight = () => needsCompactStyle ? '36px' : '44px';

  // Function to handle hover effects on regular elements
  const handleMouseEnter = (e, scale = 1.05) => {
    e.currentTarget.style.transform = `scale(${scale})`;
    e.currentTarget.style.transition = 'transform 0.2s ease';
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = 'scale(1)';
  };

  return (
    <div style={{ paddingTop: windowWidth > 992 ? '90px' : '80px' }}>
      <motion.nav
        className="shadow-sm fixed-top"
        style={{
          margin: windowWidth > 992 ? '20px auto' : '0',
          width: windowWidth > 992 ? getNavbarWidth() : '100%',
          maxWidth: windowWidth > 992 ? getNavbarMaxWidth() : '100%',
          borderRadius: windowWidth > 992 ? '50px' : '0',
          background: 'linear-gradient(90deg, rgba(255, 255, 255, 0.95), rgb(255, 255, 255))',
          backdropFilter: 'blur(12px)',
          border: windowWidth > 992 ? '1px solid rgba(0, 0, 0, 0.05)' : 'none',
          zIndex: 1030,
          padding: windowWidth > 992 ? getNavbarPadding() : '1rem 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
          gap: windowWidth > 992 ? getNavbarGap() : '1rem',
        }}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 70, damping: 14 }}
      >
        {/* Logo Section */}
        <motion.div
          className="d-flex align-items-center"
          style={{ 
            flex: windowWidth > 992 ? '0 0 auto' : '1',
            minWidth: windowWidth > 992 ? 'auto' : '0',
            zIndex: 1031,
            maxWidth: needsCompactStyle ? '180px' : '200px'
          }}
        >
          {windowWidth <= 992 && (
            <button
              onClick={toggleMobileMenu}
              className="btn p-0 me-3"
              style={{ 
                background: 'transparent', 
                border: 'none', 
                flexShrink: 0, 
                zIndex: 1032,
                transition: 'transform 0.2s ease',
                transform: 'scale(1)'
              }}
              onMouseEnter={(e) => handleMouseEnter(e, 0.9)}
              onMouseLeave={handleMouseLeave}
            >
              {isMobileMenuOpen ? (
                <FaTimes size={24} color="#2D5D7B" />
              ) : (
                <FaBars size={24} color="#2D5D7B" />
              )}
            </button>
          )}
          
          <div
            className="fw-bold fs-3 d-flex align-items-center"
            style={{ 
              flexShrink: 0, 
              zIndex: 1031,
              transition: 'transform 0.2s ease',
              transform: 'scale(1)'
            }}
            onMouseEnter={(e) => handleMouseEnter(e, windowWidth > 992 ? 1.05 : 1)}
            onMouseLeave={handleMouseLeave}
          >
            <Link 
              to="/" 
              style={{ 
                textDecoration: 'none', 
                display: 'flex', 
                alignItems: 'center',
                gap: getLogoGap()
              }}
            >
              <img
                src={novyaLogo}
                alt="NOVYA Logo"
                style={{ 
                  height: getLogoHeight(), 
                  width: 'auto', 
                  maxWidth: needsCompactStyle ? '140px' : '180px', 
                  objectFit: 'contain', 
                  display: 'block',
                  flexShrink: 0
                }}
              />
              <motion.span
                style={{
                  background: 'linear-gradient(90deg, #2D5D7B 0%, #4a8db7 25%, #FF6B6B 50%, #FFD166 75%, #2D5D7B 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                  fontWeight: '800',
                  fontSize: windowWidth > 768 ? getLogoFontSize() : (needsCompactStyle ? '1.2rem' : '1.5rem'),
                  letterSpacing: needsCompactStyle ? '0.3px' : '1px',
                  fontFamily: "'Poppins', sans-serif",
                  backgroundSize: '200% auto',
                  animation: 'gradientText 3s ease infinite',
                  whiteSpace: 'nowrap'
                }}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                whileHover={{
                  backgroundPosition: 'right center',
                  transition: { duration: 1.5 }
                }}
              >
                NOVYA
              </motion.span>
            </Link>
          </div>
        </motion.div>

        {/* Desktop Navigation Links - Centered */}
        {windowWidth > 992 && (
          <motion.div 
            className="d-flex justify-content-center"
            style={{ 
              flex: '1 1 auto',
              minWidth: 0,
              maxWidth: getNavContainerMaxWidth(),
              overflow: 'hidden'
            }}
          >
            <div 
              className="d-flex align-items-center m-0 p-0 list-unstyled"
              style={{
                background: '#f7f9fb',
                borderRadius: '50px',
                padding: getNavPadding(),
                boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)',
                flexWrap: 'nowrap',
                overflowX: needsCompactStyle ? 'auto' : 'hidden',
                overflowY: 'hidden',
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
                maxWidth: '100%',
                WebkitOverflowScrolling: needsCompactStyle ? 'touch' : 'auto'
              }}
            >
              {navItems.map(({ name, path }) => (
                <li
                  key={name}
                  style={{ 
                    listStyle: 'none',
                    flexShrink: 0,
                    flex: '0 0 auto'
                  }}
                  onMouseEnter={() => setActiveLink(path)}
                  onMouseLeave={() => setActiveLink(window.location.pathname)}
                >
                  <Link
                    to={path}
                    className="fw-medium position-relative"
                    style={{
                      color: activeLink === path ? '#2D5D7B' : '#222831',
                      fontSize: getNavItemFontSize(),
                      textDecoration: 'none',
                      padding: getNavItemPadding(),
                      display: 'inline-block',
                      transition: 'color 0.3s ease, transform 0.2s ease',
                      whiteSpace: 'nowrap',
                      minWidth: 'max-content',
                      lineHeight: needsCompactStyle ? '1.2' : '1.4',
                      transform: 'scale(1)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(1.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  >
                    {name}
                    <motion.span
                      style={{
                        position: 'absolute',
                        bottom: '-2px',
                        left: '50%',
                        width: '0%',
                        height: '2px',
                        background: '#ff3d3d',
                        transform: 'translateX(-50%)',
                      }}
                      animate={{
                        width: activeLink === path ? (needsCompactStyle ? '70%' : '80%') : '0%',
                      }}
                      transition={{ duration: 0.3 }}
                    />
                  </Link>
                </li>
              ))}
            </div>
          </motion.div>
        )}

        {/* Right Side Controls */}
        <div 
          className="d-flex align-items-center" 
          style={{ 
            minHeight: getElementHeight(),
            flex: windowWidth > 992 ? '0 0 auto' : 'none',
            justifyContent: 'flex-end',
            gap: windowWidth > 992 ? getRightControlsGap() : '0.75rem',
            position: 'relative',
            zIndex: 1030,
            maxWidth: getRightControlsMaxWidth()
          }}
        >
          <div className="navbar-right">
            {/* ADD VOICE CONTROL HERE */}
            <LandVoiceControl />
          </div>

          {/* Language Dropdown - Only show in desktop view */}
          {windowWidth > 992 && (
            <div className="lang-container position-relative" style={{ zIndex: 1032 }}>
              <button
                className="btn position-relative d-flex align-items-center"
                onClick={() => setShowLangDropdown(!showLangDropdown)}
                style={{
                  background: '#f7f9fb',
                  borderRadius: '50px',
                  fontSize: getLangButtonFontSize(),
                  padding: getLangButtonPadding(),
                  border: '1px solid #e0e0e0',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  minWidth: getLangButtonWidth(),
                  justifyContent: 'center',
                  height: getElementHeight(),
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  transform: 'scale(1)',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05)';
                  e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.05)';
                }}
              >
                <FaGlobe size={needsCompactStyle ? 12 : 16} className={needsCompactStyle ? "me-1" : "me-2"} />
                <span style={{ flex: 1, textAlign: 'center' }}>
                  {getLangDisplayText()}
                </span>
                <FaChevronDown 
                  size={needsCompactStyle ? 9 : 10} 
                  style={{ 
                    marginLeft: needsCompactStyle ? '2px' : '5px',
                    transform: showLangDropdown ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.3s ease'
                  }} 
                />
              </button>
              <AnimatePresence>
                {showLangDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    style={{
                      position: 'absolute',
                      top: '100%',
                      right: 0,
                      backgroundColor: 'white',
                      border: '1px solid #ddd',
                      borderRadius: '8px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                      zIndex: 1033,
                      minWidth: needsCompactStyle ? '130px' : '150px',
                      maxHeight: needsCompactStyle ? '180px' : '200px',
                      overflowY: 'auto',
                      padding: needsCompactStyle ? '4px 0' : '8px 0',
                      marginTop: '5px'
                    }}
                  >
                    {languages.map((lang) => (
                      <div
                        key={lang.code}
                        className={`lang-item ${i18n.language === lang.code ? 'active' : ''}`}
                        onClick={() => handleLanguageChange(lang.code)}
                        style={{
                          padding: needsCompactStyle ? '6px 10px' : '10px 16px',
                          cursor: 'pointer',
                          fontSize: needsCompactStyle ? '12px' : '14px',
                          backgroundColor: i18n.language === lang.code ? '#f0f0f0' : 'transparent',
                          transition: 'background-color 0.2s, transform 0.2s ease',
                          transform: 'scale(1)'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = '#f8f9fa';
                          e.target.style.transform = 'scale(1.02)';
                        }}
                        onMouseLeave={(e) => {
                          if (i18n.language !== lang.code) e.target.style.backgroundColor = 'transparent';
                          e.target.style.transform = 'scale(1)';
                        }}
                      >
                        {lang.name}
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Profile Section or Login Button */}
          {isLoggedIn && user ? (
            <div
              className="position-relative"
              onClick={() => setShowProfileDropdown(!showProfileDropdown)}
              style={{ flexShrink: 0, zIndex: 1031 }}
            >
              <div
                className="d-flex align-items-center cursor-pointer"
                style={{
                  background: '#f7f9fb',
                  borderRadius: '50px',
                  padding: windowWidth > 576 ? getProfilePadding() : (needsCompactStyle ? '0.35rem' : '0.5rem'),
                  position: 'relative',
                  cursor: 'pointer',
                  minWidth: windowWidth > 768 ? getProfileWidth() : 'auto',
                  justifyContent: windowWidth > 768 ? 'flex-start' : 'center',
                  height: getElementHeight(),
                  transition: 'transform 0.2s ease',
                  transform: 'scale(1)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = `scale(${windowWidth > 992 ? 1.05 : 1})`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                }}
              >
                <img
                  src={user.profileImage || "https://randomuser.me/api/portraits/men/32.jpg"}
                  alt="Profile"
                  className="rounded-circle me-2"
                  style={{ 
                    width: getProfileImageSize(), 
                    height: getProfileImageSize(), 
                    objectFit: 'cover',
                    flexShrink: 0
                  }}
                />
                {windowWidth > 768 && (
                  <span 
                    className="fw-medium"
                    style={{
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      maxWidth: getProfileNameMaxWidth(),
                      fontSize: getProfileFontSize()
                    }}
                  >
                    {user.name || 'User'}
                  </span>
                )}
                <motion.span
                  style={{
                    position: 'absolute',
                    bottom: '-2px',
                    left: '50%',
                    width: '0%',
                    height: '2px',
                    background: '#ff3d3d',
                    transform: 'translateX(-50%)',
                  }}
                  animate={{
                    width: showProfileDropdown ? (needsCompactStyle ? '70%' : '80%') : '0%',
                  }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              <AnimatePresence>
                {showProfileDropdown && (
                  <motion.div
                    className="dropdown-menu show p-0 shadow-lg"
                    style={{
                      position: 'absolute',
                      right: 0,
                      top: '100%',
                      marginTop: '5px',
                      minWidth: needsCompactStyle ? '160px' : '200px',
                      borderRadius: needsCompactStyle ? '12px' : '15px',
                      border: 'none',
                      backgroundColor: 'white',
                      display: 'block',
                      overflow: 'hidden',
                      zIndex: 1033
                    }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Link
                      to="/profile"
                      className="dropdown-item px-3 py-2 d-flex align-items-center position-relative"
                      style={{ 
                        color: '#222831', 
                        fontSize: needsCompactStyle ? '0.8rem' : '0.9rem',
                        transition: 'background-color 0.2s ease, transform 0.2s ease',
                        transform: 'scale(1)'
                      }}
                      onClick={() => setShowProfileDropdown(false)}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#f8f9fa';
                        e.currentTarget.style.transform = 'scale(1.02)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '';
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                    >
                      <FaUser className="me-2" size={needsCompactStyle ? 12 : 14} /> {t('navbar.profile') || (needsCompactStyle ? 'Profile' : 'My Profile')}
                    </Link>
                    <Link
                      to="/settings"
                      className="dropdown-item px-3 py-2 d-flex align-items-center position-relative"
                      style={{ 
                        color: '#222831', 
                        fontSize: needsCompactStyle ? '0.8rem' : '0.9rem',
                        transition: 'background-color 0.2s ease, transform 0.2s ease',
                        transform: 'scale(1)'
                      }}
                      onClick={() => setShowProfileDropdown(false)}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#f8f9fa';
                        e.currentTarget.style.transform = 'scale(1.02)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '';
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                    >
                      <FaCog className="me-2" size={needsCompactStyle ? 12 : 14} /> {t('navbar.settings') || 'Settings'}
                    </Link>
                    <div
                      className="dropdown-item px-3 py-2 d-flex align-items-center position-relative"
                      style={{ 
                        color: '#dc3545', 
                        fontSize: needsCompactStyle ? '0.8rem' : '0.9rem', 
                        cursor: 'pointer',
                        transition: 'background-color 0.2s ease, transform 0.2s ease',
                        transform: 'scale(1)'
                      }}
                      onClick={handleLogout}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#f8f9fa';
                        e.currentTarget.style.transform = 'scale(1.02)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '';
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                    >
                      <FaSignOutAlt className="me-2" size={needsCompactStyle ? 12 : 14} /> {t('navbar.logout') || 'Logout'}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <button
              onClick={() => navigate('/login')}
              className="btn position-relative"
              style={{
                backgroundColor: '#2D5D7B',
                color: '#fff',
                borderRadius: '50px',
                fontWeight: '600',
                padding: windowWidth > 576 ? getLoginButtonPadding() : (needsCompactStyle ? '5px 10px' : '8px 16px'),
                fontSize: windowWidth > 576 ? getLoginButtonFontSize() : (needsCompactStyle ? '0.75rem' : '0.9rem'),
                boxShadow: '0 4px 14px rgba(0,0,0,0.1)',
                border: 'none',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                minWidth: windowWidth > 576 ? getLoginButtonWidth() : 'auto',
                flexShrink: 0,
                zIndex: 1031,
                height: getElementHeight(),
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                transform: 'scale(1)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = `scale(${windowWidth > 992 ? 1.05 : 1})`;
                e.currentTarget.style.boxShadow = '0 6px 16px rgba(255, 61, 61, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 4px 14px rgba(0,0,0,0.1)';
              }}
            >
              {windowWidth > 576 ? `${t('navbar.login') || 'Login'} / ${t('navbar.register') || 'Register'}` : t('navbar.login') || 'Login'}
            </button>
          )}
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && windowWidth <= 992 && (
            <motion.div
              className="mobile-menu-container"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              style={{
                position: 'fixed',
                top: '80px',
                left: 0,
                right: 0,
                background: 'white',
                padding: '1rem',
                boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
                zIndex: 1029
              }}
            >
              <ul className="list-unstyled">
                {navItems.map(({ name, path }) => (
                  <li
                    key={name}
                    className="mb-2"
                    style={{
                      transition: 'transform 0.2s ease',
                      transform: 'scale(1)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(0.95)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  >
                    <Link
                      to={path}
                      className="d-block p-3 fw-medium"
                      style={{
                        color: activeLink === path ? '#2D5D7B' : '#222831',
                        textDecoration: 'none',
                        borderRadius: '8px',
                        backgroundColor: activeLink === path ? '#f7f9fb' : 'transparent',
                        transition: 'background-color 0.2s ease'
                      }}
                      onClick={() => {
                        setActiveLink(path);
                        setIsMobileMenuOpen(false);
                      }}
                    >
                      {name}
                    </Link>
                  </li>
                ))}
                
                {/* Mobile Language Dropdown */}
                <li className="mb-3">
                  <div className="lang-container" onClick={() => setShowLangDropdown(!showLangDropdown)}>
                    <div className="d-flex align-items-center p-3 fw-medium" style={{ 
                      cursor: 'pointer', 
                      borderRadius: '8px', 
                      backgroundColor: showLangDropdown ? '#f7f9fb' : 'transparent',
                      transition: 'background-color 0.2s ease, transform 0.2s ease',
                      transform: 'scale(1)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(0.98)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1)';
                    }}>
                      <FaGlobe size={16} className="me-2" />
                      {t('navbar.language') || 'Language'}
                      <FaChevronDown 
                        size={10} 
                        style={{ 
                          marginLeft: 'auto',
                          transform: showLangDropdown ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.3s ease'
                        }} 
                      />
                    </div>
                  </div>
                  <AnimatePresence>
                    {showLangDropdown && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        style={{
                          backgroundColor: 'white',
                          border: '1px solid #ddd',
                          borderRadius: '8px',
                          marginTop: '5px',
                          maxHeight: '200px',
                          overflowY: 'auto',
                          zIndex: 1030
                        }}
                      >
                        {languages.map((lang) => (
                          <div
                            key={lang.code}
                            className={`p-3 ${i18n.language === lang.code ? 'active' : ''}`}
                            onClick={() => handleLanguageChange(lang.code)}
                            style={{
                              cursor: 'pointer',
                              fontSize: '14px',
                              backgroundColor: i18n.language === lang.code ? '#f0f0f0' : 'transparent',
                              transition: 'background-color 0.2s, transform 0.2s ease',
                              borderBottom: '1px solid #eee',
                              transform: 'scale(1)'
                            }}
                            onMouseEnter={(e) => {
                              e.target.style.backgroundColor = '#f8f9fa';
                              e.target.style.transform = 'scale(1.02)';
                            }}
                            onMouseLeave={(e) => {
                              if (i18n.language !== lang.code) e.target.style.backgroundColor = 'transparent';
                              e.target.style.transform = 'scale(1)';
                            }}
                          >
                            {lang.name}
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
                
                {/* Mobile Login Button */}
                {!isLoggedIn && (
                  <li className="mt-3">
                    <button
                      onClick={() => {
                        navigate('/login');
                        setIsMobileMenuOpen(false);
                      }}
                      className="btn w-100"
                      style={{
                        backgroundColor: '#2D5D7B',
                        color: '#fff',
                        borderRadius: '25px',
                        fontWeight: '600',
                        padding: '10px',
                        border: 'none',
                        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                        transform: 'scale(1)'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'scale(0.98)';
                        e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      {t('navbar.login') || 'Login'} / {t('navbar.register') || 'Register'}
                    </button>
                  </li>
                )}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Add CSS for gradient animation and scrollbar hiding */}
      <style>
        {`
        @keyframes gradientText {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        
        /* Hide scrollbar for navigation */
        .d-flex::-webkit-scrollbar {
          display: none;
        }
        
        /* Smooth transitions */
        .btn, .lang-item, .dropdown-item {
          transition: all 0.2s ease !important;
        }
        `}
      </style>
    </div>
  );
}

export default Navbar;