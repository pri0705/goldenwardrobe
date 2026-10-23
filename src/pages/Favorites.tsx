import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, Shirt, Layers } from 'lucide-react';
import { useWardrobe } from '../context/WardrobeContext';
import { useToast } from '../context/ToastContext';
import styles from './Favorites.module.css';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 }
};

export default function Favorites() {
  const [activeTab, setActiveTab] = useState<'outfits' | 'clothing'>('outfits');
  const { outfits, items, toggleFavoriteOutfit, toggleFavoriteItem } = useWardrobe();
  const { showToast } = useToast();

  const favoriteOutfits = outfits.filter(o => o.isFavorite);
  const favoriteItems = items.filter(i => i.isFavorite);

  const handleUnfavoriteOutfit = (id: string) => {
    toggleFavoriteOutfit(id);
    showToast('Removed from favorites', 'info');
  };

  const handleUnfavoriteItem = (id: string) => {
    toggleFavoriteItem(id);
    showToast('Removed from favorites', 'info');
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <motion.h1 
          className={styles.title}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Your Favorite Looks
        </motion.h1>
        
        <div className={styles.tabs}>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'outfits' ? styles.active : ''}`}
            onClick={() => setActiveTab('outfits')}
          >
            Outfits
          </button>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'clothing' ? styles.active : ''}`}
            onClick={() => setActiveTab('clothing')}
          >
            Clothing
          </button>
        </div>
      </header>

      <main>
        {activeTab === 'outfits' && (
          favoriteOutfits.length > 0 ? (
            <motion.div 
              className={styles.grid}
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              <AnimatePresence>
                {favoriteOutfits.map(outfit => (
                  <motion.div 
                    key={outfit.id} 
                    className={styles.card}
                    variants={itemVariants}
                    initial="hidden"
                    animate="show"
                    exit="exit"
                    layout
                  >
                    <div className={styles.imageArea}>
                      <button 
                        className={styles.favBtn} 
                        onClick={() => handleUnfavoriteOutfit(outfit.id)}
                        aria-label="Remove from favorites"
                      >
                        <Heart size={18} fill="currentColor" />
                      </button>
                      <Layers size={48} className={styles.icon} />
                    </div>
                    <div className={styles.info}>
                      <h3 className={styles.name}>{outfit.name}</h3>
                      <p className={styles.meta}>{outfit.itemIds.length} items • {new Date(outfit.createdAt).toLocaleDateString()}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className={styles.emptyState}>
              <Heart size={64} className={styles.emptyIcon} />
              <h2 className={styles.emptyTitle}>Your style collection starts here.</h2>
              <p className={styles.emptySubtitle}>Save outfits you love to find them easily later.</p>
              <Link to="/discover" className={styles.emptyBtn}>Explore Looks</Link>
            </div>
          )
        )}

        {activeTab === 'clothing' && (
          favoriteItems.length > 0 ? (
            <motion.div 
              className={styles.grid}
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              <AnimatePresence>
                {favoriteItems.map(item => (
                  <motion.div 
                    key={item.id} 
                    className={styles.card}
                    variants={itemVariants}
                    initial="hidden"
                    animate="show"
                    exit="exit"
                    layout
                  >
                    <div className={styles.imageArea}>
                      <button 
                        className={styles.favBtn} 
                        onClick={() => handleUnfavoriteItem(item.id)}
                        aria-label="Remove from favorites"
                      >
                        <Heart size={18} fill="currentColor" />
                      </button>
                      {item.imageUrl ? (
                        <img src={item.imageUrl} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      ) : (
                        <Shirt size={48} className={styles.icon} />
                      )}
                    </div>
                    <div className={styles.info}>
                      <h3 className={styles.name}>{item.name}</h3>
                      <span className={styles.badge}>{item.category}</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className={styles.emptyState}>
              <Heart size={64} className={styles.emptyIcon} />
              <h2 className={styles.emptyTitle}>Your favorite items live here.</h2>
              <p className={styles.emptySubtitle}>Keep track of your most loved clothing pieces.</p>
              <Link to="/wardrobe" className={styles.emptyBtn}>Browse Wardrobe</Link>
            </div>
          )
        )}
      </main>
    </div>
  );
}
