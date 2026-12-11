export const DRAFT_KEY = 'marko_demo_draft';

export const USE_CASES = [
  {
    id: 'students',
    label: 'Students',
    markdown: [
      '# Operating Systems: Unit 3',
      '',
      'Revise before Friday.',
      '',
      '- [x] Scheduling algorithms',
      '- [ ] Deadlocks',
      '- [ ] Memory management',
      '',
      '| Algorithm | Preemptive |',
      '|---|---|',
      '| FCFS | No |',
      '| Round Robin | Yes |',
    ].join('\n'),
  },
  {
    id: 'developers',
    label: 'Developers',
    markdown: [
      '# Project README',
      '',
      'Run it locally:',
      '',
      '```bash',
      'npm install',
      'npm run dev',
      '```',
      '',
      '- [x] Auth',
      '- [ ] Deploy',
    ].join('\n'),
  },
  {
    id: 'writers',
    label: 'Writers',
    markdown: [
      '# Chapter One',
      '',
      '> Every draft begins as a messy first idea.',
      '',
      '## Notes',
      '',
      'Open with the *harbor* scene. Keep sentences short.',
    ].join('\n'),
  },
] as const;
