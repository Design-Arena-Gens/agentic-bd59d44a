import { PromptBuilder } from '../components/PromptBuilder';

export default function Home() {
  return (
    <main className="relative overflow-hidden pb-24">
      <header className="mx-auto flex max-w-5xl flex-col gap-6 px-4 pt-16 text-center text-white">
        <p className="mx-auto w-fit rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.45em] text-white/60">
          IG Ads Intelligence Drop
        </p>
        <h1 className="text-4xl font-bold leading-tight md:text-6xl">
          Stop the fountain donations. Let <span className="copy-highlight">Valasys Media UAE</span> run the
          ads.
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-white/75 md:text-xl">
          Craft a meme-fueled Instagram Story brief that calls out lazy boosting tactics and funnels
          marketers toward Valasys Media UAE&apos;s precision ad ops. Remix the details and drop the prompt
          straight into your favorite creative tool.
        </p>
      </header>

      <PromptBuilder />
    </main>
  );
}
