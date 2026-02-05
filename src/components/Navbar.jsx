import React, { useState, useEffect } from 'react';
import { Menu, X, Code2 } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'หน้าหลัก', id: 'home' },
    { name: 'เกี่ยวกับเรา', id: 'about' },
    { name: 'บริการของเรา', id: 'services' },
    { name: 'โซลูชั่น', id: 'solutions' },
    { name: 'ข่าวสาร&กิจกรรม', id: 'news' },
    { name: 'ลูกค้า', id: 'clients' },
    { name: 'พันธมิตร', id: 'partners' },
    { name: 'ติดต่อเรา', id: 'contact' },
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer" style={{ cursor: 'pointer' }} onClick={() => scrollToSection('home')}>
          <img src="/logo.png" alt="Things Analytic Logo" style={{ height: '60px', width: 'auto' }} />
        </div>

        {/* Desktop Menu */}
        <ul className="nav-links">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => scrollToSection(item.id)}
                className="nav-link"
              >
                {item.name}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile Toggle */}
        <button
          className="mobile-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          width: '100%',
          background: 'var(--primary-dark)',
          padding: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '15px',
          borderTop: '1px solid var(--glass-border)'
        }}>
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="nav-link"
              style={{ textAlign: 'left', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}
            >
              {item.name}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
