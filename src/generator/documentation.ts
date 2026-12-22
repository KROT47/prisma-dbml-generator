// A /// line that starts with `@.` or `@` + lowercase letter is an annotation
// for a generator, not a part of the note.
const annotationLine = /^\s*@[.a-z]/;

export const stripAnnotations = (documentation: string = ''): string =>
  documentation
    .split('\n')
    .filter((line) => !annotationLine.test(line))
    .join('\n')
    .replace(/^\s*\n|\s+$/g, '');

const tsTypeLine = /^\s*@tsType\((.+)\)\s*$/m;

// A field note ends with the type from `@tsType(X)`, without qualifiers.
export const fieldNote = (documentation: string = ''): string => {
  const type = documentation.match(tsTypeLine)?.[1].trim();
  const name = type?.replace(/[A-Za-z_$][\w$]*\./g, '');
  return [stripAnnotations(documentation), name && `@tsType: ${name}`]
    .filter(Boolean)
    .join(' ');
};

// DBML allows line breaks only inside '''.
export const quoteNote = (note: string): string => {
  const escaped = note.replace(/'/g, "\\'");
  if (!escaped.includes('\n')) {
    return `'${escaped}'`;
  }
  const lines = escaped.replace(/^(?=.)/gm, '    ');
  return `'''\n${lines}\n  '''`;
};
