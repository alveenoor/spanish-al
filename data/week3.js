/* Week 3. The markup is explained at the top of week1.js. */
(() => {
const LT = n => [`Language Transfer: Complete Spanish, tracks ${n}`, 'https://www.languagetransfer.org/complete-spanish'];
const DS = t => [`Dreaming Spanish: ${t}`, 'https://www.dreaming.com/spanish'];
COURSE.weeks.push({ n: 3, title: 'What you do', can: 'Talk about your work, studies, and everyday activities with regular verbs.' });
COURSE.lessons.push(
{
  id: 'w3d1', week: 3, day: 1, title: 'Verbs ending in -ar', can: 'Say what you and other people do',
  teach: [
    { h: 'How Spanish verbs work', p: 'The dictionary form ends in -ar, -er or -ir. Remove that ending and add one that shows who does it. *Hablar* (to speak) is the model for the largest group.', table: [['Person', 'Ending', 'Hablar'], ['yo', '-o', '*hablo*'], ['tú', '-as', '*hablas*'], ['él, ella, usted', '-a', '*habla*'], ['nosotros', '-amos', '*hablamos*'], ['[[vosotros||ustedes]]', '[[-áis||-an]]', '[[*habláis*||*hablan*]]'], ['ellos, ellas[[, ustedes||]]', '-an', '*hablan*']] },
    { h: 'Nine useful -ar verbs', table: [['Verb', 'Meaning'], ['*trabajar*', 'to work'], ['*estudiar*', 'to study'], ['*escuchar*', 'to listen (to)'], ['*comprar*', 'to buy'], ['*cocinar*', 'to cook'], ['*mirar*', 'to look at, to watch'], ['*llegar*', 'to arrive'], ['*caminar*', 'to walk'], ['*viajar*', 'to travel']] },
    { h: 'One form, three English meanings', p: '*Trabajo* can be “I work”, “I’m working”, or “I do work”. For a question, just change your voice: *¿Trabajas hoy?*', ex: [['Escucho música.', 'I listen to music.'], ['¿Estudias español?', 'Do you study Spanish?'], ['Marta no cocina.', 'Marta doesn’t cook.']], tip: '*Escuchar* already means “listen to”, so don’t add a word for “to” before things.' }
  ],
  cards: [['Trabajo en un banco.', 'I work in a bank.'], ['¿Estudias español?', 'Do you study Spanish?'], ['Escucho música.', 'I listen to music.'], ['Marta cocina muy bien.', 'Marta cooks very well.'], ['Compramos pan.', 'We buy bread.'], ['Mis padres viajan mucho.', 'My parents travel a lot.'], ['¿Qué miras?', 'What are you looking at?'], ['Camino por el parque.', 'I walk in the park.'], ['El tren llega hoy.', 'The train arrives today.'], ['No trabajo los domingos.', 'I don’t work on Sundays.']],
  drills: [
    { t: 'mc', q: 'Yo ___ español.', o: [['estudio', 'Right: -o is always “I” in these verbs.'], ['estudia', 'This is for *él*, *ella* or *usted*.'], ['estudias', 'This is for *tú*.'], ['estudiar', 'This is the dictionary form.']] },
    { t: 'type', q: 'Complete: Nosotros ___ en una oficina. (trabajar)', a: ['trabajamos'], why: 'The *nosotros* ending is -amos.' },
    { t: 'mc', q: '“Do you work today?”', o: [['¿Trabajas hoy?', 'Right: no word for “do”.'], ['¿Haces trabajar hoy?', 'This copies English “do”.'], ['¿Trabajar hoy?', 'The verb needs a person ending.'], ['¿Trabaja tú hoy?', '*Tú* takes *trabajas*.']] },
    { t: 'mc', q: 'Who does *cocinan* refer to?', o: [['they', 'Right: -an is they (or *ustedes*).'], ['we', 'That is *cocinamos*.'], ['she', 'That is *cocina*.'], ['I', 'That is *cocino*.']] },
    { t: 'type', q: 'Complete: ¿Tú ___ música? (escuchar)', a: ['escuchas'], why: 'The *tú* ending is -as.' },
    { t: 'listen', say: 'Viajamos en agosto', q: 'Who is travelling?', o: [['We are', 'Right: -amos.'], ['They are', 'That is *viajan*.'], ['You are', 'That is *viajas*.'], ['I am', 'That is *viajo*.']] },
    { t: 'order', q: 'My parents travel a lot.', a: 'Mis padres viajan mucho', why: '*Mucho* follows the verb.' },
    { t: 'mc', q: '“I listen to music.”', o: [['Escucho música.', 'Right: *escuchar* includes “to”.'], ['Escucho a música.', 'No *a* before a thing.'], ['Escucho para música.', '*Para* means “for”.'], ['Escucha música.', 'This is “he or she listens”.']] }
  ],
  dialogue: { title: 'What are you studying?', lines: [['A', '¿Estudias o trabajas?', 'Do you study or work?'], ['B', 'Trabajo en un banco y estudio español.', 'I work in a bank and I study Spanish.'], ['A', '¿Los fines de semana también trabajas?', 'Do you work at weekends too?'], ['B', 'No, los sábados cocino y escucho música.', 'No, on Saturdays I cook and listen to music.'], ['A', '¿Cocinas bien?', 'Do you cook well?'], ['B', 'No, mi hermana cocina muy bien. ¡Yo no!', 'No, my sister cooks very well. I don’t!']] },
  link: LT('15-16'), reading: 'hermanito',
  practice: { t: 'speak', title: 'Conjugate aloud', intro: 'Repeat the lines. Then run through *trabajar*, *cocinar* and *viajar* for every person without looking.', lines: ['hablo, hablas, habla', '[[hablamos, habláis, hablan||hablamos, hablan]]', 'Trabajo en una oficina.', '¿Estudias español?', 'Mis padres viajan mucho.'], check: ['I stressed *hablo* and *hablan* on the first syllable', 'I ran three verbs without looking', 'I dropped the pronoun when it wasn’t needed'] }
},
{
  id: 'w3d2', week: 3, day: 2, title: 'Verbs ending in -er and -ir', can: 'Talk about eating, reading, writing, and where you live',
  teach: [
    { h: 'Two groups, nearly the same', p: 'The endings differ only for [[*nosotros* and *vosotros*||*nosotros*]].', table: [['Person', 'Comer (to eat)', 'Vivir (to live)'], ['yo', '*como*', '*vivo*'], ['tú', '*comes*', '*vives*'], ['él, ella, usted', '*come*', '*vive*'], ['nosotros', '*comemos*', '*vivimos*'], ['[[vosotros||ustedes]]', '[[*coméis*||*comen*]]', '[[*vivís*||*viven*]]'], ['ellos, ellas[[, ustedes||]]', '*comen*', '*viven*']] },
    { h: 'Useful verbs', table: [['-er', '-ir'], ['*beber* (to drink)', '*escribir* (to write)'], ['*leer* (to read)', '*abrir* (to open)'], ['*aprender* (to learn)', '*recibir* (to receive)'], ['*vender* (to sell)', '*subir* (to go up)']] },
    { h: 'Where you live', p: 'Use *vivir en*.', ex: [['Vivo en Daca.', 'I live in Dhaka.'], ['¿Dónde vives?', 'Where do you live?'], ['Vivimos en un piso pequeño.', 'We live in a small flat.']], tip: 'A flat is *un piso* in Spain, and *un apartamento* or *un departamento* in much of Latin America.' }
  ],
  cards: [['¿Dónde vives?', 'Where do you live?'], ['Vivo en Daca.', 'I live in Dhaka.'], ['Aprendo español.', 'I’m learning Spanish.'], ['Leo un libro.', 'I’m reading a book.'], ['¿Qué comes?', 'What are you eating?'], ['Bebemos agua.', 'We drink water.'], ['Ana escribe un mensaje.', 'Ana is writing a message.'], ['La tienda abre los lunes.', 'The shop opens on Mondays.'], ['Venden fruta.', 'They sell fruit.'], ['Vivimos en una casa pequeña.', 'We live in a small house.']],
  drills: [
    { t: 'mc', q: 'Nosotros ___ en Madrid. (vivir)', o: [['vivimos', 'Right: -ir verbs take -imos.'], ['vivemos', '-emos is for -er verbs.'], ['vivamos', 'That isn’t the present form for this sentence.'], ['viven', 'This is for they.']] },
    { t: 'type', q: 'Complete: Yo ___ un libro. (leer)', a: ['leo'], why: 'Remove -er, add -o: *leo*.' },
    { t: 'mc', q: 'Tú ___ mucha agua.', o: [['bebes', 'Right: *tú* takes -es.'], ['bebas', '-as is for -ar verbs.'], ['bebe', 'This is for *ella* or *usted*.'], ['bebo', 'This is for *yo*.']] },
    { t: 'type', q: 'Write in Spanish: Where do you live? (informal)', a: ['¿Dónde vives?', '¿Tú dónde vives?'], why: 'There’s no word for “do”.' },
    { t: 'listen', say: 'Comemos pescado los viernes', q: 'Who is eating?', o: [['We are', 'Right: -emos.'], ['They are', 'That is *comen*.'], ['You are', 'That is *comes*.'], ['He is', 'That is *come*.']] },
    { t: 'mc', q: 'Which verb form is wrong?', o: [['ellos escriban un mensaje', 'It should be *escriben*: -ir verbs take -en.'], ['ellos comen pan', 'This is correct.'], ['ella abre la puerta', 'This is correct.'], ['yo aprendo español', 'This is correct.']] },
    { t: 'order', q: 'Ana is writing a message.', a: 'Ana escribe un mensaje', why: 'The simple present also covers “is writing”.' },
    { t: 'dict', say: 'Aprendo español', q: 'Listen and write what you hear.', why: 'Languages take no capital letter.' }
  ],
  dialogue: { title: 'New neighbours', lines: [['A', 'Hola, ¿vives aquí?', 'Hi, do you live here?'], ['B', 'Sí, vivo en el número ocho. ¿Y tú?', 'Yes, I live at number eight. And you?'], ['A', 'Vivimos en el número diez.', 'We live at number ten.'], ['B', '¿Qué lees?', 'What are you reading?'], ['A', 'Leo un libro en español. Aprendo un poco los domingos.', 'I’m reading a book in Spanish. I learn a little on Sundays.'], ['B', '¡Muy bien! Yo escribo en inglés, pero leo poco.', 'Very good! I write in English, but I don’t read much.']] },
  link: DS('a Superbeginner video about food or home'), reading: 'recreos',
  practice: { t: 'write', title: 'My ordinary life', intro: 'Write six sentences about yourself, using a different verb each time: *vivir*, *trabajar* or *estudiar*, *comer*, *beber*, *leer*, *aprender*.', model: 'Vivo en Daca. Estudio en la universidad. Como arroz y pescado. Bebo mucho té. Leo libros en inglés. Aprendo español.', check: ['Every *yo* verb ends in -o', 'I used six different verbs', 'I left out *yo* where I could'] }
},
{
  id: 'w3d3', week: 3, day: 3, title: 'Asking, agreeing, and disagreeing', can: 'React to what others say with también and tampoco',
  teach: [
    { h: 'Me too, me neither', p: 'Agree with a positive sentence using *también*, and with a negative one using *tampoco*.', table: [['They say', 'Same for you', 'Different for you'], ['*Trabajo hoy.*', '*Yo también.*', '*Yo no.*'], ['*No trabajo hoy.*', '*Yo tampoco.*', '*Yo sí.*']] },
    { h: 'Inside a sentence', p: 'Both usually go before the verb. Don’t add *no* when *tampoco* comes first.', ex: [['Ana también vive aquí.', 'Ana lives here too.'], ['Carlos tampoco come carne.', 'Carlos doesn’t eat meat either.']] },
    { h: 'Question words', table: [['Word', 'Meaning', 'Example'], ['*qué*', 'what', '*¿Qué estudias?*'], ['*quién*', 'who', '*¿Quién cocina?*'], ['*dónde*', 'where', '*¿Dónde trabajas?*'], ['*cuándo*', 'when', '*¿Cuándo llegas?*'], ['*cómo*', 'how', '*¿Cómo te llamas?*'], ['*por qué*', 'why', '*¿Por qué aprendes español?*']], tip: 'After a question word, the verb comes next: *¿Dónde trabaja Ana?*, not *¿Dónde Ana trabaja?*' }
  ],
  cards: [['Yo también.', 'Me too.'], ['Yo tampoco.', 'Me neither.'], ['¿Qué estudias?', 'What do you study?'], ['¿Dónde trabaja Ana?', 'Where does Ana work?'], ['¿Por qué aprendes español?', 'Why are you learning Spanish?'], ['¿Quién cocina en tu casa?', 'Who cooks in your house?'], ['¿Cuándo llegan tus amigos?', 'When do your friends arrive?'], ['Ana también vive aquí.', 'Ana lives here too.'], ['Carlos tampoco come carne.', 'Carlos doesn’t eat meat either.'], ['Yo sí, pero ella no.', 'I do, but she doesn’t.']],
  drills: [
    { t: 'mc', q: '—No como carne. —Yo ___. (Same for you)', o: [['tampoco', 'Right: agreeing with a negative.'], ['también', 'This agrees with a positive sentence.'], ['no también', 'Spanish uses the single word *tampoco*.'], ['sí', 'This means you do eat it.']] },
    { t: 'mc', q: '—Vivo en Daca. —Yo ___. (Same for you)', o: [['también', 'Right: agreeing with a positive.'], ['tampoco', 'This is for agreeing with a negative.'], ['sí también', 'Just *yo también*.'], ['no', 'This means you don’t.']] },
    { t: 'mc', q: 'Which question is correct?', o: [['¿Dónde trabaja Ana?', 'Right: the verb follows the question word.'], ['¿Dónde Ana trabaja?', 'The verb must come before *Ana*.'], ['¿Dónde hace Ana trabajar?', 'Don’t translate “does”.'], ['¿Donde trabaja Ana?', 'Question words need their accent.']] },
    { t: 'type', q: 'Write in Spanish: Me neither.', a: ['Yo tampoco', 'Tampoco yo'], why: '*Tampoco* is the negative partner of *también*.' },
    { t: 'mc', q: '—¿___ aprendes español? —Porque tengo amigos en México.', o: [['Por qué', 'Right: the answer gives a reason.'], ['Porque', 'One word means “because”.'], ['Cuándo', 'The answer isn’t a time.'], ['Quién', 'The answer isn’t about who.']] },
    { t: 'listen', say: '¿Cuándo llegan tus amigos?', q: 'What does the speaker want to know?', o: [['When your friends arrive', 'Right: *cuándo* is “when”.'], ['Where your friends live', 'That would be *¿dónde viven?*'], ['Who your friends are', 'That would use *quiénes son*.'], ['How your friends travel', 'That would use *cómo*.']] },
    { t: 'order', q: 'Who cooks in your house?', a: '¿Quién cocina en tu casa?', why: '*Quién* takes the he or she form.' },
    { t: 'type', q: 'Complete: Carlos ___ come carne. (doesn’t … either)', a: ['tampoco'], why: 'With *tampoco* before the verb, you don’t need *no*.' }
  ],
  dialogue: { title: 'Things in common', lines: [['A', '¿Dónde vives, Ana?', 'Where do you live, Ana?'], ['B', 'Vivo en el centro.', 'I live in the centre.'], ['A', '¡Yo también! ¿Trabajas en el centro?', 'Me too! Do you work in the centre?'], ['B', 'No, no trabajo en el centro.', 'No, I don’t work in the centre.'], ['A', 'Yo tampoco. ¿Por qué aprendes inglés?', 'Me neither. Why are you learning English?'], ['B', 'Porque viajo mucho.', 'Because I travel a lot.']] },
  link: LT('17-18'), reading: 'entra',
  practice: { t: 'role', title: 'Role-play: agree or disagree', intro: 'React to each statement honestly, using *yo también*, *yo tampoco*, *yo sí* or *yo no*. Then add a sentence.', turns: [['Vivo en una ciudad grande.', 'Yo también. Vivo en Daca.'], ['No como carne.', 'Yo sí. Como carne los viernes.'], ['No trabajo los domingos.', 'Yo tampoco. Los domingos leo.'], ['Aprendo francés. ¿Y tú? ¿Qué aprendes?', 'Aprendo español.'], ['¿Por qué aprendes español?', 'Porque es un idioma muy bonito.']], check: ['I used *tampoco* only after a negative', 'I added something of my own each time', 'I answered *por qué* with *porque*'] }
},
{
  id: 'w3d4', week: 3, day: 4, title: 'Work and study', can: 'Explain what you do and where',
  teach: [
    { h: 'Three ways to talk about work', table: [['Pattern', 'Example', 'Meaning'], ['ser + job', '*Soy camarero.*', 'I’m a waiter.'], ['trabajar en + place', '*Trabajo en un hospital.*', 'I work in a hospital.'], ['trabajar de / como + job', '*Trabajo de camarera.*', 'I work as a waitress.']] },
    { h: 'Jobs', table: [['Man', 'Woman', 'Meaning'], ['*médico*', '*médica*', 'doctor'], ['*profesor*', '*profesora*', 'teacher'], ['*cocinero*', '*cocinera*', 'cook'], ['*periodista*', '*periodista*', 'journalist'], ['*estudiante*', '*estudiante*', 'student']], tip: 'Jobs ending in -ista or -ante usually stay the same: *el periodista*, *la periodista*.' },
    { h: 'Places and studies', ex: [['Trabajo en una empresa grande.', 'I work for a big company.'], ['Estudio Derecho en la universidad.', 'I study Law at university.'], ['Busco trabajo.', 'I’m looking for work.'], ['Trabajo desde casa.', 'I work from home.']], tip: '*Buscar* already means “look for”, so there’s no extra word: *busco trabajo*.' }
  ],
  cards: [['Trabajo en un hospital.', 'I work in a hospital.'], ['Trabajo de camarero.', 'I work as a waiter.'], ['Es médica.', 'She’s a doctor.'], ['Mi hermano es cocinero.', 'My brother is a cook.'], ['Trabajo en una empresa grande.', 'I work for a big company.'], ['Estudio en la universidad.', 'I study at university.'], ['Busco trabajo.', 'I’m looking for work.'], ['Trabajo desde casa.', 'I work from home.'], ['¿Dónde estudias?', 'Where do you study?'], ['Ana es periodista.', 'Ana is a journalist.']],
  drills: [
    { t: 'mc', q: '“She’s a journalist.”', o: [['Es periodista.', 'Right: no article, and -ista doesn’t change.'], ['Es una periodista.', 'Leave out the article for a plain job title.'], ['Es periodisto.', 'There’s no such form.'], ['Trabaja periodista.', 'You need *de* after *trabaja*.']] },
    { t: 'mc', q: 'Trabajo ___ un hospital.', o: [['en', 'Right: *en* for the place.'], ['a', '*A* shows movement, not location.'], ['de', '*De* introduces the job, as in *de camarero*.'], ['con', 'This means “with”.']] },
    { t: 'type', q: 'Write in Spanish: I’m looking for work.', a: ['Busco trabajo', 'Yo busco trabajo'], why: '*Buscar* includes “for”.' },
    { t: 'mc', q: 'Trabajo ___ camarera.', o: [['de', 'Right: *trabajar de* + job.'], ['en', 'This introduces a place.'], ['una', 'You need *de* or *como*.'], ['desde', 'This means “from”.']] },
    { t: 'type', q: 'What is the feminine of *profesor*?', a: ['profesora'], why: 'Add -a after the consonant.' },
    { t: 'listen', say: 'Mi hermana es médica y trabaja en un hospital', q: 'Who works in the hospital?', o: [['My sister, a doctor', 'Right.'], ['My brother, a doctor', 'That would be *mi hermano es médico*.'], ['My sister, a teacher', 'That would be *profesora*.'], ['I do', 'That would be *trabajo*.']] },
    { t: 'order', q: 'I work for a big company.', a: 'Trabajo en una empresa grande', why: '“For” a company is usually *en*.' },
    { t: 'dict', say: 'Trabajo desde casa', q: 'Listen and write what you hear.', why: 'No article is needed in *desde casa*.' }
  ],
  dialogue: { title: 'At a dinner', lines: [['A', '¿A qué te dedicas, Carlos?', 'What do you do, Carlos?'], ['B', 'Soy cocinero. Trabajo en un hotel.', 'I’m a cook. I work in a hotel.'], ['A', '¿Trabajas los fines de semana?', 'Do you work at weekends?'], ['B', 'Sí, trabajo los sábados y los domingos. ¿Y tú?', 'Yes, I work Saturdays and Sundays. And you?'], ['A', 'Soy periodista, pero ahora busco trabajo.', 'I’m a journalist, but I’m looking for work now.'], ['B', '¿Sí? Mi hermana trabaja en un periódico.', 'Really? My sister works at a newspaper.']] },
  link: DS('a Superbeginner video about jobs'), reading: 'escuela2',
  practice: { t: 'speak', title: 'What do you do?', intro: 'Repeat the lines. Then record 30 seconds about your work or studies: what, where, and on which days.', lines: ['¿A qué te dedicas?', 'Soy estudiante.', 'Estudio en la universidad.', 'Trabajo en una oficina de lunes a viernes.', 'Trabajo desde casa los viernes.'], check: ['I left out *un* or *una* before my job', 'I said where and on which days', 'I spoke for about 30 seconds'] }
},
{
  id: 'w3d5', week: 3, day: 5, title: 'Joining ideas', can: 'Link sentences with y, o, pero and porque',
  teach: [
    { h: 'Four small words', table: [['Word', 'Meaning', 'Example'], ['*y*', 'and', '*Estudio y trabajo.*'], ['*o*', 'or', '*¿Té o café?*'], ['*pero*', 'but', '*Hablo español, pero poco.*'], ['*porque*', 'because', '*Estudio porque tengo un examen.*']], tip: 'Before an i sound, *y* becomes *e*: *español e inglés*. Before an o sound, *o* becomes *u*: *siete u ocho*.' },
    { h: 'Neither, nor', p: 'Join two negatives with *ni*.', ex: [['No hablo francés ni alemán.', 'I don’t speak French or German.']] },
    { h: 'Parts of the day', p: 'Use *por* for “in the” morning, afternoon, or night.', ex: [['Por la mañana trabajo.', 'In the morning I work.'], ['Por la tarde estudio.', 'In the afternoon I study.'], ['Por la noche leo.', 'At night I read.']], tip: 'Latin America often says *en la mañana* as well.' }
  ],
  cards: [['Estudio y trabajo.', 'I study and work.'], ['¿Té o café?', 'Tea or coffee?'], ['Hablo español, pero poco.', 'I speak Spanish, but not much.'], ['Estudio porque tengo un examen.', 'I’m studying because I have an exam.'], ['Hablo español e inglés.', 'I speak Spanish and English.'], ['No hablo francés ni alemán.', 'I don’t speak French or German.'], ['Por la mañana trabajo.', 'In the morning I work.'], ['Por la tarde estudio.', 'In the afternoon I study.'], ['Por la noche leo.', 'At night I read.'], ['Vivo en Daca, pero soy de Sylhet.', 'I live in Dhaka, but I’m from Sylhet.']],
  drills: [
    { t: 'mc', q: 'Hablo español ___ inglés.', o: [['e', 'Right: *y* becomes *e* before an i sound.'], ['y', 'Two i sounds together are avoided.'], ['o', 'This means “or”.'], ['ni', 'This needs a negative verb.']] },
    { t: 'mc', q: 'Trabajo mucho, ___ no tengo dinero.', o: [['pero', 'Right: the second idea is a contrast.'], ['porque', 'This would give a reason.'], ['o', 'This gives an alternative.'], ['ni', 'This joins two negatives.']] },
    { t: 'type', q: 'Complete: No como carne ___ pescado. (or)', a: ['ni'], why: 'After a negative, use *ni*, not *o*.' },
    { t: 'mc', q: '“In the morning I study.”', o: [['Por la mañana estudio.', 'Right.'], ['Por mañana estudio.', 'The article is missing.'], ['Mañana estudio.', 'This means “tomorrow I study”.'], ['La mañana estudio.', 'You need *por* (or *en*).']] },
    { t: 'mc', q: '*Porque* and *¿por qué?*:', o: [['because / why', 'Right: one word answers, two words ask.'], ['why / because', 'It’s the other way round.'], ['both mean why', 'Only *¿por qué?* does.'], ['both mean because', 'Only *porque* does.']] },
    { t: 'order', q: 'I’m studying because I have an exam.', a: 'Estudio porque tengo un examen', why: '*Porque* as one word gives the reason.' },
    { t: 'listen', say: 'Por la tarde trabajo, pero por la noche leo', q: 'When does the speaker read?', o: [['At night', 'Right: *por la noche*.'], ['In the afternoon', 'That’s when they work.'], ['In the morning', 'The morning isn’t mentioned.'], ['Tomorrow', '*Mañana* isn’t mentioned.']] },
    { t: 'type', q: 'Write in Spanish: Tea or coffee?', a: ['¿Té o café?', '¿Un té o un café?'], why: '*Té* (tea) has an accent; *te* without one means “you” or “yourself”.' }
  ],
  dialogue: { title: 'A busy week', lines: [['A', '¿Trabajas por la mañana o por la tarde?', 'Do you work in the morning or in the afternoon?'], ['B', 'Por la mañana. Por la tarde estudio inglés.', 'In the morning. In the afternoon I study English.'], ['A', '¿Y por la noche?', 'And at night?'], ['B', 'Por la noche cocino y leo, pero no miro la televisión.', 'At night I cook and read, but I don’t watch television.'], ['A', '¿Por qué no?', 'Why not?'], ['B', 'Porque no tengo televisión.', 'Because I don’t have a television.']] },
  link: LT('19-20'), reading: 'fuego',
  practice: { t: 'write', title: 'A longer message', intro: 'Write 5-6 sentences about a normal weekday. Use each of these at least once: *y*, *pero*, *porque*, *por la mañana*, *por la noche*.', model: 'Por la mañana trabajo en una oficina. Por la tarde estudio español porque tengo un examen. Hablo un poco, pero no escribo bien. Por la noche cocino y leo.', check: ['I used all five words or phrases', '*Porque* is one word in my sentences', 'Each verb ending matches the person'] }
},
{
  id: 'w3d6', week: 3, day: 6, title: 'Your profile', can: 'Write and read a short personal profile',
  teach: [
    { h: 'Everything so far in one text', p: 'A profile combines *ser*, *tener*, and regular verbs:', ex: [['Me llamo Lucía y soy de Lima.', 'My name is Lucía and I’m from Lima.'], ['Tengo treinta y un años.', 'I’m thirty-one.'], ['Soy profesora y trabajo en una escuela.', 'I’m a teacher and I work in a school.'], ['Hablo español y aprendo inglés.', 'I speak Spanish and I’m learning English.'], ['Busco amigos para practicar.', 'I’m looking for friends to practise with.']] },
    { h: 'Talking about someone else', p: 'Change the verb endings and the possessives.', table: [['I', 'He or she'], ['*Me llamo Lucía.*', '*Se llama Lucía.*'], ['*Soy de Lima.*', '*Es de Lima.*'], ['*Tengo un hermano.*', '*Tiene un hermano.*'], ['*Vivo con mis padres.*', '*Vive con sus padres.*'], ['*Aprendo inglés.*', '*Aprende inglés.*']] },
    { h: 'With me, with you', p: '*Con* is “with”: *con Ana*, *con mis amigos*. Two forms are special: *conmigo* (with me) and *contigo* (with you).' }
  ],
  cards: [['Se llama Lucía.', 'Her name is Lucía.'], ['Vive con sus padres.', 'He or she lives with his or her parents.'], ['Vivo con dos amigos.', 'I live with two friends.'], ['Busco amigos para practicar.', 'I’m looking for friends to practise with.'], ['¿Practicas conmigo?', 'Will you practise with me?'], ['Practico contigo.', 'I’ll practise with you.'], ['Aprende inglés en la universidad.', 'He or she is learning English at university.'], ['Vivo solo. / Vivo sola.', 'I live alone. (a man says / a woman says)'], ['Escribe un mensaje a su amiga.', 'He or she is writing a message to a friend.'], ['Trabaja en una escuela.', 'He or she works in a school.']],
  drills: [
    { t: 'mc', q: 'Lucía ___ de Lima y ___ inglés.', o: [['es, aprende', 'Right: both verbs are in the *ella* form.'], ['soy, aprendo', 'These are *yo* forms.'], ['es, aprendo', 'The second verb is a *yo* form.'], ['eres, aprendes', 'These are *tú* forms.']] },
    { t: 'mc', q: '“Vivo con mis padres.” Now about Ana:', o: [['Vive con sus padres.', 'Right: the verb and the possessive both change.'], ['Vive con mis padres.', 'Then she’d live with *my* parents.'], ['Vivo con sus padres.', 'The verb still says “I”.'], ['Vive con su padres.', 'Plural *padres* needs *sus*.']] },
    { t: 'type', q: 'Write in one word: with me', a: ['conmigo'], why: '*Con* + *mí* becomes *conmigo*.' },
    { t: 'mc', q: 'Practico español ___. (with you)', o: [['contigo', 'Right: a special form.'], ['con tú', 'Spanish uses *contigo*.'], ['con ti', 'This is logical, but the form is *contigo*.'], ['conmigo', 'This is “with me”.']] },
    { t: 'type', q: 'Change to “she”: Me llamo Lucía.', a: ['Se llama Lucía', 'Ella se llama Lucía'], why: '*Me llamo* becomes *se llama*.' },
    { t: 'order', q: 'I’m looking for friends to practise with.', a: 'Busco amigos para practicar', why: '*Para* + dictionary form shows purpose.' },
    { t: 'listen', say: 'Tiene treinta y un años y vive con dos amigas', q: 'Which is true?', o: [['The person is 31 and lives with two friends', 'Right.'], ['The person is 21 and lives with two friends', '21 is *veintiún*.'], ['The person is 31 and lives alone', 'They live *con dos amigas*.'], ['The person is 31 and has two sisters', '*Amigas* are friends.']] },
    { t: 'dict', say: 'Vive con sus padres', q: 'Listen and write what you hear.', why: '*Vive* and *sus* both point to he, she, or they.' }
  ],
  dialogue: { title: 'Reading a profile', lines: [['A', '¿Quién es Lucía?', 'Who’s Lucía?'], ['B', 'Es una profesora de Lima. Busca amigos para practicar inglés.', 'She’s a teacher from Lima. She’s looking for friends to practise English.'], ['A', '¿Cuántos años tiene?', 'How old is she?'], ['B', 'Tiene treinta y un años y vive con su hermana.', 'She’s thirty-one and lives with her sister.'], ['A', '¿Habla bien inglés?', 'Does she speak English well?'], ['B', 'Escribe muy bien, pero habla poco.', 'She writes very well, but she doesn’t speak much.']] },
  link: DS('a Superbeginner video introducing a person'), reading: 'geografia',
  practice: { t: 'write', title: 'Write two profiles', intro: 'Write a 50-60 word profile of yourself for a language exchange. Then rewrite three of the sentences about a friend, using he or she forms.', model: 'Me llamo Alex y tengo veinticinco años. Soy de Bangladés y vivo en Daca con mis padres. Soy estudiante y trabajo los sábados en una tienda. Hablo bengalí e inglés, y aprendo español porque tengo amigos en México. Por la noche leo y escucho música. Busco amigos para practicar.\n\nMi amiga se llama Nadia. Es de Sylhet. Trabaja en un banco.', check: ['I gave my name, age, origin, job, and languages', 'I linked ideas with *y*, *pero* or *porque*', 'My verbs changed when I wrote about someone else'] }
},
{
  id: 'w3d7', week: 3, day: 7, title: 'Review and catch up', can: 'Talk about your life for a minute without notes', review: true,
  teach: [
    { h: 'The three endings side by side', table: [['', '-ar', '-er', '-ir'], ['yo', '*hablo*', '*como*', '*vivo*'], ['tú', '*hablas*', '*comes*', '*vives*'], ['él, ella', '*habla*', '*come*', '*vive*'], ['nosotros', '*hablamos*', '*comemos*', '*vivimos*'], ['ellos', '*hablan*', '*comen*', '*viven*']] },
    { h: 'Four traps to remember', p: '1. No word for “do” in questions: *¿Trabajas hoy?*<br>2. Agree with a negative using *tampoco*.<br>3. *Buscar* and *escuchar* include “for” and “to”.<br>4. *¿Por qué?* asks; *porque* answers.' },
    { h: 'Your first real conversation', p: 'You now know enough for a slow five-minute chat. Book a short session with a tutor or a language partner this week, and tell them you’re a beginner: *Soy principiante. Más despacio, por favor.*' }
  ],
  cards: [], drills: 'mix',
  dialogue: { title: 'A first language exchange', lines: [['A', 'Hola, soy Diego. ¿De dónde eres?', 'Hi, I’m Diego. Where are you from?'], ['B', 'Soy de Bangladés y vivo en Daca. ¿Y tú?', 'I’m from Bangladesh and I live in Dhaka. And you?'], ['A', 'Vivo en Bogotá. ¿Estudias o trabajas?', 'I live in Bogotá. Do you study or work?'], ['B', 'Estudio y trabajo. ¿A qué te dedicas?', 'I study and work. What do you do?'], ['A', 'Soy médico. ¿Por qué aprendes español?', 'I’m a doctor. Why are you learning Spanish?'], ['B', 'Porque viajo mucho y escucho música en español.', 'Because I travel a lot and I listen to music in Spanish.'], ['A', '¡Yo también! Practicas muy bien.', 'Me too! You’re practising very well.']] },
  link: DS('any two Superbeginner videos'), reading: 'tom',
  practice: { t: 'role', title: 'Role-play: your first exchange', intro: 'Play each question and answer with two sentences. Then compare with the example.', turns: [['Hola, ¿qué tal? ¿Cómo te llamas?', 'Muy bien, gracias. Me llamo Alex.'], ['¿Dónde vives y con quién?', 'Vivo en Daca con mis padres.'], ['¿Estudias o trabajas?', 'Estudio en la universidad y trabajo los sábados.'], ['¿Por qué aprendes español?', 'Porque es un idioma muy bonito y viajo mucho.'], ['¿Qué lees o escuchas en español?', 'Leo cuentos y escucho música.']], check: ['I gave two sentences for each answer', 'My *yo* verbs all ended correctly', 'I could do this with a real person this week'] }
}
);

COURSE.checks[3] = [
  { d: 'w3d1', t: 'mc', q: 'Mis hermanos ___ mucho. (viajar)', o: [['viajan', 'They: -an.'], ['viaja', 'This is he or she.'], ['viajamos', 'This is we.'], ['viajen', '-en is for -er and -ir verbs.']] },
  { d: 'w3d1', t: 'type', q: 'Write in Spanish: I listen to music.', a: ['Escucho música', 'Yo escucho música'], why: '*Escuchar* includes “to”.' },
  { d: 'w3d1', t: 'listen', say: '¿Trabajas hoy?', q: 'What is being asked?', o: [['Whether you work today', '-as means “you”.'], ['Whether she works today', 'That would be *¿trabaja?*'], ['Where you work', 'That would start with *dónde*.'], ['When you work', 'That would start with *cuándo*.']] },
  { d: 'w3d2', t: 'mc', q: 'Nosotros ___ mucho pescado. (comer)', o: [['comemos', '-er verbs take -emos.'], ['comimos', 'This isn’t the present tense.'], ['comamos', 'This isn’t the ordinary present.'], ['comen', 'This is they.']] },
  { d: 'w3d2', t: 'type', q: 'Complete: Ana ___ en Sevilla. (vivir)', a: ['vive'], why: 'He, she and *usted* take -e.' },
  { d: 'w3d2', t: 'mc', q: '“What are you reading?”', o: [['¿Qué lees?', 'The simple present covers “are reading”.'], ['¿Qué eres leer?', 'This copies English word by word.'], ['¿Qué lee?', 'This is about he, she, or *usted*.'], ['¿Quién lees?', '*Quién* means “who”.']] },
  { d: 'w3d3', t: 'mc', q: '—No hablo francés. —Yo ___.', o: [['tampoco', 'Agreeing with a negative.'], ['también', 'This agrees with a positive.'], ['también no', 'The correct word is *tampoco*.'], ['nada', 'This means “nothing”.']] },
  { d: 'w3d3', t: 'order', q: 'Where does Ana work?', a: '¿Dónde trabaja Ana?', why: 'Question word, verb, then the person.' },
  { d: 'w3d4', t: 'mc', q: 'Mi padre ___ cocinero en un hotel.', o: [['es', '*Ser* + job, with no article.'], ['es un', 'Leave out the article.'], ['trabaja', 'You need *trabaja de*.'], ['tiene', 'This means “has”.']] },
  { d: 'w3d4', t: 'type', q: 'Complete: Trabajo ___ un banco.', a: ['en'], why: '*En* gives the place.' },
  { d: 'w3d5', t: 'mc', q: 'No tengo coche ___ bicicleta.', o: [['ni', 'It joins two negatives.'], ['o', 'After a negative, use *ni*.'], ['pero', 'This means “but”.'], ['e', 'This is a form of *y*.']] },
  { d: 'w3d5', t: 'type', q: 'Complete: Aprendo español ___ tengo amigos en Perú. (because)', a: ['porque'], why: 'One word, no accent.' },
  { d: 'w3d5', t: 'listen', say: 'Por la mañana estudio y por la tarde trabajo', q: 'What happens in the afternoon?', o: [['Work', '*Por la tarde trabajo*.'], ['Study', 'That’s in the morning.'], ['Reading', 'This isn’t mentioned.'], ['Cooking', 'This isn’t mentioned.']] },
  { d: 'w3d6', t: 'mc', q: '¿Quieres practicar ___? (with me)', o: [['conmigo', 'The special form for “with me”.'], ['con mí', 'It becomes one word.'], ['con yo', 'It becomes *conmigo*.'], ['contigo', 'This is “with you”.']] },
  { d: 'w3d6', t: 'mc', q: 'Carlos vive con ___ padres.', o: [['sus', 'Plural, because *padres* is plural.'], ['su', 'This is for one person or thing.'], ['mis', 'This would mean my parents.'], ['los sus', 'No article before a possessive.']] },
  { d: 'w3d2', t: 'dict', say: 'Vivimos en una casa pequeña', q: 'Listen and write what you hear.', why: '*Pequeña* agrees with *casa*.' }
];
})();
