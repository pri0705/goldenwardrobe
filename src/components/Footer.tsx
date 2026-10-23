import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          {/* Brand */}
          <div className={styles.brand}>
            <Link to="/" className={styles.logo}>
              <div className={styles.logoIcon}>W</div>
              <span className={styles.logoText}>WARDROBE AI</span>
            </Link>
            <p className={styles.tagline}>
              Your clothes. Your creativity. Your style.
            </p>
          </div>

          {/* Links Columns */}
          <div className={styles.columns}>
            <div className={styles.column}>
              <h4 className={styles.columnTitle}>Product</h4>
              <ul className={styles.linkList}>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/wardrobe">Wardrobe</Link></li>
                <li><Link to="/try-on">Virtual Try-On</Link></li>
                <li><Link to="/discover">Discover</Link></li>
                <li><Link to="/favorites">Favorites</Link></li>
              </ul>
            </div>

            <div className={styles.column}>
              <h4 className={styles.columnTitle}>Company</h4>
              <ul className={styles.linkList}>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/about">Our Story</Link></li>
                <li><Link to="/about">Founder</Link></li>
                <li><Link to="/about">Contact</Link></li>
              </ul>
            </div>

            <div className={styles.column}>
              <h4 className={styles.columnTitle}>Support</h4>
              <ul className={styles.linkList}>
                <li><Link to="/about">Help Center</Link></li>
                <li><Link to="/about">FAQs</Link></li>
                <li><Link to="/about">Privacy Policy</Link></li>
                <li><Link to="/about">Terms &amp; Conditions</Link></li>
              </ul>
            </div>

            <div className={styles.column}>
              <h4 className={styles.columnTitle}>Connect</h4>
              <ul className={styles.linkList}>
                <li><span className={styles.socialLink}>Instagram</span></li>
                <li><span className={styles.socialLink}>LinkedIn</span></li>
                <li><span className={styles.socialLink}>GitHub</span></li>
                <li><span className={styles.socialLink}>Email</span></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Founder */}
        <div className={styles.founder}>
          <p className={styles.founderText}>
            Founded by <strong>Priyanshi Patel</strong>
          </p>
          <p className={styles.founderVision}>
            Built with a vision to make personal styling more accessible, creative and technology-driven.
          </p>
        </div>

        {/* Bottom */}
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} Wardrobe AI. All rights reserved.
          </p>
          <p className={styles.madeWith}>
            Made with <Heart size={14} fill="var(--color-accent)" color="var(--color-accent)" /> by Priyanshi Patel
          </p>
        </div>
      </div>
    </footer>
  );
}

