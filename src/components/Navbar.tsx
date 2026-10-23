import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, Search, Bell, User, LogOut, ChevronDown, Shirt, Heart, Compass, Sparkles } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setProfileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  const navLinks = isAuthenticated
    ? [
        { to: '/dashboard', label: 'Home', icon: <Sparkles size={18} /> },
        { to: '/wardrobe', label: 'Wardrobe', icon: <Shirt size={18} /> },
        { to: '/try-on', label: 'Try On', icon: <User size={18} /> },
        { to: '/discover', label: 'Discover', icon: <Compass size={18} /> },
        { to: '/favorites', label: 'Favorites', icon: <Heart size={18} /> },
      ]
    : [
        { to: '/', label: 'Home', icon: <Sparkles size={18} /> },
        { to: '/about', label: 'About', icon: <Compass size={18} /> },
      ];

  const handleLogout = () => {
    logout();
    navigate('/');
    setProfileMenuOpen(false);
  };

  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Main navigation">
        {/* Logo */}
        <Link to={isAuthenticated ? '/dashboard' : '/'} className={styles.logo} aria-label="Wardrobe AI Home">
          <div className={styles.logoIcon}>W</div>
          <span className={styles.logoText}>WARDROBE AI</span>
        </Link>

        {/* Desktop Nav Links */}
        <ul className={styles.navLinks}>
          {navLinks.map(link => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={`${styles.navLink} ${isActive(link.to) ? styles.navLinkActive : ''}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right Section */}
        <div className={styles.rightSection}>
          {/* Search */}
          <button
            className={styles.iconButton}
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="Search"
          >
            <Search size={20} />
          </button>

          {isAuthenticated ? (
            <>
              {/* Notifications */}
              <button className={styles.iconButton} aria-label="Notifications">
                <Bell size={20} />
                <span className={styles.notifDot} />
              </button>

              {/* Profile Menu */}
              <div className={styles.profileWrapper} ref={profileRef}>
                <button
                  className={styles.profileButton}
                  onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                  aria-expanded={profileMenuOpen}
                  aria-haspopup="true"
                >
                  <div className={styles.avatar}>
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <ChevronDown size={16} className={`${styles.chevron} ${profileMenuOpen ? styles.chevronOpen : ''}`} />
                </button>

                {profileMenuOpen && (
                  <div className={styles.profileMenu} role="menu">
                    <div className={styles.profileMenuHeader}>
                      <div className={styles.avatarLarge}>
                        {user?.name?.charAt(0).toUpperCase() || 'U'}
                      </div>
                      <div>
                        <p className={styles.profileName}>{user?.name}</p>
                        <p className={styles.profileEmail}>{user?.email}</p>
                      </div>
                    </div>
                    <div className={styles.menuDivider} />
                    <Link to="/profile" className={styles.menuItem} role="menuitem">
                      <User size={16} />
                      Profile
                    </Link>
                    <Link to="/wardrobe" className={styles.menuItem} role="menuitem">
                      <Shirt size={16} />
                      My Wardrobe
                    </Link>
                    <Link to="/favorites" className={styles.menuItem} role="menuitem">
                      <Heart size={16} />
                      Favorites
                    </Link>
                    <div className={styles.menuDivider} />
                    <button onClick={handleLogout} className={styles.menuItem} role="menuitem">
                      <LogOut size={16} />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className={styles.authButtons}>
              <Link to="/signin" className={styles.signInBtn}>Sign In</Link>
              <Link to="/signup" className={styles.getStartedBtn}>Get Started</Link>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            className={styles.mobileMenuBtn}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Search Bar */}
      {searchOpen && (
        <div className={styles.searchBar}>
          <div className={styles.searchInner}>
            <Search size={20} />
            <input
              type="search"
              placeholder="Search wardrobe, outfits, styles..."
              className={styles.searchInput}
              autoFocus
              aria-label="Search"
            />
            <button onClick={() => setSearchOpen(false)} className={styles.searchClose} aria-label="Close search">
              <X size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className={styles.mobileMenu}>
          <ul className={styles.mobileNavLinks}>
            {navLinks.map(link => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={`${styles.mobileNavLink} ${isActive(link.to) ? styles.mobileNavLinkActive : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.icon}
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          {!isAuthenticated && (
            <div className={styles.mobileAuthButtons}>
              <Link to="/signin" className={styles.mobileSignIn} onClick={() => setMobileMenuOpen(false)}>
                Sign In
              </Link>
              <Link to="/signup" className={styles.mobileGetStarted} onClick={() => setMobileMenuOpen(false)}>
                Get Started
              </Link>
            </div>
          )}
          {isAuthenticated && (
            <div className={styles.mobileAuthButtons}>
              <Link to="/profile" className={styles.mobileSignIn} onClick={() => setMobileMenuOpen(false)}>
                Profile
              </Link>
              <button onClick={() => { handleLogout(); setMobileMenuOpen(false); }} className={styles.mobileSignIn}>
                Sign Out
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}

