/* Human-written readings, quoted unchanged. Glossaries, notes and questions were written for this app. */
(() => {
  const BY = ['CC BY 3.0', 'https://creativecommons.org/licenses/by/3.0/'];
  const NC = ['CC BY-NC 3.0', 'https://creativecommons.org/licenses/by-nc/3.0/'];
  const story = id => `https://global-asp.github.io/storybooks-spanish/stories/es/${id}/`;
  const OLD = {
    by: 'Erwin W. Roessler and Alfred Remy', source: 'A First Spanish Reader (Project Gutenberg eBook 15353)',
    url: 'https://www.gutenberg.org/ebooks/15353', lic: ['Public domain in the USA', 'https://www.gutenberg.org/ebooks/15353']
  };
  window.READINGS = {
    animales: {
      title: 'Mira a los animales', level: 1, en: 'Look at the animals',
      by: 'Jenny Katz. Spanish translation: Karina Vásquez', source: 'Storybooks Spanish / African Storybook', url: story('0002'), lic: NC,
      pre: [['Mira', 'Look'], ['los animales', 'the animals'], ['dice', 'he, she or it says'], ['la vaca', 'the cow'], ['la cabra', 'the goat'], ['el caballo', 'the horse'], ['el cerdo', 'the pig'], ['la gallina', 'the hen'], ['el perro', 'the dog'], ['el granjero', 'the farmer']],
      text: ['Mira a los animales.', 'La vaca dice, “Muu.”', 'La cabra dice, “Be, be.”', 'El caballo dice, “Hin.”', 'El cerdo dice, “Oink-oink.”', 'La gallina dice, “Cló-cló.”', 'El perro dice, “Guau.”', 'El granjero dice, “¡Chsss!”'],
      gloss: { mira: 'look (at)', a: 'at, to', los: 'the (plural)', animales: 'animals', la: 'the (feminine)', el: 'the (masculine)', vaca: 'cow', dice: 'says', cabra: 'goat', caballo: 'horse', cerdo: 'pig', gallina: 'hen', perro: 'dog', granjero: 'farmer', muu: 'moo', be: 'baa', hin: 'neigh', 'oink-oink': 'oink oink', 'cló-cló': 'cluck cluck', guau: 'woof', chsss: 'shh!' },
      qs: [{ q: 'Who says “Guau”?', o: [['The dog', '*El perro* is the dog.'], ['The horse', 'The horse, *el caballo*, says “Hin”.'], ['The farmer', 'The farmer says “¡Chsss!”']] }, { q: 'What does the farmer want?', o: [['Quiet', '“¡Chsss!” is Spanish for “shh!”'], ['Food', 'Food isn’t mentioned.'], ['More animals', 'He is trying to quieten the ones he has.']] }]
    },
    leer: {
      title: '¡Me gusta leer!', level: 1, en: 'I like to read',
      by: 'Letta Machoga. Spanish translation: Espen Stranger-Johannessen', source: 'Storybooks Spanish / African Storybook', url: story('0087'), lic: BY,
      text: ['Me gusta leer.', '¿Para quién puedo leer?', 'Mi hermana está durmiendo.', '¿Para quién puedo leer?', 'Mi madre y mi abuela están ocupadas.', '¿Para quién puedo leer?', 'Mi padre y mi abuelo están ocupados.', '¿Para quién puedo leer? ¡Puedo leer para mí mismo!'],
      gloss: { me: 'me, to me', gusta: 'is pleasing: me gusta = I like', leer: 'to read', para: 'for', quién: 'who', puedo: 'I can', mi: 'my', hermana: 'sister', está: 'is (for states)', durmiendo: 'sleeping', madre: 'mother', y: 'and', abuela: 'grandmother', están: 'are (for states)', ocupadas: 'busy (feminine plural)', padre: 'father', abuelo: 'grandfather', ocupados: 'busy (masculine plural)', mí: 'me (after a preposition)', mismo: 'self: mí mismo = myself' },
      qs: [{ q: 'Why can’t the child read to the sister?', o: [['She is asleep', '*Está durmiendo* means “is sleeping”.'], ['She is busy', 'The parents and grandparents are busy.'], ['She doesn’t like books', 'The story doesn’t say that.']] }, { q: 'Why does it say *ocupadas* for the mother and grandmother?', o: [['Both are women', 'Feminine plural ends in -as.'], ['There are two of them', 'That explains the -s, but not the -a.'], ['It’s a different word', 'It’s the same adjective as *ocupados*.']] }]
    },
    discipulo: {
      title: 'El discípulo', level: 2, en: 'The pupil (excerpt)', ...OLD,
      note: 'This text is over a century old. Today people say *alumno* or *estudiante* rather than *discípulo* for a school pupil.',
      text: ['En nuestra escuela hay muchos discípulos.', 'Carlos, Enrique y Pablo son discípulos.', 'Ana, María y Elvira son discípulas.', 'Juan es diligente.', 'Carlos no es muy diligente.', 'Algunas veces está muy perezoso.', 'Elvira es más diligente que Juan.'],
      gloss: { en: 'in', nuestra: 'our', escuela: 'school', hay: 'there is, there are', muchos: 'many', discípulos: 'pupils (old-fashioned)', discípulas: 'female pupils (old-fashioned)', carlos: 'Carlos (name)', enrique: 'Enrique (name)', pablo: 'Pablo (name)', ana: 'Ana (name)', maría: 'María (name)', elvira: 'Elvira (name)', juan: 'Juan (name)', y: 'and', son: 'are', es: 'is', diligente: 'hard-working', no: 'not', muy: 'very', algunas: 'some', veces: 'times: algunas veces = sometimes', está: 'is (at the moment)', perezoso: 'lazy', más: 'more', que: 'than' },
      qs: [{ q: 'Who works harder, Elvira or Juan?', o: [['Elvira', '*Más diligente que Juan* = more hard-working than Juan.'], ['Juan', 'He is *diligente*, but Elvira is *más diligente*.'], ['They’re equal', '*Más… que* compares two unequal things.']] }, { q: 'What do we learn about Carlos?', o: [['He is sometimes lazy', '*Algunas veces está muy perezoso.*'], ['He is always lazy', '*Algunas veces* means “sometimes”.'], ['He is very hard-working', 'The text says *no es muy diligente*.']] }]
    },
    cocinando: {
      title: 'Cocinando', level: 1, en: 'Cooking',
      by: 'Clare Verbeek, Thembani Dladla and Zanele Buthelezi. Spanish translation: Karina Vásquez', source: 'Storybooks Spanish / African Storybook', url: story('0067'), lic: NC,
      note: 'Some food words vary by region. This translation uses Latin American ones: in Spain, *papas* are usually *patatas*, and *frijoles* are *judías* or *alubias*.',
      text: ['Pelo las papas.', 'Corto el repollo.', 'Rallo las zanahorias.', 'Lavo los frijoles.', 'Corto la calabaza.', 'Pico la espinaca.', 'Mi mamá trocea las cebollas.', 'Las cebollas me hacen llorar cuando las cortan.'],
      gloss: { pelo: 'I peel', las: 'the (feminine plural); also “them”', papas: 'potatoes (Latin America)', corto: 'I cut', el: 'the (masculine)', repollo: 'cabbage', rallo: 'I grate', zanahorias: 'carrots', lavo: 'I wash', los: 'the (masculine plural)', frijoles: 'beans (Latin America)', la: 'the (feminine)', calabaza: 'pumpkin', pico: 'I chop finely', espinaca: 'spinach', mi: 'my', mamá: 'mum', trocea: 'chops into pieces', cebollas: 'onions', me: 'me', hacen: 'make', llorar: 'to cry', cuando: 'when', cortan: 'they cut' },
      qs: [{ q: 'What does *lavo* mean?', o: [['I wash', 'The -o ending means “I”.'], ['He washes', 'That would be *lava*.'], ['They wash', 'That would be *lavan*.']] }, { q: 'What makes the narrator cry?', o: [['The onions', '*Las cebollas me hacen llorar.*'], ['The carrots', 'Those are grated: *rallo las zanahorias*.'], ['Their mum', 'She only chops the onions.']] }]
    },
    clase: {
      title: 'La sala de clase', level: 2, en: 'The classroom (excerpt)', ...OLD,
      note: 'Today a classroom is usually *el aula* or *la clase*.',
      text: ['La escuela es grande y bonita y tiene muchas salas de clase.', 'La sala de clase es grande y clara y tiene cuatro paredes.', 'Las paredes son blancas o amarillas o verdes.', 'El techo está arriba de nosotros.', 'El techo es siempre blanco.', 'El suelo está debajo de nosotros.', 'El suelo es de madera.'],
      gloss: { la: 'the (feminine)', escuela: 'school', es: 'is', grande: 'big', y: 'and', bonita: 'pretty', tiene: 'has', muchas: 'many', salas: 'rooms', sala: 'room', de: 'of', clase: 'class', clara: 'bright, light', cuatro: 'four', paredes: 'walls', las: 'the (feminine plural)', son: 'are', blancas: 'white', o: 'or', amarillas: 'yellow', verdes: 'green', el: 'the (masculine)', techo: 'ceiling', está: 'is (location)', arriba: 'above', nosotros: 'us, we', siempre: 'always', blanco: 'white', suelo: 'floor', debajo: 'under, below', madera: 'wood' },
      qs: [{ q: 'What colour is the ceiling?', o: [['Always white', '*El techo es siempre blanco.*'], ['Yellow or green', 'Those are possible wall colours.'], ['The text doesn’t say', 'Look at the fifth sentence.']] }, { q: 'Why *blancas* for the walls but *blanco* for the ceiling?', o: [['*Paredes* is feminine plural; *techo* is masculine singular', 'Adjectives agree in gender and number.'], ['They’re different colours', 'Both mean white.'], ['Walls are more important', 'It’s only grammar.']] }]
    },
    escuela: {
      title: 'La escuela', level: 2, en: 'School (excerpt)', ...OLD,
      note: 'Today people say *aprendo aritmética*, without *la*, and *alumno* rather than *discípulo*.',
      text: ['Voy a la escuela.', 'Voy a la escuela el lunes, el martes, el miércoles, el jueves y el viernes.', 'El sábado y el domingo no voy a la escuela.', 'El sábado y el domingo estoy en casa.', 'Soy un discípulo y estoy en la escuela.', 'El discípulo aprende.', 'Aprendo la aritmética, a leer y a escribir.'],
      gloss: { voy: 'I go', a: 'to', la: 'the (feminine)', escuela: 'school', el: 'the; with a day: on', lunes: 'Monday', martes: 'Tuesday', miércoles: 'Wednesday', jueves: 'Thursday', y: 'and', viernes: 'Friday', sábado: 'Saturday', domingo: 'Sunday', no: 'not', estoy: 'I am (location, states)', en: 'in, at', casa: 'home, house', soy: 'I am (identity)', un: 'a', discípulo: 'pupil (old-fashioned)', aprende: 'learns', aprendo: 'I learn', aritmética: 'arithmetic', leer: 'to read', escribir: 'to write' },
      qs: [{ q: 'Where is the writer on Sunday?', o: [['At home', '*El domingo estoy en casa.*'], ['At school', 'School is Monday to Friday.'], ['The text doesn’t say', 'Look at the fourth sentence.']] }, { q: 'How do you say “on Monday”?', o: [['el lunes', 'Spanish uses *el* with days, not *en*.'], ['en lunes', 'This copies English.'], ['a lunes', '*A* means “to” here, not “on”.']] }]
    },
    haciendo: {
      title: '¿Qué estás haciendo?', level: 1, en: 'What are you doing?',
      by: 'Nina Orange. Spanish translation: dohliam', source: 'Storybooks Spanish / African Storybook', url: story('0008'), lic: BY,
      note: 'You’re not expected to know this form yet. Notice the pattern: *estoy* or *está* plus a word ending in -ando or -iendo means “doing something right now”.',
      text: ['Estoy cantando.', 'Está despidiéndose.', 'Estoy aplaudiendo.', 'Está estirándose.', 'Está llamando.', 'Estoy respondiendo.', 'Está escuchando.', '¿Qué estás haciendo?'],
      gloss: { estoy: 'I am (right now)', está: 'he or she is (right now)', estás: 'you are (right now)', cantando: 'singing', despidiéndose: 'saying goodbye', aplaudiendo: 'clapping', estirándose: 'stretching', llamando: 'calling', respondiendo: 'answering', escuchando: 'listening', qué: 'what', haciendo: 'doing' },
      qs: [{ q: '*Estoy cantando* means:', o: [['I am singing', '*Estoy* is “I am”, and -ando is “-ing”.'], ['She is singing', 'That would be *está cantando*.'], ['I am listening', 'That would be *estoy escuchando*.']] }, { q: 'Which ending works like English -ing?', o: [['-ando / -iendo', 'As in *cantando* and *haciendo*.'], ['-oy', 'This is part of *estoy*.'], ['-ás', 'This is part of *estás*.']] }]
    }
  };
})();
