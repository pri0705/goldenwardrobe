import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useWardrobe } from '../context/WardrobeContext';
import { useToast } from '../context/ToastContext';
import { Settings, User, Palette, LogOut, Check, Pencil, Bell, Shield } from 'lucide-react';
import styles from './Profile.module.css';

const STYLE_OPTIONS = ['Casual', 'Minimal', 'Traditional', 'Streetwear', 'Elegant', 'Party', 'Bohemian', 'Sporty'];
const COLOR_OPTIONS = [
  { name: 'Black', hex: '#000000' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Brown', hex: '#6B4636' },
  { name: 'Beige', hex: '#F5EBDD' },
  { name: 'Navy', hex: '#000080' },
  { name: 'Red', hex: '#FF0000' },
  { name: 'Pink', hex: '#FFC0CB' },
  { name: 'Green', hex: '#008000' },
  { name: 'Blue', hex: '#0000FF' },
  { name: 'Yellow', hex: '#FFFF00' }
];
const CATEGORY_OPTIONS = ['Tops', 'Bottoms', 'Dresses', 'Shoes', 'Accessories', 'Outerwear'];
const OCCASION_OPTIONS = ['Casual', 'College', 'Work', 'Date Night', 'Party', 'Traditional', 'Travel', 'Evening'];

export default function Profile() {
  const { user, updateProfile, logout } = useAuth();
  const { items } = useWardrobe();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState('personal');

  // Personal Info State
  const [fullName, setFullName] = useState(user?.name || 'Jane Doe');
  const [email, setEmail] = useState(user?.email || 'jane@example.com');
  const [gender, setGender] = useState('Female');
  const [location, setLocation] = useState('New York, NY');

  // Style Preferences State
  const [stylesList, setStylesList] = useState<string[]>(['Casual', 'Minimal']);
  const [colorsList, setColorsList] = useState<string[]>(['Black', 'White', 'Beige']);
  const [categoriesList, setCategoriesList] = useState<string[]>(['Tops', 'Dresses']);
  const [occasionsList, setOccasionsList] = useState<string[]>(['Casual', 'Work']);

  // Settings State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [notifications, setNotifications] = useState(true);
  const [privacy, setPrivacy] = useState(false);

  useEffect(() => {
    if (user) {
      setFullName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  const handleSavePersonal = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateProfile({ name: fullName });
      showToast('Profile updated successfully', 'success');
    } catch (error) {
      showToast('Failed to update profile', 'error');
    }
  };

  const handleSavePreferences = async () => {
    try {
      // Simulate save
      await new Promise(resolve => setTimeout(resolve, 500));
      showToast('Preferences saved successfully', 'success');
    } catch (error) {
      showToast('Failed to save preferences', 'error');
    }
  };

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      showToast('Passwords do not match', 'error');
      return;
    }
    showToast('Password updated successfully', 'success');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const handleLogout = () => {
    logout();
  };

  const toggleItem = (list: string[], setList: (l: string[]) => void, item: string) => {
    if (list.includes(item)) {
      setList(list.filter(i => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'personal':
        return (
          <motion.div
            key="personal"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={styles.card}
          >
            <h2 className={styles.cardTitle}>Personal Information</h2>
            <form onSubmit={handleSavePersonal}>
              <div className={styles.formGroup}>
                <label>Full Name</label>
                <input
                  type="text"
                  className={styles.input}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label>Email Address</label>
                <input
                  type="email"
                  className={styles.input}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled
                />
              </div>
              <div className={styles.formGroup}>
                <label>Gender / Style Preference</label>
                <select
                  className={styles.select}
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                >
                  <option>Female</option>
                  <option>Male</option>
                  <option>Non-binary</option>
                  <option>Prefer not to say</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Location</label>
                <input
                  type="text"
                  className={styles.input}
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
              <button type="submit" className={styles.button}>
                Save Changes
              </button>
            </form>
          </motion.div>
        );

      case 'preferences':
        return (
          <motion.div
            key="preferences"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={styles.card}
          >
            <h2 className={styles.cardTitle}>Style Preferences</h2>
            
            <h3 className={styles.sectionTitle}>Preferred Styles</h3>
            <div className={styles.pillsContainer}>
              {STYLE_OPTIONS.map(style => (
                <button
                  key={style}
                  onClick={() => toggleItem(stylesList, setStylesList, style)}
                  className={`${styles.pill} ${stylesList.includes(style) ? styles.activePill : ''}`}
                >
                  {stylesList.includes(style) && <Check size={16} />}
                  {style}
                </button>
              ))}
            </div>

            <h3 className={styles.sectionTitle}>Favorite Colors</h3>
            <div className={styles.pillsContainer}>
              {COLOR_OPTIONS.map(color => (
                <button
                  key={color.name}
                  onClick={() => toggleItem(colorsList, setColorsList, color.name)}
                  className={`${styles.pill} ${colorsList.includes(color.name) ? styles.activePill : ''}`}
                >
                  <div className={styles.colorCircle} style={{ background: color.hex }} />
                  {color.name}
                </button>
              ))}
            </div>

            <h3 className={styles.sectionTitle}>Favorite Categories</h3>
            <div className={styles.pillsContainer}>
              {CATEGORY_OPTIONS.map(cat => (
                <button
                  key={cat}
                  onClick={() => toggleItem(categoriesList, setCategoriesList, cat)}
                  className={`${styles.pill} ${categoriesList.includes(cat) ? styles.activePill : ''}`}
                >
                  {categoriesList.includes(cat) && <Check size={16} />}
                  {cat}
                </button>
              ))}
            </div>

            <h3 className={styles.sectionTitle}>Preferred Occasions</h3>
            <div className={styles.pillsContainer}>
              {OCCASION_OPTIONS.map(occ => (
                <button
                  key={occ}
                  onClick={() => toggleItem(occasionsList, setOccasionsList, occ)}
                  className={`${styles.pill} ${occasionsList.includes(occ) ? styles.activePill : ''}`}
                >
                  {occasionsList.includes(occ) && <Check size={16} />}
                  {occ}
                </button>
              ))}
            </div>

            <button onClick={handleSavePreferences} className={styles.button}>
              Save Preferences
            </button>
          </motion.div>
        );

      case 'settings':
        return (
          <motion.div
            key="settings"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={styles.card}
          >
            <h2 className={styles.cardTitle}>Account Settings</h2>

            <div style={{ marginBottom: 40 }}>
              <h3 className={styles.sectionTitle}>Change Password</h3>
              <form onSubmit={handleUpdatePassword}>
                <div className={styles.formGroup}>
                  <label>Current Password</label>
                  <input
                    type="password"
                    className={styles.input}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    required
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>New Password</label>
                  <input
                    type="password"
                    className={styles.input}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Confirm New Password</label>
                  <input
                    type="password"
                    className={styles.input}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className={styles.button}>
                  Update Password
                </button>
              </form>
            </div>

            <div style={{ marginBottom: 40 }}>
              <h3 className={styles.sectionTitle}>Preferences</h3>
              <div className={styles.toggleRow}>
                <div className={styles.toggleInfo}>
                  <span className={styles.toggleTitle}><Bell size={16} style={{ display: 'inline', marginRight: 8, verticalAlign: 'middle' }}/>Push Notifications</span>
                  <span className={styles.toggleDesc}>Receive alerts about new outfit suggestions</span>
                </div>
                <div
                  className={`${styles.toggle} ${notifications ? styles.toggleActive : ''}`}
                  onClick={() => setNotifications(!notifications)}
                >
                  <div className={styles.toggleKnob} />
                </div>
              </div>
              <div className={styles.toggleRow}>
                <div className={styles.toggleInfo}>
                  <span className={styles.toggleTitle}><Shield size={16} style={{ display: 'inline', marginRight: 8, verticalAlign: 'middle' }}/>Private Profile</span>
                  <span className={styles.toggleDesc}>Hide your wardrobe from community</span>
                </div>
                <div
                  className={`${styles.toggle} ${privacy ? styles.toggleActive : ''}`}
                  onClick={() => setPrivacy(!privacy)}
                >
                  <div className={styles.toggleKnob} />
                </div>
              </div>
            </div>

            <div>
              <h3 className={styles.sectionTitle} style={{ color: '#DC2626' }}>Danger Zone</h3>
              <button onClick={handleLogout} className={`${styles.button} ${styles.dangerButton}`}>
                <LogOut size={20} />
                Sign Out
              </button>
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  const initial = user?.name ? user.name.charAt(0).toUpperCase() : 'U';

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <button className={styles.editHeaderBtn}>
          <Pencil size={16} />
          Edit Profile
        </button>
        <div className={styles.avatar}>
          {initial}
        </div>
        <h1 className={styles.name}>{fullName}</h1>
        <p className={styles.email}>{email}</p>
        <div className={styles.badge}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--color-primary)' }} />
          {items.length} Items in wardrobe
        </div>
      </div>

      {/* Tabs */}
      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${activeTab === 'personal' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('personal')}
        >
          <User size={16} style={{ display: 'inline', marginRight: 8, verticalAlign: 'text-top' }} />
          Personal Information
        </button>
        <button
          className={`${styles.tab} ${activeTab === 'preferences' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('preferences')}
        >
          <Palette size={16} style={{ display: 'inline', marginRight: 8, verticalAlign: 'text-top' }} />
          Style Preferences
        </button>
        <button
          className={`${styles.tab} ${activeTab === 'settings' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('settings')}
        >
          <Settings size={16} style={{ display: 'inline', marginRight: 8, verticalAlign: 'text-top' }} />
          Account Settings
        </button>
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {renderContent()}
      </AnimatePresence>
    </div>
  );
}
