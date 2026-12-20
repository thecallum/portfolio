// Colour themes. The first one is the default.
// To remove a theme, delete its block. To add one, copy a block and change the values.
interface Theme {
  id: string; // saved in the visitor's browser, so don't rename it once published
  name: string;
  dot: string; // colour of its dot in the picker
  hero: string; // block behind the name
  heroText: string;
  bg: string; // page, behind the projects
  text: string;
  footer: string; // contact block. Its text is always cream, so keep this dark
  selection: string; // selected text background, with cream text on top
  dark?: boolean; // true if `bg` is dark
}

export const cream = '#f1eddf';

export const themes: Theme[] = [
  {
    id: 'teal',
    name: 'Dark teal',
    dot: 'hsl(174 40% 44%)',
    hero: 'hsl(178 42% 18%)',
    heroText: cream,
    bg: 'hsl(172 30% 80%)',
    text: 'hsl(178 45% 13%)',
    footer: 'hsl(178 45% 13%)',
    selection: 'hsl(172 66% 28%)',
  },
  {
    id: 'charcoal',
    name: 'Charcoal',
    dot: 'hsl(24 8% 10%)',
    hero: 'hsl(24 8% 18%)',
    heroText: cream,
    bg: 'hsl(24 8% 10%)',
    text: 'hsl(44 30% 87%)',
    footer: 'hsl(24 8% 15%)',
    selection: 'hsl(24 12% 38%)',
    dark: true,
  },
  {
    id: 'sky',
    name: 'Sky',
    dot: 'hsl(206 58% 72%)',
    hero: 'hsl(206 50% 78%)',
    heroText: 'hsl(214 54% 14%)',
    bg: 'hsl(206 52% 91%)',
    text: 'hsl(214 54% 14%)',
    footer: 'hsl(214 54% 14%)',
    selection: 'hsl(212 56% 40%)',
  },
];

/** CSS variables for every theme. The page picks one with <html data-theme="id">. */
export const themeCss = themes
  .map((t, i) => {
    const selector = i === 0 ? 'html' : `html[data-theme="${t.id}"]`;
    return `${selector}{--hero:${t.hero};--hero-text:${t.heroText};--bg:${t.bg};--ink:${t.text};--footer:${t.footer};--hl:${t.selection};color-scheme:${t.dark ? 'dark' : 'light'}}`;
  })
  .join('\n');
