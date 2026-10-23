import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Shuffle, Save, Heart, Trash2, User } from 'lucide-react';
import { useWardrobe } from '../context/WardrobeContext';
import { useToast } from '../context/ToastContext';
import type { ClothingItem, ClothingCategory } from '../types';
import styles from './TryOn.module.css';

const CATEGORIES: ClothingCategory[] = ['tops', 'bottoms', 'dresses', 'shoes', 'accessories', 'outerwear'];

const CATEGORY_LABELS: Record<ClothingCategory, string> = {
  tops: 'Tops', bottoms: 'Bottoms', dresses: 'Dresses',
  shoes: 'Shoes', accessories: 'Accessories', outerwear: 'Outerwear',
};

interface SelectedOutfit {
  tops?: ClothingItem;
  bottoms?: ClothingItem;
  dresses?: ClothingItem;
  shoes?: ClothingItem;
  accessories: ClothingItem[];
  outerwear?: ClothingItem;
}

export default function TryOn() {
  const { items, addOutfit } = useWardrobe();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<ClothingCategory>('tops');
  const [outfit, setOutfit] = useState<SelectedOutfit>({ accessories: [] });
  const [isSaving, setIsSaving] = useState(false);
  const [outfitName, setOutfitName] = useState('');

  const categoryItems = items.filter(item => item.category === activeTab);

  const handleSelectItem = (item: ClothingItem) => {
    setOutfit(prev => {
      if (item.category === 'accessories') {
        const exists = prev.accessories.some(a => a.id === item.id);
        return {
          ...prev,
          accessories: exists ? prev.accessories.filter(a => a.id !== item.id) : [...prev.accessories, item]
        };
      }
      const key = item.category as Exclude<ClothingCategory, 'accessories'>;
      return {
        ...prev,
        [key]: prev[key]?.id === item.id ? undefined : item
      };
    });
  };

  const handleRemoveItem = (item: ClothingItem) => {
    setOutfit(prev => {
      if (item.category === 'accessories') {
        return { ...prev, accessories: prev.accessories.filter(a => a.id !== item.id) };
      }
      return { ...prev, [item.category]: undefined };
    });
  };

  const handleRandomOutfit = () => {
    const randomItem = (category: ClothingCategory) => {
      const catItems = items.filter(i => i.category === category);
      if (catItems.length === 0) return undefined;
      return catItems[Math.floor(Math.random() * catItems.length)];
    };

    setOutfit({
      tops: randomItem('tops'),
      bottoms: randomItem('bottoms'),
      dresses: randomItem('dresses'),
      shoes: randomItem('shoes'),
      accessories: [],
      outerwear: Math.random() > 0.5 ? randomItem('outerwear') : undefined,
    });
  };

  const handleClear = () => {
    setOutfit({ accessories: [] });
  };

  const handleSave = () => {
    if (!outfitName.trim()) {
      showToast('error', 'Please enter an outfit name');
      return;
    }

    const outfitItems = [
      outfit.tops, outfit.bottoms, outfit.dresses,
      outfit.outerwear, outfit.shoes, ...outfit.accessories
    ].filter(Boolean) as ClothingItem[];

    if (outfitItems.length === 0) {
      showToast('error', 'Add some items to your outfit first');
      return;
    }

    addOutfit({
      name: outfitName,
      items: outfitItems,
    });

    showToast('success', 'Outfit saved successfully');
    setIsSaving(false);
    setOutfitName('');
  };

  const hasItems = !!(outfit.tops || outfit.bottoms || outfit.dresses || outfit.shoes || outfit.outerwear || outfit.accessories.length > 0);

  return (
    <div className={styles.container}>
      {/* LEFT PANEL */}
      <div className={styles.leftPanel}>
        <h2 className={styles.panelTitle}>Your Clothes</h2>
        <div className={styles.tabs}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`${styles.tab} ${activeTab === cat ? styles.activeTab : ''}`}
              onClick={() => setActiveTab(cat)}
            >
              {CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>

        <div className={styles.itemsGrid}>
          {categoryItems.length === 0 ? (
            <div className={styles.noItems}>No items in this category</div>
          ) : (
            categoryItems.map(item => {
              const isSelected = item.category === 'accessories'
                ? outfit.accessories.some(a => a.id === item.id)
                : outfit[item.category as keyof SelectedOutfit] !== undefined &&
                  (outfit[item.category as keyof SelectedOutfit] as ClothingItem)?.id === item.id;

              return (
                <div
                  key={item.id}
                  className={`${styles.itemCard} ${isSelected ? styles.itemSelected : ''}`}
                  onClick={() => handleSelectItem(item)}
                >
                  <div className={styles.itemImageContainer}>
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt={item.name} className={styles.itemImage} />
                    ) : (
                      <div className={styles.itemPlaceholder} />
                    )}
                  </div>
                  <p className={styles.itemName}>{item.name}</p>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* CENTER PANEL */}
      <div className={styles.centerPanel}>
        <h1 className={styles.title}>Your Look</h1>
        <div className={styles.previewArea}>
          {!hasItems ? (
            <div className={styles.emptyPreview}>
              <User size={64} className={styles.avatarPlaceholder} />
              <p>Select clothes from the left to build your outfit</p>
            </div>
          ) : (
            <div className={styles.outfitStack}>
              {outfit.outerwear && <div className={styles.layerOuterwear}>{outfit.outerwear.name}</div>}
              {outfit.tops && <div className={styles.layerTop}>{outfit.tops.name}</div>}
              {outfit.dresses && <div className={styles.layerDress}>{outfit.dresses.name}</div>}
              {outfit.bottoms && <div className={styles.layerBottom}>{outfit.bottoms.name}</div>}
              {outfit.shoes && <div className={styles.layerShoes}>{outfit.shoes.name}</div>}
              {outfit.accessories.length > 0 && (
                <div className={styles.layerAccessories}>
                  {outfit.accessories.map(a => a.name).join(', ')}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className={styles.rightPanel}>
        <h2 className={styles.panelTitle}>Current Outfit</h2>

        <div className={styles.selectedItemsList}>
          {hasItems ? (
            <AnimatePresence>
              {[outfit.outerwear, outfit.tops, outfit.dresses, outfit.bottoms, outfit.shoes, ...outfit.accessories]
                .filter(Boolean)
                .map((item) => (
                  item && (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className={styles.selectedItemRow}
                    >
                      <div className={styles.selectedItemInfo}>
                        <span className={styles.selectedItemBadge}>{CATEGORY_LABELS[item.category]}</span>
                        <span className={styles.selectedItemName}>{item.name}</span>
                      </div>
                      <button className={styles.removeBtn} onClick={() => handleRemoveItem(item)}>
                        <X size={16} />
                      </button>
                    </motion.div>
                  )
                ))}
            </AnimatePresence>
          ) : (
            <p className={styles.noSelectedItems}>No items selected yet.</p>
          )}
        </div>

        <div className={styles.divider} />

        {isSaving ? (
          <div className={styles.saveForm}>
            <input
              type="text"
              placeholder="Outfit Name..."
              className={styles.saveInput}
              value={outfitName}
              onChange={e => setOutfitName(e.target.value)}
              autoFocus
            />
            <div className={styles.saveActions}>
              <button className={styles.btnSecondary} onClick={() => setIsSaving(false)}>Cancel</button>
              <button className={styles.btnPrimary} onClick={handleSave}>Confirm</button>
            </div>
          </div>
        ) : (
          <div className={styles.actions}>
            <button className={styles.actionBtn} onClick={handleRandomOutfit}>
              <Shuffle size={18} /> Random Outfit
            </button>
            <button className={styles.actionBtnPrimary} onClick={() => setIsSaving(true)} disabled={!hasItems}>
              <Save size={18} /> Save Look
            </button>
            <button className={styles.actionBtnOutline} disabled={!hasItems}>
              <Heart size={18} /> Add to Favorites
            </button>
            <button className={styles.actionBtnDanger} onClick={handleClear} disabled={!hasItems}>
              <Trash2 size={18} /> Clear All
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
