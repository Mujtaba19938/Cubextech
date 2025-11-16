import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden px-4">
      {/* Content Container */}
      <div className="container mx-auto text-center relative z-10">
        <motion.h1 
          className="text-white font-extrabold tracking-tight leading-[1.1] 
                   text-4xl md:text-6xl lg:text-7xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          Fluid Design. <span className="block">Solid Engineering.</span>
        </motion.h1>
        
        <motion.p 
          className="text-white/80 font-medium max-w-2xl mx-auto mt-4 leading-relaxed
                   text-lg md:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        >
          Modern, AI-powered digital experiences shaped for the future.
        </motion.p>
      </div>
      
      {/* Overlay to ensure text is readable over the animation */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-transparent pointer-events-none" />
    </section>
  )
}

export default HeroSection

