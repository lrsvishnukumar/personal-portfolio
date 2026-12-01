import { useEffect, useState, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  FolderKanban,
  Cpu,
  BadgeCheck,
  Trophy,
  GraduationCap,
  UserCog,
  Mail,
  KeyRound,
  LogOut,
  ExternalLink,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Save,
} from 'lucide-react';
import { api, getAuthToken, setAuthToken } from '../api/client.js';
import AbstractBackground from '../components/AbstractBackground.jsx';
import AdminResourceManager from '../components/AdminResourceManager.jsx';

const TABS = [
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'skills', label: 'Skills', icon: Cpu },
  { id: 'certifications', label: 'Certifications', icon: BadgeCheck },
  { id: 'achievements', label: 'Achievements', icon: Trophy },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'about', label: 'About & Socials', icon: UserCog },
  { id: 'messages', label: 'Messages', icon: Mail },
  { id: 'security', label: 'Security', icon: KeyRound },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('projects');
  const [loading, setLoading] = useState(true);
  const [admin, setAdmin] = useState(null);
  const [portfolio, setPortfolio] = useState(null);
  const [messages, setMessages] = useState([]);
  const [aboutForm, setAboutForm] = useState(null);
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '' });
  const [toast, setToast] = useState(null);

  const notify = useCallback((type, text) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  }, []);

  const loadAll = useCallback(async () => {
    try {
      const [meRes, portRes, msgRes] = await Promise.all([
        api.getMe(),
        api.getPortfolio(),
        api.listMessages(),
      ]);
      setAdmin(meRes.admin);
      setPortfolio(portRes);
      setMessages(msgRes);
      if (portRes.about) {
        setAboutForm({
          ...portRes.about,
          interestsText: (portRes.about.interests || []).join(', '),
        });
      }
    } catch (err) {
      if (err.status === 401) {
        setAuthToken(null);
        navigate('/admin', { replace: true });
      } else {
        notify('error', err.message || 'Failed to load dashboard data.');
      }
    } finally {
      setLoading(false);
    }
  }, [navigate, notify]);

  useEffect(() => {
    if (!getAuthToken()) {
      navigate('/admin', { replace: true });
      return;
    }
    loadAll();
  }, [navigate, loadAll]);

  const handleLogout = () => {
    setAuthToken(null);
    navigate('/admin', { replace: true });
  };

  const handleSaveAbout = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...aboutForm,
        interests: String(aboutForm.interestsText || '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      };
      await api.updateAbout(payload);
      notify('success', 'About & Social information updated.');
      await loadAll();
    } catch (err) {
      notify('error', err.message || 'Failed to update About info.');
    }
  };

  const handleToggleRead = async (msg) => {
    try {
      await api.markMessageRead(msg.id, !msg.is_read);
      await loadAll();
    } catch (err) {
      notify('error', err.message);
    }
  };

  const handleDeleteMessage = async (id) => {
    if (!window.confirm('Delete this message?')) return;
    try {
      await api.deleteMessage(id);
      notify('success', 'Message deleted.');
      await loadAll();
    } catch (err) {
      notify('error', err.message);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    try {
      await api.changePassword(pwForm.currentPassword, pwForm.newPassword);
      setPwForm({ currentPassword: '', newPassword: '' });
      notify('success', 'Password updated successfully.');
    } catch (err) {
      notify('error', err.message || 'Failed to update password.');
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#05070e]">
        <div className="h-9 w-9 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen pb-16">
      <AbstractBackground />

      {/* Top Bar */}
      <header className="glass-nav sticky top-0 z-40">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <h1 className="font-display text-lg font-bold text-white">Portfolio Admin</h1>
            <p className="text-xs text-slate-400">Signed in as {admin?.username}</p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300 hover:bg-rose-500/20"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto mt-8 grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Sidebar Tabs */}
        <aside className="lg:col-span-3">
          <div className="glass-card flex flex-row gap-1.5 overflow-x-auto rounded-2xl p-2 lg:flex-col">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const unreadCount =
                tab.id === 'messages' ? messages.filter((m) => !m.is_read).length : 0;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex shrink-0 items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-xs font-medium transition ${
                    activeTab === tab.id
                      ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30'
                      : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </span>
                  {unreadCount > 0 && (
                    <span className="rounded-full bg-blue-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                      {unreadCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Main Panel */}
        <main className="lg:col-span-9">
          {toast && (
            <div
              className={`mb-6 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                toast.type === 'success'
                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                  : 'border-rose-500/30 bg-rose-500/10 text-rose-300'
              }`}
            >
              {toast.type === 'success' ? (
                <CheckCircle2 className="h-4 w-4" />
              ) : (
                <AlertCircle className="h-4 w-4" />
              )}
              <span>{toast.text}</span>
            </div>
          )}

          {activeTab === 'projects' && (
            <AdminResourceManager
              resource="projects"
              title="Projects"
              items={portfolio?.projects || []}
              emptyValues={{
                title: '',
                summary: '',
                description: '',
                tech_stack: '',
                github_url: '',
                live_url: '',
                accent_color: 'blue',
                featured: true,
                display_order: 0,
              }}
              fields={[
                { name: 'title', label: 'Project Title', required: true, fullWidth: true },
                { name: 'summary', label: 'Short Summary', required: true, fullWidth: true },
                {
                  name: 'description',
                  label: 'Full Description',
                  type: 'textarea',
                  required: true,
                  fullWidth: true,
                },
                {
                  name: 'tech_stack',
                  label: 'Tech Stack (comma-separated)',
                  type: 'tags',
                  required: true,
                  placeholder: 'React.js, Node.js, MySQL',
                  fullWidth: true,
                },
                { name: 'github_url', label: 'GitHub Repository URL' },
                { name: 'live_url', label: 'Live Demo URL' },
                {
                  name: 'accent_color',
                  label: 'Accent Color',
                  type: 'select',
                  options: ['blue', 'violet', 'cyan'],
                },
                { name: 'display_order', label: 'Display Order', type: 'number', min: 0 },
                {
                  name: 'featured',
                  label: 'Featured',
                  type: 'checkbox',
                  checkboxLabel: 'Mark as featured project',
                },
              ]}
              renderMeta={(p) => (
                <div>
                  <h4 className="font-semibold text-white">{p.title}</h4>
                  <p className="mt-0.5 text-xs text-slate-400">{p.summary}</p>
                </div>
              )}
              onRefresh={loadAll}
              onNotify={notify}
            />
          )}

          {activeTab === 'skills' && (
            <AdminResourceManager
              resource="skills"
              title="Skills"
              items={portfolio?.skills || []}
              emptyValues={{
                name: '',
                category: 'Programming',
                proficiency: 85,
                display_order: 0,
              }}
              fields={[
                { name: 'name', label: 'Skill Name', required: true },
                {
                  name: 'category',
                  label: 'Category',
                  type: 'select',
                  options: ['Programming', 'Frontend', 'Backend', 'Database', 'Tools'],
                },
                { name: 'proficiency', label: 'Proficiency (0-100)', type: 'number', min: 0, max: 100, required: true },
                { name: 'display_order', label: 'Display Order', type: 'number', min: 0 },
              ]}
              renderMeta={(s) => (
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-white">{s.name}</span>
                  <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">
                    {s.category}
                  </span>
                  <span className="font-mono text-xs text-cyan-300">{s.proficiency}%</span>
                </div>
              )}
              onRefresh={loadAll}
              onNotify={notify}
            />
          )}

          {activeTab === 'certifications' && (
            <AdminResourceManager
              resource="certifications"
              title="Certifications"
              items={portfolio?.certifications || []}
              emptyValues={{
                title: '',
                issuer: '',
                score: '',
                issue_date: '',
                credential_url: '',
                description: '',
                display_order: 0,
              }}
              fields={[
                { name: 'title', label: 'Certificate Title', required: true, fullWidth: true },
                { name: 'issuer', label: 'Issuing Organization', required: true },
                { name: 'score', label: 'Score / Grade (optional)', placeholder: '79%' },
                { name: 'issue_date', label: 'Issue Date / Year', placeholder: '2025' },
                { name: 'credential_url', label: 'Certificate URL (optional)' },
                {
                  name: 'description',
                  label: 'Description',
                  type: 'textarea',
                  fullWidth: true,
                },
                { name: 'display_order', label: 'Display Order', type: 'number', min: 0 },
              ]}
              renderMeta={(c) => (
                <div>
                  <h4 className="font-semibold text-white">{c.title}</h4>
                  <p className="text-xs text-slate-400">
                    {c.issuer} {c.score ? `• Score: ${c.score}` : ''}
                  </p>
                </div>
              )}
              onRefresh={loadAll}
              onNotify={notify}
            />
          )}

          {activeTab === 'achievements' && (
            <AdminResourceManager
              resource="achievements"
              title="Achievements"
              items={portfolio?.achievements || []}
              emptyValues={{
                title: '',
                event_name: '',
                organizer: '',
                position: '',
                year: '',
                description: '',
                display_order: 0,
              }}
              fields={[
                { name: 'title', label: 'Achievement Title', required: true, fullWidth: true },
                { name: 'event_name', label: 'Event Name', required: true },
                { name: 'organizer', label: 'Organizer / Institution', required: true },
                { name: 'position', label: 'Position / Award', placeholder: '1st Place' },
                { name: 'year', label: 'Year', placeholder: '2025' },
                { name: 'display_order', label: 'Display Order', type: 'number', min: 0 },
                {
                  name: 'description',
                  label: 'Description',
                  type: 'textarea',
                  fullWidth: true,
                },
              ]}
              renderMeta={(a) => (
                <div>
                  <h4 className="font-semibold text-white">{a.title}</h4>
                  <p className="text-xs text-slate-400">
                    {a.event_name} • {a.organizer} {a.position ? `(${a.position})` : ''}
                  </p>
                </div>
              )}
              onRefresh={loadAll}
              onNotify={notify}
            />
          )}

          {activeTab === 'education' && (
            <AdminResourceManager
              resource="education"
              title="Education"
              items={portfolio?.education || []}
              emptyValues={{
                degree: '',
                institution: '',
                location: '',
                period: '',
                score: '',
                description: '',
                display_order: 0,
              }}
              fields={[
                { name: 'degree', label: 'Degree / Program', required: true, fullWidth: true },
                { name: 'institution', label: 'Institution', required: true },
                { name: 'location', label: 'Location' },
                { name: 'period', label: 'Period', required: true, placeholder: '2024 – 2028' },
                { name: 'score', label: 'CGPA / Score', placeholder: 'CGPA: 8.56 / 10' },
                { name: 'display_order', label: 'Display Order', type: 'number', min: 0 },
                {
                  name: 'description',
                  label: 'Description',
                  type: 'textarea',
                  fullWidth: true,
                },
              ]}
              renderMeta={(e) => (
                <div>
                  <h4 className="font-semibold text-white">{e.degree}</h4>
                  <p className="text-xs text-slate-400">
                    {e.institution} • {e.period}
                  </p>
                </div>
              )}
              onRefresh={loadAll}
              onNotify={notify}
            />
          )}

          {activeTab === 'about' && aboutForm && (
            <form onSubmit={handleSaveAbout} className="glass-card space-y-5 rounded-2xl p-6">
              <h2 className="font-display text-xl font-bold text-white">
                About Me &amp; Social Links
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={aboutForm.full_name || ''}
                    onChange={(e) => setAboutForm((p) => ({ ...p, full_name: e.target.value }))}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Current Status
                  </label>
                  <input
                    type="text"
                    required
                    value={aboutForm.current_status || ''}
                    onChange={(e) =>
                      setAboutForm((p) => ({ ...p, current_status: e.target.value }))
                    }
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-blue-500"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Hero Heading
                  </label>
                  <input
                    type="text"
                    required
                    value={aboutForm.hero_heading || ''}
                    onChange={(e) => setAboutForm((p) => ({ ...p, hero_heading: e.target.value }))}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-blue-500"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Hero Subtitle
                  </label>
                  <input
                    type="text"
                    required
                    value={aboutForm.hero_subtitle || ''}
                    onChange={(e) => setAboutForm((p) => ({ ...p, hero_subtitle: e.target.value }))}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-blue-500"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Hero Short Intro
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={aboutForm.hero_intro || ''}
                    onChange={(e) => setAboutForm((p) => ({ ...p, hero_intro: e.target.value }))}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-blue-500"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    About Me Bio
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={aboutForm.bio || ''}
                    onChange={(e) => setAboutForm((p) => ({ ...p, bio: e.target.value }))}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-blue-500"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Interests (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={aboutForm.interestsText || ''}
                    onChange={(e) => setAboutForm((p) => ({ ...p, interestsText: e.target.value }))}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Education Degree
                  </label>
                  <input
                    type="text"
                    required
                    value={aboutForm.education_degree || ''}
                    onChange={(e) =>
                      setAboutForm((p) => ({ ...p, education_degree: e.target.value }))
                    }
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    College
                  </label>
                  <input
                    type="text"
                    required
                    value={aboutForm.college || ''}
                    onChange={(e) => setAboutForm((p) => ({ ...p, college: e.target.value }))}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">CGPA</label>
                  <input
                    type="text"
                    required
                    value={aboutForm.cgpa || ''}
                    onChange={(e) => setAboutForm((p) => ({ ...p, cgpa: e.target.value }))}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">Location</label>
                  <input
                    type="text"
                    required
                    value={aboutForm.location || ''}
                    onChange={(e) => setAboutForm((p) => ({ ...p, location: e.target.value }))}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    LinkedIn URL
                  </label>
                  <input
                    type="text"
                    value={aboutForm.linkedin_url || ''}
                    onChange={(e) => setAboutForm((p) => ({ ...p, linkedin_url: e.target.value }))}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    GitHub URL
                  </label>
                  <input
                    type="text"
                    value={aboutForm.github_url || ''}
                    onChange={(e) => setAboutForm((p) => ({ ...p, github_url: e.target.value }))}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-blue-500"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Public Contact Email
                  </label>
                  <input
                    type="email"
                    value={aboutForm.email || ''}
                    onChange={(e) => setAboutForm((p) => ({ ...p, email: e.target.value }))}
                    className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-500"
              >
                <Save className="h-4 w-4" />
                Save About Information
              </button>
            </form>
          )}

          {activeTab === 'messages' && (
            <div className="space-y-4">
              <h2 className="font-display text-xl font-bold text-white">
                Contact Submissions ({messages.length})
              </h2>
              {messages.length === 0 ? (
                <div className="glass-card rounded-2xl p-8 text-center text-sm text-slate-400">
                  No contact messages yet.
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`glass-card rounded-2xl p-5 transition ${
                      msg.is_read ? 'opacity-75' : 'border-blue-500/40'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-white">{msg.subject}</h3>
                          {!msg.is_read && (
                            <span className="rounded-full bg-blue-500/20 px-2 py-0.5 text-[10px] font-semibold text-blue-300">
                              New
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs text-slate-400">
                          From <span className="text-slate-200">{msg.name}</span> ({msg.email}) •{' '}
                          {new Date(msg.created_at).toLocaleString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleToggleRead(msg)}
                          className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-300 hover:text-white"
                        >
                          {msg.is_read ? 'Mark Unread' : 'Mark Read'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteMessage(msg.id)}
                          className="rounded-lg border border-slate-700 p-1.5 text-slate-400 hover:border-rose-500/50 hover:text-rose-400"
                          aria-label="Delete message"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <p className="mt-3 whitespace-pre-line text-sm text-slate-300">{msg.message}</p>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'security' && (
            <form onSubmit={handleChangePassword} className="glass-card max-w-md space-y-4 rounded-2xl p-6">
              <h2 className="font-display text-xl font-bold text-white">Change Admin Password</h2>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Current Password
                </label>
                <input
                  type="password"
                  required
                  value={pwForm.currentPassword}
                  onChange={(e) => setPwForm((p) => ({ ...p, currentPassword: e.target.value }))}
                  className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  New Password (min 8 characters)
                </label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={pwForm.newPassword}
                  onChange={(e) => setPwForm((p) => ({ ...p, newPassword: e.target.value }))}
                  className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white outline-none focus:border-blue-500"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-500"
              >
                Update Password
              </button>
            </form>
          )}
        </main>
      </div>
    </div>
  );
}
