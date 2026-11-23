import React, { useState } from 'react';
import {
  Save,
  CheckCircle2,
  Building,
  Mail,
  Phone,
  MapPin,
  Share2,
  BarChart2,
  Globe,
  Sparkles
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { SiteConfig, StatItem } from '../../types';

export const AdminSettings: React.FC = () => {
  const { siteConfig, updateSiteConfig } = useData();
  const [formData, setFormData] = useState<SiteConfig>(siteConfig);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateSiteConfig(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 4000);
  };

  const handleStatChange = (id: string, field: keyof StatItem, value: string) => {
    setFormData((prev) => ({
      ...prev,
      stats: prev.stats.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    }));
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-navy-border/60">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold font-heading text-white">Website Settings & Content</h2>
          <p className="text-xs text-slate-muted mt-0.5">
            Configure Student Branch details, impact statistics, contact coordinates, and social media channels.
          </p>
        </div>

        {savedSuccess && (
          <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold animate-fade-in">
            <CheckCircle2 className="w-4 h-4" />
            <span>Settings Saved!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Section 1: Institutional Identity */}
        <div className="p-6 rounded-2xl bg-navy-secondary/80 border border-ieee-bright/20 shadow-md space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
            <Building className="w-4 h-4 text-ieee-bright" />
            <span>Branch & Institutional Identity</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                Student Branch Name
              </label>
              <input
                type="text"
                value={formData.branchName}
                onChange={(e) => setFormData({ ...formData, branchName: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                Parent Institute
              </label>
              <input
                type="text"
                value={formData.parentInstitute}
                onChange={(e) => setFormData({ ...formData, parentInstitute: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
              Homepage Tagline
            </label>
            <input
              type="text"
              value={formData.tagline}
              onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
              About Description (Introduction)
            </label>
            <textarea
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
            />
          </div>
        </div>

        {/* Section 2: Impact Statistics */}
        <div className="p-6 rounded-2xl bg-navy-secondary/80 border border-ieee-bright/20 shadow-md space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
            <BarChart2 className="w-4 h-4 text-ieee-bright" />
            <span>Homepage Impact Statistics</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {formData.stats.map((stat) => (
              <div key={stat.id} className="p-4 rounded-xl bg-navy-dark border border-navy-border space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-muted uppercase">{stat.label}</span>
                  <span className="text-[10px] text-ieee-light font-mono">{stat.id}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={stat.value}
                    onChange={(e) => handleStatChange(stat.id, 'value', e.target.value)}
                    placeholder="e.g. 120+"
                    className="w-full px-3 py-1.5 rounded-lg bg-navy-secondary border border-navy-border text-white text-xs font-bold"
                  />
                  <input
                    type="text"
                    value={stat.label}
                    onChange={(e) => handleStatChange(stat.id, 'label', e.target.value)}
                    placeholder="Metric Label"
                    className="w-full px-3 py-1.5 rounded-lg bg-navy-secondary border border-navy-border text-white text-xs"
                  />
                </div>
                <input
                  type="text"
                  value={stat.subtext || ''}
                  onChange={(e) => handleStatChange(stat.id, 'subtext', e.target.value)}
                  placeholder="Supporting subtext..."
                  className="w-full px-3 py-1.5 rounded-lg bg-navy-secondary border border-navy-border text-slate-muted text-[11px]"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Contact Coordinates */}
        <div className="p-6 rounded-2xl bg-navy-secondary/80 border border-ieee-bright/20 shadow-md space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-ieee-bright" />
            <span>Official Contact Coordinates</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                Official Email
              </label>
              <input
                type="email"
                value={formData.contactInfo.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    contactInfo: { ...formData.contactInfo, email: e.target.value }
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                Phone / Helpline
              </label>
              <input
                type="text"
                value={formData.contactInfo.phone}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    contactInfo: { ...formData.contactInfo, phone: e.target.value }
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
              Campus Room & Office Address
            </label>
            <input
              type="text"
              value={formData.contactInfo.campusLocation}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  contactInfo: { ...formData.contactInfo, campusLocation: e.target.value }
                })
              }
              className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
              Google Maps Embed URL
            </label>
            <input
              type="text"
              value={formData.contactInfo.mapEmbedUrl}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  contactInfo: { ...formData.contactInfo, mapEmbedUrl: e.target.value }
                })
              }
              className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
            />
          </div>
        </div>

        {/* Section 4: Social Channels */}
        <div className="p-6 rounded-2xl bg-navy-secondary/80 border border-ieee-bright/20 shadow-md space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
            <Share2 className="w-4 h-4 text-ieee-bright" />
            <span>Official Social & Professional Channels</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                LinkedIn Company Page
              </label>
              <input
                type="url"
                value={formData.socialLinks.linkedin}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    socialLinks: { ...formData.socialLinks, linkedin: e.target.value }
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                Instagram Page
              </label>
              <input
                type="url"
                value={formData.socialLinks.instagram}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    socialLinks: { ...formData.socialLinks, instagram: e.target.value }
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                Facebook Page
              </label>
              <input
                type="url"
                value={formData.socialLinks.facebook}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    socialLinks: { ...formData.socialLinks, facebook: e.target.value }
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-muted uppercase tracking-wider mb-1">
                GitHub Organization
              </label>
              <input
                type="url"
                value={formData.socialLinks.github}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    socialLinks: { ...formData.socialLinks, github: e.target.value }
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl bg-navy-dark border border-navy-border text-white text-xs focus:border-ieee-bright focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-ieee-blue to-ieee-bright text-white font-extrabold text-xs uppercase tracking-wider hover:shadow-xl hover:shadow-ieee-bright/30 transition-all flex items-center justify-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Website Settings</span>
          </button>
        </div>
      </form>
    </div>
  );
};
