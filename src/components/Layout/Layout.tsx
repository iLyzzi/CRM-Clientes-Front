import { ReactNode, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import styles from './Layout.module.css';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDrawerOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  useEffect(() => {
    if (!profileOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [profileOpen]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const sidebarContent = (
    <>
      <Link to="/dashboard" className={styles.brand}>
        <span className={styles.brandMark}>CRM</span>
        <span className={styles.brandName}>Clientes</span>
      </Link>

      <nav className={styles.nav}>
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink
          }
        >
          <span className={styles.navIcon}>▦</span>
          <span>Dashboard</span>
        </NavLink>
        <NavLink
          to="/clientes"
          className={({ isActive }) =>
            isActive ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink
          }
        >
          <span className={styles.navIcon}>◉</span>
          <span>Clientes</span>
        </NavLink>
      </nav>
    </>
  );

  const initial = usuario?.nome?.charAt(0).toUpperCase() ?? '?';

  return (
    <div className={styles.layout}>
      {/* ===== Header global (sempre visível) ===== */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <button
            type="button"
            className={styles.menuButton}
            onClick={() => setDrawerOpen(true)}
            aria-label="Abrir menu"
          >
            <span className={styles.menuIcon} />
          </button>
          <Link to="/dashboard" className={styles.headerBrand}>
            <span className={styles.brandMark}>CRM</span>
            <span className={styles.brandName}>Clientes</span>
          </Link>
        </div>

        <div className={styles.headerRight} ref={profileRef}>
          <button
            type="button"
            className={styles.profileButton}
            onClick={() => setProfileOpen((v) => !v)}
            aria-haspopup="menu"
            aria-expanded={profileOpen}
          >
            <span className={styles.profileAvatar}>{initial}</span>
            <span className={styles.profileMeta}>
              <span className={styles.profileName}>{usuario?.nome}</span>
              <span className={styles.profileRole}>{usuario?.role}</span>
            </span>
            <span className={styles.profileChevron} aria-hidden="true">▾</span>
          </button>

          {profileOpen && (
            <div className={styles.profileMenu} role="menu">
              <div className={styles.profileMenuHeader}>
                <span className={styles.profileMenuName}>{usuario?.nome}</span>
                <span className={styles.profileMenuEmail}>{usuario?.email}</span>
              </div>
              <button type="button" className={styles.profileMenuItem} onClick={handleLogout}>
                <span className={styles.profileMenuIcon}>↩</span>
                Sair
              </button>
            </div>
          )}
        </div>
      </header>

      {/* ===== Body: sidebar + main ===== */}
      <div className={styles.body}>
        <aside className={styles.sidebar}>{sidebarContent}</aside>

        {drawerOpen && (
          <>
            <div
              className={styles.overlay}
              onClick={() => setDrawerOpen(false)}
              aria-hidden="true"
            />
            <aside className={styles.drawer}>
              <button
                type="button"
                className={styles.drawerClose}
                onClick={() => setDrawerOpen(false)}
                aria-label="Fechar menu"
              >
                ×
              </button>
              {sidebarContent}
            </aside>
          </>
        )}

        <main className={styles.main}>
          <div className={styles.mainInner}>{children}</div>
        </main>
      </div>
    </div>
  );
}
