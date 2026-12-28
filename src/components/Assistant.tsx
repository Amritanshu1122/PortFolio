import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Send, X } from 'lucide-react';
import avatarLaptop from '../assets/avatar-laptop.webp';
import { answerQuestion, suggestedQuestions, type AssistantReply, type ChatLink } from '../lib/assistant';
import { EASE } from './ui';

type Message = { id: number; role: 'user' | 'assistant'; text: string; links?: ChatLink[] };

const greeting: Message = {
  id: 1,
  role: 'assistant',
  text: "Hi! I'm Amritanshu's portfolio assistant. Ask me about his skills, projects, internships, research, education, resume or contact details.",
};

export default function Assistant({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const idRef = useRef(1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 120);
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeRef.current();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
      previous?.focus?.();
    };
  }, [open]);

  useEffect(() => () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, thinking, open]);

  const ask = (raw: string) => {
    const question = raw.trim();
    if (!question || thinking) return;
    setMessages(prev => [...prev, { id: ++idRef.current, role: 'user', text: question }]);
    setInput('');
    setThinking(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      const reply: AssistantReply = answerQuestion(question);
      setMessages(prev => [...prev, { id: ++idRef.current, role: 'assistant', text: reply.text, links: reply.links }]);
      setThinking(false);
      timerRef.current = null;
    }, 550);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    ask(input);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' && (event.nativeEvent.isComposing || event.keyCode === 229)) event.preventDefault();
  };

  const followLink = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) return;
    event.preventDefault();
    const element = document.getElementById(href.slice(1));
    onClose();
    if (!element) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(() => element.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }), 80);
  };

  const asked = new Set(messages.filter(message => message.role === 'user').map(message => message.text));
  const remaining = suggestedQuestions.filter(question => !asked.has(question));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="assistant"
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.97 }}
          transition={{ duration: 0.25, ease: EASE }}
          role="dialog"
          aria-label="Ask My AI — portfolio assistant"
          className="fixed bottom-24 right-3 z-50 flex h-[min(560px,72vh)] w-[min(400px,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-2xl border border-line bg-panel/95 shadow-[0_30px_80px_-20px_rgb(0_0_0_/_0.95)] backdrop-blur-xl sm:right-5"
        >
          <div className="flex items-center gap-3 border-b border-line p-3.5">
            <span className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-violet/40 bg-obsidian">
              <img src={avatarLaptop} alt="" width={682} height={908} className="h-full w-full object-cover object-[center_14%]" />
            </span>
            <div className="min-w-0">
              <p className="font-head text-base font-bold leading-tight text-ink">Ask My AI</p>
              <p className="mt-0.5 truncate text-xs text-soft">Verified portfolio answers</p>
            </div>
            <button type="button" onClick={onClose} className="icon-btn ml-auto h-8 w-8 shrink-0" aria-label="Close assistant">
              <X size={15} aria-hidden="true" />
            </button>
          </div>

          <div ref={scrollRef} className="thin-scroll flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite" aria-label="Conversation">
            {messages.map(message => (
              <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    message.role === 'user'
                      ? 'rounded-br-md bg-violet font-medium text-obsidian'
                      : 'rounded-bl-md border border-line bg-obsidian/60 text-ink'
                  }`}
                >
                  <p className="whitespace-pre-line">{message.text}</p>
                  {message.links && message.links.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {message.links.map(link => (
                        <a
                          key={link.label + link.href}
                          href={link.href}
                          target={link.href.startsWith('http') ? '_blank' : undefined}
                          rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          onClick={event => followLink(event, link.href)}
                          className="inline-flex items-center gap-1 rounded-full border border-violet/40 bg-violet/10 px-2.5 py-1 text-xs font-medium text-violet-soft transition hover:bg-violet/20"
                        >
                          {link.label} <ArrowUpRight size={12} aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {thinking && (
              <div className="flex justify-start">
                <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-line bg-obsidian/60 px-3.5 py-3" role="status" aria-label="Assistant is typing">
                  {[0, 1, 2].map(i => (
                    <motion.span
                      key={i}
                      className="h-1.5 w-1.5 rounded-full bg-violet-soft"
                      animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
                    />
                  ))}
                </div>
              </div>
            )}

            {!thinking && remaining.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1" aria-label="Suggested questions">
                {remaining.map(question => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => ask(question)}
                    className="rounded-full border border-line bg-obsidian/50 px-3 py-1.5 text-left text-xs text-soft transition hover:border-violet/60 hover:text-ink"
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form onSubmit={submit} className="flex items-center gap-2 border-t border-line p-3">
            <label htmlFor="assistant-input" className="sr-only">Ask a question about Amritanshu</label>
            <input
              id="assistant-input"
              ref={inputRef}
              value={input}
              onChange={event => setInput(event.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Ask about skills, projects, research..."
              autoComplete="off"
              className="field rounded-full px-4"
            />
            <button
              type="submit"
              disabled={!input.trim() || thinking}
              className="btn-primary h-10 w-10 shrink-0 p-0 disabled:pointer-events-none disabled:opacity-50"
              aria-label="Send message"
            >
              <Send size={16} aria-hidden="true" />
            </button>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
