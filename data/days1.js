/* Week 1: 14 short days at the First steps pace. Load after week1.js. Uses the same screens as first.js.
   first: [Spanish, sounds like, meaning, tip], at most 5 a day. An empty list makes a review day.
   lines: [speaker, Spanish, English], at most 6 lines (8 on a review day). The learner is B.
   swaps: [phrase, meaning, [[prompt, Spanish], ...]]. note: optional grammar, shown closed.
   read: { title, text: [[Spanish, English], ...] }. write: { intro, model }. extra: optional link for more time.
   Every Spanish word must already be taught (tests/test_app.py checks this; names are exempt).
   [[Spain||Latin America]] = variant text. {name}, {place} (Spanish) and {Place} (English) = the learner's own details. */
(() => {
const LT = n => [`Language Transfer: Complete Spanish, tracks ${n}`, 'https://www.languagetransfer.org/complete-spanish'], DS = ['Dreaming Spanish: any Superbeginner video', 'https://www.dreaming.com/spanish'];
const day = (n, title, can, x) => { const { scene, lines, write, ...rest } = x; COURSE.lessons.push({ id: `w1s${n}`, week: 1, day: n, title, can, teach: [], cards: [], drills: [], dialogue: { title: scene, lines }, ...(write ? { practice: { t: 'write', title: 'Write a little', ...write } } : {}), ...rest }); };

day(1, 'I am, you are', 'Say who you are in a second way', {
  first: [
    ['Soy {name}', 'soy {nameSound}', 'I’m {name}', 'Shorter than “me llamo”, and just as common.'],
    ['¿Eres Marta?', 'EH-res MAR-ta', 'Are you Marta?', 'Only your voice makes it a question.'],
    ['¿Verdad?', 'behr-DAD', 'Right?', 'Add it to the end of a sentence to check something.'],
    ['Muy bien', 'mwee BYEN', 'Very well', 'A warmer answer than “bien”.']
  ],
  scene: 'Are you…?', lines: [['A', 'Hola. Eres {name}, ¿verdad?', 'Hi. You’re {name}, right?'], ['B', 'Sí, soy {name}. ¿Y tú?', 'Yes, I’m {name}. And you?'], ['A', 'Soy Marta. ¿Qué tal?', 'I’m Marta. How’s it going?'], ['B', 'Muy bien, gracias.', 'Very well, thank you.']],
  swaps: [['Soy {name}', 'I’m {name}', [['I’m Ana.', 'Soy Ana.'], ['I’m from Madrid.', 'Soy de Madrid.']]], ['¿Eres Marta?', 'Are you Marta?', [['Are you Carlos?', '¿Eres Carlos?'], ['Are you from Madrid?', '¿Eres de Madrid?'], ['You’re Ana, right?', 'Eres Ana, ¿verdad?']]]],
  note: '*Soy* means “I am” and *eres* means “you are”. The word itself shows who you mean, so you don’t need a separate word for “I” or “you”.',
  read: { title: 'Soy Ana', text: [['Buenos días. Soy Ana.', 'Good morning. I’m Ana.'], ['Soy de Madrid.', 'I’m from Madrid.'], ['¿Y tú? ¿Eres de Madrid?', 'And you? Are you from Madrid?'], ['Hablas español, ¿verdad?', 'You speak Spanish, right?']] },
  extra: LT('1-2')
});

day(2, 'Who’s that?', 'Say who someone is', {
  first: [
    ['¿Quién es?', 'kyen ES', 'Who is it?', 'It also means “who is he?” and “who is she?”.'],
    ['Es Ana', 'es A-na', 'It’s Ana', 'It also means “she’s Ana”.'],
    ['Es mi amiga', 'es mee a-MEE-ga', 'She’s my friend', 'For a woman or a girl.'],
    ['Es mi amigo', 'es mee a-MEE-go', 'He’s my friend', 'For a man or a boy.']
  ],
  scene: 'Looking at a photo', lines: [['A', '¿Quién es?', 'Who is it?'], ['B', 'Es Ana. Es mi amiga.', 'It’s Ana. She’s my friend.'], ['A', '¿Es de Madrid?', 'Is she from Madrid?'], ['B', 'Sí, es de Madrid.', 'Yes, she’s from Madrid.'], ['A', '¿Y Carlos? ¿Quién es?', 'And Carlos? Who is he?'], ['B', 'Es mi amigo.', 'He’s my friend.']],
  swaps: [['Es Ana', 'It’s Ana', [['It’s Carlos.', 'Es Carlos.'], ['She’s from Madrid.', 'Es de Madrid.'], ['Is he from Madrid?', '¿Es de Madrid?']]], ['Es mi amiga', 'She’s my friend', [['He’s my friend.', 'Es mi amigo.'], ['She’s not my friend.', 'No es mi amiga.']]]],
  note: '*Es* covers “he is”, “she is” and “it is”. Many words for people end in -o for a man and -a for a woman: *amigo*, *amiga*.',
  write: { intro: 'Write two short lines about a friend: their name, and that they’re your friend.', model: 'Es Ana. Es mi amiga.' }
});

day(3, 'Brothers and sisters', 'Introduce your family', {
  first: [
    ['Mi hermano', 'mee ehr-MA-no', 'My brother', 'The h is silent.'],
    ['Mi hermana', 'mee ehr-MA-na', 'My sister', 'The same change as “amigo” and “amiga”.'],
    ['Él', 'el', 'He', 'Use it to point someone out.'],
    ['Ella', 'EH-ya', 'She', 'The double l sounds like y.'],
    ['Se llama Carlos', 'seh YA-ma KAR-los', 'His name is Carlos', 'It works for “her name is” too.']
  ],
  scene: 'Meet my family', lines: [['A', '¿Quién es ella?', 'Who is she?'], ['B', 'Es mi hermana. Se llama Ana.', 'She’s my sister. Her name is Ana.'], ['A', '¿Y él?', 'And him?'], ['B', 'Él es mi hermano. Se llama Carlos.', 'He’s my brother. His name is Carlos.'], ['A', 'Hola, Carlos. ¡Mucho gusto!', 'Hi, Carlos. Nice to meet you!']],
  swaps: [['Mi hermano', 'My brother', [['He’s my brother.', 'Es mi hermano.'], ['She’s my sister.', 'Es mi hermana.']]], ['Se llama Carlos', 'His name is Carlos', [['Her name is Marta.', 'Se llama Marta.'], ['What’s her name?', '¿Cómo se llama?']]]],
  note: 'You already know three forms of one word: *me llamo* (my name is), *te llamas* (your name is), *se llama* (his or her name is).',
  read: { title: 'Mi hermano', text: [['Hola. Me llamo Marta.', 'Hi. My name is Marta.'], ['Él es mi hermano. Se llama Carlos.', 'He’s my brother. His name is Carlos.'], ['Ella es Ana. Es mi amiga.', 'She’s Ana. She’s my friend.'], ['¿Y tú? ¿Cómo te llamas?', 'And you? What’s your name?']] },
  extra: LT('3-4')
});

day(4, 'What do you speak?', 'Say which languages you speak', {
  first: [
    ['Hablo inglés', 'A-blo een-GLES', 'I speak English', 'Languages take no capital letter.'],
    ['Hablo bengalí', 'A-blo ben-ga-LEE', 'I speak Bengali', 'Change the last word for any language.'],
    ['Hablo un poco de español', 'A-blo oon PO-ko deh es-pan-YOL', 'I speak a little Spanish', 'You already know the pieces.'],
    ['¿Hablas inglés?', 'A-blas een-GLES', 'Do you speak English?', 'Useful when you’re stuck.']
  ],
  scene: 'Excuse me', lines: [['A', 'Perdón, ¿hablas inglés?', 'Excuse me, do you speak English?'], ['B', 'Sí, hablo inglés y bengalí.', 'Yes, I speak English and Bengali.'], ['A', '¿Y español?', 'And Spanish?'], ['B', 'Hablo un poco de español.', 'I speak a little Spanish.'], ['A', '¡Muy bien!', 'Very good!']],
  swaps: [['Hablo inglés', 'I speak English', [['I speak Spanish.', 'Hablo español.'], ['I don’t speak Bengali.', 'No hablo bengalí.'], ['I speak a little English.', 'Hablo un poco de inglés.']]], ['¿Hablas inglés?', 'Do you speak English?', [['Do you speak Bengali?', '¿Hablas bengalí?'], ['You speak English, right?', 'Hablas inglés, ¿verdad?']]]],
  note: 'To say “I don’t”, put *no* in front: *No hablo inglés.* Spanish has no extra word for “do”.',
  write: { intro: 'Write one or two lines about the languages you speak.', model: 'Hablo inglés y bengalí. Hablo un poco de español.' }
});

day(5, 'From here, or not', 'Say you’re not from here, and where others are from', {
  first: [
    ['¿Eres de aquí?', 'EH-res deh a-KEE', 'Are you from here?', 'People often start a chat with this.'],
    ['No soy de aquí', 'noh soy deh a-KEE', 'I’m not from here', 'Also handy when someone asks you for directions.'],
    ['Es de México', 'es deh MEH-hee-ko', 'She’s from Mexico', 'It means “he’s from Mexico” too. The x sounds like h.'],
    ['Habla español', 'A-bla es-pan-YOL', 'She speaks Spanish', 'Or “he speaks Spanish”.']
  ],
  scene: 'At the bus stop', lines: [['A', '¿Eres de aquí?', 'Are you from here?'], ['B', 'No, no soy de aquí. Soy de {place}.', 'No, I’m not from here. I’m from {Place}.'], ['A', '¿Y ella? ¿De dónde es?', 'And her? Where is she from?'], ['B', 'Es de México.', 'She’s from Mexico.'], ['A', '¿Habla inglés?', 'Does she speak English?'], ['B', 'Sí, habla inglés y español.', 'Yes, she speaks English and Spanish.']],
  swaps: [['No soy de aquí', 'I’m not from here', [['I’m not from Mexico.', 'No soy de México.'], ['She’s not from here.', 'No es de aquí.']]], ['Habla español', 'She speaks Spanish', [['He speaks English.', 'Habla inglés.'], ['Does she speak Bengali?', '¿Habla bengalí?'], ['He doesn’t speak English.', 'No habla inglés.']]]],
  note: 'The ending tells you who: *hablo* (I speak), *hablas* (you speak), *habla* (he or she speaks). Many Spanish verbs copy this pattern.',
  read: { title: 'Marta y Carlos', text: [['Ella es Marta. Es de México.', 'She’s Marta. She’s from Mexico.'], ['Habla español y un poco de inglés.', 'She speaks Spanish and a little English.'], ['Él es Carlos. No es de México.', 'He’s Carlos. He’s not from Mexico.'], ['Es de aquí, de Madrid.', 'He’s from here, from Madrid.'], ['¿Y tú? ¿De dónde eres?', 'And you? Where are you from?']] },
  extra: DS
});

day(6, 'We and they', 'Talk about yourself and your friends together', {
  first: [
    ['Soy estudiante', 'soy es-too-DYAN-teh', 'I’m a student', 'No word for “a” with jobs and roles.'],
    ['Somos estudiantes', 'SO-mos es-too-DYAN-tes', 'We’re students', 'Add s for more than one.'],
    ['Somos amigos', 'SO-mos a-MEE-gos', 'We’re friends', 'Use it for a mixed group too.'],
    ['Son de aquí', 'son deh a-KEE', 'They’re from here', '“Son” means “they are”.']
  ],
  scene: 'Your friends', lines: [['A', '¿Eres estudiante?', 'Are you a student?'], ['B', 'Sí, soy estudiante.', 'Yes, I’m a student.'], ['A', '¿Y Ana y Carlos? ¿Son estudiantes?', 'And Ana and Carlos? Are they students?'], ['B', 'Sí, somos estudiantes. Somos amigos.', 'Yes, we’re students. We’re friends.'], ['A', '¿Son de aquí?', 'Are they from here?'], ['B', 'Sí, son de Madrid.', 'Yes, they’re from Madrid.']],
  swaps: [['Soy estudiante', 'I’m a student', [['She’s a student.', 'Es estudiante.'], ['I’m not a student.', 'No soy estudiante.']]], ['Somos amigos', 'We’re friends', [['They’re friends.', 'Son amigos.'], ['We’re from here.', 'Somos de aquí.'], ['They’re from Mexico.', 'Son de México.']]]],
  note: 'You now have the full set: *soy*, *eres*, *es*, *somos*, *son*. [[In Spain, one more form is used to a group of friends: *sois*. You’ll meet it later.||*Son* is also used to speak to a group: “you all are”.]]',
  write: { intro: 'Write two or three short lines about you and a friend.', model: 'Soy {name}. Ana es mi amiga. Somos estudiantes.' }
});

day(7, 'Halfway: put it together', 'Hold a longer first conversation, with nothing new to learn', {
  first: [],
  scene: 'A new classmate', lines: [['A', 'Hola. ¿Eres de aquí?', 'Hi. Are you from here?'], ['B', 'No, soy de {place}. ¿Y tú?', 'No, I’m from {Place}. And you?'], ['A', 'Soy de México. ¿Eres estudiante?', 'I’m from Mexico. Are you a student?'], ['B', 'Sí, soy estudiante.', 'Yes, I’m a student.'], ['A', '¿Quién es ella?', 'Who is she?'], ['B', 'Es mi amiga. Se llama Ana.', 'She’s my friend. Her name is Ana.']],
  read: { title: 'Somos de México', text: [['Hola, me llamo Marta. Soy de México.', 'Hi, my name is Marta. I’m from Mexico.'], ['Soy estudiante. Hablo español y un poco de inglés.', 'I’m a student. I speak Spanish and a little English.'], ['Él es mi hermano. Se llama Carlos.', 'He’s my brother. His name is Carlos.'], ['Ana es mi amiga. No es de México: es de aquí.', 'Ana is my friend. She’s not from Mexico: she’s from here.']] },
  write: { intro: 'Introduce yourself in three short lines: your name, where you’re from, and what you speak.', model: 'Me llamo {name}. Soy de {place}. Hablo inglés y un poco de español.' },
  extra: DS
});

day(8, 'What’s this?', 'Ask what something is', {
  first: [
    ['¿Qué es esto?', 'keh es ES-to', 'What is this?', 'Point at anything and learn a new word.'],
    ['Es un libro', 'es oon LEE-bro', 'It’s a book', '“Un” means “a”, as in “un café”.'],
    ['Es una mesa', 'es OO-na MEH-sa', 'It’s a table', '“Una” also means “a”. Some words take un, others una.'],
    ['Es mi [[móvil||celular]]', 'es mee [[MO-beel||seh-loo-LAR]]', 'It’s my phone', '[[In Latin America, people say “celular”.||In Spain, people say “móvil”.]]']
  ],
  scene: 'On the table', lines: [['A', '¿Qué es esto?', 'What is this?'], ['B', 'Es un libro de español.', 'It’s a Spanish book.'], ['A', '¿Y esto?', 'And this?'], ['B', 'Es mi [[móvil||celular]].', 'It’s my phone.']],
  swaps: [['Es un libro', 'It’s a book', [['It’s a table.', 'Es una mesa.'], ['It’s a coffee.', 'Es un café.'], ['It’s not a book.', 'No es un libro.']]], ['Es mi [[móvil||celular]]', 'It’s my phone', [['It’s my book.', 'Es mi libro.'], ['It’s my table.', 'Es mi mesa.']]]],
  note: 'Every Spanish word for a thing belongs to one of two groups. One takes *un*, the other *una*. Words ending in -o usually take *un*, and words ending in -a usually take *una*. Learn the pair together: *un libro*, *una mesa*.',
  write: { intro: 'Look around you and write two or three things you can name.', model: 'Es un libro. Es una mesa. Es mi [[móvil||celular]].' }
});

day(9, 'The house and the keys', 'Talk about a particular thing, and whose it is', {
  first: [
    ['El libro', 'el LEE-bro', 'The book', '“Un” words take “el”.'],
    ['La casa', 'la KA-sa', 'The house', '“Una” words take “la”.'],
    ['Es grande', 'es GRAN-deh', 'It’s big', 'The word stays the same for el and la.'],
    ['Las llaves', 'las YA-bes', 'The keys', 'For several things, “la” becomes “las”.']
  ],
  scene: 'Outside Ana’s house', lines: [['A', '¿Es la casa de Ana?', 'Is it Ana’s house?'], ['B', 'Sí, es la casa de Ana.', 'Yes, it’s Ana’s house.'], ['A', '¡Es grande! ¿Y las llaves?', 'It’s big! And the keys?'], ['B', '¿Las llaves? ¡No, no, no!', 'The keys? No, no, no!'], ['A', '¿Qué es esto?', 'What’s this?'], ['B', '¡Sí! ¡Las llaves! Gracias.', 'Yes! The keys! Thank you.']],
  swaps: [['La casa es grande', 'The house is big', [['The table is big.', 'La mesa es grande.'], ['The book is big.', 'El libro es grande.'], ['Is the house big?', '¿La casa es grande?']]], ['La casa de Ana', 'Ana’s house', [['Ana’s book', 'el libro de Ana'], ['my brother’s house', 'la casa de mi hermano'], ['the house keys', 'las llaves de la casa']]]],
  note: 'Spanish has no apostrophe s. “Ana’s house” is “the house of Ana”: *la casa de Ana*.',
  read: { title: 'La casa de Marta', text: [['Es la casa de Marta. Es grande.', 'It’s Marta’s house. It’s big.'], ['¿Qué es esto? Es el libro de Ana.', 'What’s this? It’s Ana’s book.'], ['¿Y esto? Es el [[móvil||celular]] de Carlos.', 'And this? It’s Carlos’s phone.'], ['¿Y las llaves? Son las llaves de la casa.', 'And the keys? They’re the house keys.']] },
  extra: LT('5-6')
});

day(10, 'A table for two', 'Order for more than one person', {
  first: [
    ['Uno, dos, tres', 'OO-no, dos, tres', '1, 2, 3', 'Count on your fingers as you say it.'],
    ['Cuatro, cinco', 'KWA-tro, [[THEEN-ko||SEEN-ko]]', '4, 5', 'Now try 1 to 5 without stopping.'],
    ['Dos cafés, por favor', 'dos ka-FES, por fa-BOR', 'Two coffees, please', 'Change the number to order more.'],
    ['Una mesa para dos', 'OO-na MEH-sa PA-ra dos', 'A table for two', '“Para” means “for”.']
  ],
  scene: 'At the café', lines: [['A', 'Hola, buenas tardes.', 'Hi, good afternoon.'], ['B', 'Buenas tardes. Una mesa para dos, por favor.', 'Good afternoon. A table for two, please.'], ['A', 'Muy bien. ¿Dos cafés?', 'Very good. Two coffees?'], ['B', 'No. Un café y un té, por favor.', 'No. One coffee and one tea, please.']],
  swaps: [['Dos cafés, por favor', 'Two coffees, please', [['Three coffees, please.', 'Tres cafés, por favor.'], ['Five coffees, please.', 'Cinco cafés, por favor.']]], ['Una mesa para dos', 'A table for two', [['a table for four', 'una mesa para cuatro'], ['a coffee for Ana', 'un café para Ana'], ['A table for three, please.', 'Una mesa para tres, por favor.']]]],
  note: 'For more than one, add s: *un café*, *dos cafés*. “One” is *uno* when you count, but *un* or *una* before a thing.',
  write: { intro: 'You’re in a café with friends. Ask for a table and order drinks.', model: 'Una mesa para tres, por favor. Dos cafés y un té.' }
});

day(11, 'How much is it?', 'Ask a price and understand the answer', {
  first: [
    ['Seis, siete, ocho', 'seys, SYEH-teh, O-cho', '6, 7, 8', 'Six and seven sound close, so go slowly.'],
    ['Nueve, diez', 'NWEH-beh, [[dyeth||dyes]]', '9, 10', 'Now try 1 to 10.'],
    ['¿Cuánto es?', 'KWAN-to es', 'How much is it?', 'Ask this when you’re ready to pay.'],
    ['Son diez euros', 'son [[dyeth||dyes]] EH-oo-ros', 'That’s ten euros', '“Son” again, because there are several euros.']
  ],
  scene: 'Paying', lines: [['A', 'Buenos días.', 'Good morning.'], ['B', 'Buenos días. Dos cafés, por favor.', 'Good morning. Two coffees, please.'], ['A', 'Muy bien. Dos cafés.', 'Very good. Two coffees.'], ['B', '¿Cuánto es?', 'How much is it?'], ['A', 'Son cuatro euros.', 'That’s four euros.'], ['B', 'Gracias. ¡Hasta luego!', 'Thank you. See you later!']],
  swaps: [['Son diez euros', 'That’s ten euros', [['That’s six euros.', 'Son seis euros.'], ['That’s eight euros.', 'Son ocho euros.'], ['That’s seven euros.', 'Son siete euros.']]], ['¿Cuánto es?', 'How much is it?', [['How much is a coffee?', '¿Cuánto es un café?'], ['How much is the book?', '¿Cuánto es el libro?']]]],
  note: 'Prices use *son* because you’re counting euros: *Son dos euros.* For just one, it’s *Es un euro.*',
  read: { title: 'Un café y un té', text: [['Un café: dos euros.', 'A coffee: two euros.'], ['Un té: tres euros.', 'A tea: three euros.'], ['Un libro: nueve euros.', 'A book: nine euros.'], ['¿Cuánto es un café y un té?', 'How much are a coffee and a tea?'], ['Son cinco euros.', 'That’s five euros.']] },
  extra: DS
});

day(12, 'Do you have…?', 'Say what you have and don’t have', {
  first: [
    ['Tengo un hermano', 'TEN-go oon ehr-MA-no', 'I have a brother', '“Tengo” means “I have”.'],
    ['Tengo una hermana', 'TEN-go OO-na ehr-MA-na', 'I have a sister', 'The words change together: una hermana.'],
    ['¿Tienes hermanos?', 'TYEH-nes ehr-MA-nos', 'Do you have brothers or sisters?', '“Hermanos” covers both.'],
    ['No tengo hermanos', 'noh TEN-go ehr-MA-nos', 'I don’t have brothers or sisters', 'Put “no” in front, as before.']
  ],
  scene: 'Family talk', lines: [['A', '¿Tienes hermanos?', 'Do you have brothers or sisters?'], ['B', 'Sí, tengo una hermana. ¿Y tú?', 'Yes, I have a sister. And you?'], ['A', 'Tengo dos hermanos.', 'I have two brothers.'], ['B', '¿Son estudiantes?', 'Are they students?'], ['A', 'Sí, son estudiantes.', 'Yes, they’re students.']],
  swaps: [['Tengo un hermano', 'I have a brother', [['I have two brothers.', 'Tengo dos hermanos.'], ['I have a book.', 'Tengo un libro.'], ['I don’t have the keys.', 'No tengo las llaves.']]], ['¿Tienes hermanos?', 'Do you have brothers or sisters?', [['Do you have the keys?', '¿Tienes las llaves?'], ['Do you have a table for two?', '¿Tienes una mesa para dos?']]]],
  note: 'You know this pattern from *hablo* and *hablas*: -o for “I”, -s for “you”. *Tengo* (I have), *tienes* (you have).',
  write: { intro: 'Write one to three lines about your brothers and sisters, or about things you have.', model: 'Tengo un hermano. Mi hermano se llama Carlos.' }
});

day(13, 'What do you do?', 'Say what you do', {
  first: [
    ['¿A qué te dedicas?', 'a KEH teh deh-DEE-kas', 'What do you do for a living?', 'Learn it whole.'],
    ['Trabajo en una oficina', 'tra-BA-ho en OO-na o-fee-[[THEE||SEE]]-na', 'I work in an office', 'The j is a strong h from the throat.'],
    ['¿Trabajas aquí?', 'tra-BA-has a-KEE', 'Do you work here?', 'The -s for “you” again.']
  ],
  scene: 'In an office building', lines: [['A', 'Hola. ¿Trabajas aquí?', 'Hi. Do you work here?'], ['B', 'No, no trabajo aquí. Soy estudiante.', 'No, I don’t work here. I’m a student.'], ['A', 'Muy bien.', 'Very good.'], ['B', '¿Y tú? ¿A qué te dedicas?', 'And you? What do you do?'], ['A', 'Trabajo en una oficina, en Madrid.', 'I work in an office, in Madrid.']],
  swaps: [['Trabajo en una oficina', 'I work in an office', [['I work in Madrid.', 'Trabajo en Madrid.'], ['I work here.', 'Trabajo aquí.'], ['I don’t work in an office.', 'No trabajo en una oficina.']]], ['¿Trabajas aquí?', 'Do you work here?', [['Do you work in an office?', '¿Trabajas en una oficina?'], ['You work in Madrid, right?', 'Trabajas en Madrid, ¿verdad?']]]],
  note: '*Trabajo* and *trabajas* follow *hablo* and *hablas* exactly. When you learn one verb of this kind, you can say many more.',
  read: { title: 'La oficina de Marta', text: [['Me llamo Marta. Trabajo en una oficina.', 'My name is Marta. I work in an office.'], ['La oficina es grande.', 'The office is big.'], ['Tengo dos amigos aquí: Ana y Carlos.', 'I have two friends here: Ana and Carlos.'], ['Ana es de México. Carlos es de Madrid.', 'Ana is from Mexico. Carlos is from Madrid.'], ['¿Y tú? ¿A qué te dedicas?', 'And you? What do you do?']] },
  extra: LT('7-8')
});

day(14, 'The whole conversation', 'Meet someone and keep talking, with nothing new to learn', {
  first: [],
  scene: 'Coffee with Marta', lines: [['A', 'Hola. Me llamo Marta. ¿Y tú?', 'Hi. My name is Marta. And you?'], ['B', 'Me llamo {name}. Mucho gusto.', 'My name is {name}. Nice to meet you.'], ['A', '¿De dónde eres?', 'Where are you from?'], ['B', 'Soy de {place}. Hablo un poco de español.', 'I’m from {Place}. I speak a little Spanish.'], ['A', '¡Muy bien! ¿A qué te dedicas?', 'Very good! What do you do?'], ['B', 'Soy estudiante. ¿Y tú?', 'I’m a student. And you?'], ['A', 'Trabajo en una oficina. ¿Un café?', 'I work in an office. A coffee?'], ['B', 'Sí, por favor. ¡Gracias!', 'Yes, please. Thank you!']],
  read: { title: 'Me llamo Marta', text: [['Me llamo Marta y soy de México.', 'My name is Marta and I’m from Mexico.'], ['Trabajo en una oficina, en Madrid.', 'I work in an office, in Madrid.'], ['Tengo un hermano. Se llama Carlos y es estudiante.', 'I have a brother. His name is Carlos and he’s a student.'], ['Tengo una casa. No es grande.', 'I have a house. It’s not big.'], ['Mi amiga Ana es de aquí. Habla inglés y español.', 'My friend Ana is from here. She speaks English and Spanish.'], ['¿Y tú? ¿Quién eres?', 'And you? Who are you?']] },
  write: { intro: 'Write everything you can now say about yourself: name, place, languages, work or study, family.', model: 'Me llamo {name} y soy de {place}. Soy estudiante. Hablo inglés y un poco de español. Tengo un hermano.' },
  extra: DS
});
})();
