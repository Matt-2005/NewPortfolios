/* Ce qui n'est pas le travail. Affiché dans « Moi » et en extrait sur l'accueil.
   N'écrire que des faits donnés par Matthew ; ce qui manque est dans drafts.js (TODO).
   recording / photos : facultatifs, rien ne s'affiche tant qu'il n'y en a pas. */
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
  /* Quatre étapes, dans l'ordre de STOPS (lib/relief.js). planned : un souhait, pas un fait. */
  origines: {
    title: T('D’où je viens', 'Where I come from'),
    stops: [
      {
        place: T('Bruxelles', 'Brussels'),
        text: T('C’est là que je suis né. Ma mère est russe, mon père vietnamien. Je suis français, russe et vietnamien.', 'I was born here. My mother is Russian, my father Vietnamese. I am French, Russian and Vietnamese.'),
      },
      {
        place: T('Morges et Saint-Sulpice', 'Morges and Saint-Sulpice'),
        text: T('Nous avons ensuite vécu en Suisse, au bord du Léman. Je connais ce pays depuis tout petit.', 'We then lived in Switzerland, on the shore of Lake Geneva. I have known the country since I was very young.'),
      },
      {
        place: T('Haute-Savoie', 'Haute-Savoie'),
        text: T('Puis nous nous sommes installés côté français, avec la Suisse juste à côté.', 'Then we settled on the French side, with Switzerland right next door.'),
      },
      {
        planned: true,
        place: T('Un jour, Vaud ou le Valais', 'One day, Vaud or Valais'),
        text: T('La campagne vaudoise ou les montagnes du Valais : c’est là que je rêve d’habiter.', 'The Vaud countryside or the mountains of Valais: that is where I dream of living.'),
      },
    ],
    notes: [
      {
        title: T('Pourquoi la Suisse', 'Why Switzerland'),
        text: T(
          'Je l’ai toujours eue à côté de moi. Puis j’ai fait un road trip dans ses coins les plus reculés, et je suis tombé amoureux des paysages. Depuis, je sais où je veux vivre et travailler.',
          'It has always been close by. Then I took a road trip through its most remote corners and fell in love with the landscapes. Since then I have known where I want to live and work.'
        ),
      },
      {
        title: T('Pourquoi l’informatique', 'Why IT'),
        text: T(
          'Ça vient de mon père, informaticien et expert Java. Moi, c’est la gestion de projet et le management qui m’attirent : comprendre la technique, et faire avancer les gens qui la construisent.',
          'It comes from my father, a computer scientist and Java expert. What draws me is project management and leading teams: understanding the technology, and helping the people who build it move forward.'
        ),
      },
    ],
    caption: T(
      'Le relief est réel : ce sont les altitudes mesurées de Bruxelles au Valais (données SRTM de la NASA), lissées et très exagérées en hauteur. Le tracé est simplifié, et la moto est là pour le plaisir.',
      'The terrain is real: elevations measured from Brussels to Valais (NASA SRTM data), smoothed and with the height greatly exaggerated. The route is simplified, and the motorcycle is there for fun.'
    ),
  },
  /* Photos sous l'histoire : { src, alt: T(…), caption: T(…) }, fichiers dans public/media/photos */
  photos: [],
  piano: {
    title: T('Je joue du piano.', 'I play the piano.'),
    text: T('J’ai commencé à 6 ans, et j’aime surtout le classique. C’est pour ça que ce site a un clavier.', 'I started when I was 6, and classical music is what I love most. That is why this website has a keyboard.'),
    recording: '/media/piano.mp3',
    /* Enregistrement libre, d'un autre pianiste. Source et licence : public/media/audio/LICENCE.md */
    piece: {
      title: T('La Fantaisie-Impromptu de Chopin', 'Chopin’s Fantaisie-Impromptu'),
      text: T('C’est le morceau que j’ai appris dernièrement. Lancez-le : le clavier suit.', 'It is the piece I learned most recently. Play it and the keyboard follows.'),
      src: '/media/audio/fantaisie-impromptu.mp3',
      roll: '/media/audio/fantaisie-impromptu-roll.svg',
      keys: '/media/audio/fantaisie-impromptu-keys.txt',
      seconds: 274,
      performer: 'Dario Fernandez Torre',
      source: 'https://commons.wikimedia.org/wiki/File:DFT_-_Fantasie_Impromptu_Op._66.ogg',
      licence: { name: 'CC BY-SA 3.0', url: 'https://creativecommons.org/licenses/by-sa/3.0/' },
    },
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
      'Le reste du temps, je pars en road trip à moto, je randonne, je cuisine de bons produits et je joue à des jeux de société.',
      'The rest of the time, I go on motorcycle road trips, hike, cook with good produce and play board games.'
    ),
    items: [
      { note: 'Db', label: T('Moto', 'Motorcycling'), text: T('Je fais de la moto, et j’aime partir en road trip.', 'I ride a motorcycle, and I love a road trip.'), more: T('Et les road trips qui vont avec.', 'And the road trips that come with it.') },
      { note: 'Eb', label: T('Randonnée', 'Hiking'), text: T('Je randonne. Plus bas dans cette page, la silhouette sur la crête, c’est moi.', 'I hike. Further down this page, the figure on the ridge is me.'), more: T('La silhouette sur la crête, sur la page d’accueil, c’est moi.', 'The figure on the ridge, on the home page, is me.') },
      { note: 'Gb', label: T('Cuisine', 'Cooking'), text: T('J’aime cuisiner avec de bons produits.', 'I like cooking with good produce.'), more: T('Avec de bons produits.', 'With good produce.') },
      { note: 'Ab', label: T('Jeux de société', 'Board games'), text: T('J’aime les jeux de société.', 'I like board games.'), more: T('D’où le dé, juste en dessous.', 'Hence the die, just below.') },
    ],
    make: { note: 'Bb', label: T('Mes outils', 'My own tools'), text: T('J’aime aussi fabriquer mes propres outils, et entreprendre.', 'I also enjoy building my own tools, and entrepreneurship.') },
  },
  caractere: {
    title: T('Un peu réservé, au début', 'A little reserved at first'),
    text: T(
      'Dans une première conversation, il m’arrive de l’être. Dès que je me sens à l’aise, je m’ouvre beaucoup plus. On me découvre alors sympa, curieux et persévérant. Pour briser la glace, lancez le dé.',
      'In a first conversation, I can be. Once I feel at ease, I open up a lot more, and people find me friendly, curious and persevering. To break the ice, roll the die.'
    ),
    questions: [
      T('Quel passage de la Fantaisie-Impromptu vous a donné le plus de mal ?', 'Which part of the Fantaisie-Impromptu gave you the most trouble?'),
      T('Quelle route referiez-vous à moto dès demain ?', 'Which road would you ride again tomorrow?'),
      T('Vaud ou Valais, s’il fallait choisir ?', 'Vaud or Valais, if you had to choose?'),
      T('Pour quel produit feriez-vous un détour ?', 'Which ingredient is worth a detour?'),
      T('Quel jeu sortez-vous quand personne ne se connaît ?', 'Which game do you bring out when nobody knows each other?'),
      T('Qu’est-ce que votre père vous a transmis de son métier ?', 'What did your father pass on to you from his job?'),
    ],
  },
  ailleurs: {
    text: T(
      'J’ai aussi essayé la vidéo et le drone, puis je suis passé à autre chose.',
      'I also tried video and drone flying, then moved on to other things.'
    ),
  },
};
