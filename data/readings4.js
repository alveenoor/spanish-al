/* Readings added with units 4 to 12. Texts are quoted unchanged; glossaries, notes and questions were written for this app.
   Small words come from GLOSS in readings2.js, so load that file first. */
(() => {
  const BY = v => [`CC BY ${v}`, `https://creativecommons.org/licenses/by/${v}/`];
  const NC = ['CC BY-NC 3.0', 'https://creativecommons.org/licenses/by-nc/3.0/'];
  const story = (id, by, lic) => ({ by, lic, source: 'Storybooks Spanish / African Storybook', url: `https://global-asp.github.io/storybooks-spanish/stories/es/${id}/` });
  const add = (id, r) => { READINGS[id] = { ...r, gloss: { ...GLOSS, ...r.gloss } }; };

  add('gato', { title: '¿Dónde está mi gato?', level: 1, en: 'Where is my cat?', ...story('0009', 'Clare Verbeek, Thembani Dladla and Zanele Buthelezi. Spanish translation: Karina Vásquez', NC),
    note: '*¿Estará…?* means “Could it be…?” You only need to recognise it. *Bote de basura* is Latin American: in Spain, people say *cubo de basura*.',
    text: ['¿Dónde está mi gato?', '¿Estará debajo de la cama?', '¿Estará encima del armario?', '¿Estará detrás del sofá?', '¿Estará al lado del bote de basura?', '¿Estará dentro de la cesta?', '¿Estará afuera de la casa?', '¡Aquí está!'],
    gloss: { dónde: 'where', está: 'is', gato: 'cat', estará: 'could it be, will it be', debajo: 'under', cama: 'bed', encima: 'on top', armario: 'wardrobe, cupboard', detrás: 'behind', sofá: 'sofa', lado: 'side: al lado de = next to', bote: 'bin, tin', basura: 'rubbish: bote de basura = rubbish bin', dentro: 'inside', cesta: 'basket', afuera: 'outside', casa: 'house', aquí: 'here' },
    qs: [{ q: 'Which of these places does the story ask about?', o: [['Behind the sofa', '*¿Estará detrás del sofá?*'], ['Behind the door', 'The door isn’t mentioned.'], ['Under the table', 'It says *debajo de la cama*, under the bed.']] }, { q: 'What does *dentro de la cesta* mean?', o: [['Inside the basket', '*Dentro de* is “inside”.'], ['On top of the basket', 'That would be *encima de*.'], ['Next to the basket', 'That would be *al lado de*.']] }] });

  add('clima', { title: 'El libro del clima', level: 1, en: 'The weather book', ...story('0231', 'Clare Verbeek, Thembani Dladla and Zanele Buthelezi. Spanish translation: Espen Stranger-Johannessen', NC),
    note: '*Hay viento* and *hace viento* both mean “it’s windy”. For a hot day, say *hace calor* or *hace sol*.',
    text: ['Está seco.', 'El sol es caliente.', 'Hay viento.', 'Está nublado.', 'Hace frío.', 'Está lloviendo.', 'Hay truenos.', 'Veo un arco iris.'],
    gloss: { libro: 'book', clima: 'climate, weather', está: 'is', seco: 'dry', sol: 'sun', caliente: 'hot', hay: 'there is, there are', viento: 'wind', nublado: 'cloudy', hace: 'makes: hace frío = it’s cold', frío: 'cold', lloviendo: 'raining', truenos: 'thunder', veo: 'I see', arco: 'arch: arco iris = rainbow', iris: 'arco iris = rainbow' },
    qs: [{ q: 'What does the narrator see at the end?', o: [['A rainbow', '*Veo un arco iris.*'], ['The sun', 'The sun comes near the start.'], ['Snow', 'There’s no snow in the text.']] }, { q: 'How does Spanish say “it’s cold” about the weather?', o: [['Hace frío', 'Weather often takes *hace*.'], ['Es frío', '*Ser* isn’t used for this.'], ['Tiene frío', 'That means a person feels cold.']] }] });

  add('alto', { title: 'Un hombre muy alto', level: 2, en: 'A very tall man', ...story('0001', 'Cornelius Gulere. Spanish translation: Karina Vásquez', BY('3.0')),
    note: 'Look at the two pasts: *era* describes how things were, and *hizo*, *compró*, *comió* and *vivió* say what happened.',
    text: ['Su azadón era demasiado corto.', 'Su puerta era demasiado baja.', 'Su cama era demasiado corta.', 'Su bicicleta era demasiado baja.', '¡Este hombre era demasiado alto!', 'Hizo un palo muy largo para el azadón.', 'Hizo marcos muy altos para las puertas.', 'Hizo una cama muy larga.', 'Se compró una bicicleta muy alta.', 'Se sentó en una silla muy alta y comió con un tenedor muy largo.', 'Se fue de su casa para vivir en un bosque grande y vivió por muchos años.'],
    gloss: { hombre: 'man', alto: 'tall', altos: 'tall', alta: 'tall', su: 'his', azadón: 'hoe (a garden tool)', era: 'was', demasiado: 'too', corto: 'short', corta: 'short', puerta: 'door', puertas: 'doors', baja: 'low', cama: 'bed', bicicleta: 'bicycle', este: 'this', hizo: 'he made', palo: 'stick, handle', largo: 'long', larga: 'long', para: 'for; in order to', marcos: 'frames', se: 'himself', compró: 'he bought: se compró = he bought himself', sentó: 'se sentó = he sat down', silla: 'chair', comió: 'he ate', tenedor: 'fork', fue: 'went: se fue = he left', casa: 'house', vivir: 'to live', bosque: 'forest', grande: 'big', vivió: 'he lived', por: 'for', años: 'years' },
    qs: [{ q: 'What was wrong with his bed?', o: [['It was too short', '*Su cama era demasiado corta.*'], ['It was too low', 'That was the door and the bicycle.'], ['It was too old', 'Age isn’t mentioned.']] }, { q: 'Where did he live in the end?', o: [['In a big forest', '*Se fue de su casa para vivir en un bosque grande.*'], ['In a bigger house', 'He left his house.'], ['In a village', 'The text says *bosque*, a forest.']] }] });
})();
