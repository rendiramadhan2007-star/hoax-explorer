export const MOCK_RESULTS = {
  credible: {
    status: 'credible', // 'credible' | 'questionable' | 'not-credible'
    label: 'Credible',
    summary: 'All claims are supported by the reviewed evidence.',
    score: 92,
    isExample: true,
    metrics: {
      credibleSources: 3,
      claimMatches: 4,
      claimsSupported: '4 of 4',
    },
    breakdown: [
      {
        title: 'Source credibility',
        detail: '3 credible sources cross-referenced',
        badge: 'Strong',
      },
      {
        title: 'Evidence alignment',
        detail: '4 supported claims out of 4 matches',
        badge: 'Supported',
      },
      {
        title: 'Context and completeness',
        detail: 'All claims include sufficient context',
        badge: 'Complete',
      },
    ],
  },
  questionable: {
    status: 'questionable',
    label: 'Questionable',
    summary: 'Only some claims are supported. Verify before sharing.',
    score: 52,
    isExample: true,
    metrics: {
      credibleSources: 2,
      claimMatches: 4,
      claimsSupported: '2 of 4',
    },
    breakdown: [
      {
        title: 'Source credibility',
        detail: '2 credible sources cross-referenced',
        badge: 'Limited',
      },
      {
        title: 'Evidence alignment',
        detail: '2 supported claims out of 4 matches',
        badge: 'Mixed evidence',
      },
      {
        title: 'Context and completeness',
        detail: '2 claims need additional context',
        badge: 'Review needed',
      },
    ],
  },
  notCredible: {
    status: 'not-credible',
    label: 'Not credible',
    summary: 'No claims are supported by the reviewed evidence. Do not share as fact.',
    score: 18,
    isExample: true,
    metrics: {
      credibleSources: 0,
      claimMatches: 4,
      claimsSupported: '0 of 4',
    },
    breakdown: [
      {
        title: 'Source credibility',
        detail: 'No credible sources found for the submitted claims',
        badge: 'Weak',
      },
      {
        title: 'Evidence alignment',
        detail: '0 supported claims out of 4 matches',
        badge: 'Unsupported',
      },
      {
        title: 'Context and completeness',
        detail: 'All 4 claims lack sufficient context',
        badge: 'Incomplete',
      },
    ],
  },
}