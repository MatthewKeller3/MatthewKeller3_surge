import { useState } from 'react';
import { Mail, MapPin, Send } from 'lucide-react';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
      await emailjs.send(
        'service_607o34a', // Replace with your EmailJS service ID
        'template_f2694p2', // Replace with your EmailJS template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_email: 'MatthewJKeller3@gmail.com',
        },
        'CMt0ML1IQJFd8kS5K' // Replace with your EmailJS public key
      );
      
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      console.error('Email send error:', error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-slate-900/50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Let's Build Your Blockchain Solution
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-violet-500 mx-auto mb-6"></div>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
            Ready to bridge your business with blockchain? Get in touch to discuss your project needs and find the right solution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
          <div className="space-y-8">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-5">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="p-3 bg-violet-500/10 rounded-lg">
                    <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-violet-400" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm text-gray-400 mb-1">Email</div>
                    <a href="mailto:MatthewJKeller3@gmail.com" className="text-white hover:text-violet-400 transition-colors">
                      MatthewJKeller3@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="p-3 bg-violet-500/10 rounded-lg">
                    <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-violet-400" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm text-gray-400 mb-1">Location</div>
                    <div className="text-white text-sm sm:text-base">Denver, CO</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 sm:p-8 rounded-xl border border-violet-500/30">
              <h4 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4">Project-Based Approach</h4>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                From quick implementations to full-scale enterprise solutions, I work directly with you to understand your needs and deliver secure, efficient blockchain systems tailored to your business.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
            <div>
              <label htmlFor="name" className="block text-xs sm:text-sm font-medium text-gray-300 mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-slate-800/50 border border-violet-500/30 rounded-lg text-white focus:outline-none focus:border-violet-500 transition-colors text-sm sm:text-base"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xs sm:text-sm font-medium text-gray-300 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-slate-800/50 border border-violet-500/30 rounded-lg text-white focus:outline-none focus:border-violet-500 transition-colors text-sm sm:text-base"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-xs sm:text-sm font-medium text-gray-300 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 bg-slate-800/50 border border-violet-500/30 rounded-lg text-white focus:outline-none focus:border-violet-500 transition-colors resize-none text-sm sm:text-base"
                placeholder="Describe your project, timeline, and budget range..."
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full px-6 py-3 sm:px-8 sm:py-4 bg-gradient-to-r from-cyan-500 to-violet-500 text-white rounded-lg font-medium hover:shadow-xl hover:shadow-violet-500/50 transition-all duration-300 flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
              <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            {status === 'success' && (
              <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 text-center">
                Message sent successfully! I'll get back to you soon.
              </div>
            )}

            {status === 'error' && (
              <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-center">
                Failed to send message. Please email me directly at MatthewJKeller3@gmail.com
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
