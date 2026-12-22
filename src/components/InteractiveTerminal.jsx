import React, { useEffect, useRef, useState } from 'react';
import { CERTIFICATION, EDUCATION, EXPERIENCE, PROFILE, PROJECTS, SKILL_GROUPS } from '../data/portfolioData.js';

const QUICK_COMMANDS = ['whoami', 'experience', 'projects', 'skills', 'cert', 'socials', 'clear'];

function getCommandOutput(rawCmd) {
  const cmd = rawCmd.trim().toLowerCase();
  if (!cmd) return null;

  switch (cmd) {
    case 'help':
      return [
        'Available commands:',
        '  whoami      — About Alton Kumar Das',
        '  experience  — GlobalLogic roles & NIT Silchar',
        '  projects    — Volt, ReactiFI.ai, EssentialsAI',
        '  skills      — Languages, Backend, Cloud, AI',
        '  cert        — AWS Solutions Architect badge',
        '  socials     — GitHub, LinkedIn, LeetCode, GFG',
        '  resume      — Download resume PDF',
        '  clear       — Clear terminal buffer',
      ].join('\n');
    case 'whoami':
      return [
        `${PROFILE.name} — ${PROFILE.role}`,
        `Location: ${PROFILE.location} | ${PROFILE.experienceSummary}`,
        '',
        PROFILE.tagline,
      ].join('\n');
    case 'experience':
      return [
        ...EXPERIENCE.map(
          (e) => `[${e.status}] ${e.role} @ ${e.company} (${e.period})\n  ▸ ${e.highlights[0]}`
        ),
        '',
        `[EDU] ${EDUCATION.degree} — ${EDUCATION.school} (${EDUCATION.period}, ${EDUCATION.metric})`,
      ].join('\n');
    case 'projects':
      return PROJECTS.map(
        (p) => `${p.slot} :: ${p.title}\n  ${p.tagline}\n  Repo: ${p.repoUrl}${p.liveUrl ? `\n  Live: ${p.liveUrl}` : ''}`
      ).join('\n\n');
    case 'skills':
      return SKILL_GROUPS.map((g) => `${g.title}: ${g.items.join(', ')}`).join('\n');
    case 'cert':
      return `${CERTIFICATION.title} (${CERTIFICATION.year})\nIssuer: ${CERTIFICATION.issuer}\nBadge: ${CERTIFICATION.badgeUrl}`;
    case 'socials':
      return [
        `Email: ${PROFILE.email}`,
        ...PROFILE.socials.map((s) => `${s.label}: ${s.url}`),
      ].join('\n');
    case 'resume':
      return `Downloading ${PROFILE.resumeFileName}...`;
    default:
      return `Command not found: "${rawCmd}". Type "help" or click a chip below.`;
  }
}

export default function InteractiveTerminal({ onSelectProject }) {
  const [history, setHistory] = useState([
    {
      type: 'out',
      text: 'ALTON_OS v2.6 booted cleanly. Type "help" or click a command chip to inspect system logs.',
    },
  ]);
  const [input, setInput] = useState('');
  const bodyRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history]);

  const runCommand = (rawCmd) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;
    const lower = trimmed.toLowerCase();

    if (lower === 'clear') {
      setHistory([{ type: 'out', text: 'Buffer cleared. Type "help" for available commands.' }]);
      setInput('');
      return;
    }

    if (lower === 'resume') {
      const link = document.createElement('a');
      link.href = PROFILE.resumeUrl;
      link.download = PROFILE.resumeFileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
    }

    if (lower === 'volt' || lower === 'reactifi' || lower === 'essentials') {
      onSelectProject?.(lower);
    }

    const out = getCommandOutput(trimmed);
    setHistory((prev) => [
      ...prev,
      { type: 'cmd', text: `guest@alton-os:~$ ${trimmed}` },
      ...(out ? [{ type: 'out', text: out }] : []),
    ]);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
  };

  return (
    <div className="cyber-panel terminal-window">
      <div className="terminal-bar">
        <div className="terminal-dots">
          <span className="dot-r" />
          <span className="dot-y" />
          <span className="dot-g" />
        </div>
        <span className="terminal-title">bash — alton_os@crt-node</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--cyan)' }}>ONLINE</span>
      </div>

      <div ref={bodyRef} className="terminal-body">
        {history.map((entry, idx) => (
          <div key={idx} className={`term-line ${entry.type === 'cmd' ? 'term-cmd' : 'term-out'}`}>
            {entry.text}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="term-input-row">
        <span className="term-prompt">guest@alton-os:~$</span>
        <input
          type="text"
          className="term-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='try "projects" or "skills"...'
          aria-label="Interactive terminal input"
        />
      </form>

      <div className="cmd-chips">
        {QUICK_COMMANDS.map((cmd) => (
          <button key={cmd} type="button" className="cmd-chip" onClick={() => runCommand(cmd)}>
            $ {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
