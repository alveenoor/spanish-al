/* Week 5. The markup is explained at the top of week1.js. */
(() => {
const LT = n => [`Language Transfer: Complete Spanish, tracks ${n}`, 'https://www.languagetransfer.org/complete-spanish'];
const DS = t => [`Dreaming Spanish: ${t}`, 'https://www.dreaming.com/spanish'];
COURSE.weeks.push({ n: 5, title: 'Likes and free time', can: 'Say what you like, talk about hobbies, and ask all kinds of questions.' });
COURSE.lessons.push(
{
  id: 'w5d1', week: 5, day: 1, title: 'I like it', can: 'Say what you like and don’t like',
  teach: [
    { h: 'Gustar works backwards', p: 'Spanish doesn’t say “I like music”. It says “music is pleasing to me”: *Me gusta la música.* The thing you like is the subject, so it controls the verb.', table: [['What you like', 'Verb', 'Example'], ['one thing', '*gusta*', '*Me gusta el café.*'], ['several things', '*gustan*', '*Me gustan los gatos.*'], ['an activity', '*gusta*', '*Me gusta cocinar.*']], tip: 'Two activities still take *gusta*: *Me gusta leer y cocinar.*' },
    { h: 'Keep the article', p: 'English says “I like coffee”. Spanish needs *el*, *la*, *los* or *las*: *Me gusta el café.* Activities take no article.' },
    { h: 'How much you like it', table: [['Spanish', 'Meaning'], ['*Me encanta el cine.*', 'I love the cinema.'], ['*Me gusta mucho el cine.*', 'I like the cinema a lot.'], ['*No me gusta mucho el cine.*', 'I don’t like the cinema much.'], ['*No me gusta nada el cine.*', 'I don’t like the cinema at all.']], tip: '*Encantar* already means “love”, so don’t add *mucho*. It works like *gustar*: *Me encantan los perros.*' }
  ],
  cards: [['Me gusta el café.', 'I like coffee.'], ['Me gustan los gatos.', 'I like cats.'], ['Me gusta cocinar.', 'I like cooking.'], ['No me gusta el fútbol.', 'I don’t like football.'], ['Me encanta la música.', 'I love music.'], ['Me encantan los perros.', 'I love dogs.'], ['Me gusta mucho este libro.', 'I like this book a lot.'], ['No me gusta nada el frío.', 'I don’t like the cold at all.'], ['Me gusta leer y escuchar música.', 'I like reading and listening to music.'], ['No me gustan las fiestas.', 'I don’t like parties.']],
  drills: [
    { t: 'mc', q: 'Me ___ los libros.', o: [['gustan', 'Right: the books are the subject, and they’re plural.'], ['gusta', 'This is for one thing.'], ['gusto', 'The verb agrees with the books, not with you.'], ['gustas', 'This would mean “I like you”.']] },
    { t: 'mc', q: '“I like coffee.”', o: [['Me gusta el café.', 'Right.'], ['Yo gusto café.', 'This copies the English structure.'], ['Me gusta café.', 'Spanish needs the article here.'], ['Me gusto el café.', 'The verb must be *gusta*.']] },
    { t: 'type', q: 'Complete: Me ___ leer y cocinar. (gustar)', a: ['gusta'], why: 'Activities take *gusta*, even when there are two.' },
    { t: 'mc', q: 'Which one is the most enthusiastic?', o: [['Me encanta bailar.', 'Right: “I love dancing”.'], ['Me gusta mucho bailar.', 'This is “I like it a lot”.'], ['Me gusta bailar.', 'This is just “I like it”.'], ['No me gusta nada bailar.', 'This is “I don’t like it at all”.']] },
    { t: 'type', q: 'Write in Spanish: I don’t like football.', a: ['No me gusta el fútbol', 'A mí no me gusta el fútbol', 'No me gusta el futbol'], why: '*No* goes before *me*.' },
    { t: 'listen', say: 'Me gustan mucho las flores rojas', q: 'What does the speaker like?', o: [['Red flowers', 'Right.'], ['One red flower', 'That would be *me gusta la flor*.'], ['Yellow flowers', 'Yellow is *amarillas*.'], ['Nothing red', 'There’s no *no* in the sentence.']] },
    { t: 'order', q: 'I love dogs.', a: 'Me encantan los perros', why: 'Plural dogs, so *encantan*.' },
    { t: 'mc', q: 'Which is wrong?', o: [['Me encanta mucho el cine.', '*Encantar* doesn’t take *mucho*.'], ['Me gusta mucho el cine.', 'This is correct.'], ['No me gusta el cine.', 'This is correct.'], ['Me encanta el cine.', 'This is correct.']] }
  ],
  dialogue: { title: 'Choosing music', lines: [['A', '¿Qué es esta música?', 'What’s this music?'], ['B', 'Es salsa. ¿Te gusta?', 'It’s salsa. Do you like it?'], ['A', 'Sí, me gusta mucho. Me encanta bailar.', 'Yes, I like it a lot. I love dancing.'], ['B', 'A mí me gustan más las canciones tranquilas.', 'I prefer calm songs.'], ['A', 'Entonces no te gusta esta canción.', 'Then you don’t like this song.'], ['B', '¡No me gusta nada!', 'I don’t like it at all!']] },
  link: LT('27-28'), reading: 'cuerpo',
  practice: { t: 'write', title: 'Ten likes and dislikes', intro: 'Write ten short sentences: four things you like, two you love, and four you don’t like. Include at least three activities and three plurals.', model: 'Me gusta el té. Me gustan los mangos. Me gusta caminar. Me gusta mucho leer. Me encanta el mar. Me encantan los gatos. No me gusta el frío. No me gustan los lunes. No me gusta cocinar. No me gusta nada el ruido.', check: ['I used *gustan* with plurals', 'I kept the article before nouns', 'I used no article before activities'] }
},
{
  id: 'w5d2', week: 5, day: 2, title: 'What do you like?', can: 'Ask about likes and talk about other people’s',
  teach: [
    { h: 'To me, to you, to them', p: 'Change the small word before the verb to show who likes it.', table: [['Who', 'Word', 'Example'], ['yo', '*me*', '*Me gusta el té.*'], ['tú', '*te*', '*¿Te gusta el té?*'], ['él, ella, usted', '*le*', '*Le gusta el té.*'], ['nosotros', '*nos*', '*Nos gusta el té.*'], ['[[vosotros||ustedes]]', '[[*os*||*les*]]', '[[*¿Os gusta el té?*||*¿Les gusta el té?*]]'], ['ellos, ellas[[, ustedes||]]', '*les*', '*Les gusta el té.*']] },
    { h: 'Naming the person', p: 'Put *a* before the name and keep *le* or *les* as well.', ex: [['A Marta le gusta el té.', 'Marta likes tea.'], ['A mis padres les gusta viajar.', 'My parents like travelling.'], ['¿A quién le gusta el café?', 'Who likes coffee?']] },
    { h: 'Me too, me neither', p: 'With *gustar*, use *a mí* instead of *yo*.', table: [['They say', 'Same for you', 'Different for you'], ['*Me gusta el té.*', '*A mí también.*', '*A mí no.*'], ['*No me gusta el té.*', '*A mí tampoco.*', '*A mí sí.*']], tip: 'Use *a mí*, *a ti*, *a él*. *Mí* has an accent; *ti* doesn’t.' }
  ],
  cards: [['¿Te gusta el té?', 'Do you like tea?'], ['¿Qué te gusta hacer?', 'What do you like doing?'], ['A Marta le gusta bailar.', 'Marta likes dancing.'], ['A mis padres les gusta viajar.', 'My parents like travelling.'], ['Nos gustan las películas antiguas.', 'We like old films.'], ['A mí también.', 'Me too. (replying to “me gusta”)'], ['A mí tampoco.', 'Me neither. (replying to “no me gusta”)'], ['A mí no.', 'I don’t. (replying to “me gusta”)'], ['¿A quién le gusta el café?', 'Who likes coffee?'], ['¿Le gusta Madrid?', 'Do you like Madrid? (formal)']],
  drills: [
    { t: 'mc', q: 'A Carlos ___ gusta el cine.', o: [['le', 'Right: for one person, *le*.'], ['se', '*Gustar* uses *le* here.'], ['les', 'This is for several people.'], ['lo', '*Gustar* never uses *lo*.']] },
    { t: 'mc', q: '—No me gusta el café. —___ (Same for you)', o: [['A mí tampoco.', 'Right: agreeing with a negative.'], ['Yo tampoco.', 'With *gustar*, use *a mí*.'], ['A mí también.', 'This agrees with a positive.'], ['A mí sí.', 'This means you do like it.']] },
    { t: 'type', q: 'Complete: A mis hermanos ___ gusta el tenis.', a: ['les'], why: 'Several people, so *les*. The verb stays *gusta* because tennis is one thing.' },
    { t: 'mc', q: '“Do you like cats?” (informal)', o: [['¿Te gustan los gatos?', 'Right.'], ['¿Tú gustas los gatos?', 'This copies English.'], ['¿Te gusta los gatos?', 'Plural cats need *gustan*.'], ['¿Te gustas los gatos?', 'The verb agrees with the cats.']] },
    { t: 'order', q: 'Marta likes dancing.', a: 'A Marta le gusta bailar', why: 'Keep *le* even though you name Marta.' },
    { t: 'listen', say: 'A mis padres no les gusta viajar', q: 'Who doesn’t like travelling?', o: [['My parents', 'Right.'], ['My father', 'That would be *a mi padre no le*.'], ['Me', 'That would be *no me gusta*.'], ['Us', 'That would be *no nos gusta*.']] },
    { t: 'type', q: 'Write in Spanish: We like music.', a: ['Nos gusta la música', 'A nosotros nos gusta la música', 'A nosotras nos gusta la música'], why: '*Nos* + *gusta* + article.' },
    { t: 'mc', q: '—Me encanta este libro. —___ (Different for you)', o: [['A mí no.', 'Right.'], ['A mí sí.', 'This disagrees with a negative.'], ['A mí también.', 'This means you love it too.'], ['Yo no me.', 'This isn’t a phrase.']] }
  ],
  dialogue: { title: 'A present for Ana', lines: [['A', 'El sábado es el cumpleaños de Ana. ¿Qué le gusta?', 'It’s Ana’s birthday on Saturday. What does she like?'], ['B', 'Le gustan los libros y le encanta el té.', 'She likes books and she loves tea.'], ['A', 'A mí también. ¿Le gustan las flores?', 'Me too. Does she like flowers?'], ['B', 'No mucho. A sus padres sí les gustan.', 'Not much. Her parents do like them.'], ['A', 'Entonces, un libro. ¿Y a ti qué te gusta?', 'A book, then. And what do you like?'], ['B', '¿A mí? ¡Los regalos!', 'Me? Presents!']] },
  link: DS('a Superbeginner video about likes and dislikes'), reading: 'sentimientos',
  practice: { t: 'role', title: 'Role-play: do you like it?', intro: 'Answer honestly, then ask *¿Y a ti?*', turns: [['Me encanta el café. ¿A ti te gusta?', 'Sí, a mí también. ¿Y a ti te gusta el té?'], ['No me gustan nada los lunes.', 'A mí tampoco. Me gustan los viernes.'], ['¿Qué te gusta hacer los domingos?', 'Me gusta leer y cocinar. ¿Y a ti?'], ['¿A tus amigos qué les gusta?', 'A mis amigos les gusta el críquet.']], check: ['I used *a mí*, not *yo*, to agree', 'I used *les* for my friends', 'I asked a question back'] }
},
{
  id: 'w5d3', week: 5, day: 3, title: 'Hobbies', can: 'Talk about sport, music, and free time',
  teach: [
    { h: 'In my free time', p: 'Talk about hobbies with *en mi tiempo libre* and a verb.', table: [['Activity', 'Meaning'], ['*leer*', 'to read'], ['*ver series*', 'to watch series'], ['*nadar*', 'to swim'], ['*bailar*', 'to dance'], ['*cantar*', 'to sing'], ['*dibujar*', 'to draw'], ['*correr*', 'to run'], ['*pasear*', 'to go for a walk'], ['*sacar fotos*', 'to take photos'], ['*quedar con amigos*', 'to meet up with friends']], tip: 'Latin America often says *ver a amigos* or *juntarse con amigos* instead of *quedar con amigos*.' },
    { h: 'Play a sport, play an instrument', p: 'These are different verbs.', table: [['Sport or game: jugar', 'Instrument: tocar'], ['*Juego al fútbol.*', '*Toco la guitarra.*'], ['*¿Juegas al tenis?*', '*¿Tocas el piano?*'], ['*Jugamos a las cartas.*', '*Tocamos en un grupo.*']], tip: 'In much of Latin America, sports drop *al*: *juego fútbol*.' },
    { h: 'Jugar changes its vowel', p: 'The u becomes ue, except with [[*nosotros* and *vosotros*||*nosotros*]]: *juego*, *juegas*, *juega*, *jugamos*, [[*jugáis*, ||]]*juegan*.' },
    { h: 'Hacer: to do', p: 'Only *yo* is irregular: *hago*, *haces*, *hace*, *hacemos*, [[*hacéis*, ||]]*hacen*.', ex: [['¿Qué haces en tu tiempo libre?', 'What do you do in your free time?'], ['Hago deporte.', 'I do sport.'], ['Hago yoga.', 'I do yoga.']] }
  ],
  cards: [['¿Qué haces en tu tiempo libre?', 'What do you do in your free time?'], ['Hago deporte.', 'I do sport.'], ['Juego [[al fútbol||fútbol]].', 'I play football.'], ['¿Tocas la guitarra?', 'Do you play the guitar?'], ['Toco el piano.', 'I play the piano.'], ['Me gusta ver series.', 'I like watching series.'], ['Los domingos paseo por el parque.', 'On Sundays I go for a walk in the park.'], ['Quedo con mis amigos.', 'I meet up with my friends.'], ['Mi hermana dibuja muy bien.', 'My sister draws very well.'], ['No sé nadar.', 'I can’t swim. (I don’t know how to)']],
  drills: [
    { t: 'mc', q: 'Mi hermano ___ la guitarra.', o: [['toca', 'Right: instruments take *tocar*.'], ['juega', '*Jugar* is for sports and games.'], ['hace', 'Instruments take *tocar*.'], ['tiene que', 'This means “has to”.']] },
    { t: 'type', q: 'Complete: Yo ___ al tenis. (jugar)', a: ['juego'], why: 'u changes to ue in the *yo* form.' },
    { t: 'mc', q: 'Nosotros ___ a las cartas.', o: [['jugamos', 'Right: no vowel change with *nosotros*.'], ['juegamos', 'The change doesn’t apply here.'], ['tocamos', 'This is for instruments.'], ['juegan', 'This is for they.']] },
    { t: 'type', q: 'Complete: Los sábados ___ deporte. (hacer, yo)', a: ['hago'], why: 'The irregular *yo* form.' },
    { t: 'listen', say: 'En mi tiempo libre saco fotos y paseo', q: 'What are the speaker’s hobbies?', o: [['Taking photos and walking', 'Right.'], ['Drawing and walking', 'Drawing is *dibujar*.'], ['Taking photos and swimming', 'Swimming is *nadar*.'], ['Running and singing', 'Those are *correr* and *cantar*.']] },
    { t: 'order', q: 'What do you do in your free time?', a: '¿Qué haces en tu tiempo libre?', why: '*Tiempo libre* is “free time”.' },
    { t: 'mc', q: '“I can swim” (I know how to):', o: [['Sé nadar.', 'Right: a learned skill uses *saber*.'], ['Tengo nadar.', 'This doesn’t mean “can”.'], ['Soy nadar.', '*Ser* doesn’t fit here.'], ['Nado sé.', 'The order is *sé* + dictionary form.']] },
    { t: 'mc', q: 'Which question is about an instrument?', o: [['¿Tocas el piano?', 'Right.'], ['¿Juegas al ajedrez?', 'This is about chess.'], ['¿Haces yoga?', 'This is about yoga.'], ['¿Sacas fotos?', 'This is about photography.']] }
  ],
  dialogue: { title: 'Free on Saturday?', lines: [['A', '¿Qué haces los sábados?', 'What do you do on Saturdays?'], ['B', 'Por la mañana juego al tenis y por la tarde quedo con amigos.', 'In the morning I play tennis, and in the afternoon I meet up with friends.'], ['A', '¿Juegas bien?', 'Do you play well?'], ['B', 'No, pero me gusta mucho. ¿Tú haces deporte?', 'No, but I like it a lot. Do you do any sport?'], ['A', 'No mucho. Toco la guitarra en un grupo.', 'Not much. I play the guitar in a band.'], ['B', '¡Qué bien! Yo no sé tocar nada.', 'Great! I can’t play anything.']] },
  link: LT('29-30'), reading: 'paseos',
  practice: { t: 'speak', title: 'My free time', intro: 'Repeat the lines. Then talk for 40 seconds about what you do on weekdays, at weekends, and what you can’t do.', lines: ['En mi tiempo libre leo y escucho música.', 'Juego al fútbol con mis primos.', 'No toco ningún instrumento.', 'Los domingos paseo por el parque.', 'Me encanta ver series en español.'], check: ['I used *jugar* for sport and *tocar* for instruments', 'I said *hago* and *juego* correctly', 'I spoke for about 40 seconds'] }
},
{
  id: 'w5d4', week: 5, day: 4, title: 'How often?', can: 'Say how often you do things',
  teach: [
    { h: 'From always to never', table: [['Spanish', 'Meaning'], ['*siempre*', 'always'], ['*normalmente*', 'usually'], ['*a menudo*', 'often'], ['*a veces*', 'sometimes'], ['*casi nunca*', 'hardly ever'], ['*nunca*', 'never']], ex: [['Siempre como en casa.', 'I always eat at home.'], ['A veces cocino para mis amigos.', 'I sometimes cook for my friends.']] },
    { h: 'Nunca: one no or none', p: 'Before the verb, *nunca* stands alone. After it, you need *no* first.', ex: [['Nunca bebo café.', 'I never drink coffee.'], ['No bebo café nunca.', 'I never drink coffee.']], tip: 'A “double negative” is correct in Spanish: *No hago nada* (I do nothing).' },
    { h: 'Every day, twice a week', table: [['Spanish', 'Meaning'], ['*todos los días*', 'every day'], ['*todas las semanas*', 'every week'], ['*una vez a la semana*', 'once a week'], ['*dos veces al mes*', 'twice a month'], ['*los fines de semana*', 'at weekends']], tip: '*Vez* (time, occasion) becomes *veces* in the plural. *Tiempo* is time in general.' },
    { h: 'Asking', ex: [['¿Con qué frecuencia haces deporte?', 'How often do you do sport?'], ['¿Cuántas veces a la semana?', 'How many times a week?']] }
  ],
  cards: [['Siempre como en casa.', 'I always eat at home.'], ['Normalmente trabajo por la mañana.', 'I usually work in the morning.'], ['A veces cocino para mis amigos.', 'I sometimes cook for my friends.'], ['Nunca bebo café.', 'I never drink coffee.'], ['No veo la televisión nunca.', 'I never watch television.'], ['Estudio todos los días.', 'I study every day.'], ['una vez a la semana', 'once a week'], ['dos veces al mes', 'twice a month'], ['¿Con qué frecuencia haces deporte?', 'How often do you do sport?'], ['Casi nunca viajo.', 'I hardly ever travel.']],
  drills: [
    { t: 'mc', q: 'Which means “I never cook”?', o: [['No cocino nunca.', 'Right: *no* before the verb, *nunca* after.'], ['Cocino nunca.', '*Nunca* after the verb needs *no*.'], ['No nunca cocino.', 'Before the verb, *nunca* stands alone.'], ['Casi nunca cocino.', 'This means “hardly ever”.']] },
    { t: 'type', q: 'Write in Spanish: every day', a: ['todos los días', 'cada día'], why: 'Literally “all the days”.' },
    { t: 'mc', q: 'dos ___ a la semana', o: [['veces', 'Right: the plural of *vez*.'], ['tiempos', 'This isn’t used for counting occasions.'], ['vezes', 'z changes to c before e.'], ['horas', 'This means “hours”.']] },
    { t: 'mc', q: 'Put these in order, from most to least often:', o: [['siempre, a menudo, a veces, nunca', 'Right.'], ['siempre, a veces, a menudo, nunca', '*A menudo* is more often than *a veces*.'], ['a menudo, siempre, a veces, nunca', '*Siempre* is the most often.'], ['nunca, a veces, a menudo, siempre', 'This goes from least to most.']] },
    { t: 'listen', say: 'Hago yoga una vez a la semana', q: 'How often?', o: [['Once a week', 'Right.'], ['Once a month', 'That would be *al mes*.'], ['Twice a week', 'That would be *dos veces*.'], ['Every day', 'That would be *todos los días*.']] },
    { t: 'order', q: 'I sometimes cook for my friends.', a: 'A veces cocino para mis amigos', why: '*A veces* usually starts the sentence.' },
    { t: 'type', q: 'Complete: ___ como carne. (never)', a: ['nunca', 'jamás'], why: 'Before the verb, *nunca* needs no *no*.' },
    { t: 'mc', q: '¿Con qué frecuencia lees? —', o: [['Todas las noches.', 'Right: it says how often.'], ['Un libro.', 'This says what you read.'], ['En casa.', 'This says where.'], ['Con mi hermana.', 'This says with whom.']] }
  ],
  dialogue: { title: 'At the doctor’s', lines: [['A', '¿Con qué frecuencia hace usted deporte?', 'How often do you exercise?'], ['B', 'Casi nunca. No tengo tiempo.', 'Hardly ever. I don’t have time.'], ['A', '¿Y camina mucho?', 'And do you walk a lot?'], ['B', 'Bueno, a veces camino los domingos.', 'Well, I sometimes walk on Sundays.'], ['A', '¿Cuántos cafés bebe al día?', 'How many coffees do you drink a day?'], ['B', 'Normalmente, seis.', 'Six, usually.'], ['A', '¿Seis? Eso es demasiado.', 'Six? That’s too many.']] },
  link: DS('a Superbeginner video about habits or a daily routine'), reading: 'verano',
  practice: { t: 'write', title: 'My habits', intro: 'Write eight true sentences about your habits. Use *siempre*, *normalmente*, *a veces*, *casi nunca*, *nunca*, and at least two with *veces*.', model: 'Siempre bebo té por la mañana. Normalmente como en casa. A veces cocino. Casi nunca veo la televisión. Nunca bebo café. Estudio español todos los días. Hago deporte dos veces a la semana. Visito a mis abuelos una vez al mes.', check: ['*Nunca* is either before the verb, or after it with *no*', 'I wrote *veces* with a c', 'All eight sentences are true'] }
},
{
  id: 'w5d5', week: 5, day: 5, title: 'Asking questions', can: 'Ask for any piece of information',
  teach: [
    { h: 'The full set', p: 'All question words carry an accent.', table: [['Word', 'Meaning', 'Example'], ['*qué*', 'what', '*¿Qué haces?*'], ['*cuál, cuáles*', 'which, what', '*¿Cuál es tu color favorito?*'], ['*quién, quiénes*', 'who', '*¿Quiénes son?*'], ['*cuánto, cuánta*', 'how much', '*¿Cuánta agua bebes?*'], ['*cuántos, cuántas*', 'how many', '*¿Cuántas hermanas tienes?*'], ['*dónde*', 'where', '*¿Dónde comes?*'], ['*cuándo*', 'when', '*¿Cuándo estudias?*'], ['*cómo*', 'how', '*¿Cómo es tu casa?*']] },
    { h: 'Qué or cuál?', p: 'Use *qué* before a noun, and to ask for a definition. Use *cuál* before *es* when you’re choosing one answer from many.', ex: [['¿Qué música te gusta?', 'What music do you like?'], ['¿Qué es el gazpacho?', 'What is gazpacho?'], ['¿Cuál es tu comida favorita?', 'What’s your favourite food?']] },
    { h: 'Small words go first', p: 'English can leave “with” or “for” at the end. Spanish can’t.', ex: [['¿Con quién vives?', 'Who do you live with?'], ['¿Para quién es?', 'Who is it for?'], ['¿De qué hablas?', 'What are you talking about?']] },
    { h: 'Checking', p: 'Add *¿verdad?* or *¿no?* to the end of any sentence: *Eres de Daca, ¿no?*' }
  ],
  cards: [['¿Cuál es tu comida favorita?', 'What’s your favourite food?'], ['¿Qué música te gusta?', 'What music do you like?'], ['¿Con quién vives?', 'Who do you live with?'], ['¿Cuántas hermanas tienes?', 'How many sisters do you have?'], ['¿Quiénes son esos chicos?', 'Who are those boys?'], ['¿Para quién es este regalo?', 'Who is this present for?'], ['¿Cómo es tu casa?', 'What’s your house like?'], ['¿Qué significa “ruido”?', 'What does “ruido” mean?'], ['¿Cómo se dice “cheese” en español?', 'How do you say “cheese” in Spanish?'], ['Eres de aquí, ¿no?', 'You’re from here, aren’t you?']],
  drills: [
    { t: 'mc', q: '¿___ es tu película favorita?', o: [['Cuál', 'Right: one choice from many.'], ['Qué', 'Before *es*, *qué* asks for a definition.'], ['Quién', 'This is for people.'], ['Cuánto', 'This is for amounts.']] },
    { t: 'mc', q: '¿___ libros lees al año?', o: [['Cuántos', 'Right: masculine and plural, like *libros*.'], ['Cuánto', '*Libros* is plural.'], ['Cuántas', '*Libros* is masculine.'], ['Cuáles son', 'There’s already a verb, *lees*.']] },
    { t: 'type', q: 'Write in Spanish: Who do you live with? (informal)', a: ['¿Con quién vives?', '¿Con quiénes vives?', '¿Con quién vives tú?', '¿Tú con quién vives?'], why: '*Con* must come first.' },
    { t: 'mc', q: 'Which question fits the answer *Con mi hermano*?', o: [['¿Con quién juegas al tenis?', 'Right.'], ['¿Quién juega al tenis?', 'The answer would be *Mi hermano*.'], ['¿Cuándo juegas al tenis?', 'The answer would be a time.'], ['¿Dónde juegas al tenis?', 'The answer would be a place.']] },
    { t: 'type', q: 'Complete: ¿___ deporte te gusta? (what)', a: ['qué'], why: 'Before a noun, use *qué*.' },
    { t: 'listen', say: '¿Cuántas veces a la semana estudias?', q: 'Which answer fits?', o: [['Tres.', 'Right: it asks how many times a week.'], ['En la universidad.', 'This answers “where?”'], ['Español.', 'This answers “what?”'], ['Con Ana.', 'This answers “who with?”']] },
    { t: 'order', q: 'Who is this present for?', a: '¿Para quién es este regalo?', why: '*Para* comes first.' },
    { t: 'mc', q: 'You don’t know the word *ruido*. You ask:', o: [['¿Qué significa “ruido”?', 'Right: “what does it mean?”'], ['¿Cómo se dice “ruido”?', 'This asks how to say it in another language.'], ['¿Cuál ruido?', 'This asks “which noise?”'], ['¿Quién es “ruido”?', 'This asks “who?”']] }
  ],
  dialogue: { title: 'A street survey', lines: [['A', 'Perdone, ¿tiene un minuto?', 'Excuse me, do you have a minute?'], ['B', 'Sí, claro.', 'Yes, of course.'], ['A', '¿Cuál es su deporte favorito?', 'What’s your favourite sport?'], ['B', 'El tenis. Juego dos veces a la semana.', 'Tennis. I play twice a week.'], ['A', '¿Con quién juega?', 'Who do you play with?'], ['B', 'Con mi hija. Ella siempre gana.', 'With my daughter. She always wins.'], ['A', '¿Y cuántos años tiene su hija?', 'And how old is your daughter?'], ['B', 'Tiene nueve años.', 'She’s nine.']] },
  link: LT('31-32'), reading: 'dientes',
  practice: { t: 'write', title: 'Interview questions', intro: 'Write ten questions to ask a new friend, each starting with a different word or phrase. Then answer five of them yourself.', model: '¿Cómo te llamas? ¿De dónde eres? ¿Qué haces los domingos? ¿Cuál es tu comida favorita? ¿Con quién vives? ¿Cuántos hermanos tienes? ¿Dónde trabajas? ¿Cuándo estudias? ¿Por qué estudias español? ¿Quién es tu cantante favorito?', check: ['Every question word has its accent', 'Every question opens with ¿', 'Words like *con* and *de* come first'] }
},
{
  id: 'w5d6', week: 5, day: 6, title: 'Getting to know someone', can: 'Keep a friendly conversation going',
  teach: [
    { h: 'React', p: 'Short reactions keep a conversation alive.', table: [['Spanish', 'Use it when'], ['*¿De verdad?*', 'you’re surprised (really?)'], ['*¡Qué bien!*', 'it’s good news'], ['*¡Qué interesante!*', 'it’s interesting'], ['*¡Qué pena!*', 'it’s bad news (what a shame!)'], ['*Claro.*', 'you agree (of course)'], ['*Vale.* / *De acuerdo.*', 'you accept (OK)']], tip: '*Vale* is very common in Spain. Latin America prefers *está bien*, *okey* or *dale*, depending on the country.' },
    { h: 'Qué + adjective', p: '*¡Qué…!* works with almost any adjective or noun: *¡Qué bonito!*, *¡Qué caro!*, *¡Qué calor!*' },
    { h: 'Preferring', p: '*Preferir* changes e to ie: *prefiero*, *prefieres*, *prefiere*, *preferimos*, [[*preferís*, ||]]*prefieren*.', ex: [['¿Prefieres el cine o el teatro?', 'Do you prefer the cinema or the theatre?'], ['Prefiero leer en casa.', 'I prefer reading at home.']] },
    { h: 'Favourites', p: '*Favorito* agrees: *mi canción favorita*, *mis libros favoritos*.' }
  ],
  cards: [['¿De verdad?', 'Really?'], ['¡Qué bien!', 'Great! / How nice!'], ['¡Qué pena!', 'What a shame!'], ['¡Qué interesante!', 'How interesting!'], ['Prefiero el teatro.', 'I prefer the theatre.'], ['¿Prefieres té o café?', 'Do you prefer tea or coffee?'], ['Claro que sí.', 'Of course.'], ['Mi canción favorita es esta.', 'My favourite song is this one.'], ['¿Y tú? ¿Qué prefieres?', 'And you? What do you prefer?'], ['Tenemos mucho en común.', 'We have a lot in common.']],
  drills: [
    { t: 'mc', q: '—Tengo un trabajo nuevo. —', o: [['¡Qué bien!', 'Right: it’s good news.'], ['¡Qué pena!', 'This is for bad news.'], ['Tampoco.', 'This agrees with a negative.'], ['De nada.', 'This answers “thank you”.']] },
    { t: 'type', q: 'Complete: Yo ___ el té. (preferir)', a: ['prefiero'], why: 'e changes to ie.' },
    { t: 'mc', q: 'Mis películas ___ son antiguas.', o: [['favoritas', 'Right: feminine and plural.'], ['favorito', 'This is masculine and singular.'], ['favoritos', '*Películas* is feminine.'], ['favorita', '*Películas* is plural.']] },
    { t: 'mc', q: '—No tengo tiempo para ver a mis amigos. —', o: [['¡Qué pena!', 'Right: “what a shame”.'], ['¡Qué bien!', 'This would sound cruel.'], ['Igualmente.', 'This is “likewise”.'], ['¡Qué bonito!', 'This is “how pretty”.']] },
    { t: 'listen', say: '¿Prefieres nadar o correr?', q: 'What are the two options?', o: [['Swimming or running', 'Right.'], ['Swimming or dancing', 'Dancing is *bailar*.'], ['Walking or running', 'Walking is *caminar* or *pasear*.'], ['Reading or running', 'Reading is *leer*.']] },
    { t: 'order', q: 'We have a lot in common.', a: 'Tenemos mucho en común', why: '*Común* has an accent.' },
    { t: 'type', q: 'Write in Spanish: Really?', a: ['¿De verdad?', '¿En serio?', '¿Sí?'], why: 'All of these work. *¿De verdad?* is literally “of truth?”' },
    { t: 'mc', q: 'Nosotros ___ el cine.', o: [['preferimos', 'Right: no vowel change here.'], ['prefierimos', 'The change skips *nosotros*.'], ['prefieren', 'This is for they.'], ['preferemos', 'It’s an -ir verb, so -imos.']] }
  ],
  dialogue: { title: 'On the bus', lines: [['A', '¿Lees a García Márquez? Es mi autor favorito.', 'Are you reading García Márquez? He’s my favourite author.'], ['B', '¿De verdad? A mí también me encanta.', 'Really? I love him too.'], ['A', '¿Qué prefieres, leer o ver películas?', 'What do you prefer, reading or watching films?'], ['B', 'Prefiero leer. ¿Y tú, qué haces en tu tiempo libre?', 'I prefer reading. And you, what do you do in your free time?'], ['A', 'Escribo un poco y toco la guitarra.', 'I write a bit and play the guitar.'], ['B', '¡Qué interesante! Tenemos mucho en común.', 'How interesting! We have a lot in common.']] },
  link: DS('a Superbeginner video about hobbies'), reading: 'teatro',
  practice: { t: 'role', title: 'Role-play: a friendly stranger', intro: 'React to each line, answer, and ask something back.', turns: [['Hola. ¿Estudias español? ¡Qué bien!', 'Sí, estudio todos los días. ¿Hablas otros idiomas?'], ['Un poco de inglés. ¿Qué te gusta hacer?', 'Me gusta ver películas. ¿Y a ti?'], ['Yo prefiero la música. Toco en un grupo.', '¿De verdad? ¿Qué tocas?'], ['Toco el piano. Pero no tengo mucho tiempo.', '¡Qué pena! ¿Trabajas mucho?']], check: ['I reacted before answering', 'I asked a question every time', 'I used *prefiero* at least once'] }
},
{
  id: 'w5d7', week: 5, day: 7, title: 'Review and catch up', can: 'Talk about your free time and interview someone', review: true, mixWeeks: [4, 5],
  teach: [
    { h: 'The week on one page', table: [['You want to...', 'Say'], ['say what you like', '*Me gusta el té. Me gustan los gatos.*'], ['say what others like', '*A Marta le gusta bailar.*'], ['agree', '*A mí también.* / *A mí tampoco.*'], ['say how often', '*todos los días*, *a veces*, *nunca*'], ['ask what someone does', '*¿Qué haces en tu tiempo libre?*'], ['ask who with', '*¿Con quién?*'], ['react', '*¿De verdad? ¡Qué bien!*']] },
    { h: 'Five traps to remember', p: '1. *Me gustan los libros*: the books control the verb.<br>2. Keep the article: *Me gusta el café.*<br>3. *Jugar* for sport, *tocar* for instruments.<br>4. *No* + verb + *nunca*, or *nunca* + verb.<br>5. *¿Cuál es…?* for choices, *¿Qué es…?* for definitions.' },
    { h: 'This week’s drills mix weeks 4 and 5', p: 'Older material comes back on purpose. Forgetting a little and then remembering is what makes it stick.' }
  ],
  cards: [], drills: 'mix',
  dialogue: { title: 'Speed friendship', lines: [['A', 'Hola, soy Diego. ¿Qué te gusta hacer?', 'Hi, I’m Diego. What do you like doing?'], ['B', 'Me encanta cocinar. ¿Y a ti?', 'I love cooking. And you?'], ['A', 'A mí no, pero me gusta mucho comer.', 'I don’t, but I like eating a lot.'], ['B', '¡Qué bien! ¿Haces deporte?', 'Great! Do you do any sport?'], ['A', 'Juego al fútbol una vez a la semana con mis primos.', 'I play football once a week with my cousins.'], ['B', '¿Y cuál es tu comida favorita?', 'And what’s your favourite food?'], ['A', 'El arroz con pollo. Mi abuela cocina muy bien.', 'Chicken and rice. My grandmother cooks very well.']] },
  link: DS('any two Superbeginner videos'), reading: 'obediente',
  practice: { t: 'speak', title: 'One minute on your free time', intro: 'Listen to the example lines. Then record a minute without notes: likes, dislikes, hobbies, how often, and who with.', lines: ['En mi tiempo libre me gusta leer.', 'Leo todas las noches.', 'Los viernes juego al fútbol con mis amigos.', 'A mi hermana le encanta bailar, pero a mí no.', 'Casi nunca veo la televisión.'], check: ['I spoke for about a minute', 'I used both *gusta* and *gustan*', 'I said how often I do two things', 'I talked about someone else’s likes too'] }
}
);

COURSE.checks[5] = [
  { d: 'w5d1', t: 'mc', q: 'No me ___ las fiestas.', o: [['gustan', 'The parties are plural.'], ['gusta', 'This is for one thing.'], ['gusto', 'The verb agrees with the parties.'], ['gustamos', 'The verb agrees with the parties.']] },
  { d: 'w5d1', t: 'type', q: 'Write in Spanish: I like music.', a: ['Me gusta la música', 'A mí me gusta la música'], why: 'Don’t forget *la*.' },
  { d: 'w5d1', t: 'listen', say: 'No me gusta nada el invierno', q: 'How does the speaker feel about winter?', o: [['Doesn’t like it at all', '*No… nada* is “not at all”.'], ['Loves it', 'That would be *me encanta*.'], ['Likes it a little', 'That would be *me gusta un poco*.'], ['Likes it a lot', 'That would be *me gusta mucho*.']] },
  { d: 'w5d2', t: 'mc', q: 'A mi madre ___ encantan las flores.', o: [['le', 'One person takes *le*.'], ['les', 'This is for several people.'], ['me', 'This is for me.'], ['la', '*Encantar* uses *le*.']] },
  { d: 'w5d2', t: 'mc', q: '—Me gusta el té. —___ (Same for you)', o: [['A mí también.', 'Agreeing with a positive.'], ['Yo también me.', 'This isn’t a phrase.'], ['A mí tampoco.', 'This agrees with a negative.'], ['Yo también.', 'With *gustar*, use *a mí*.']] },
  { d: 'w5d2', t: 'type', q: 'Write in Spanish: Do you like tea? (informal)', a: ['¿Te gusta el té?', '¿A ti te gusta el té?'], why: '*Te* + *gusta* + article.' },
  { d: 'w5d3', t: 'mc', q: 'Ana ___ al tenis y ___ el piano.', o: [['juega, toca', 'Sport takes *jugar*; instruments take *tocar*.'], ['toca, juega', 'These are the wrong way round.'], ['juega, juega', 'Instruments take *tocar*.'], ['hace, hace', 'Neither takes *hacer* here.']] },
  { d: 'w5d3', t: 'type', q: 'Complete: ¿Qué ___ los domingos? (hacer, tú)', a: ['haces'], why: 'Only the *yo* form is irregular.' },
  { d: 'w5d4', t: 'mc', q: '“I never travel.”', o: [['Nunca viajo.', '*Nunca* before the verb stands alone.'], ['Viajo nunca.', 'After the verb, you also need *no*.'], ['No nunca viajo.', 'Drop the *no* here.'], ['Siempre viajo.', 'This means “always”.']] },
  { d: 'w5d4', t: 'type', q: 'Complete: tres ___ a la semana (times)', a: ['veces'], why: 'One *vez*, two *veces*.' },
  { d: 'w5d4', t: 'listen', say: 'Normalmente como en casa, pero a veces como en un restaurante', q: 'Where does the speaker usually eat?', o: [['At home', '*Normalmente* goes with *en casa*.'], ['In a restaurant', 'That’s only *a veces*.'], ['At work', 'Work isn’t mentioned.'], ['At a friend’s house', 'Friends aren’t mentioned.']] },
  { d: 'w5d5', t: 'mc', q: '¿___ es tu número de teléfono?', o: [['Cuál', 'It asks for one specific number.'], ['Qué', 'This would ask for a definition.'], ['Cuánto', 'This asks how much.'], ['Cómo', 'This asks how.']] },
  { d: 'w5d5', t: 'order', q: 'Who do you live with?', a: '¿Con quién vives?', why: '*Con* goes first.' },
  { d: 'w5d5', t: 'mc', q: '¿___ agua bebes al día?', o: [['Cuánta', '*Agua* is feminine, even though it takes *el*.'], ['Cuánto', '*Agua* is feminine.'], ['Cuántas', '*Agua* is singular here.'], ['Cuál', 'This would ask “which water?”']] },
  { d: 'w5d6', t: 'type', q: 'Complete: ¿Tú ___ el cine o el teatro? (preferir)', a: ['prefieres'], why: 'e changes to ie.' },
  { d: 'w5d6', t: 'mc', q: '—Mi perro está enfermo. —', o: [['¡Qué pena!', '“What a shame.”'], ['¡Qué bien!', 'This is for good news.'], ['¡Qué divertido!', 'This means “what fun!”'], ['Claro que sí.', 'This means “of course”.']] },
  { d: 'w5d3', t: 'dict', say: 'En mi tiempo libre hago deporte', q: 'Listen and write what you hear.', why: 'The h in *hago* is silent.' }
];
})();
