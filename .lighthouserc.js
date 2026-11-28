module.exports = {
  ci: {
    collect: {
      // URLs are supplied by the GitHub Action; kept here for local `lhci autorun`.
      url: [
        'http://localhost:3000/',
        'http://localhost:3000/exhibitions',
        'http://localhost:3000/artists',
        'http://localhost:3000/visit',
      ],
      startServerCommand: 'npm run start',
      numberOfRuns: 1,
    },
    assert: {
      // Start lenient; ratchet up to 0.9 once baselines are known.
      assertions: {
        'categories:performance': ['warn', { minScore: 0.8 }],
        'categories:accessibility': ['error', { minScore: 0.9 }],
        'categories:best-practices': ['warn', { minScore: 0.9 }],
        'categories:seo': ['warn', { minScore: 0.9 }],
      },
    },
    upload: {
      target: 'temporary-public-storage',
    },
  },
}
