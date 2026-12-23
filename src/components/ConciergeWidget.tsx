import { FormEvent, useEffect, useRef, useState } from 'react';
import { MessageSquare, Send, X } from 'lucide-react';
import { HOTEL_INFO, buildWhatsAppUrl } from '../data/hotelData';

interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
}

const QUICK_PROMPTS = [
  'How far from Jaipur Airport?',
  'Room rates and inclusions?',
  'Early check-in options?',
];

export function ConciergeWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorText, setErrorText] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Welcome to Hotel RK Palace, Jaipur. Ask me about rooms, our complimentary 24/7 airport shuttle, flexible check-in, or directions.',
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, isOpen]);

  const sendQuestion = async (question: string) => {
    const trimmed = question.trim();
    if (!trimmed || isLoading) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const historyForServer = messages
      .filter((m) => m.id !== 'welcome')
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setErrorText('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historyForServer,
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };

      if (!response.ok || !data.reply) {
        setErrorText(
          data.error ||
            `Our concierge assistant is briefly unavailable. Please call or WhatsApp ${HOTEL_INFO.phoneDisplay}.`
        );
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}`,
          role: 'model',
          text: data.reply as string,
        },
      ]);
    } catch {
      setErrorText(
        `Connection interrupted. Please call or WhatsApp our 24/7 front desk at ${HOTEL_INFO.phoneDisplay}.`
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendQuestion(input);
  };

  return (
    <>
      {isOpen && (
        <aside
          aria-label="Hotel RK Palace Concierge"
          className="fixed bottom-20 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-96 bg-white rounded-2xl border border-stone-200 shadow-2xl z-50 flex flex-col overflow-hidden"
        >
          <div className="bg-stone-900 text-white px-5 py-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-base font-semibold text-white">
                RK Palace Concierge
              </h3>
              <p className="text-xs text-stone-300">Jaipur Airport Front Desk · 24/7</p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close concierge chat"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-stone-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div
            ref={scrollRef}
            className="p-4 h-72 overflow-y-auto space-y-3 bg-[#FAF9F6] text-sm"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={
                  msg.role === 'user'
                    ? 'bg-stone-900 text-white px-3.5 py-2.5 rounded-xl ml-auto max-w-[85%] leading-relaxed'
                    : 'bg-white text-stone-800 px-3.5 py-2.5 rounded-xl border border-stone-200 max-w-[88%] leading-relaxed'
                }
              >
                {msg.text}
              </div>
            ))}

            {isLoading && (
              <div className="bg-white text-stone-500 px-3.5 py-2.5 rounded-xl border border-stone-200 max-w-[70%] text-xs">
                Checking front desk details…
              </div>
            )}

            {errorText && (
              <div className="bg-amber-50 border border-amber-200 text-amber-950 px-3.5 py-2.5 rounded-xl text-xs space-y-2">
                <p>{errorText}</p>
                <a
                  href={buildWhatsAppUrl('Hello Hotel RK Palace, I have a question about my stay.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block font-semibold text-emerald-800 underline underline-offset-2"
                >
                  Message Front Desk on WhatsApp
                </a>
              </div>
            )}
          </div>

          {messages.length <= 2 && (
            <div className="px-4 py-2 bg-white border-t border-stone-100 flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendQuestion(prompt)}
                  className="text-xs px-2.5 py-1 rounded-md bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-stone-200 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about shuttle, rooms, rates…"
              aria-label="Ask the hotel concierge"
              className="flex-1 px-3 py-2 rounded-lg border border-stone-300 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-700 focus:border-amber-700"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Send message"
              className="bg-stone-900 hover:bg-amber-800 disabled:opacity-40 text-white px-3.5 py-2 rounded-lg transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </aside>
      )}

      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          className="inline-flex items-center gap-2 bg-stone-900 hover:bg-amber-800 text-white px-4 py-3 rounded-full shadow-lg text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2"
        >
          <MessageSquare className="w-4 h-4 text-amber-400" aria-hidden="true" />
          <span>{isOpen ? 'Close Concierge' : 'Ask Concierge'}</span>
        </button>
      </div>
    </>
  );
}
