// Source registry and import contract. Keep URL access opt-in and reviewed.
export const sourceConfig = {
  schemaVersion: 1,
  sources: [], // Add only sources whose terms permit your intended use.
  importFormats: ['json', 'pdf', 'url'],
  contentRoot: 'content/ncert',
  questionSchema: {
    class: 'number', chapter: 'string', exercise: 'string', question: 'string',
    solution: 'array of {step, explanation}', source: 'string', status: 'draft|verified'
  }
};
