// Commit subjects use only the types the repo documents for commit history.
// Subjects start with a capital letter, so the default sentence-case ban is off.
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [2, 'always', ['feat', 'fix', 'chore']],
    'subject-case': [0],
  },
};
