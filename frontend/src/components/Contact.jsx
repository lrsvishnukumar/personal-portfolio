import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Linkedin, Github, Mail, CheckCircle2, AlertCircle, MapPin } from 'lucide-react';
import { api } from '../api/client.js';

export default function Contact({ about }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: 'idle', text: '' });

    try {
      const res = await api.submitContact(form);
      setStatus({ type: 'success', text: res.message || 'Message sent successfully!' });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({ type: 'error', text: err.message || 'Failed to send message.' });
    } finally {
      setSubmitting(false);
    }
  };

  const linkedinUrl = about?.linkedin_url || 'https://www.linkedin.com/in/vishnukumar-ls-733702353/';
  const githubUrl = about?.github_url;
  const emailAddress = about?.email;

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-blue-400">
            07 / Get In Touch
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            Let&apos;s <span className="text-gradient">Connect</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
            Open to software engineering internships, full-stack collaborations, and technical
            discussions.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Social & Info Cards */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="space-y-4 lg:col-span-5"
          >
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="glass-card flex items-center gap-4 rounded-xl p-5 transition hover:border-blue-500/40"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-500/10 text-blue-400">
                <Linkedin className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  LinkedIn
                </p>
                <p className="truncate text-sm font-semibold text-slate-100">
                  Connect on LinkedIn
                </p>
              </div>
            </a>

            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="glass-card flex items-center gap-4 rounded-xl p-5 transition hover:border-violet-500/40"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-violet-500/30 bg-violet-500/10 text-violet-400">
                  <Github className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    GitHub
                  </p>
                  <p className="truncate text-sm font-semibold text-slate-100">{githubUrl}</p>
                </div>
              </a>
            )}

            {emailAddress && (
              <a
                href={`mailto:${emailAddress}`}
                className="glass-card flex items-center gap-4 rounded-xl p-5 transition hover:border-cyan-500/40"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    Email
                  </p>
                  <p className="truncate text-sm font-semibold text-slate-100">{emailAddress}</p>
                </div>
              </a>
            )}

            <div className="glass-card flex items-center gap-4 rounded-xl p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Location
                </p>
                <p className="text-sm font-semibold text-slate-100">
                  {about?.location || 'Chennai, India'}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="glass-card space-y-5 rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-slate-300">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={form.subject}
                onChange={handleChange}
                placeholder="Project collaboration / Internship / Inquiry"
                className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-slate-300">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className="w-full resize-none rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500"
              />
            </div>

            {status.type !== 'idle' && (
              <div
                className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                  status.type === 'success'
                    ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                    : 'border-rose-500/30 bg-rose-500/10 text-rose-300'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0" />
                )}
                <span>{status.text}</span>
              </div>
            )}

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:from-blue-500 hover:to-violet-500 disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {submitting ? 'Sending Message...' : 'Send Message'}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
