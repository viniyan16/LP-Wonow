/** @type {import('@commitlint/types').UserConfig} */
module.exports = {
  extends: ['@commitlint/config-conventional'],
  parserPreset: {
    parserOpts: {
      headerPattern: /^\[WON-(\d+)\] - (\w+)(?:\(([a-z-]+)\))?: (.+)$/,
      headerCorrespondence: ['ticket', 'type', 'scope', 'subject'],
    },
  },
  plugins: [
    {
      rules: {
        'linear-ticket-prefix': (parsed) => {
          if (!parsed.ticket) {
            return [
              false,
              'commit must start with [WON-XYZ] - (see docs/engineering/commit-conventions.md)',
            ];
          }
          return [true];
        },
      },
    },
  ],
  rules: {
    'linear-ticket-prefix': [2, 'always'],
    'type-enum': [
      2,
      'always',
      [
        'feat',
        'fix',
        'docs',
        'style',
        'refactor',
        'perf',
        'test',
        'chore',
        'build',
        'ci',
        'revert',
      ],
    ],
    'scope-enum': [
      2,
      'always',
      [
        'compliance',
        'supplier',
        'onboarding',
        'contract',
        'platform',
        'providers',
        'ui',
        'db',
        'infra',
        'auth',
        'i18n',
        'deps',
      ],
    ],
    'scope-empty': [0],
    'subject-case': [2, 'never', ['start-case', 'pascal-case', 'upper-case']],
    'subject-empty': [2, 'never'],
    'subject-full-stop': [2, 'never', '.'],
    'subject-max-length': [2, 'always', 80],
    'body-leading-blank': [2, 'always'],
    'footer-leading-blank': [2, 'always'],
  },
};
