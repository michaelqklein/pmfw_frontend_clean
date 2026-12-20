  'use client';

import React, { useState } from 'react';

type ApiOk = { message: string };
type ApiErr = { error?: string; message?: string };

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  // Honeypot field (should stay empty for humans)
  const [website, setWebsite] = useState('');

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (isSending) return;

    setIsSending(true);
    setError(null);
    setSuccess(null);

    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // IMPORTANT: include honeypot field
        body: JSON.stringify({ name, email, message, website }),
      });

      const data = (await res.json().catch(() => ({}))) as ApiOk & ApiErr;

      if (!res.ok) {
        // Prefer "error" but fall back to "message"
        throw new Error(data.error || data.message || 'Failed to send');
      }

      setSuccess(data.message || 'Message sent.');
      setName('');
      setEmail('');
      setMessage('');
      setWebsite(''); // reset honeypot too
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Server error');
    } finally {
      setIsSending(false);
    }
  };

  const inputClassName =
    'w-full rounded-lg border-2 border-green-300 bg-[#fffaf0] px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-green-400';

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-4">
      {/* Honeypot: hidden from humans, visible to many bots */}
      <div style={{ display: 'none' }} aria-hidden="true">
        <label>
          Website
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </label>
      </div>

      <div>
        <input
          className={inputClassName}
          type="text"
          placeholder="Name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={120}
          required
        />
      </div>

      <div>
        <input
          className={inputClassName}
          type="email"
          placeholder="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          maxLength={320}
          required
        />
      </div>

      <div>
        <textarea
          className={`${inputClassName} min-h-40 resize-y`}
          placeholder="Message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          required
          minLength={3}
          maxLength={5000}
        />
      </div>

      <button
        className="inline-flex items-center justify-center rounded-lg bg-green-600 px-8 py-3 font-bold text-white text-lg hover:bg-green-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        type="submit"
        disabled={isSending}
      >
        {isSending ? 'Sending…' : 'Send'}
      </button>

      {error && <p className="text-red-600">{error}</p>}
      {success && <p className="text-green-700">{success}</p>}
    </form>
  );
}


