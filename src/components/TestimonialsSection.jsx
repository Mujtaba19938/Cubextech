import { motion, useMotionValue, useTransform, useAnimationFrame } from 'framer-motion';
import { useEffect, useMemo, useRef } from 'react';

const testimonials = [
  {
    name: 'Sarah Malik',
    role: 'Founder — Visionary Labs',
    avatar: '/avatars/1.png',
    quote:
      '“CubexTechnologies delivered a product beyond expectations. The attention to detail and performance engineering was world-class.”',
  },
  {
    name: 'Daniel Reed',
    role: 'CTO — NovaTech',
    avatar: '/avatars/2.png',
    quote:
      '“Our system became dramatically faster and more stable after their architectural overhaul. Absolute professionals.”',
  },
  {
    name: 'Ayesha Noor',
    role: 'Product Manager — Axis AI',
    avatar: '/avatars/3.png',
    quote:
      '“The UI/UX is stunning, fluid, and incredibly intuitive. They truly understand premium digital design.”',
  },
  {
    name: 'Omar Farooq',
    role: 'CEO — StratX Solutions',
    avatar: '/avatars/4.png',
    quote:
      '“A reliable team delivering consistent high-end work. The value far exceeds the cost.”',
  },
  {
    name: 'Julia Carter',
    role: 'Operations Lead — CloudWave',
    avatar: '/avatars/5.png',
    quote:
      '“The quality, communication, and results were exceptional. Highly recommended for serious builds.”',
  },
];

const CARD_W = 420; // px (md size)
const GAP_W = 96; // gap-24

const CinematicCard = ({ t, index, xMV, centerMV }) => {
  // Compute focus factor based on distance from center
  const focus = useTransform(xMV, (x) => {
    const pos = index * (CARD_W + GAP_W) + x;
    const center = centerMV.get();
    const dist = Math.abs(center - pos);
    // map distance -> 0 (center) .. 1 (far)
    const norm = Math.min(1, dist / 700);
    return 1 - norm; // 1 at center, 0 at far
  });

  const scale = useTransform(focus, [0, 0.4, 0.7, 1], [0.7, 0.85, 1.0, 1.1]);
  const opacity = useTransform(focus, [0, 0.4, 0.7, 1], [0.3, 0.5, 0.85, 1]);
  const blur = useTransform(focus, (f) => {
    if (f < 0.3) return 'blur(4px)';
    if (f < 0.6) return 'blur(2px)';
    return 'blur(0px)';
  });
  const shadow = useTransform(focus, (f) => `0 20px ${30 + f * 30}px rgba(0,0,0,0.35)`);
  const spotlightOpacity = useTransform(focus, [0, 1], [0, 0.25]);

  // Mouse tilt
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width; // 0..1
    const py = (e.clientY - rect.top) / rect.height; // 0..1
    ry.set((px - 0.5) * 16); // -8..8
    rx.set((0.5 - py) * 4);  // -2..2
  };
  const onLeave = () => { rx.set(0); ry.set(0); };

  return (
    <motion.div
      className="relative w-[340px] md:w-[420px] shrink-0"
      style={{
        scale,
        opacity,
        filter: blur,
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Spotlight behind active card */}
      <motion.div
        className="absolute -inset-6 rounded-[32px] pointer-events-none"
        style={{
          background: 'radial-gradient(60% 60% at 50% 40%, rgba(255,255,255,0.10), rgba(255,255,255,0) 60%)',
          opacity: spotlightOpacity,
          filter: 'blur(20px)'
        }}
      />

      <motion.div
        className="relative bg-white/6 backdrop-blur-xl rounded-3xl border border-white/10 px-8 pt-12 pb-8 shadow-[0_8px_40px_rgba(0,0,0,0.25)] overflow-visible"
        style={{ rotateX: rx, rotateY: ry, boxShadow: shadow }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      >
        <div className="flex items-center gap-4">
          <img
            src={t.avatar}
            onError={(e) => { e.currentTarget.src = '/images/Untitled design.png'; }}
            alt={t.name}
            className="w-14 h-14 rounded-full object-cover drop-shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
          />
          <div>
            <div className="text-white font-semibold">{t.name}</div>
            <div className="text-white/70 text-sm">{t.role}</div>
          </div>
        </div>
        <p className="text-white/90 mt-6 leading-relaxed">{t.quote}</p>
      </motion.div>
    </motion.div>
  );
};

const TestimonialsSection = () => {
  const containerRef = useRef(null);
  const x = useMotionValue(0);
  const centerMV = useMotionValue(0);

  // measure center point
  useEffect(() => {
    if (!containerRef.current) return;
    const update = () => {
      const rect = containerRef.current.getBoundingClientRect();
      centerMV.set(rect.width / 2);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [centerMV]);

  // auto-loop
  useAnimationFrame((t, delta) => {
    // pixels per second
    const speed = 40; // calm pace
    x.set(x.get() - (speed * delta) / 1000);
  });

  // build a long track for seamless loop
  const items = useMemo(() => {
    // duplicate content to avoid gaps
    return Array.from({ length: 4 }).flatMap(() => testimonials);
  }, []);

  return (
    <section
      id="testimonials"
      className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-32 overflow-visible"
      style={{ scrollMarginTop: '80px' }}
    >
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center tracking-tight">
          What Our Clients Say
        </h2>
        <p className="text-white/70 max-w-2xl mx-auto text-center mt-4 text-lg">
          Trusted by teams and founders who value precision, performance, and premium digital engineering.
        </p>
      </motion.div>

      {/* Cinematic Parallax Slider (full-bleed feel) */}
      <div className="relative mt-28 overflow-visible -mx-6 md:-mx-12 lg:-mx-24 py-16">
        <div
          ref={containerRef}
          className="relative [perspective:1000px]"
          style={{
            WebkitMaskImage:
              'linear-gradient(to right, rgba(0,0,0,0), rgba(0,0,0,1) 10%, rgba(0,0,0,1) 90%, rgba(0,0,0,0))',
            maskImage:
              'linear-gradient(to right, rgba(0,0,0,0), rgba(0,0,0,1) 10%, rgba(0,0,0,1) 90%, rgba(0,0,0,0))',
          }}
        >
          <motion.div
            className="flex gap-24 px-20 relative cursor-grab active:cursor-grabbing will-change-transform overflow-visible"
            drag="x"
            dragConstraints={{ left: -Infinity, right: Infinity }}
            style={{ x }}
            transition={{ type: 'inertia', power: 0.2, timeConstant: 300 }}
          >
            {items.map((t, idx) => (
              <CinematicCard key={idx} t={t} index={idx} xMV={x} centerMV={centerMV} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
