/**
 * NexusSeed Protocol — fictional teaser copy and access rules.
 * Valid codes live in code only; localStorage stores unlock flag only.
 */
export const VALID_ACCESS_CODES = ['ALPHA2026'] as const

export type NexusTeaserCopy = {
  protocolLabel: string
  headline: string
  subhead: string
  bullets: string[]
  disclaimer: string
}

export const NEXUS_TEASER: NexusTeaserCopy = {
  protocolLabel: 'NexusSeed Protocol',
  headline: 'A composable liquidity seed layer for the next cycle',
  subhead:
    'Public roadmap teaser for a fictional early-stage protocol. Numbers and milestones below are fabricated for UI demonstration only.',
  bullets: [
    'Modular vault routing with staged risk bands (design preview).',
    'Cross-chain message intents simulated in-browser for this demo.',
    'Community allocation windows described here are placeholders.',
  ],
  disclaimer:
    'This is not real financial or investment advice. NexusSeed Protocol is a fictional product; do not treat any metrics or dates as factual.',
}
