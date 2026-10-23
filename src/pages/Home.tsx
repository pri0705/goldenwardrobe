import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Camera,
  LayoutGrid,
  Palette,
  User,
  Target,
  Layers,
  Eye,
  Heart,
  BarChart3,
  Shirt,
  Crown,
  Briefcase,
  Coffee,
  GlassWater,
  Sunset,
  Plane,
  Umbrella,
  Snowflake,
  Sun
} from 'lucide-react';
import styles from './Home.module.css';
import { useAuth } from '../context/AuthContext';

const Home: React.FC = () => {
  const authContext = useAuth() as any;
  const isAuthenticated = authContext?.isAuthenticated || authContext?.user;

  const scrollToHowItWorks = () => {
    const el = document.getElementById('how-it-works');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className={styles.homeContainer}>
      {/* 1. HERO SECTION */}
      <section className={styles.heroSection}>
        <motion.div 
          className={styles.heroContent}
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.div className={styles.badge} variants={fadeInUp}>
            <Sparkles size={16} />
            <span>AI-Powered Personal Styling</span>
          </motion.div>
          
          <motion.h1 className={styles.heroHeadline} variants={fadeInUp}>
            Your Wardrobe.<br />Your Style.<br />Your World.
          </motion.h1>
          
          <motion.p className={styles.heroSubtext} variants={fadeInUp}>
            Turn the clothes you already own into endless outfit possibilities with AI-powered styling and virtual try-on.
          </motion.p>
          
          <motion.div className={styles.heroButtons} variants={fadeInUp}>
            <Link to={isAuthenticated ? '/wardrobe' : '/signup'} className={styles.primaryButton}>
              Create Your Wardrobe
            </Link>
            <button onClick={scrollToHowItWorks} className={styles.secondaryButton}>
              Explore How It Works
            </button>
          </motion.div>
        </motion.div>

        <motion.div 
          className={styles.heroVisual}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className={styles.visualCard}>
            <motion.div 
              className={styles.visualElement}
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            >
              <Shirt size={32} />
            </motion.div>
            <motion.div 
              className={styles.visualElement}
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
            >
              <Palette size={32} />
            </motion.div>
            <motion.div 
              className={styles.visualElement}
              animate={{ rotate: [0, 10, 0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 2 }}
            >
              <Crown size={32} />
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* 2. HOW IT WORKS SECTION */}
      <section id="how-it-works" className={styles.howItWorksSection}>
        <motion.h2 
          className={styles.sectionTitle}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          Your wardrobe, made smarter.
        </motion.h2>

        <motion.div 
          className={styles.stepsGrid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          {[
            { num: "01", icon: Camera, title: "Add Your Clothes", desc: "Upload or capture photos of your clothes." },
            { num: "02", icon: LayoutGrid, title: "Build Your Wardrobe", desc: "AI organizes your clothes into categories." },
            { num: "03", icon: Palette, title: "Create Your Look", desc: "Mix tops, bottoms, shoes and accessories." },
            { num: "04", icon: User, title: "Try It Before You Wear It", desc: "Preview your outfit on your personal avatar." }
          ].map((step, idx) => (
            <motion.div key={idx} className={styles.stepCard} variants={fadeInUp}>
              <div className={styles.stepNumber}>{step.num}</div>
              <step.icon size={32} className={styles.stepIcon} />
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDesc}>{step.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 3. BENEFITS SECTION */}
      <section className={styles.benefitsSection}>
        <motion.h2 
          className={styles.sectionTitle}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          Why Wardrobe AI?
        </motion.h2>

        <motion.div 
          className={styles.benefitsGrid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {[
            { icon: Target, title: "Style Without Guesswork", desc: "Know how different pieces work together." },
            { icon: Layers, title: "Make More From What You Own", desc: "Discover combinations hidden inside your existing wardrobe." },
            { icon: Eye, title: "Virtual Try-On", desc: "See your outfit before getting dressed." },
            { icon: Heart, title: "Never Forget Your Favorites", desc: "Save your best looks." },
            { icon: Sparkles, title: "Smarter Outfit Suggestions", desc: "Get recommendations based on occasion, season and your wardrobe." },
            { icon: BarChart3, title: "Track Your Style", desc: "Keep a history of what you wear." }
          ].map((benefit, idx) => (
            <motion.div key={idx} className={styles.benefitCard} variants={fadeInUp}>
              <div className={styles.benefitIconWrap}>
                <benefit.icon size={28} />
              </div>
              <h3 className={styles.benefitTitle}>{benefit.title}</h3>
              <p className={styles.benefitDesc}>{benefit.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 4. FEATURE SHOWCASE SECTION */}
      <section className={styles.featureSection}>
        <div className={styles.featureInner}>
          <motion.h2 
            className={styles.sectionTitle}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            Everything you own, beautifully organized.
          </motion.h2>

          <motion.div 
            className={styles.categoryGrid}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {[
              { icon: Shirt, name: "Tops" },
              { icon: Layers, name: "Bottoms" },
              { icon: User, name: "Dresses" },
              { icon: Target, name: "Shoes" },
              { icon: Crown, name: "Accessories" },
              { icon: Umbrella, name: "Outerwear" }
            ].map((cat, idx) => (
              <motion.div key={idx} className={styles.categoryCard} variants={fadeInUp}>
                <cat.icon size={40} />
                <span style={{ fontWeight: 600 }}>{cat.name}</span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <Link to="/wardrobe" className={styles.featureButton}>
              + Add New Item
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 5. VIRTUAL TRY-ON SHOWCASE */}
      <section className={styles.tryOnSection}>
        <div className={styles.tryOnInner}>
          <motion.div 
            className={styles.tryOnContent}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.h2 className={styles.sectionTitleLeft} variants={fadeInUp}>
              See the look before you wear it.
            </motion.h2>
            <motion.p className={styles.sectionDescLeft} variants={fadeInUp}>
              Our advanced virtual try-on technology lets you visualize combinations on a personal avatar. Layer tops, bottoms, and outerwear to perfect your style before you even open your closet.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <Link to="/try-on" className={styles.primaryButton}>
                Try an Outfit
              </Link>
            </motion.div>
          </motion.div>

          <motion.div 
            className={styles.tryOnVisual}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div className={styles.tryOnCard}>
              <div className={`${styles.tryOnLayer} ${styles.tryOnLayer1}`}></div>
              <div className={`${styles.tryOnLayer} ${styles.tryOnLayer2}`}></div>
              <User size={80} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. AI RECOMMENDATION SECTION */}
      <section className={styles.aiSection}>
        <motion.h2 
          className={styles.sectionTitle}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          What's your vibe today?
        </motion.h2>
        <motion.p 
          className={styles.aiDesc}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          Our AI analyzes your wardrobe and suggests the perfect outfit for any occasion, taking weather and your personal style history into account.
        </motion.p>

        <motion.div 
          className={styles.occasionGrid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {[
            { icon: Coffee, label: "Casual" },
            { icon: User, label: "College" },
            { icon: Briefcase, label: "Work" },
            { icon: Heart, label: "Date Night" },
            { icon: GlassWater, label: "Party" },
            { icon: Crown, label: "Traditional" },
            { icon: Plane, label: "Travel" },
            { icon: Sunset, label: "Evening" }
          ].map((occ, idx) => (
            <motion.div key={idx} className={styles.occasionCard} variants={fadeInUp}>
              <occ.icon size={20} />
              <span>{occ.label}</span>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className={styles.seasonSelector}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <button className={styles.seasonBtn}><Sun size={16} /> Summer</button>
          <button className={styles.seasonBtn}><Umbrella size={16} /> Monsoon</button>
          <button className={styles.seasonBtn}><Snowflake size={16} /> Winter</button>
        </motion.div>
      </section>

      {/* 7. FOUNDER SECTION */}
      <section className={styles.founderSection}>
        <div className={styles.founderInner}>
          <motion.div 
            className={styles.founderContent}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.h2 className={styles.sectionTitleLeft} variants={fadeInUp}>
              Built with a passion for style & technology.
            </motion.h2>
            <motion.p className={styles.sectionDescLeft} variants={fadeInUp}>
              Wardrobe AI was created with the idea that getting dressed should feel creative, personal and effortless. By combining fashion, AI and digital experiences, the platform helps people discover more possibilities from the clothes they already own.
            </motion.p>
          </motion.div>

          <motion.div 
            className={styles.founderCard}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div className={styles.founderPhoto}>
              <User size={48} />
            </div>
            <h3 className={styles.founderName}>Priyanshi Patel</h3>
            <p className={styles.founderRole}>Founder</p>
            <p className={styles.founderRole} style={{ fontSize: '0.9rem', marginTop: 4 }}>Fashion + Technology</p>
          </motion.div>
        </div>
      </section>

      {/* 8. CTA SECTION */}
      <section className={styles.ctaSection}>
        <motion.h2 
          className={styles.sectionTitle}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          Ready to reimagine your wardrobe?
        </motion.h2>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <Link to="/signup" className={styles.primaryButton}>
            Get Started — It's Free
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
