import React, { useState } from 'react';
import { X, Send, CheckCircle2, Building2, Mail, User, Phone, MessageSquare } from 'lucide-react';

interface SponsorModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedTier?: string;
}

export const SponsorModal: React.FC<SponsorModalProps> = ({
  isOpen,
  onClose,
  selectedTier = 'Platinum Partner'
}) => {
  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    tier: selectedTier,
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/95 backdrop-blur-xl animate-fade-in overflow-y-auto">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-ieee-bright/30 bg-navy-secondary shadow-2xl p-6 md:p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-muted hover:text-white hover:bg-navy-dark transition-colors"
          aria-label="Close modal"
        >
          <X className="w-6 h-6" />
        </button>

        {submitted ? (
          <div className="text-center py-10 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10 animate-bounce" />
            </div>
            <h3 className="text-2xl font-bold text-white font-heading">Sponsorship Inquiry Received!</h3>
            <p className="text-slate-muted max-w-md mx-auto text-sm leading-relaxed">
              Thank you for partnering with IEEE Student Branch JISCE. Our executive team will reach out to your organization within 24 hours with the official sponsorship proposal deck.
            </p>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <span className="text-xs font-semibold text-ieee-bright uppercase tracking-wider">Partner With IEEE JISCE</span>
              <h3 className="text-2xl font-extrabold text-white font-heading mt-1">Sponsorship Application</h3>
              <p className="text-sm text-slate-muted mt-1">
                Collaborate with our student branch to empower future engineering talent and showcase your technological products.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-muted mb-1">Organization / Company Name</label>
                <div className="relative">
                  <Building2 className="w-5 h-5 text-slate-muted absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Acme Tech Innovations"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-navy-dark border border-navy-border text-white text-sm focus:border-ieee-bright focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-muted mb-1">Contact Person</label>
                  <div className="relative">
                    <User className="w-5 h-5 text-slate-muted absolute left-3 top-2.5" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.contactName}
                      onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-navy-dark border border-navy-border text-white text-sm focus:border-ieee-bright focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-muted mb-1">Work Email</label>
                  <div className="relative">
                    <Mail className="w-5 h-5 text-slate-muted absolute left-3 top-2.5" />
                    <input
                      type="email"
                      required
                      placeholder="john@acme.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-navy-dark border border-navy-border text-white text-sm focus:border-ieee-bright focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-muted mb-1">Phone Number</label>
                  <div className="relative">
                    <Phone className="w-5 h-5 text-slate-muted absolute left-3 top-2.5" />
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-navy-dark border border-navy-border text-white text-sm focus:border-ieee-bright focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-muted mb-1">Target Sponsorship Tier</label>
                  <select
                    value={formData.tier}
                    onChange={(e) => setFormData({ ...formData, tier: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg bg-navy-dark border border-navy-border text-white text-sm focus:border-ieee-bright focus:outline-none transition-colors"
                  >
                    <option value="Title Sponsor">Title Sponsor</option>
                    <option value="Platinum Partner">Platinum Partner</option>
                    <option value="Gold Sponsor">Gold Sponsor</option>
                    <option value="Custom Partnership">Custom Partnership</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-muted mb-1">Additional Message / Inquiries</label>
                <div className="relative">
                  <MessageSquare className="w-5 h-5 text-slate-muted absolute left-3 top-2.5" />
                  <textarea
                    rows={3}
                    placeholder="Tell us how you would like to collaborate..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-navy-dark border border-navy-border text-white text-sm focus:border-ieee-bright focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-ieee-blue to-ieee-bright text-white font-bold hover:shadow-lg hover:shadow-ieee-bright/30 transition-all flex items-center justify-center space-x-2 text-sm"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Sponsorship Proposal Request</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
