import { motion } from 'framer-motion';

const features = [
  {
    title: 'Intelligent Architecture',
    description: 'AI-optimized systems engineered for speed, scale & real-world reliability.'
  },
  {
    title: 'Adaptive Interfaces',
    description: 'Fluid, responsive designs enhanced with precision UI engineering.'
  },
  {
    title: 'Machine-Driven Insight',
    description: 'Smart automation layers that improve efficiency & decision-making.'
  },
  {
    title: 'Enterprise-Grade Security',
    description: 'Built-in modern security protocols for long-term resiliency.'
  }
];

const FeaturesSection = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  // Smooth scroll handler
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80, // Adjust for fixed header
        behavior: 'smooth'
      });
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section 
      id="features" 
      className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-24 pb-24 scroll-mt-20"
      style={{ scrollMarginTop: '80px' }}
    >
      <motion.div 
        className="text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
          Built for Performance. Designed for Intelligence.
        </h2>
        <p className="text-white/70 text-lg max-w-2xl mx-auto mt-4 leading-relaxed">
          Explore the core technologies that power our next-generation digital experiences.
        </p>
      </motion.div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
      >
        {features.map((feature, index) => (
          <motion.div
            key={index}
            variants={item}
            className="relative group"
            whileHover={{ 
              rotateX: 3, 
              rotateY: -3, 
              scale: 1.03,
              transition: { duration: 0.3 }
            }}
          >
            <div className="h-full bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-lg 
                        border border-white/10 rounded-2xl p-8 transition-all duration-300
                        shadow-[0_8px_40px_rgba(0,0,0,0.3)] hover:shadow-[0_12px_50px_rgba(0,0,0,0.4)]
                        hover:border-white/20"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 
                           rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <h3 className="text-xl font-bold text-white mb-3 relative z-10">
                {feature.title}
              </h3>
              <p className="text-white/70 leading-relaxed relative z-10">
                {feature.description}
              </p>
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 
                           transition-opacity duration-300 pointer-events-none"
                   style={{
                     background: 'radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(99,102,241,0.1), transparent 40%)'
                   }}
              />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default FeaturesSection;
