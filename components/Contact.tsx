import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Section from './ui/Section';
import Button from './ui/Button';
import { SOCIALS } from '../constants';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormState({ name: '', email: '', message: '' });
    }, 1500);
  };

  const getIcon = (name: string) => {
      switch(name) {
          case 'Github': return <Github />;
          case 'Linkedin': return <Linkedin />;
          case 'Twitter': return <Twitter />;
          default: return <Mail />;
      }
  }

  return (
    <Section id="contact" className="min-h-screen flex flex-col justify-between pt-32 pb-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 w-full">
        <div>
          <h2 className="font-display text-5xl md:text-7xl font-bold mb-8">
            LET'S <br /> TALK
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            新しいプロジェクトのご相談や、技術的なパートナーをお探しですか？<br />
            以下よりお気軽にご連絡ください。一緒に素晴らしいモノを作りましょう。
          </p>

          <div className="flex gap-6">
            {SOCIALS.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
              >
                {getIcon(social.icon)}
              </a>
            ))}
          </div>
        </div>

        <div className="bg-surface/30 backdrop-blur-md p-8 md:p-12 rounded-2xl border border-white/5">
          {submitted ? (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="h-full flex flex-col items-center justify-center text-center space-y-4"
            >
              <div className="text-4xl">✨</div>
              <h3 className="text-2xl font-bold">Message Sent</h3>
              <p className="text-gray-400">24時間以内に返信いたします。</p>
              <button 
                onClick={() => setSubmitted(false)}
                className="text-sm text-accent hover:underline mt-4"
              >
                Send another message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm uppercase tracking-wider text-gray-500">Name</label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                  className="w-full bg-transparent border-b border-white/20 py-3 focus:border-white focus:outline-none transition-colors"
                  placeholder="山田 太郎"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm uppercase tracking-wider text-gray-500">Email</label>
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({...formState, email: e.target.value})}
                  className="w-full bg-transparent border-b border-white/20 py-3 focus:border-white focus:outline-none transition-colors"
                  placeholder="hello@example.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm uppercase tracking-wider text-gray-500">Message</label>
                <textarea
                  required
                  rows={4}
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                  className="w-full bg-transparent border-b border-white/20 py-3 focus:border-white focus:outline-none transition-colors resize-none"
                  placeholder="プロジェクトの詳細について..."
                />
              </div>
              
              <div className="pt-6">
                <Button type="submit" disabled={isSubmitting} className="w-full md:w-auto">
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>

      <footer className="mt-20 border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
        <p>&copy; 2024 Lumina Portfolio. All rights reserved.</p>
        <p>Designed & Built with React Three Fiber.</p>
      </footer>
    </Section>
  );
};

export default Contact;