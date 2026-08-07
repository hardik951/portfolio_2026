import { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { HolographicCard } from './HolographicCard';
import { Mail, Linkedin, Github, Send, Zap, AlertCircle, Sparkles } from 'lucide-react';

const EMAILJS_SERVICE_ID = "service_156j42k";
const EMAILJS_TEMPLATE_ID = "template_3rkmzx5";
const EMAILJS_PUBLIC_KEY = "_2qo6cBz_CLwqC_-f";

const contactMethods = [
  {
    id: 'email',
    name: 'Direct Email',
    description: 'Primary contact method',
    icon: Mail,
    value: 'hardiksahni09@gmail.com',
    action: 'Send Email'
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    description: 'Professional Network',
    icon: Linkedin,
    value: 'linkedin.com/in/hardik--sahni',
    action: 'Connect'
  },
  {
    id: 'github',
    name: 'GitHub',
    description: 'Open-Source Projects',
    icon: Github,
    value: 'github.com/hardik951',
    action: 'View Profile'
  },
];

export const NeuralBridge = () => {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [statusType, setStatusType] = useState<'success' | 'error' | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!senderName.trim()) newErrors.senderName = 'Name is required.';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!senderEmail.trim()) newErrors.senderEmail = 'Email is required.';
    else if (!emailRegex.test(senderEmail.trim())) newErrors.senderEmail = 'Valid email required.';
    if (!subject.trim()) newErrors.subject = 'Subject is required.';
    if (!message.trim()) newErrors.message = 'Message required.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleTransmit = async () => {
    if (!validateForm()) return;
    setIsTransmitting(true);
    setStatusMessage(null);
    setStatusType(null);

    const templateParams = {
      from_name: senderName.trim(),
      from_email: senderEmail.trim(),
      subject: subject.trim(),
      message: message.trim()
    };

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );
      setStatusType('success');
      setStatusMessage('Message sent successfully! I will reply shortly.');
      setSenderName('');
      setSenderEmail('');
      setSubject('');
      setMessage('');
      setErrors({});
    } catch (error) {
      console.error('EmailJS Transmission Failed:', error);
      setStatusType('error');
      setStatusMessage('Transmission failed. Reach out directly via hardiksahni09@gmail.com.');
    } finally {
      setIsTransmitting(false);
    }
  };

  return (
    <section className="py-20 relative bg-[#050816]">
      <div className="container mx-auto px-4 relative z-10 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4F8CFF]/10 border border-[#4F8CFF]/20 text-[#6EE7F9] text-xs font-mono mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#4F8CFF]" />
            <span>Get in Touch</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4">
            Let's <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#4F8CFF] to-[#6EE7F9]">Connect</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto">
            Interested in AI research, computer vision projects, or collaboration? Drop a line.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Quick Contact Cards */}
          <div className="lg:col-span-4 space-y-4">
            {contactMethods.map((m) => {
              const Icon = m.icon;
              return (
                <div 
                  key={m.id}
                  onClick={() => {
                    if (m.id === 'github') window.open('https://github.com/hardik951', '_blank');
                    else if (m.id === 'linkedin') window.open('https://linkedin.com/in/hardik--sahni', '_blank');
                    else window.location.href = 'mailto:hardiksahni09@gmail.com';
                  }}
                  className="p-5 rounded-2xl bg-[#0B1128]/60 border border-white/10 backdrop-blur-xl hover:border-[#4F8CFF]/40 transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-xl bg-[#4F8CFF]/10 text-[#4F8CFF]">
                      <Icon size={18} />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white group-hover:text-[#6EE7F9] transition-colors">{m.name}</h4>
                      <p className="text-xs text-gray-400">{m.description}</p>
                    </div>
                  </div>
                  <p className="text-xs font-mono text-[#4F8CFF] truncate">{m.value}</p>
                </div>
              );
            })}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-8">
            <HolographicCard className="p-8 bg-[#0B1128]/70 border-white/10 rounded-2xl">
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-gray-300 mb-1">Your Name</label>
                    <input
                      type="text"
                      value={senderName}
                      onChange={(e) => {
                        setSenderName(e.target.value);
                        if (errors.senderName) setErrors(prev => ({ ...prev, senderName: '' }));
                      }}
                      placeholder="Hardik Sahni"
                      className={`w-full bg-white/5 border ${errors.senderName ? 'border-red-500' : 'border-white/10'} text-white text-sm p-3 rounded-xl focus:border-[#4F8CFF] focus:outline-none transition-colors font-sans`}
                      disabled={isTransmitting}
                    />
                    {errors.senderName && <p className="text-[11px] text-red-400 mt-1">{errors.senderName}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-300 mb-1">Your Email</label>
                    <input
                      type="email"
                      value={senderEmail}
                      onChange={(e) => {
                        setSenderEmail(e.target.value);
                        if (errors.senderEmail) setErrors(prev => ({ ...prev, senderEmail: '' }));
                      }}
                      placeholder="you@example.com"
                      className={`w-full bg-white/5 border ${errors.senderEmail ? 'border-red-500' : 'border-white/10'} text-white text-sm p-3 rounded-xl focus:border-[#4F8CFF] focus:outline-none transition-colors font-sans`}
                      disabled={isTransmitting}
                    />
                    {errors.senderEmail && <p className="text-[11px] text-red-400 mt-1">{errors.senderEmail}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-gray-300 mb-1">Subject</label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      if (errors.subject) setErrors(prev => ({ ...prev, subject: '' }));
                    }}
                    placeholder="AI Vision Collaboration"
                    className={`w-full bg-white/5 border ${errors.subject ? 'border-red-500' : 'border-white/10'} text-white text-sm p-3 rounded-xl focus:border-[#4F8CFF] focus:outline-none transition-colors font-sans`}
                    disabled={isTransmitting}
                  />
                  {errors.subject && <p className="text-[11px] text-red-400 mt-1">{errors.subject}</p>}
                </div>

                <div>
                  <label className="block text-xs font-mono text-gray-300 mb-1">Message</label>
                  <textarea
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors(prev => ({ ...prev, message: '' }));
                    }}
                    className={`w-full h-32 bg-white/5 border ${errors.message ? 'border-red-500' : 'border-white/10'} text-white text-sm p-3 rounded-xl resize-none focus:border-[#4F8CFF] focus:outline-none transition-colors font-sans`}
                    placeholder="Write your message here..."
                    disabled={isTransmitting}
                  />
                  {errors.message && <p className="text-[11px] text-red-400 mt-1">{errors.message}</p>}
                </div>

                {statusMessage && (
                  <div className={`p-3 border text-xs font-mono rounded-xl text-center ${
                    statusType === 'success' ? 'bg-[#4F8CFF]/15 border-[#4F8CFF]/40 text-[#6EE7F9]' : 'bg-red-500/15 border-red-500/40 text-red-300'
                  }`}>
                    {statusMessage}
                  </div>
                )}

                <button
                  onClick={handleTransmit}
                  disabled={isTransmitting}
                  className="w-full py-3.5 bg-gradient-to-r from-[#4F8CFF] to-[#7B61FF] text-white font-medium text-sm rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(79,140,255,0.25)]"
                >
                  {isTransmitting ? (
                    <>
                      <Zap className="animate-spin" size={16} />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </HolographicCard>
          </div>
        </div>
      </div>
    </section>
  );
};