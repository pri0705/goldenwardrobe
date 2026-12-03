import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Shirt,
  Heart,
  Layers,
  Clock,
  Plus,
  Compass,
  ChevronRight,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useWardrobe } from '../context/WardrobeContext';
import styles from './Dashboard.module.css';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { items, outfits } = useWardrobe();

  // Helper for greeting based on time of day
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const greeting = getGreeting();
  const userName = user?.name || 'User';

  // Stats calculation
  const favoriteItems = items.filter(item => item.isFavorite).length;
  
  // Calculate recently worn items (last 7 days)
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  const recentlyWorn = items.filter(item => 
    item.lastWorn && new Date(item.lastWorn) >= sevenDaysAgo
  ).length;

  // Recent 4 added items
  const recentlyAdded = [...items].reverse().slice(0, 4);

  // Favorites
  const favItems = items.filter(item => item.isFavorite).slice(0, 3);

  // Latest Outfit
  const latestOutfit = outfits.length > 0 ? outfits[outfits.length - 1] : null;

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.greeting}>
            {greeting}, {userName}
          </h1>
          <p className={styles.subtitle}>Ready to create today's look?</p>
        </div>
        <Link to="/try-on" className={styles.ctaButton}>
          Create Today's Look <ArrowRight size={18} />
        </Link>
      </header>

      <motion.div 
        variants={containerVariants} 
        initial="hidden" 
        animate="show"
      >
        <div className={styles.statsRow}>
          <motion.div variants={itemVariants} className={styles.statCard}>
            <div className={styles.iconWrapper}>
              <Shirt size={28} />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statNumber}>{items.length}</span>
              <span className={styles.statLabel}>Wardrobe Items</span>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className={styles.statCard}>
            <div className={styles.iconWrapper}>
              <Heart size={28} />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statNumber}>{favoriteItems}</span>
              <span className={styles.statLabel}>Favorites</span>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className={styles.statCard}>
            <div className={styles.iconWrapper}>
              <Layers size={28} />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statNumber}>{outfits.length}</span>
              <span className={styles.statLabel}>Outfits Created</span>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className={styles.statCard}>
            <div className={styles.iconWrapper}>
              <Clock size={28} />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statNumber}>{recentlyWorn}</span>
              <span className={styles.statLabel}>Recently Worn</span>
            </div>
          </motion.div>
        </div>

        <div className={styles.mainGrid}>
          {/* Left Column */}
          <div className={styles.leftCol}>
            <motion.div variants={itemVariants} className={styles.todaysOutfit}>
              <div className={styles.todaysOutfitContent}>
                {latestOutfit ? (
                  <>
                    <h2 className={styles.todaysOutfitTitle}>Latest Outfit</h2>
                    <h3 className={styles.todaysOutfitName}>{latestOutfit.name}</h3>
                    <p style={{marginBottom: '1.5rem'}}>{latestOutfit.items.length} items</p>
                    <Link to="/try-on" className={styles.todaysOutfitBtn}>
                      View Outfit <ArrowRight size={18} />
                    </Link>
                  </>
                ) : (
                  <>
                    <h3 className={styles.todaysOutfitEmpty}>No outfit planned yet</h3>
                    <Link to="/try-on" className={styles.todaysOutfitBtn}>
                      Create Look <ArrowRight size={18} />
                    </Link>
                  </>
                )}
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>Recently Added</h2>
                <Link to="/wardrobe" className={styles.viewAllLink}>
                  View All
                </Link>
              </div>
              
              {recentlyAdded.length > 0 ? (
                <div className={styles.recentlyAddedGrid}>
                  {recentlyAdded.map(item => (
                    <div key={item.id} className={styles.itemCard}>
                      <div className={styles.itemImage}>
                        {item.imageUrl ? (
                          <img src={item.imageUrl} alt={item.name} />
                        ) : (
                          <Shirt size={32} />
                        )}
                      </div>
                      <h4 className={styles.itemName}>{item.name}</h4>
                      <span className={styles.itemCategory}>{item.category}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className={styles.emptyState}>
                  <p>Your wardrobe is empty. Add your first piece!</p>
                </div>
              )}
            </motion.div>
          </div>

          {/* Right Column */}
          <div className={styles.rightCol}>
            <motion.div variants={itemVariants} className={styles.aiSuggestionCard}>
              <div className={styles.aiHeader}>
                <Sparkles size={20} />
                <span>AI Styling</span>
              </div>
              <p className={styles.aiText}>
                Get personalized outfit suggestions based on your wardrobe and preferences.
              </p>
              <Link to="/discover" className={styles.aiBtn}>
                Get Suggestions
              </Link>
            </motion.div>

            <motion.div variants={itemVariants} className={styles.quickActionsCard}>
              <h3 className={styles.cardTitle}>Quick Actions</h3>
              <div className={styles.actionList}>
                <Link to="/wardrobe" className={styles.actionItem}>
                  <div className={styles.actionLeft}>
                    <Plus size={20} className={styles.actionIcon} />
                    <span>Add Clothes</span>
                  </div>
                  <ChevronRight size={20} className={styles.actionChevron} />
                </Link>
                <Link to="/try-on" className={styles.actionItem}>
                  <div className={styles.actionLeft}>
                    <Shirt size={20} className={styles.actionIcon} />
                    <span>Try On</span>
                  </div>
                  <ChevronRight size={20} className={styles.actionChevron} />
                </Link>
                <Link to="/discover" className={styles.actionItem}>
                  <div className={styles.actionLeft}>
                    <Compass size={20} className={styles.actionIcon} />
                    <span>Discover Looks</span>
                  </div>
                  <ChevronRight size={20} className={styles.actionChevron} />
                </Link>
                <Link to="/favorites" className={styles.actionItem}>
                  <div className={styles.actionLeft}>
                    <Heart size={20} className={styles.actionIcon} />
                    <span>View Favorites</span>
                  </div>
                  <ChevronRight size={20} className={styles.actionChevron} />
                </Link>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className={styles.favoritesSection}>
              <div className={styles.favHeader}>
                <h3>Your Favorites</h3>
                <Link to="/favorites" className={styles.favLink}>See All</Link>
              </div>
              
              {favItems.length > 0 ? (
                <div className={styles.favGrid}>
                  {favItems.map(item => (
                    <div key={item.id} className={styles.favImage}>
                      {item.imageUrl ? (
                        <img src={item.imageUrl} alt={item.name} />
                      ) : (
                        <Shirt size={24} />
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className={styles.favEmpty}>
                  No favorites yet
                </div>
              )}
            </motion.div>
          </div>
        </div>

        <motion.div variants={itemVariants} className={styles.bottomCta}>
          <h2 className={styles.bottomCtaTitle}>Continue building your wardrobe</h2>
          <p className={styles.bottomCtaSubtitle}>
            Add more items to unlock better outfit combinations.
          </p>
          <Link to="/wardrobe" className={styles.bottomCtaBtn}>
            + Add Clothes
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
