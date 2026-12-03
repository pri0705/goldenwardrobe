import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Heart, MoreVertical, ShoppingBag, Shirt } from 'lucide-react';
import { useWardrobe } from '../context/WardrobeContext';
import { ClothingCategory } from '../types';
import AddClothingModal from '../components/AddClothingModal';
import styles from './Wardrobe.module.css';

const categories: Array<{ value: 'all' | ClothingCategory; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'tops', label: 'Tops' },
  { value: 'bottoms', label: 'Bottoms' },
  { value: 'dresses', label: 'Dresses' },
  { value: 'shoes', label: 'Shoes' },
  { value: 'accessories', label: 'Accessories' },
  { value: 'outerwear', label: 'Outerwear' },
];

export default function Wardrobe() {
  const { items, toggleFavoriteItem, removeItem } = useWardrobe();
  const [activeCategory, setActiveCategory] = useState<'all' | ClothingCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('Recently Added');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'Recently Added') {
        return new Date(b.dateAdded || 0).getTime() - new Date(a.dateAdded || 0).getTime();
      }
      if (sortBy === 'Favorites') {
        return (b.isFavorite ? 1 : 0) - (a.isFavorite ? 1 : 0);
      }
      if (sortBy === 'Most Used') {
        return b.timesWorn - a.timesWorn;
      }
      return 0;
    });
  }, [items, activeCategory, searchQuery, sortBy]);

  const handleDelete = (id: string) => {
    removeItem(id);
    setOpenMenuId(null);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>My Wardrobe</h1>
        <div className={styles.headerActions}>
          <div className={styles.searchContainer}>
            <Search className={styles.searchIcon} size={20} />
            <input
              type="text"
              placeholder="Search your wardrobe..."
              className={styles.searchInput}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className={styles.addButton} onClick={() => setIsModalOpen(true)}>
            <Plus size={20} /> Add Clothes
          </button>
        </div>
      </header>

      <div className={styles.controls}>
        <div className={styles.filters}>
          {categories.map((cat) => (
            <button
              key={cat.value}
              className={`${styles.filterPill} ${activeCategory === cat.value ? styles.active : ''}`}
              onClick={() => setActiveCategory(cat.value)}
            >
              {cat.label}
            </button>
          ))}
        </div>
        <select className={styles.sortSelect} value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option>Recently Added</option>
          <option>Favorites</option>
          <option>Most Used</option>
        </select>
      </div>

      {filteredItems.length === 0 ? (
        <div className={styles.emptyState}>
          <ShoppingBag size={64} className={styles.emptyIcon} />
          <h2 className={styles.emptyTitle}>Your wardrobe is waiting.</h2>
          <p className={styles.emptySubtitle}>Add your first piece and start creating outfits.</p>
          <button className={styles.addButton} onClick={() => setIsModalOpen(true)}>
            <Plus size={20} /> Add Clothes
          </button>
        </div>
      ) : (
        <div className={styles.grid}>
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className={styles.card}
              >
                <div className={styles.imageArea}>
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.name} className={styles.image} />
                  ) : (
                    <Shirt size={48} className={styles.placeholderIcon} />
                  )}
                  <button
                    className={styles.favoriteButton}
                    onClick={() => toggleFavoriteItem(item.id)}
                  >
                    <Heart size={20} fill={item.isFavorite ? 'var(--color-primary)' : 'none'} color={item.isFavorite ? 'var(--color-primary)' : 'var(--color-text)'} />
                  </button>
                  <div className={styles.menuContainer}>
                    <button
                      className={styles.menuButton}
                      onClick={() => setOpenMenuId(openMenuId === item.id ? null : item.id)}
                    >
                      <MoreVertical size={20} />
                    </button>
                    {openMenuId === item.id && (
                      <div className={styles.menu}>
                        <button onClick={() => handleDelete(item.id)}>Delete</button>
                      </div>
                    )}
                  </div>
                </div>
                <div className={styles.cardInfo}>
                  <h3 className={styles.cardTitle}>{item.name}</h3>
                  <div className={styles.cardMeta}>
                    <span className={styles.categoryBadge}>{item.category}</span>
                    {item.color && (
                      <span
                        className={styles.colorIndicator}
                        style={{ backgroundColor: item.color }}
                        title={item.color}
                      />
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      <AddClothingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
