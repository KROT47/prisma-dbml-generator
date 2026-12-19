// A /// line that starts with `@.` or `@` + lowercase letter is an annotation
// for a generator, not a part of the note.
const annotationLine = /^\s*@[.a-z]/;

export const stripAnnotations = (documentation: string = ''): string =>
  documentation
    .split('\n')
    .filter((line) => !annotationLine.test(line))
    .join('\n')
    .replace(/^\s*\n|\s+$/g, '');

// DBML allows line breaks only inside '''.
export const quoteNote = (note: string): string => {
  const escaped = note.replace(/'/g, "\\'");
  if (!escaped.includes('\n')) {
    return `'${escaped}'`;
  }
  const lines = escaped.replace(/^(?=.)/gm, '    ');
  return `'''\n${lines}\n  '''`;
};
