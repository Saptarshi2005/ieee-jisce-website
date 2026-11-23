import React, { useState } from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { Mail, Phone, MapPin, Send, CheckCircle2, Linkedin, Instagram, Facebook, Youtube, Github, Clock, Building } from 'lucide-react';
import { useData } from '../../context/DataContext';

export const ContactSection: React.FC = () => {
  const { siteConfig, submitInquiry } = useData();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await submitInquiry(formData);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });

      setTimeout(() => {
        setIsSubmitted(false);
      }, 6000);
    } catch (err) {
      console.error('Failed to submit message:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 relative bg-navy-secondary/30 border-t border-navy-border/60 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-ieee-blue/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          badge="GET IN TOUCH"
          title="CONTACT IEEE"
          highlightText="SB JISCE"
          subtitle="Have questions about student membership, upcoming hackathons, event participation, or research collaborations? Send us a message."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left: Contact Info & Campus Map Embed */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-8 rounded-3xl bg-navy-secondary/90 border border-ieee-bright/20 backdrop-blur-md shadow-2xl space-y-6">
              <h3 className="text-xl font-bold font-heading text-white">Student Branch Contact Details</h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-start space-x-3 text-slate-offwhite">
                  <div className="p-2.5 rounded-xl bg-ieee-blue/20 text-ieee-bright mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-muted uppercase font-bold">Office Address</p>
                    <p className="font-medium">{siteConfig.contactInfo.address}</p>
                    <p className="text-xs text-slate-muted">{siteConfig.contactInfo.campusLocation}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-slate-offwhite">
                  <div className="p-2.5 rounded-xl bg-ieee-blue/20 text-ieee-bright">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-muted uppercase font-bold">Official Email</p>
                    <a href={`mailto:${siteConfig.contactInfo.email}`} className="font-semibold text-ieee-light hover:underline">
                      {siteConfig.contactInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-slate-offwhite">
                  <div className="p-2.5 rounded-xl bg-ieee-blue/20 text-ieee-bright">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-muted uppercase font-bold">Phone / Helpline</p>
                    <p className="font-semibold">{siteConfig.contactInfo.phone}</p>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-navy-border/60">
                <p className="text-xs font-bold text-slate-muted uppercase tracking-wider mb-3">
                  Official Social Channels:
                </p>
                <div className="flex items-center space-x-3">
                  <a
                    href={siteConfig.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-navy-dark text-slate-muted hover:text-ieee-bright hover:border-ieee-bright border border-navy-border transition-all"
                    aria-label="IEEE JISCE LinkedIn"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href={siteConfig.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-navy-dark text-slate-muted hover:text-pink-400 hover:border-pink-500 border border-navy-border transition-all"
                    aria-label="IEEE JISCE Instagram"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a
                    href={siteConfig.socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-navy-dark text-slate-muted hover:text-blue-400 hover:border-blue-500 border border-navy-border transition-all"
                    aria-label="IEEE JISCE Facebook"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a
                    href={siteConfig.socialLinks.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-navy-dark text-slate-muted hover:text-red-500 hover:border-red-500 border border-navy-border transition-all"
                    aria-label="IEEE JISCE YouTube"
                  >
                    <Youtube className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Google Maps Container */}
            <div className="rounded-3xl overflow-hidden border border-ieee-bright/20 shadow-xl h-64 bg-navy-dark relative">
              <iframe
                title="JIS College of Engineering IEEE SB Location Map"
                src={siteConfig.contactInfo.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 md:p-10 rounded-3xl bg-navy-secondary/90 border border-ieee-bright/30 backdrop-blur-md shadow-2xl relative">
              
              <h3 className="text-2xl font-extrabold font-heading text-white mb-2">Send Us a Direct Message</h3>
              <p className="text-sm text-slate-muted mb-8">
                Fill out the inquiry form below and an executive committee coordinator will reply shortly.
              </p>

              {isSubmitted && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 flex items-center space-x-3 text-sm animate-fade-in">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                  <span>Thank you! Your message has been transmitted to the IEEE SB JISCE office.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-2">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Saptarshi Ghosh"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-navy-dark border border-navy-border text-white text-sm focus:border-ieee-bright focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="saptarshi@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-navy-dark border border-navy-border text-white text-sm focus:border-ieee-bright focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-2">
                    Subject / Query Type *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Membership Inquiry / Hackathon Sponsorship / Workshop"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-navy-dark border border-navy-border text-white text-sm focus:border-ieee-bright focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-2">
                    Message Details *
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Write your detailed query or feedback here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-navy-dark border border-navy-border text-white text-sm focus:border-ieee-bright focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-ieee-blue to-ieee-bright text-white font-extrabold text-xs uppercase tracking-wider hover:shadow-xl hover:shadow-ieee-bright/30 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'SENDING MESSAGE...' : 'SEND MESSAGE'}</span>
                  </button>
                </div>
              </form>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
