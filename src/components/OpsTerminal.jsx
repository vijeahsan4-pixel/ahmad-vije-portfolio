import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal as TerminalIcon, Trash2 } from 'lucide-react';
import { TERMINAL_COMMANDS } from '../data/portfolioData';

const QUICK_CMDS = ['status', 'network', 'skills', 'projects', 'contact'];

export default function OpsTerminal({ copy }) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    {
      cmd: 'status',
      lines: TERMINAL_COMMANDS.status,
    },
  ]);
  const outputRef = useRef(null);
  const inputRef = useRef(null);

  const runCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    const lines = TERMINAL_COMMANDS[cmd] || [copy.terminal.unknown];
    setHistory((prev) => [...prev, { cmd, lines, isError: !TERMINAL_COMMANDS[cmd] }]);
    setInput('');

    requestAnimationFrame(() => {
      if (outputRef.current) {
        outputRef.current.scrollTop = outputRef.current.scrollHeight;
      }
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
  };

  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-5 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-8"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-orange">
            <TerminalIcon className="w-3.5 h-3.5" />
            {copy.terminal.eyebrow}
          </span>
          <h2 className="mt-2 text-white text-2xl sm:text-3xl font-bold tracking-tight">
            {copy.terminal.title}
          </h2>
          <p className="mt-2 text-textMuted text-sm sm:text-base">{copy.terminal.sub}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="rounded-2xl bg-[#141414] border border-[#2C2C2C] overflow-hidden shadow-2xl"
        >
          {/* Terminal Titlebar */}
          <div className="px-4 sm:px-5 py-3 bg-[#1B1B1B] border-b border-[#2A2A2A] flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
              <span className="ml-2 font-mono text-xs text-textSecondary">vije@hotel-ops:~</span>
            </div>
            <button
              type="button"
              onClick={() => runCommand('clear')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-textMuted hover:text-orange transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{copy.terminal.clear}</span>
            </button>
          </div>

          {/* Quick Command Chips */}
          <div className="px-4 sm:px-5 py-2.5 bg-[#171717] border-b border-[#242424] flex flex-wrap gap-2">
            {QUICK_CMDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => {
                  runCommand(cmd);
                  inputRef.current?.focus();
                }}
                className="px-2.5 py-1 rounded-md font-mono text-[11.5px] bg-[#212121] border border-[#303030] text-textSecondary hover:text-orange hover:border-orange/60 transition-colors cursor-pointer"
              >
                $ {cmd}
              </button>
            ))}
          </div>

          {/* Output Screen */}
          <div
            ref={outputRef}
            onClick={() => inputRef.current?.focus()}
            className="p-4 sm:p-5 h-[220px] sm:h-[240px] overflow-y-auto font-mono text-[12.5px] sm:text-[13px] space-y-3 cursor-text"
          >
            {history.length === 0 && (
              <p className="text-textMuted">Type "help" or click a preset command above.</p>
            )}
            {history.map((entry, idx) => (
              <div key={`${entry.cmd}-${idx}`} className="space-y-1">
                <p className="text-white">
                  <span className="text-orange">vije@hotel-ops</span>
                  <span className="text-textMuted">:~$ </span>
                  {entry.cmd}
                </p>
                {entry.lines.map((line, i) => (
                  <p
                    key={i}
                    className={`pl-3 whitespace-pre-wrap leading-relaxed ${
                      entry.isError
                        ? 'text-[#F87171]'
                        : line.startsWith('[OK]')
                        ? 'text-[#52C48A]'
                        : 'text-textSecondary'
                    }`}
                  >
                    {line}
                  </p>
                ))}
              </div>
            ))}
          </div>

          {/* Interactive Prompt */}
          <form
            onSubmit={handleSubmit}
            className="px-4 sm:px-5 py-3 bg-[#181818] border-t border-[#262626] flex items-center gap-2 font-mono text-[13px]"
          >
            <span className="text-orange shrink-0">~$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={copy.terminal.placeholder}
              className="flex-1 bg-transparent text-white placeholder:text-textMuted focus:outline-none text-[16px] sm:text-[13px]"
              autoComplete="off"
              spellCheck={false}
            />
          </form>
        </motion.div>
      </div>
    </section>
  );
}
