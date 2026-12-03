import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Sun, GraduationCap, Briefcase, Heart, PartyPopper, Crown, Plane, Sunset,
  Shirt, Sparkles, Minus
} from 'lucide-react';
import type { Occasion, Season } from '../types';
import styles from './Discover.module.css';

const occasions: Array<{ id: Occasion; name: string; icon: typeof Sun; count: number }> = [
  { id: 'casual', name: 'Casual', icon: Sun, count: 18 },
  { id: 'college', name: 'College', icon: GraduationCap, count: 15 },
  { id: 'work', name: 'Work', icon: Briefcase, count: 14 },
  { id: 'date-night', name: 'Date Night', icon: Heart, count: 8 },
  { id: 'party', name: 'Party', icon: PartyPopper, count: 12 },
  { id: 'traditional', name: 'Traditional', icon: Crown, count: 10 },
  { id: 'travel', name: 'Travel', icon: Plane, count: 21 },
  { id: 'evening', name: 'Evening', icon: Sunset, count: 24 },
];

const curatedOutfits: Array<{ id: number; name: string; occasion: Occasion; season: Season }> = [
  { id: 1, name: 'Weekend Brunch', occasion: 'casual', season: 'summer' },
  { id: 2, name: 'Office Chic', occasion: 'work', season: 'all' },
  { id: 3, name: 'Campus Cool', occasion: 'college', season: 'monsoon' },
  { id: 4, name: 'Night Out', occasion: 'party', season: 'summer' },
  { id: 5, name: 'Candlelight Dinner', occasion: 'date-night', season: 'all' },
  { id: 6, name: 'Festive Grace', occasion: 'traditional', season: 'winter' },
  { id: 7, name: 'Sunset Stroll', occasion: 'evening', season: 'summer' },
  { id: 8, name: 'Travel Light', occasion: 'travel', season: 'all' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Discover() {
  const [activeFilter, setActiveFilter] = useState<Occasion | null>(null);

  const filteredOutfits = activeFilter
    ? curatedOutfits.filter(o => o.occasion === activeFilter)
    : curatedOutfits;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <motion.h1 
          className={styles.title}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Discover Your Next Look
        </motion.h1>
        <motion.p 
          className={styles.subtitle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Explore outfit ideas for every occasion and style.
        </motion.p>
      </header>

      <section className={styles.section}>
        <motion.div 
          className={styles.occasionGrid}
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {occasions.map(occ => (
            <motion.div
              key={occ.id}
              className={`${styles.occasionCard} ${activeFilter === occ.id ? styles.active : ''}`}
              variants={itemVariants}
              onClick={() => setActiveFilter(activeFilter === occ.id ? null : occ.id)}
            >
              <div className={styles.iconCircle}>
                <occ.icon size={28} />
              </div>
              <h3 className={styles.occasionName}>{occ.name}</h3>
              <span className={styles.occasionCount}>{occ.count} looks</span>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Curated Looks</h2>
        <motion.div 
          className={styles.outfitGrid}
          variants={containerVariants}
          initial="hidden"
          animate="show"
          key={activeFilter || 'all'}
        >
          {filteredOutfits.map(outfit => (
            <motion.div key={outfit.id} className={styles.outfitCard} variants={itemVariants}>
              <div className={styles.imageArea}>
                <button className={styles.favBtn} aria-label="Favorite">
                  <Heart size={18} />
                </button>
                <div className={styles.clothingIcons}>
                  <Shirt size={40} />
                  <Minus size={24} style={{ transform: 'rotate(90deg)', marginTop: -10, marginBottom: -10 }} />
                </div>
              </div>
              <div className={styles.outfitInfo}>
                <h3 className={styles.outfitName}>{outfit.name}</h3>
                <div className={styles.badges}>
                  <span className={styles.badge}>{outfit.occasion}</span>
                  <span className={styles.badge}>{outfit.season}</span>
                </div>
                <Link to="/try-on" className={styles.tryOnBtn}>Try On</Link>
              </div>
            </motion.div>
          ))}
          {filteredOutfits.length === 0 && (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: 'var(--color-text-muted)' }}>
              No looks found for this category yet.
            </div>
          )}
        </motion.div>
      </section>

      <section className={styles.aiSection}>
        <div className={styles.aiIcon}>
          <Sparkles size={28} />
        </div>
        <h2 className={styles.aiTitle}>Want personalized suggestions?</h2>
        <p className={styles.aiDesc}>
          Add clothes to your wardrobe and get AI-powered outfit recommendations.
        </p>
        <Link to="/wardrobe" className={styles.aiBtn}>Add to Wardrobe</Link>
      </section>
    </div>
  );
}
