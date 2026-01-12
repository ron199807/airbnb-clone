import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';
import Link from 'next/link';
import { EnhancedSearchBar } from './EnhancedSearchBar';
import { 
  FiGlobe, 
  FiMenu, 
  FiSearch, 
  FiUser, 
  FiHeart, 
  FiBriefcase,
  FiHelpCircle,
  FiLogOut,
  FiSettings,
  FiBell,
  FiMessageSquare,
  FiChevronDown,
  FiCalendar,
  FiMapPin,
  FiHome
} from 'react-icons/fi';
import { MdNotifications } from 'react-icons/md';

interface HeaderProps {
  transparent?: boolean;
  showSearch?: boolean;
  variant?: 'default' | 'compact';
}

export const Header: React.FC<HeaderProps> = ({ 
  transparent = false, 
  showSearch = true,
  variant = 'default'
}) => {
  const router = useRouter();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, message: 'Your booking in New York is confirmed!', time: '2 min ago', read: false },
    { id: 2, message: 'New message from host in Los Angeles', time: '1 hour ago', read: false },
    { id: 3, message: 'Special offer: 20% off next booking', time: '3 hours ago', read: true },
  ]);
  
  const userMenuRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);
  const languageMenuRef = useRef<HTMLDivElement>(null);

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
  ];

  const currencies = ['USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD'];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (languageMenuRef.current && !languageMenuRef.current.contains(event.target as Node)) {
        setShowLanguageMenu(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const unreadNotifications = notifications.filter(n => !n.read).length;

  const handleNotificationClick = (id: number) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const handleLogoClick = () => {
    if (router.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      router.push('/');
    }
  };

  const navigationItems = [
    { label: 'Stays', href: '/search', icon: FiHome },
    { label: 'Experiences', href: '/experiences', icon: FiBriefcase },
    { label: 'Online Experiences', href: '/online', icon: FiGlobe },
  ];

  const userMenuItems = [
    { label: 'Messages', icon: FiMessageSquare, href: '/messages' },
    { label: 'Notifications', icon: FiBell, href: '/notifications' },
    { label: 'Trips', icon: FiCalendar, href: '/trips' },
    { label: 'Wishlists', icon: FiHeart, href: '/wishlists' },
    { label: 'Account', icon: FiSettings, href: '/account' },
    { label: 'Help', icon: FiHelpCircle, href: '/help' },
    { label: 'Log out', icon: FiLogOut, href: '/logout' },
  ];

  return (
    <>
      {/* Main Header */}
      <header 
        className={`
          fixed top-0 left-0 right-0 z-40 transition-all duration-300
          ${transparent && !scrolled ? 'bg-transparent' : 'bg-white'}
          ${scrolled ? 'shadow-lg' : 'shadow-sm'}
          ${variant === 'compact' ? 'py-2' : 'py-3'}
        `}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <button
                onClick={handleLogoClick}
                className="flex items-center focus:outline-none"
              >
                <div className="text-2xl md:text-3xl font-bold text-rose-500 tracking-tight">
                  airbnb
                </div>
              </button>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-2 flex-1 justify-center">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = router.pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`
                      flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all
                      ${isActive 
                        ? 'text-gray-900 bg-gray-100' 
                        : transparent && !scrolled 
                          ? 'text-white hover:bg-white/20' 
                          : 'text-gray-700 hover:bg-gray-100'
                      }
                    `}
                  >
                    <Icon className="mr-2" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-3">
              {/* Become a Host Button */}
              <button className="hidden md:block px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-100 transition">
                <span className={transparent && !scrolled ? 'text-white' : 'text-gray-900'}>
                  Become a host
                </span>
              </button>

              {/* Language Selector */}
              <div className="relative" ref={languageMenuRef}>
                <button
                  onClick={() => setShowLanguageMenu(!showLanguageMenu)}
                  className={`p-2 rounded-full hover:bg-gray-100 transition ${
                    transparent && !scrolled ? 'text-white hover:bg-white/20' : ''
                  }`}
                >
                  <FiGlobe className="text-lg" />
                </button>
                
                {showLanguageMenu && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border py-2 z-50">
                    <div className="px-4 py-2 border-b">
                      <h3 className="font-semibold text-gray-900">Language & Region</h3>
                    </div>
                    
                    <div className="max-h-60 overflow-y-auto">
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center"
                        >
                          <span className="text-lg mr-3">{lang.flag}</span>
                          <span className="flex-1">{lang.name}</span>
                          {lang.code === 'en' && (
                            <FiCheck className="text-rose-500" />
                          )}
                        </button>
                      ))}
                    </div>
                    
                    <div className="border-t px-4 py-3">
                      <div className="text-sm font-semibold text-gray-900 mb-2">Currency</div>
                      <div className="flex flex-wrap gap-2">
                        {currencies.map((currency) => (
                          <button
                            key={currency}
                            className={`px-3 py-1.5 rounded-full text-sm ${
                              currency === 'USD' 
                                ? 'bg-black text-white' 
                                : 'border hover:border-gray-500'
                            }`}
                          >
                            {currency}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Notifications */}
              <div className="relative" ref={notificationsRef}>
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className={`p-2 rounded-full hover:bg-gray-100 transition relative ${
                    transparent && !scrolled ? 'text-white hover:bg-white/20' : ''
                  }`}
                >
                  <MdNotifications className="text-xl" />
                  {unreadNotifications > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-xs rounded-full flex items-center justify-center">
                      {unreadNotifications}
                    </span>
                  )}
                </button>
                
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border z-50">
                    <div className="px-4 py-3 border-b">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-gray-900">Notifications</h3>
                        <button className="text-sm text-rose-500 hover:underline">
                          Mark all as read
                        </button>
                      </div>
                    </div>
                    
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.length > 0 ? (
                        notifications.map((notification) => (
                          <button
                            key={notification.id}
                            onClick={() => handleNotificationClick(notification.id)}
                            className={`w-full text-left px-4 py-3 border-b hover:bg-gray-50 flex items-start ${
                              !notification.read ? 'bg-blue-50' : ''
                            }`}
                          >
                            <div className="flex-1">
                              <p className="text-sm font-medium text-gray-900">
                                {notification.message}
                              </p>
                              <p className="text-xs text-gray-500 mt-1">
                                {notification.time}
                              </p>
                            </div>
                            {!notification.read && (
                              <div className="w-2 h-2 bg-rose-500 rounded-full ml-2 mt-1"></div>
                            )}
                          </button>
                        ))
                      ) : (
                        <div className="px-4 py-8 text-center">
                          <MdNotifications className="text-4xl text-gray-300 mx-auto mb-3" />
                          <p className="text-gray-600">No new notifications</p>
                        </div>
                      )}
                    </div>
                    
                    <div className="border-t px-4 py-3">
                      <Link
                        href="/notifications"
                        className="text-center block text-sm text-rose-500 hover:underline font-medium"
                      >
                        View all notifications
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* User Menu */}
              <div className="relative" ref={userMenuRef}>
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className={`
                    flex items-center space-x-2 border rounded-full p-1 transition
                    ${transparent && !scrolled 
                      ? 'border-white/30 hover:bg-white/20 text-white' 
                      : 'border-gray-300 hover:shadow-md'
                    }
                  `}
                >
                  <FiMenu className="ml-2 text-lg" />
                  <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                    <FiUser className="text-gray-600" />
                  </div>
                </button>
                
                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border py-2 z-50">
                    {/* User Info */}
                    <div className="px-4 py-3 border-b">
                      <div className="font-semibold">Welcome back!</div>
                      <div className="text-sm text-gray-600">Sign in or sign up</div>
                    </div>
                    
                    {/* Quick Actions */}
                    <div className="grid grid-cols-2 gap-2 p-4 border-b">
                      <Link
                        href="/signup"
                        className="bg-black text-white text-center py-2.5 rounded-lg font-semibold hover:bg-gray-800 transition"
                      >
                        Sign up
                      </Link>
                      <Link
                        href="/login"
                        className="border border-gray-300 text-center py-2.5 rounded-lg font-semibold hover:bg-gray-50 transition"
                      >
                        Log in
                      </Link>
                    </div>
                    
                    {/* User Menu Items */}
                    <div className="max-h-60 overflow-y-auto">
                      {userMenuItems.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.label}
                            href={item.href}
                            className="flex items-center px-4 py-3 hover:bg-gray-50"
                          >
                            <Icon className="text-gray-600 mr-3" />
                            <span>{item.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                    
                    {/* Host Section */}
                    <div className="border-t px-4 py-3">
                      <Link
                        href="/host/homes"
                        className="flex items-center text-gray-700 hover:text-gray-900"
                      >
                        <FiHome className="mr-3" />
                        <span>Airbnb your home</span>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Search Bar (when not expanded) */}
          {showSearch && !searchExpanded && (
            <div className="md:hidden mt-3">
              <button
                onClick={() => setSearchExpanded(true)}
                className="w-full flex items-center justify-between bg-white border rounded-full py-3 px-4 shadow-sm hover:shadow-md transition"
              >
                <div className="flex items-center space-x-3">
                  <FiSearch className="text-gray-500" />
                  <div className="text-left">
                    <div className="font-semibold text-sm">Where to?</div>
                    <div className="text-xs text-gray-500">
                      Anywhere • Any week • Add guests
                    </div>
                  </div>
                </div>
                <div className="w-8 h-8 border rounded-full flex items-center justify-center">
                  <FiMenu className="text-gray-600" />
                </div>
              </button>
            </div>
          )}
        </div>

        {/* Mobile Expanded Search Overlay */}
        {searchExpanded && (
          <div className="fixed inset-0 bg-white z-50 md:hidden">
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={() => setSearchExpanded(false)}
                  className="p-2 rounded-full hover:bg-gray-100"
                >
                  <FiChevronDown className="text-xl" />
                </button>
                <div className="font-semibold">Search Airbnb</div>
                <div className="w-10"></div>
              </div>
              
              <EnhancedSearchBar />
              
              {/* Quick Suggestions */}
              <div className="mt-6">
                <h3 className="font-semibold mb-3">Recent searches</h3>
                <div className="space-y-2">
                  {['New York', 'Los Angeles', 'Miami', 'Chicago'].map((city) => (
                    <button
                      key={city}
                      onClick={() => {
                        router.push(`/search?location=${city}`);
                        setSearchExpanded(false);
                      }}
                      className="flex items-center w-full p-3 hover:bg-gray-50 rounded-lg"
                    >
                      <FiMapPin className="text-gray-400 mr-3" />
                      <span>{city}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Spacer for fixed header */}
      <div className={`${variant === 'compact' ? 'h-16' : 'h-20'} md:${variant === 'compact' ? 'h-16' : 'h-24'}`} />

      {/* Sticky Search Bar (Desktop) */}
      {showSearch && scrolled && (
        <div className="fixed top-20 left-0 right-0 z-30 bg-white shadow-lg py-3 hidden md:block animate-slide-down">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <EnhancedSearchBar />
            </div>
          </div>
        </div>
      )}

      {/* Sticky Navigation Bar (Desktop) */}
      {scrolled && (
        <div className="fixed top-20 left-0 right-0 bg-white border-b z-30 hidden md:block animate-slide-down">
          <div className="container mx-auto px-4">
            <div className="flex items-center space-x-6 overflow-x-auto py-2">
              <button className="flex flex-col items-center py-2 px-3 border-b-2 border-transparent hover:border-gray-300">
                <FiHome className="text-lg mb-1" />
                <span className="text-xs">Hotels</span>
              </button>
              <button className="flex flex-col items-center py-2 px-3 border-b-2 border-transparent hover:border-gray-300">
                <FiBriefcase className="text-lg mb-1" />
                <span className="text-xs">Experiences</span>
              </button>
              <button className="flex flex-col items-center py-2 px-3 border-b-2 border-transparent hover:border-gray-300">
                <FiMapPin className="text-lg mb-1" />
                <span className="text-xs">Destinations</span>
              </button>
              <button className="flex flex-col items-center py-2 px-3 border-b-2 border-transparent hover:border-gray-300">
                <FiCalendar className="text-lg mb-1" />
                <span className="text-xs">Deals</span>
              </button>
              <button className="flex flex-col items-center py-2 px-3 border-b-2 border-transparent hover:border-gray-300">
                <FiHeart className="text-lg mb-1" />
                <span className="text-xs">Collections</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// Utility component for check icon
const FiCheck: React.FC<{ className?: string }> = ({ className }) => (
  <svg 
    className={className} 
    fill="none" 
    stroke="currentColor" 
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

// CSS for animations
const styles = `
@keyframes slide-down {
  from {
    transform: translateY(-100%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.animate-slide-down {
  animation: slide-down 0.3s ease-out;
}
`;

// styles to document head
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.textContent = styles;
  document.head.appendChild(styleSheet);
}