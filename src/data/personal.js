/* Ce qui n'est pas le travail. Affiché dans « Moi » et en extrait sur l'accueil.
   N'écrire que des faits donnés par Matthew ; ce qui manque est dans drafts.js (TODO).
   recording / photo : facultatifs, affichés seulement si le fichier existe. */
const T = (fr, en) => ({ fr, en });

export const PERSONAL = {
  histoire: {
    title: T('Moi', 'Me'),
    lead: T(
      'Je suis né en 2005, j’habite à Lyon et je suis en quatrième année sur cinq de Master of Engineering à SUPINFO, spécialité data et IA.',
      'I was born in 2005, I live in Lyon and I am in year four of five of a Master of Engineering at SUPINFO, specialising in data and AI.'
    ),
    text: T(
      'Chez VICAT puis à la SNCF, j’ai travaillé sur des systèmes construits par d’autres, dont des équipes entières dépendent. J’y ai pris l’habitude de comprendre l’existant, de documenter et de tester avant de toucher à quoi que ce soit. C’est cette façon de travailler que j’aimerais apporter à une équipe data en Suisse.',
      'At VICAT and then at SNCF, I have worked on systems built by other people, which whole teams rely on. I got into the habit of understanding what is there, documenting it and testing before I touch anything. That is how I would like to work in a data team in Switzerland.'
    ),
  },
  piano: {
    title: T('Je joue du piano.', 'I play the piano.'),
    text: T('Du classique. C’est pour ça que ce site a un clavier.', 'Classical. That is why this website has a keyboard.'),
    recording: '/media/piano.mp3',
  },
  langues: {
    title: T('Trois langues', 'Three languages'),
    lines: [
      { lang: 'fr', text: 'Le français et le russe sont mes langues maternelles.' },
      { lang: 'ru', text: 'Русский и французский — мои родные языки.' },
      { lang: 'en', text: 'My English is at B1–B2 level.' },
    ],
  },
  etudes: {
    title: T('Mes années à SUPINFO', 'My years at SUPINFO'),
    text: T(
      'Je préside le bureau des étudiants de SUPINFO Lyon et je suis ambassadeur de l’école.',
      'I am president of the student union at SUPINFO Lyon and a school ambassador.'
    ),
  },
  /* note : touche noire de l'accueil qui ouvre cette ligne */
  passions: {
    title: T('Le reste du temps', 'The rest of the time'),
    text: T(
      'Le reste du temps, je fais de la moto, je randonne, je cuisine et je joue à des jeux de société.',
      'The rest of the time, I ride a motorcycle, hike, cook and play board games.'
    ),
    items: [
      { note: 'Db', label: T('Moto', 'Motorcycling'), text: T('Je fais de la moto.', 'I ride a motorcycle.') },
      { note: 'Eb', label: T('Randonnée', 'Hiking'), text: T('Je randonne. Plus bas dans cette page, la silhouette sur la crête, c’est moi.', 'I hike. Further down this page, the figure on the ridge is me.') },
      { note: 'Gb', label: T('Cuisine', 'Cooking'), text: T('J’aime cuisiner.', 'I like to cook.') },
      { note: 'Ab', label: T('Jeux de société', 'Board games'), text: T('J’aime les jeux de société.', 'I like board games.') },
    ],
    make: { note: 'Bb', label: T('Mes outils', 'My own tools'), text: T('J’aime aussi fabriquer mes propres outils, et entreprendre.', 'I also enjoy building my own tools, and entrepreneurship.') },
  },
  ailleurs: {
    text: T(
      'J’ai aussi essayé la vidéo et le drone, puis je suis passé à autre chose.',
      'I also tried video and drone flying, then moved on to other things.'
    ),
  },
};
