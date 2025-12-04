import { X, Send, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { supabase } from '../lib/supabase';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type FormState = 'idle' | 'loading' | 'success' | 'error';

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [formState, setFormState] = useState<FormState>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectDetails: '',
    budgetRange: '',
    timeline: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('loading');
    setErrorMessage('');

    try {
      const { error } = await supabase.from('project_inquiries').insert([
        {
          name: formData.name,
          email: formData.email,
          company: formData.company || null,
          project_details: formData.projectDetails,
          budget_range: formData.budgetRange || null,
          timeline: formData.timeline || null,
        },
      ]);

      if (error) throw error;

      setFormState('success');
      setTimeout(() => {
        setFormState('idle');
        setFormData({
          name: '',
          email: '',
          company: '',
          projectDetails: '',
          budgetRange: '',
          timeline: '',
        });
        onClose();
      }, 3000);
    } catch (error) {
      setFormState('error');
      setErrorMessage(error instanceof Error ? error.message : 'Something went wrong');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative bg-gradient-to-br from-purple-900/30 to-black border border-purple-500/50 rounded-3xl p-8 w-full max-w-lg shadow-2xl shadow-purple-500/20 animate-scale-in">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 hover:bg-purple-500/20 rounded-lg transition-colors"
        >
          <X size={24} className="text-gray-400 hover:text-white" />
        </button>

        {formState === 'success' ? (
          <div className="text-center py-12">
            <CheckCircle className="w-16 h-16 text-purple-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">Inquiry Received!</h3>
            <p className="text-gray-400 mb-4">
              Thanks for reaching out. I'll review your project and get back to you within 24 hours.
            </p>
            <p className="text-sm text-purple-400">
              Check your email for updates.
            </p>
          </div>
        ) : (
          <>
            <h2 className="text-3xl font-black mb-2">Let's Create Something</h2>
            <p className="text-gray-400 mb-8">Tell me about your project and let's make magic happen.</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-black/50 border border-purple-500/30 rounded-lg px-4 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-black/50 border border-purple-500/30 rounded-lg px-4 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 transition-colors"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Company</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full bg-black/50 border border-purple-500/30 rounded-lg px-4 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="Your company (optional)"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Project Details *</label>
                <textarea
                  name="projectDetails"
                  value={formData.projectDetails}
                  onChange={handleChange}
                  required
                  className="w-full bg-black/50 border border-purple-500/30 rounded-lg px-4 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                  placeholder="Tell me about your project..."
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Budget Range</label>
                  <select
                    name="budgetRange"
                    value={formData.budgetRange}
                    onChange={handleChange}
                    className="w-full bg-black/50 border border-purple-500/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500 transition-colors"
                  >
                    <option value="">Select range</option>
                    <option value="under-1k">Under ₹1K</option>
                    <option value="1k-5k">₹1K - ₹5K</option>
                    <option value="5k-10k">₹5K - ₹10K</option>
                    <option value="10k-plus">₹10K+</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Timeline</label>
                  <select
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleChange}
                    className="w-full bg-black/50 border border-purple-500/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500 transition-colors"
                  >
                    <option value="">Select timeline</option>
                    <option value="asap">ASAP</option>
                    <option value="1-week">1 Week</option>
                    <option value="2-weeks">2 Weeks</option>
                    <option value="1-month">1 Month+</option>
                  </select>
                </div>
              </div>

              {formState === 'error' && (
                <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-3">
                  <p className="text-sm text-red-200">{errorMessage}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={formState === 'loading'}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg py-3 font-bold transition-all duration-300 flex items-center justify-center gap-2"
              >
                {formState === 'loading' ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Send Inquiry
                  </>
                )}
              </button>

              <p className="text-xs text-gray-500 text-center">
                I'll review your inquiry and respond within 24 hours. Promise.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
