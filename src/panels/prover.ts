import type { Panel } from './types';
import { card } from '../ui';

export const prover: Panel = {
  key: 'prover', title: 'Prover', span: 2,
  async render(_env, slot) {
    return card({key: 'prover', title: 'Prover', n: slot.n, span2: true,
      body: `<div class="project-eyebrow">Technical hiring · Live product</div>
        <p class="v-headline">See how candidates actually build with AI.</p>
        <p class="project-copy">An AI-era technical hiring platform that shows hiring teams how candidates actually build with their AI setup on realistic take-home work.</p>
        <div class="v-actions"><a class="v-action" href="https://tryprover.com" target="_blank" rel="noopener noreferrer">Visit tryprover.com ↗</a></div>`,
      foot: `<span class="badge"><span class="dot-live">●</span> Live</span><span class="sep">·</span><span class="badge">tryprover.com</span>`});
  },
};
