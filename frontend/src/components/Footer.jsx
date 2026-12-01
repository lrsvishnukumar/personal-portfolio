import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, Terminal } from 'lucide-react';

export default function Footer({ about }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#04060c]/90 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5 text-sm text-slate-400">
          <Terminal className="h-4 w-4 text-blue-400" />
          <span>
            &copy; {year} {about?.full_name || 'Vishnu Kumar L S'}. Built with React, Express &amp;
            MySQL.
          </span>
        </div>

        <div className="flex items-center gap-5">
          {about?.linkedin_url && (
            <a
              href={about.linkedin_url}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-slate-400 transition hover:text-blue-400"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          )}
          {about?.github_url && (
            <a
              href={about.github_url}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-slate-400 transition hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
          )}
          {about?.email && (
            <a
              href={`mailto:${about.email}`}
              aria-label="Email"
              className="text-slate-400 transition hover:text-cyan-400"
            >
              <Mail className="h-4 w-4" />
            </a>
          )}
          <Link to="/admin" className="text-xs text-slate-500 transition hover:text-slate-300">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
