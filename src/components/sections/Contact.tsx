import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Phone, Send, CheckCircle, MapPin } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

const socialLinks = [
  { icon: Mail, label: 'Email', value: 'riyavinod2005@gmail.com', href: 'mailto:riyavinod2005@gmail.com', color: '#00f5ff' },
  { icon: FaLinkedin, label: 'LinkedIn', value: 'riya-vinod-440598289', href: 'https://www.linkedin.com/in/riya-vinod-440598289', color: '#0a66c2' },
  { icon: FaGithub, label: 'GitHub', value: 'Riya-Vinod', href: 'https://github.com/Riya-Vinod', color: '#8b5cf6' },
  { icon: Phone, label: 'Phone', value: '+91 6379601366', href: 'tel:+916379601366', color: '#34d399' },
];

const Contact: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSent(true);
    setLoading(false);
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(139,92,246,0.08) 0%, transparent 70%)' }} />

      <div className="relative z-10 max-w-7xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
          <span className="font-mono text-neon-cyan text-sm tracking-widest uppercase">06 / Contact</span>
          <h2 className="section-title mt-3">Let's Connect</h2>
          <div className="w-20 h-0.5 mx-auto rounded-full mt-4" style={{ background: 'linear-gradient(90deg, #00f5ff, #8b5cf6)' }} />
          <p className="text-white/50 mt-4 max-w-md mx-auto text-sm">
            Open to opportunities in AI/ML, Full-Stack Web Development, and innovative tech roles. Let's build the future together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left — Social Links */}
          <motion.div className="space-y-5"
            initial={{ opacity: 0, x: -50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}>

            <div className="card-glass mb-8">
              <div className="flex items-center gap-3 mb-3">
                <MapPin size={16} className="text-neon-cyan" />
                <span className="text-white/60 text-sm">Chennai, Tamil Nadu, India</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
                <span className="text-white/60 text-sm font-mono">Available for opportunities</span>
              </div>
            </div>

            {socialLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-5 card-glass group hoverable"
                style={{ border: `1px solid ${link.color}20` }}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                whileHover={{ x: 6, borderColor: link.color + '50', boxShadow: `0 0 20px ${link.color}20` }}
                id={`contact-${link.label.toLowerCase()}`}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                  style={{ background: `${link.color}15`, border: `1px solid ${link.color}30` }}>
                  <link.icon size={18} style={{ color: link.color }} />
                </div>
                <div>
                  <div className="text-white/40 text-xs font-mono mb-0.5">{link.label}</div>
                  <div className="text-white font-medium text-sm group-hover:text-neon-cyan transition-colors">{link.value}</div>
                </div>
                <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center"
                    style={{ background: `${link.color}20` }}>
                    <span style={{ color: link.color }} className="text-xs">→</span>
                  </div>
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* Right — Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.3 }}>
            <div className="card-glass">
              {sent ? (
                <motion.div className="flex flex-col items-center justify-center py-12 text-center gap-4"
                  initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
                  <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 0.5 }}>
                    <CheckCircle size={56} className="text-neon-cyan" />
                  </motion.div>
                  <h3 className="font-display font-bold text-xl gradient-text">Message Sent!</h3>
                  <p className="text-white/50 text-sm">Thanks for reaching out. I'll get back to you soon.</p>
                  <button onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                    className="btn-ghost text-sm mt-2">Send Another</button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="font-display font-semibold text-white mb-6">Send a Message</h3>

                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { name: 'name', placeholder: 'Your Name', type: 'text' },
                      { name: 'email', placeholder: 'Your Email', type: 'email' },
                    ].map((field) => (
                      <div key={field.name} className="relative group">
                        <input
                          type={field.type}
                          name={field.name}
                          placeholder={field.placeholder}
                          value={(form as any)[field.name]}
                          onChange={handleChange}
                          required
                          id={`contact-form-${field.name}`}
                          className="w-full glass rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-all duration-300 focus:border-neon-cyan/50 focus:shadow-neon-cyan"
                          style={{ border: '1px solid rgba(255,255,255,0.1)' }}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="relative">
                    <input
                      type="text" name="subject" placeholder="Subject"
                      value={form.subject} onChange={handleChange} required
                      id="contact-form-subject"
                      className="w-full glass rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-all duration-300 focus:border-neon-cyan/50"
                      style={{ border: '1px solid rgba(255,255,255,0.1)' }}
                    />
                  </div>

                  <div className="relative">
                    <textarea
                      name="message" placeholder="Tell me about your project or opportunity..."
                      value={form.message} onChange={handleChange} required rows={5}
                      id="contact-form-message"
                      className="w-full glass rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 outline-none resize-none transition-all duration-300 focus:border-neon-cyan/50"
                      style={{ border: '1px solid rgba(255,255,255,0.1)' }}
                    />
                  </div>

                  <motion.button
                    type="submit"
                    className="w-full btn-primary text-white flex items-center justify-center gap-3 py-4"
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    disabled={loading}
                    id="contact-form-submit"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
