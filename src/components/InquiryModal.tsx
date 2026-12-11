import React, { useState, useEffect } from 'react';
import { X, CheckCircle, ArrowRight } from 'lucide-react';
import { useDarkroom } from '../context/useDarkroom';
import { soundEngine } from '../utils/audio';

interface InquiryModalProps {
  isOpen: boolean;
  initialContext?: string;
  onClose: () => void;
}

const GUEST_RANGES = ['Intimate (<50)', 'Classic (50–150)', 'Grand (150+)'];
const MEDIUM_OPTIONS = [
  '35mm & 120 Film + Digital',
  'Pure Film (Contax 645)',
  'Film + Super 8mm Reel',
];

export const InquiryModal: React.FC<InquiryModalProps> = ({
  isOpen,
  initialContext = '',
  onClose,
}) => {
  const { isContactSheet } = useDarkroom();
  const [submitted, setSubmitted] = useState(false);
  const [formatOverride, setFormatOverride] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    names: '',
    email: '',
    weddingDate: '',
    location: '',
    guestCount: 'Classic (50–150)',
    storyVision: '',
  });

  const selectedFormat =
    formatOverride ??
    (initialContext.toLowerCase().includes('super 8')
      ? 'Film + Super 8mm Reel'
      : '35mm & 120 Film + Digital');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playShutter();
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    onClose();
  };

  const labelClass = `block text-xs font-sans-clean tracking-[0.16em] uppercase mb-2 font-semibold ${
    isContactSheet ? 'text-white' : 'text-[#111110]'
  }`;
  const inputClass = `w-full bg-transparent border-b py-2.5 text-base focus:outline-hidden transition-colors ${
    isContactSheet
      ? 'border-white/25 text-white placeholder:text-[#888] focus:border-[#E5A93C]'
      : 'border-[#111110]/25 text-[#111110] placeholder:text-[#666] focus:border-[#111110]'
  }`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Commission Inquiry"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0A0A09]/80 backdrop-blur-sm transition-opacity duration-500 animate-in fade-in"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div
        className={`relative z-10 w-full max-w-2xl shadow-2xl p-5 sm:p-10 md:p-12 max-h-[92dvh] overflow-y-auto animate-in zoom-in-95 border transition-colors duration-500 ${
          isContactSheet
            ? 'bg-[#0A0A09] text-white border-white/20'
            : 'bg-white text-[#111110] border-[#111110]/20'
        }`}
      >
        
        {/* Close Button */}
        <button
          onClick={() => {
            soundEngine.playClick();
            onClose();
          }}
          data-cursor="Close"
          className={`absolute top-6 right-6 p-2 transition-colors rounded-full cursor-pointer ${
            isContactSheet
              ? 'text-white hover:bg-white/10'
              : 'text-[#111110] hover:bg-black/5'
          }`}
          aria-label="Close inquiry modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-12 text-center flex flex-col items-center">
            <CheckCircle
              className={`w-12 h-12 mb-4 stroke-[1.5] ${
                isContactSheet ? 'text-[#E5A93C]' : 'text-[#111110]'
              }`}
            />
            <h3 className="font-display text-3xl sm:text-4xl">
              Your Story Has Been Received
            </h3>
            <p
              className={`font-sans-clean text-base mt-3 max-w-md leading-relaxed ${
                isContactSheet ? 'text-[#E5E5E0]' : 'text-[#2B2B29]'
              }`}
            >
              Thank you, {formData.names.split('&')[0]?.trim() || 'friend'}. We limit our commissions to 18 couples per season to ensure uncompromising dedication. We will respond within 48 hours.
            </p>
            <button
              onClick={resetForm}
              data-cursor="Return"
              className={`mt-8 px-8 py-3.5 text-xs font-sans-clean uppercase tracking-[0.2em] font-bold cursor-pointer transition-colors ${
                isContactSheet
                  ? 'bg-[#E5A93C] text-[#0A0A09] hover:bg-white'
                  : 'bg-[#111110] text-white hover:bg-black'
              }`}
            >
              Return to Gallery
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-8">
              <span
                className={`text-xs tracking-[0.2em] uppercase font-mono font-bold block ${
                  isContactSheet ? 'text-[#E5A93C]' : 'text-[#111110]'
                }`}
              >
                Commissions &amp; Inquiries
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-normal mt-1">
                Tell Us Your Vision
              </h2>
              <p
                className={`font-sans-clean text-sm sm:text-[15px] mt-2 leading-relaxed ${
                  isContactSheet ? 'text-[#E5E5E0]' : 'text-[#2B2B29]'
                }`}
              >
                Currently taking reservations for New York &amp; International Destination weddings for the 2025/2026 season.
              </p>

              {initialContext && (
                <div
                  className={`mt-4 px-4 py-2.5 border-l-4 border-[#E5A93C] font-mono text-xs font-semibold tracking-wider uppercase ${
                    isContactSheet
                      ? 'bg-[#141413] text-[#E5A93C]'
                      : 'bg-[#111110] text-white'
                  }`}
                >
                  Reference: {initialContext}
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Your Names *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Clara & Julian"
                    value={formData.names}
                    onChange={(e) => setFormData({ ...formData, names: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="clara@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Celebration Date *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. October 14, 2025"
                    value={formData.weddingDate}
                    onChange={(e) => setFormData({ ...formData, weddingDate: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Location &amp; Venue *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Brooklyn, NY / Lake Como, Italy"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Editorial Pill Selectors */}
              <div>
                <label className={labelClass}>Estimated Guest Count</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {GUEST_RANGES.map((range) => {
                    const active = formData.guestCount === range;
                    return (
                      <button
                        type="button"
                        key={range}
                        onClick={() => {
                          soundEngine.playTick();
                          setFormData({ ...formData, guestCount: range });
                        }}
                        className={`py-2.5 px-3 text-xs font-mono tracking-wider border transition-all cursor-pointer ${
                          active
                            ? isContactSheet
                              ? 'bg-[#E5A93C] text-[#0A0A09] border-[#E5A93C] font-bold'
                              : 'bg-[#111110] text-white border-[#111110] font-bold'
                            : isContactSheet
                            ? 'border-white/20 text-[#E5E5E0] hover:border-white/50'
                            : 'border-[#111110]/20 text-[#2B2B29] hover:border-[#111110]'
                        }`}
                      >
                        {range}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className={labelClass}>Medium Preference</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {MEDIUM_OPTIONS.map((option) => {
                    const active = selectedFormat === option;
                    return (
                      <button
                        type="button"
                        key={option}
                        onClick={() => {
                          soundEngine.playTick();
                          setFormatOverride(option);
                        }}
                        className={`py-2.5 px-3 text-xs font-mono tracking-wider border transition-all cursor-pointer ${
                          active
                            ? isContactSheet
                              ? 'bg-[#E5A93C] text-[#0A0A09] border-[#E5A93C] font-bold'
                              : 'bg-[#111110] text-white border-[#111110] font-bold'
                            : isContactSheet
                            ? 'border-white/20 text-[#E5E5E0] hover:border-white/50'
                            : 'border-[#111110]/20 text-[#2B2B29] hover:border-[#111110]'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className={labelClass}>Your Aesthetic &amp; Wedding Story</label>
                <textarea
                  rows={3}
                  placeholder="Share a little about how you envision the day, fashion details, or vibe..."
                  value={formData.storyVision}
                  onChange={(e) => setFormData({ ...formData, storyVision: e.target.value })}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div className="pt-4 flex items-center justify-between">
                <span
                  className={`text-xs font-mono ${
                    isContactSheet ? 'text-[#B8B8B2]' : 'text-[#4A4A46]'
                  }`}
                >
                  Average response: &lt; 24h
                </span>
                <button
                  type="submit"
                  data-cursor="Send"
                  className={`group flex items-center gap-3 px-7 py-3.5 text-xs font-sans-clean uppercase tracking-[0.2em] font-bold transition-all cursor-pointer ${
                    isContactSheet
                      ? 'bg-[#E5A93C] text-[#0A0A09] hover:bg-white'
                      : 'bg-[#111110] text-white hover:bg-black'
                  }`}
                >
                  <span>Submit Inquiry</span>
                  <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};
