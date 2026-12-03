import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, Camera } from 'lucide-react';
import { useWardrobe } from '../context/WardrobeContext';
import { useToast } from '../context/ToastContext';
import { ClothingCategory, Season, Occasion } from '../types';
import styles from './AddClothingModal.module.css';

interface AddClothingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CATEGORIES: Array<{ value: ClothingCategory; label: string }> = [
  { value: 'tops', label: 'Tops' },
  { value: 'bottoms', label: 'Bottoms' },
  { value: 'dresses', label: 'Dresses' },
  { value: 'shoes', label: 'Shoes' },
  { value: 'accessories', label: 'Accessories' },
  { value: 'outerwear', label: 'Outerwear' },
];

const SEASONS: Array<{ value: Season; label: string }> = [
  { value: 'summer', label: 'Summer' },
  { value: 'monsoon', label: 'Monsoon' },
  { value: 'winter', label: 'Winter' },
  { value: 'all', label: 'All Season' },
];

const OCCASIONS: Array<{ value: Occasion; label: string }> = [
  { value: 'casual', label: 'Casual' },
  { value: 'college', label: 'College' },
  { value: 'work', label: 'Work' },
  { value: 'date-night', label: 'Date Night' },
  { value: 'party', label: 'Party' },
  { value: 'traditional', label: 'Traditional' },
  { value: 'travel', label: 'Travel' },
  { value: 'evening', label: 'Evening' },
];

export default function AddClothingModal({ isOpen, onClose }: AddClothingModalProps) {
  const { addItem } = useWardrobe();
  const { showToast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState('');
  const [category, setCategory] = useState<ClothingCategory>('tops');
  const [color, setColor] = useState('');
  const [selectedSeasons, setSelectedSeasons] = useState<Season[]>([]);
  const [selectedOccasions, setSelectedOccasions] = useState<Occasion[]>([]);
  const [, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleSeason = (season: Season) => {
    setSelectedSeasons(prev => 
      prev.includes(season) ? prev.filter(s => s !== season) : [...prev, season]
    );
  };

  const toggleOccasion = (occasion: Occasion) => {
    setSelectedOccasions(prev => 
      prev.includes(occasion) ? prev.filter(o => o !== occasion) : [...prev, occasion]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !category) return;

    let imageUrl = '';
    if (imagePreview) {
      imageUrl = imagePreview; // In a real app, upload file and get URL.
    }

    addItem({
      name,
      category,
      color,
      season: selectedSeasons,
      occasion: selectedOccasions,
      imageUrl,
    });

    showToast('success', 'Added to wardrobe');
    handleClose();
  };

  const handleClose = () => {
    setName('');
    setCategory('tops');
    setColor('');
    setSelectedSeasons([]);
    setSelectedOccasions([]);
    setImageFile(null);
    setImagePreview(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className={styles.overlay}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={styles.backdrop}
            onClick={handleClose}
          />
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className={styles.modal}
          >
            <div className={styles.header}>
              <h2 className={styles.title}>Add to Your Wardrobe</h2>
              <button className={styles.closeButton} onClick={handleClose}>
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div
                className={styles.uploadArea}
                onClick={() => fileInputRef.current?.click()}
                style={{ backgroundImage: imagePreview ? `url(${imagePreview})` : 'none' }}
              >
                {!imagePreview && (
                  <div className={styles.uploadContent}>
                    <Upload size={32} className={styles.uploadIcon} />
                    <p>Upload Photo</p>
                    <span className={styles.uploadSubtext}>or drag and drop</span>
                  </div>
                )}
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageChange}
                  accept="image/*"
                  className={styles.fileInput}
                />
              </div>

              <div className={styles.photoActions}>
                <button type="button" className={styles.secondaryButton} onClick={() => fileInputRef.current?.click()}>
                  <Camera size={18} /> Take Photo
                </button>
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Clothing Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={styles.input}
                  placeholder="e.g., White Linen Shirt"
                />
              </div>

              <div className={styles.row}>
                <div className={styles.field}>
                  <label className={styles.label}>Category *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ClothingCategory)}
                    className={styles.select}
                  >
                    {CATEGORIES.map(cat => (
                      <option key={cat.value} value={cat.value}>{cat.label}</option>
                    ))}
                  </select>
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Color</label>
                  <div className={styles.colorInputContainer}>
                    {color && (
                      <span
                        className={styles.colorPreview}
                        style={{ backgroundColor: color }}
                      />
                    )}
                    <input
                      type="text"
                      value={color}
                      onChange={(e) => setColor(e.target.value)}
                      className={styles.input}
                      placeholder="e.g., #FFFFFF or White"
                    />
                  </div>
                </div>
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Seasons</label>
                <div className={styles.pills}>
                  {SEASONS.map(season => (
                    <button
                      key={season.value}
                      type="button"
                      className={`${styles.pill} ${selectedSeasons.includes(season.value) ? styles.pillActive : ''}`}
                      onClick={() => toggleSeason(season.value)}
                    >
                      {season.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Occasions</label>
                <div className={styles.pills}>
                  {OCCASIONS.map(occasion => (
                    <button
                      key={occasion.value}
                      type="button"
                      className={`${styles.pill} ${selectedOccasions.includes(occasion.value) ? styles.pillActive : ''}`}
                      onClick={() => toggleOccasion(occasion.value)}
                    >
                      {occasion.label}
                    </button>
                  ))}
                </div>
              </div>

              <button type="submit" className={styles.submitButton}>
                Add to Wardrobe
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
