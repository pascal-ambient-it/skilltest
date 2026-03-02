const base = require('./base');

module.exports = [
  ...base,
  {
    rules: {
      '@typescript-eslint/explicit-function-return-type': 'warn',
    },
  },
];
