'use client';

import { useMemo, useState } from 'react';
import { CopyButton } from './CopyButton';

const toneOptions = [
  {
    id: 'hype',
    label: 'Hype Beast',
    bullets: 'Punchy, meme-savvy copy. Use bold uppercase callouts with sarcastic undertones.'
  },
  {
    id: 'consult',
    label: 'Consultative',
    bullets: 'Conversational but authoritative copy. Coach the viewer toward a smart ad move.'
  },
  {
    id: 'urgent',
    label: 'Urgent + FOMO',
    bullets: 'Use countdown cues, scarcity language, and stakes-driven urgency.'
  }
];

const ratioOptions = [
  { id: 'story', label: '9:16 Story', instructions: 'Full bleed portrait layout, centered focal meme visual.' },
  { id: 'reel', label: 'Reel Cover', instructions: 'Design within safe margins, leave space for IG UI top/bottom.' },
  { id: 'square', label: 'Square Remix', instructions: 'Add white frame and headline bar for cross-posting flexibility.' }
];

type PromptFormState = {
  brand: string;
  audience: string;
  hook: string;
  painPoint: string;
  promise: string;
  memeDevice: string;
  proofPoint: string;
  cta: string;
};

const defaultState: PromptFormState = {
  brand: 'Valasys Media UAE',
  audience: 'Digital marketers in the UAE who are boosting posts without segmented targeting',
  hook: 'Boosting posts without targeting is leaking ad spend',
  painPoint: 'Budgets disappear into boosted posts that treat every viewer the same',
  promise: 'Valasys Media UAE builds precision funnels and paid social targeting that multiplies ROI',
  memeDevice: 'Faucet or leaking bucket meme with Emirati dirham visuals to dramatize wasted ad spend',
  proofPoint: 'Highlight a 3.6x ROAS lift from data-driven audience frameworks',
  cta: 'Swipe up to book a rapid-fire ad audit and grab the rescue playbook'
};

