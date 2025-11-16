import { motion } from 'framer-motion';
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi';

const ContactSection = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent! We will get back to you soon.');
  };

  return (
    <section
      id="contact"
      className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 pt-32 pb-32"
      style={{ scrollMarginTop: '80px' }}
    >
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-white text-center font-bold text-4xl md:text-5xl tracking-tight">
          Let's Build Something Extraordinary.
        </h2>
        <p className="text-white/70 max-w-2xl mx-auto mt-4 text-lg leading-relaxed">
          Have a project in mind? Tell us what you're looking for and our team will get back to you with next-step guidance.
        </p>
      </motion.div>

      <motion.div
        className="mt-12 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 md:p-14 shadow-[0_0_40px_rgba(0,0,0,0.3)]"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {/* Form */}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="col-span-1">
            <label className="block text-white/80 mb-2 text-sm">Name</label>
            <input
              type="text"
              required
              className="w-full bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500/60 transition-all"
              placeholder="Your name"
            />
          </div>
          <div className="col-span-1">
            <label className="block text-white/80 mb-2 text-sm">Email</label>
            <input
              type="email"
              required
              className="w-full bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500/60 transition-all"
              placeholder="you@company.com"
            />
          </div>
          <div className="col-span-1 md:col-span-2">
            <label className="block text-white/80 mb-2 text-sm">Project Type</label>
            <select
              className="w-full bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500/60 transition-all"
              defaultValue="Website"
            >
              <option className="bg-gray-900" value="Website">Website</option>
              <option className="bg-gray-900" value="Mobile App">Mobile App</option>
              <option className="bg-gray-900" value="AI System">AI System</option>
              <option className="bg-gray-900" value="Automation / Agents">Automation / Agents</option>
              <option className="bg-gray-900" value="Consultation">Consultation</option>
            </select>
          </div>
          <div className="col-span-1 md:col-span-2">
            <label className="block text-white/80 mb-2 text-sm">Message</label>
            <textarea
              rows="5"
              required
              className="w-full bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500/60 transition-all"
              placeholder="Tell us about your project, scope, timeline, and goals."
            />
          </div>

          {/* CTA Button */}
          <div className="col-span-1 md:col-span-2">
            <motion.button
              type="submit"
              className="rounded-full font-medium"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <div className="p-[2px] rounded-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400">
                <div className="rounded-full px-8 py-4 bg-black/40 backdrop-blur-xl text-white">
                  Send Message
                </div>
              </div>
            </motion.button>
          </div>
        </form>

        {/* Contact Info Block */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            className="flex items-center gap-3 p-4 rounded-2xl hover:bg-white/5 transition-colors"
            whileHover={{ opacity: 0.95 }}
          >
            <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/30 via-blue-500/30 to-cyan-400/30 text-white">
              <FiPhone />
            </div>
            <div>
              <div className="text-white/80 text-sm">Phone</div>
              <div className="text-white font-medium">+92 XXX XXX XXXX</div>
            </div>
          </motion.div>
          <motion.div
            className="flex items-center gap-3 p-4 rounded-2xl hover:bg-white/5 transition-colors"
            whileHover={{ opacity: 0.95 }}
          >
            <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/30 via-blue-500/30 to-cyan-400/30 text-white">
              <FiMail />
            </div>
            <div>
              <div className="text-white/80 text-sm">Email</div>
              <div className="text-white font-medium">contact@cubextechnologies.com</div>
            </div>
          </motion.div>
          <motion.div
            className="flex items-center gap-3 p-4 rounded-2xl hover:bg-white/5 transition-colors"
            whileHover={{ opacity: 0.95 }}
          >
            <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/30 via-blue-500/30 to-cyan-400/30 text-white">
              <FiMapPin />
            </div>
            <div>
              <div className="text-white/80 text-sm">Location</div>
              <div className="text-white font-medium">Karachi, Pakistan</div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactSection;
