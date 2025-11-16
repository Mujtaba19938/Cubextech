import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiGlobe } from 'react-icons/fi';

const Footer = () => {
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    const headerOffset = 80;
    const elementPosition = el.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-24 pb-16" style={{ scrollMarginTop: '80px' }}>
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-12 shadow-[0_0_40px_rgba(0,0,0,0.3)]">
        {/* Top: Brand */}
        <motion.div
          className="flex flex-col md:flex-row md:items-start md:justify-between gap-8"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="space-y-2">
            <div className="text-white font-bold text-2xl tracking-tight">CubexTechnologies</div>
            <div className="text-white/70">Precision. Performance. Intelligence.</div>
          </div>
        </motion.div>

        {/* Middle: Nav columns */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Company */}
          <div>
            <h4 className="font-semibold text-white text-xl mb-4 tracking-tight">Company</h4>
            <ul className="space-y-3">
              <li>
                <a href="#about" onClick={(e) => scrollToSection(e, 'hero')} className="text-white/60 hover:text-white transition">
                  About
                </a>
              </li>
              <li>
                <a href="#features" onClick={(e) => scrollToSection(e, 'features')} className="text-white/60 hover:text-white transition">
                  Features
                </a>
              </li>
              <li>
                <a href="#pricing" onClick={(e) => scrollToSection(e, 'pricing')} className="text-white/60 hover:text-white transition">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#testimonials" onClick={(e) => scrollToSection(e, 'testimonials')} className="text-white/60 hover:text-white transition">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="text-white/60 hover:text-white transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white text-xl mb-4 tracking-tight">Services</h4>
            <ul className="space-y-3">
              <li><span className="text-white/60">Web Engineering</span></li>
              <li><span className="text-white/60">Mobile Development</span></li>
              <li><span className="text-white/60">AI Systems</span></li>
              <li><span className="text-white/60">Automation / Agents</span></li>
              <li><span className="text-white/60">Consulting</span></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-white text-xl mb-4 tracking-tight">Resources</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-white/60 hover:text-white transition">Privacy Policy</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition">Terms</a></li>
              <li><a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="text-white/60 hover:text-white transition">Support</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-10 mt-10 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-white/40 text-sm">© {new Date().getFullYear()} CubexTechnologies. All rights reserved.</div>
          <div className="flex items-center gap-5">
            <a href="#" aria-label="GitHub" className="w-5 h-5 text-white/60 hover:text-white transition"><FiGithub size={20} /></a>
            <a href="#" aria-label="LinkedIn" className="w-5 h-5 text-white/60 hover:text-white transition"><FiLinkedin size={20} /></a>
            <a href="#contact" aria-label="Email" onClick={(e) => { e.preventDefault(); scrollToSection(e, 'contact'); }} className="w-5 h-5 text-white/60 hover:text-white transition"><FiMail size={20} /></a>
            <a href="#" aria-label="Website" className="w-5 h-5 text-white/60 hover:text-white transition"><FiGlobe size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
