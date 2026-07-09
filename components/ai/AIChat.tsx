'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Send, Loader2, Bot, User, Phone, MessageCircle } from 'lucide-react';
import { useTranslation } from '@/lib/i18n/context';
import { useSettings } from '@/components/settings/SettingsProvider';
import { cn } from '@/lib/utils';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const SUGGESTIONS = [
  { key: 'chat.suggestionInsurance' },
  { key: 'chat.suggestionPassport' },
  { key: 'chat.suggestionTicket' },
  { key: 'chat.suggestionTrack' },
];

export function AIChat() {
  const { t, lang, mounted } = useTranslation();
  const s = useSettings();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [streaming, setStreaming] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, streaming]);

  useEffect(() => {
    if (open && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 250);
    }
  }, [open]);

  const handleSend = async (textOverride?: string) => {
    const text = (textOverride ?? input).trim();
    if (!text || streaming) return;

    const userMsg: Message = { role: 'user', content: text };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setStreaming(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages, language: lang }),
      });

      if (!res.ok || !res.body) {
        throw new Error('Bad response');
      }

      // Stream the response
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let assistantText = '';
      setMessages((prev) => [...prev, { role: 'assistant', content: '' }]);

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        assistantText += chunk;
        setMessages((prev) => {
          const next = [...prev];
          next[next.length - 1] = { role: 'assistant', content: assistantText };
          return next;
        });
      }
    } catch {
      setMessages((prev) => [...prev, { role: 'assistant', content: t('chat.error') }]);
    } finally {
      setStreaming(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!mounted) return null;

  return (
    <>
      {/* Floating button */}
      <AnimatePresence>
        {!open && (
          <motion.button
            type="button"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 220, delay: 0.4 }}
            onClick={() => setOpen(true)}
            aria-label={t('chat.openChat')}
            className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-5 py-3.5 rounded-2xl bg-gradient-to-br from-brand-500 via-brand-600 to-brand-700 text-white font-bold shadow-card-hover hover:scale-105 transition-all group overflow-hidden whitespace-nowrap"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <Sparkles className="w-5 h-5 relative z-10" strokeWidth={2.5} />
            <span className="hidden sm:inline text-[15px] relative z-10">{t('chat.title')}</span>
            <span className="absolute -top-1 -right-1 flex w-3 h-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-warm-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-warm-500" />
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Backdrop */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            className="fixed bottom-0 lg:bottom-5 right-0 lg:right-5 z-50 w-full lg:w-[420px] h-[90vh] lg:h-[640px] flex flex-col bg-card border-2 border-border lg:rounded-3xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="relative px-5 py-4 bg-gradient-to-br from-brand-600 via-brand-700 to-brand-800 text-white overflow-hidden">
              <div className="absolute inset-0 bg-grid-white/5" style={{
                backgroundImage: 'radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }} />
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative w-11 h-11 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                    <Sparkles className="w-5 h-5" strokeWidth={2} />
                    <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-brand-700" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-[16px] leading-tight">{t('chat.title')}</div>
                    <div className="text-[12px] text-brand-200 flex items-center gap-1.5">
                      <span className="relative flex w-1.5 h-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-300" />
                      </span>
                      {t('chat.onlineNow')}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={t('chat.closeChat')}
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-4 py-5 space-y-4 bg-gradient-to-b from-muted/30 via-background to-muted/20"
            >
              {/* Welcome message */}
              <MessageBubble role="assistant" content={t('chat.welcome')} />

              {messages.map((m, i) => (
                <MessageBubble key={i} role={m.role} content={m.content} />
              ))}

              {streaming && messages[messages.length - 1]?.role === 'user' && (
                <MessageBubble role="assistant" content="" streaming />
              )}

              {/* Quick suggestions */}
              {messages.length === 0 && !streaming && (
                <div className="pt-2">
                  <div className="text-[12px] font-bold uppercase tracking-wider text-muted-foreground mb-2.5 px-1">
                    {t('chat.quickQuestions')}
                  </div>
                  <div className="grid gap-2">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s.key}
                        type="button"
                        onClick={() => handleSend(t(s.key))}
                        className="text-left px-4 py-3 rounded-2xl border-2 border-border bg-card hover:border-brand-300 dark:hover:border-brand-700 hover:bg-brand-50/40 dark:hover:bg-brand-950/30 transition-all text-[14px] font-medium text-foreground/85 hover:text-foreground"
                      >
                        {t(s.key)}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Quick actions */}
            <div className="px-4 py-2 border-t border-border bg-muted/40">
              <div className="flex items-center gap-2 text-[12px]">
                <a
                  href={`tel:${s.phoneE164}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 transition-colors font-bold"
                >
                  <Phone className="w-3 h-3" /> {t('common.callNow')}
                </a>
                <a
                  href={`https://wa.me/${s.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 transition-colors font-bold"
                >
                  <MessageCircle className="w-3 h-3" /> {t('common.whatsapp')}
                </a>
                <span className="ml-auto text-muted-foreground text-[11px]">{t('chat.poweredBy')}</span>
              </div>
            </div>

            {/* Input */}
            <div className="p-3 border-t border-border bg-card">
              <div className="flex items-end gap-2 p-2 rounded-2xl border-2 border-border bg-background focus-within:border-brand-500 transition-colors">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={t('chat.placeholder')}
                  rows={1}
                  className="flex-1 bg-transparent resize-none outline-none text-[15px] text-foreground placeholder:text-muted-foreground px-2 py-2 max-h-28"
                  style={{ minHeight: '36px' }}
                  disabled={streaming}
                />
                <button
                  type="button"
                  onClick={() => handleSend()}
                  disabled={!input.trim() || streaming}
                  className={cn(
                    'shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-all',
                    input.trim() && !streaming
                      ? 'bg-gradient-to-br from-brand-500 to-brand-600 text-white hover:scale-105 shadow-sm'
                      : 'bg-muted text-muted-foreground'
                  )}
                  aria-label={t('common.send')}
                >
                  {streaming ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MessageBubble({ role, content, streaming }: { role: 'user' | 'assistant'; content: string; streaming?: boolean }) {
  const isUser = role === 'user';
  return (
    <div className={cn('flex gap-2.5', isUser ? 'flex-row-reverse' : 'flex-row')}>
      <div
        className={cn(
          'shrink-0 w-8 h-8 rounded-xl flex items-center justify-center mt-0.5',
          isUser
            ? 'bg-foreground/10 text-foreground'
            : 'bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-sm'
        )}
      >
        {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
      </div>
      <div
        className={cn(
          'max-w-[80%] px-4 py-2.5 rounded-2xl text-[14.5px] leading-relaxed',
          isUser
            ? 'bg-gradient-to-br from-brand-500 to-brand-600 text-white rounded-tr-md'
            : 'bg-card border-2 border-border text-foreground rounded-tl-md'
        )}
      >
        {content || (streaming ? <TypingDots /> : null)}
      </div>
    </div>
  );
}

function TypingDots() {
  return (
    <div className="flex gap-1 py-1">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-2 h-2 rounded-full bg-muted-foreground/50 animate-bounce"
          style={{ animationDelay: `${i * 0.15}s`, animationDuration: '0.8s' }}
        />
      ))}
    </div>
  );
}
