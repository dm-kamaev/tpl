module.exports = {
  verbose: true,
  coverageReporters: ['json-summary', 'text', 'lcov'],
  coverageThreshold: {
    global: {
      statements: 80,
    },
  },
};
