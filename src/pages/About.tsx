import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Palette, 
  Leaf, 
  Sparkles, 
  Camera, 
  Wand2, 
  Star, 
  Shirt,
  Users,
  Lightbulb,
  Heart
} from 'lucide-react';
import styles from './About.module.css';

const About: React.FC = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className={styles.container}>
      {/* 1. HERO */}
      <section className={`${styles.section} ${styles.hero}`}>
        <motion.div 
          className={styles.content}
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          <h1 className={styles.heroTitle}>About Wardrobe AI</h1>
          <p className={styles.heroSubtitle}>
            Reimagining how you get dressed, one outfit at a time.
          </p>
        </motion.div>
      </section>

      {/* 2. OUR STORY */}
      <section className={`${styles.section} ${styles.whiteBg}`}>
        <motion.div 
          className={styles.content}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <h2 className={styles.sectionTitle}>Our Story</h2>
          <div className={styles.storyCard}>
            <p className={styles.storyText}>
              Wardrobe AI started with a simple question: How can technology make getting dressed easier and more creative? We believe that fashion should be personal, sustainable, and fun. Our platform uses AI to help you discover new outfit combinations from the clothes you already own — no shopping required.
            </p>
          </div>
        </motion.div>
      </section>

      {/* 3. MISSION */}
      <section className={`${styles.section} ${styles.beigeBg}`}>
        <motion.div 
          className={styles.content}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <h2 className={styles.sectionTitle}>Our Mission</h2>
          <div className={styles.grid3}>
            <motion.div className={styles.missionCard} variants={fadeInUp}>
              <div className={styles.iconCircle}>
                <Palette size={32} />
              </div>
              <h3 className={styles.cardTitle}>Make Styling Personal</h3>
              <p className={styles.cardText}>
                Every person has a unique style. We help you discover and express yours.
              </p>
            </motion.div>
            <motion.div className={styles.missionCard} variants={fadeInUp}>
              <div className={styles.iconCircle}>
                <Leaf size={32} />
              </div>
              <h3 className={styles.cardTitle}>Reduce Fashion Waste</h3>
              <p className={styles.cardText}>
                By helping you use what you already own, we promote sustainable fashion.
              </p>
            </motion.div>
            <motion.div className={styles.missionCard} variants={fadeInUp}>
              <div className={styles.iconCircle}>
                <Sparkles size={32} />
              </div>
              <h3 className={styles.cardTitle}>Blend Fashion with AI</h3>
              <p className={styles.cardText}>
                Smart technology that understands your style and suggests outfits that work.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section className={`${styles.section} ${styles.whiteBg}`}>
        <motion.div 
          className={styles.content}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <h2 className={styles.sectionTitle}>How It Works</h2>
          <div className={styles.timeline}>
            <motion.div className={styles.step} variants={fadeInUp}>
              <div className={styles.stepNumber}><Camera size={28} /></div>
              <h3 className={styles.cardTitle}>1. Upload</h3>
              <p className={styles.cardText}>Snap photos of your clothes and add them to your digital closet.</p>
            </motion.div>
            <motion.div className={styles.step} variants={fadeInUp}>
              <div className={styles.stepNumber}><Shirt size={28} /></div>
              <h3 className={styles.cardTitle}>2. Organize</h3>
              <p className={styles.cardText}>Sort items by category, color, and season for easy access.</p>
            </motion.div>
            <motion.div className={styles.step} variants={fadeInUp}>
              <div className={styles.stepNumber}><Wand2 size={28} /></div>
              <h3 className={styles.cardTitle}>3. Generate</h3>
              <p className={styles.cardText}>Let AI mix and match your pieces to create fresh new outfits.</p>
            </motion.div>
            <motion.div className={styles.step} variants={fadeInUp}>
              <div className={styles.stepNumber}><Star size={28} /></div>
              <h3 className={styles.cardTitle}>4. Style</h3>
              <p className={styles.cardText}>Save your favorites and get dressed effortlessly every day.</p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* 5. FOUNDER */}
      <section className={`${styles.section} ${styles.beigeBg}`}>
        <motion.div 
          className={styles.content}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <h2 className={styles.sectionTitle}>Meet the Founder</h2>
          <div className={styles.founderCard}>
            <div className={styles.avatar}>PP</div>
            <h3 className={styles.founderName}>Priyanshi Patel</h3>
            <p className={styles.founderRole}>Founder & Creator</p>
            <p className={styles.founderSubtitle}>Fashion + Technology</p>
            <p className={styles.founderBio}>
              Wardrobe AI was created with the idea that getting dressed should feel creative, personal and effortless. By combining fashion, AI and digital experiences, the platform helps people discover more possibilities from the clothes they already own.
            </p>
            <p className={styles.founderVision}>
              Built with a vision to make personal styling more accessible, creative and technology-driven.
            </p>
          </div>
        </motion.div>
      </section>

      {/* 6. VALUES */}
      <section className={`${styles.section} ${styles.whiteBg}`}>
        <motion.div 
          className={styles.content}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <h2 className={styles.sectionTitle}>What We Believe In</h2>
          <div className={styles.grid2x2}>
            <motion.div className={styles.valueCard} variants={fadeInUp}>
              <div className={styles.valueIcon}><Palette size={24} /></div>
              <div className={styles.valueContent}>
                <h3 className={styles.cardTitle} style={{marginBottom: "8px"}}>Creativity</h3>
                <p className={styles.cardText}>Fashion is a form of self-expression.</p>
              </div>
            </motion.div>
            <motion.div className={styles.valueCard} variants={fadeInUp}>
              <div className={styles.valueIcon}><Users size={24} /></div>
              <div className={styles.valueContent}>
                <h3 className={styles.cardTitle} style={{marginBottom: "8px"}}>Accessibility</h3>
                <p className={styles.cardText}>Great style shouldn't cost a fortune.</p>
              </div>
            </motion.div>
            <motion.div className={styles.valueCard} variants={fadeInUp}>
              <div className={styles.valueIcon}><Lightbulb size={24} /></div>
              <div className={styles.valueContent}>
                <h3 className={styles.cardTitle} style={{marginBottom: "8px"}}>Innovation</h3>
                <p className={styles.cardText}>We use AI to push boundaries.</p>
              </div>
            </motion.div>
            <motion.div className={styles.valueCard} variants={fadeInUp}>
              <div className={styles.valueIcon}><Heart size={24} /></div>
              <div className={styles.valueContent}>
                <h3 className={styles.cardTitle} style={{marginBottom: "8px"}}>Sustainability</h3>
                <p className={styles.cardText}>Love what you already have.</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* 7. CTA */}
      <section className={`${styles.section} ${styles.beigeBg}`}>
        <motion.div 
          className={styles.cta}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
        >
          <h2 className={styles.ctaTitle}>Ready to discover your style?</h2>
          <Link to="/signup" className={styles.ctaButton}>
            Get Started
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default About;