export function PromptBuilder() {
  const [form, setForm] = useState<PromptFormState>(defaultState);
  const [selectedTone, setSelectedTone] = useState(toneOptions[0]);
  const [selectedRatio, setSelectedRatio] = useState(ratioOptions[0]);
  const [colorAccent, setColorAccent] = useState('Neon magenta + cyber cyan gradients with matte charcoal text zones');

  const prompt = useMemo(() => {
    return `Create an action-oriented, high-conversion Instagram Story visual in a digital marketing meme style.

Format: ${selectedRatio.label} (${selectedRatio.instructions}).
Brand: ${form.brand}.
Primary audience: ${form.audience}; show that you understand their frustration with ${form.painPoint}.

Visual direction: ${form.memeDevice}. Work in ${colorAccent} with high contrast typography, meme sticker accents, and grain overlays reminiscent of IG-native humor.

Headline overlay: "${form.hook}". Secondary overlay: "${form.promise}."
Social proof badge: "${form.proofPoint}."

Copywriting tone: ${selectedTone.bullets}

Call to action panel: "${form.cta}" with an animated swipe-up arrow and a Valasys Media UAE brand lockup.

Ensure the overall vibe feels like a digital marketing meme that both entertains and convinces marketers to let ${form.brand} handle strategic ads.`;
  }, [colorAccent, form, selectedRatio, selectedTone]);

  function handleChange<Key extends keyof PromptFormState>(key: Key, value: PromptFormState[Key]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-16 md:flex-row">
      <div className="glass-card meme-grid sparkle flex-1 p-6 md:p-8">
        <div className="flex flex-col gap-6">
          <header className="flex flex-col gap-1">
            <p className="text-sm uppercase tracking-[0.45em] text-white/60">Valasys Media UAE</p>
            <h1 className="text-3xl font-bold md:text-4xl">
              Meme-fueled Instagram Story Prompt Architect
            </h1>
            <p className="text-white/75 md:text-lg">
              Fine-tune the inputs below to remix the story prompt. We keep the meme energy high while
              spotlighting why Valasys Media UAE should own your ad spend.
            </p>
          </header>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm font-medium uppercase tracking-wide text-white/70">
              Brand
              <input
                value={form.brand}
                onChange={(event) => handleChange('brand', event.target.value)}
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-base text-white placeholder:text-white/40 focus:border-cyan-400/70 focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium uppercase tracking-wide text-white/70">
              Hook headline
              <input
                value={form.hook}
                onChange={(event) => handleChange('hook', event.target.value)}
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-base text-white placeholder:text-white/40 focus:border-cyan-400/70 focus:outline-none"
              />
            </label>
            <label className="md:col-span-2 flex flex-col gap-2 text-sm font-medium uppercase tracking-wide text-white/70">
              Audience snapshot
              <textarea
                value={form.audience}
                onChange={(event) => handleChange('audience', event.target.value)}
                rows={2}
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-base text-white placeholder:text-white/40 focus:border-cyan-400/70 focus:outline-none"
              />
            </label>
            <label className="md:col-span-2 flex flex-col gap-2 text-sm font-medium uppercase tracking-wide text-white/70">
              Pain point
              <textarea
                value={form.painPoint}
                onChange={(event) => handleChange('painPoint', event.target.value)}
                rows={2}
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-base text-white placeholder:text-white/40 focus:border-cyan-400/70 focus:outline-none"
              />
            </label>
            <label className="md:col-span-2 flex flex-col gap-2 text-sm font-medium uppercase tracking-wide text-white/70">
              Promise / Value prop
              <textarea
                value={form.promise}
                onChange={(event) => handleChange('promise', event.target.value)}
                rows={2}
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-base text-white placeholder:text-white/40 focus:border-cyan-400/70 focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium uppercase tracking-wide text-white/70">
              Proof point
              <input
                value={form.proofPoint}
                onChange={(event) => handleChange('proofPoint', event.target.value)}
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-base text-white placeholder:text-white/40 focus:border-cyan-400/70 focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium uppercase tracking-wide text-white/70">
              Call to action
              <input
                value={form.cta}
                onChange={(event) => handleChange('cta', event.target.value)}
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-base text-white placeholder:text-white/40 focus:border-cyan-400/70 focus:outline-none"
              />
            </label>
            <label className="md:col-span-2 flex flex-col gap-2 text-sm font-medium uppercase tracking-wide text-white/70">
              Meme visual cue
              <textarea
                value={form.memeDevice}
                onChange={(event) => handleChange('memeDevice', event.target.value)}
                rows={2}
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-base text-white placeholder:text-white/40 focus:border-cyan-400/70 focus:outline-none"
              />
            </label>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-white/50">Tone presets</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {toneOptions.map((tone) => (
                <button
                  key={tone.id}
                  type="button"
                  onClick={() => setSelectedTone(tone)}
                  className={`rounded-full border px-4 py-2 text-sm transition ${
                    tone.id === selectedTone.id
                      ? 'border-cyan-400/80 bg-cyan-400/20 text-white'
                      : 'border-white/10 bg-white/5 text-white/70 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {tone.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-white/50">Story format</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {ratioOptions.map((ratio) => (
                <button
                  key={ratio.id}
                  type="button"
                  onClick={() => setSelectedRatio(ratio)}
                  className={`rounded-full border px-4 py-2 text-sm transition ${
                    ratio.id === selectedRatio.id
                      ? 'border-amber-300/80 bg-amber-300/20 text-white'
                      : 'border-white/10 bg-white/5 text-white/70 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {ratio.label}
                </button>
              ))}
            </div>
          </div>

          <label className="flex flex-col gap-2 text-sm font-medium uppercase tracking-wide text-white/70">
            Color & texture note
            <textarea
              value={colorAccent}
              onChange={(event) => setColorAccent(event.target.value)}
              rows={2}
              className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-base text-white placeholder:text-white/40 focus:border-cyan-400/70 focus:outline-none"
            />
          </label>
        </div>
      </div>

      <div className="glass-card flex-1 space-y-6 p-6 md:sticky md:top-6 md:h-fit md:p-8">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-white/50">Generated prompt</p>
            <h2 className="text-2xl font-semibold">Image brief to feed your creative tools</h2>
          </div>
          <CopyButton text={prompt} />
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/40 p-5 text-sm leading-relaxed text-white/90 shadow-lg">
          <pre className="whitespace-pre-wrap break-words font-mono text-[13px] leading-relaxed text-white/80">
            {prompt}
          </pre>
          <div className="emoji-burst pointer-events-none absolute -right-6 -top-4 rotate-12 text-5xl">💸</div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-xs uppercase tracking-[0.3em] text-white/60">
          Pro tip: Drop this prompt into your favorite AI design tool right after uploading the story
          template or reference image so it can align the visuals with Valasys Media UAE&apos;s meme-driven
          ad strategy.
        </div>
      </div>
    </section>
  );
}
