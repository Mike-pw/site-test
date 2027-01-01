// The site's own blocks. Both run a small script in the visitor's browser. SITE.md says where each is used.
export const blocks = {
  lineup: {
    description: 'Holds the week’s events and marks the one that is on today.',
    useWhen: 'A page shows all seven nights, Monday first.',
    attributes: {
      tonight: { type: 'string', description: 'The word on today’s event.', required: true },
    },
    children: 'flow',
    example: '{% lineup tonight="Tonight!" %}\nMonday to Sunday.\n{% /lineup %}',
    markdown: (_, children) => children.join('\n\n'),
    behaviour: null,
    component: './src/behaviours/Lineup.astro',
  },
  disco: {
    description: 'A mirror ball with a button that sends coloured lights round the page.',
    useWhen: 'A page wants a bit of fun. Once a page.',
    attributes: {
      on: { type: 'string', description: 'The button’s words while the lights are off.', required: true },
      off: { type: 'string', description: 'The button’s words while the lights are on.', required: true },
    },
    children: 'flow',
    example: '{% disco on="Hit the lights" off="House lights up" %}\nPress it.\n{% /disco %}',
    markdown: (_, children) => children.join('\n\n'),
    behaviour: null,
    component: './src/behaviours/Disco.astro',
  },
};
