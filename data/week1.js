/* Week 1 course content.
   Markup: *hola* = tappable Spanish audio, **x** = bold, [[Spain||Latin America]] = variant text.
   Multiple choice: the first option is the correct one (the app shuffles them).
   only:'es' / only:'la' = shown for that variant only. */
window.COURSE = window.COURSE || { weeks: [], lessons: [], checks: {}, mocks: {} };
COURSE.totalDays = 119;
COURSE.plan = [
  ['1-2', 'Sounds, greetings, ser, gender, numbers'], ['3-4', 'Regular verbs, tener, family, descriptions'],
  ['5-6', 'Gustar, questions, hobbies, food'], ['7-8', 'Estar, hay, places, directions'],
  ['9', 'Review and mock test 1'], ['10-11', 'Irregular verbs, time, daily routine'],
  ['12-13', 'Ir a + verb, querer, poder, invitations'], ['14-15', 'Shopping, travel, weather, object pronouns'],
  ['16', 'A first taste of the past tense'], ['17', 'Review and mock test 2']
];
COURSE.weeks.push({ n: 1, title: 'First contact', can: 'Greet people, introduce yourself, and fill in a simple form.' });

COURSE.lessons.push(
{
  id: 'w1d1', week: 1, day: 1, title: 'Sounds and greetings', can: 'Greet someone and read Spanish words aloud',
  teach: [
    { h: 'Five vowels, five sounds', p: 'Spanish spelling is reliable: once you know the rules, you can read almost any word aloud. Start with the vowels. Each has one short, steady sound that never slides the way English vowels do.',
      table: [['Letter', 'Sounds like', 'Example'], ['a', 'f<u>a</u>ther', '*casa*'], ['e', 'm<u>e</u>t', '*mesa*'], ['i', 'mach<u>i</u>ne', '*sí*'], ['o', '<u>o</u>r, cut short', '*no*'], ['u', 'r<u>u</u>le', '*tú*']] },
    { h: 'Letters that surprise English speakers', table: [['Letter', 'Sound', 'Example'], ['h', 'always silent', '*hola*'], ['j, and g before e/i', 'a strong, throaty h', '*jamón*, *gente*'], ['ñ', 'ny in ca<u>ny</u>on', '*mañana*'], ['ll', 'y in <u>y</u>es', '*me llamo*'], ['qu', 'k (the u is silent)', '*¿qué?*'], ['v', 'the same as b', '*vale*'], ['z, and c before e/i', '[[th in <u>th</u>ink||s in <u>s</u>un]]', '*gracias*'], ['rr, and r at the start', 'rolled', '*perro*']] },
    { h: 'Greetings', ex: [['Hola, ¿qué tal?', 'Hi, how’s it going?'], ['Buenos días.', 'Good morning.'], ['Buenas tardes.', 'Good afternoon.'], ['Buenas noches.', 'Good evening / good night.'], ['Muy bien, gracias. ¿Y tú?', 'Very well, thanks. And you?'], ['Hasta luego.', 'See you later.']],
      tip: 'Spanish opens questions with ¿ and exclamations with ¡. It’s *buenos días* but *buenas tardes*: the ending changes because *día* is masculine and *tarde* is feminine. Day 4 explains this.' }
  ],
  cards: [['Hola, ¿qué tal?', 'Hi, how’s it going?'], ['Buenos días.', 'Good morning.'], ['Buenas tardes.', 'Good afternoon.'], ['Buenas noches.', 'Good evening. / Good night.'], ['Muy bien, gracias. ¿Y tú?', 'Very well, thanks. And you?'], ['Por favor.', 'Please.'], ['De nada.', 'You’re welcome.'], ['Perdón, no entiendo.', 'Sorry, I don’t understand.'], ['Más despacio, por favor.', 'More slowly, please.'], ['Hasta luego.', 'See you later.']],
  drills: [
    { t: 'mc', q: 'It’s 9 a.m. and you walk into a shop. What do you say?', o: [['Buenos días.', 'Right: this is the morning greeting.'], ['Buenas noches.', 'This is for the evening and night.'], ['Hasta luego.', 'This means “see you later”, so it’s for leaving.'], ['De nada.', 'This is the reply to “thank you”.']] },
    { t: 'mc', q: 'Which letter is silent in *hola*?', o: [['h', 'Right: h is always silent in Spanish.'], ['o', 'Every vowel here is pronounced.'], ['l', 'A single l is pronounced much as in English.'], ['a', 'Every vowel here is pronounced.']] },
    { t: 'mc', q: 'Someone says *Gracias*. You reply:', o: [['De nada.', 'Right: “you’re welcome”.'], ['Por favor.', 'This means “please”.'], ['Perdón.', 'This means “sorry” or “excuse me”.'], ['¿Qué tal?', 'This asks how someone is.']] },
    { t: 'listen', say: 'Buenas tardes', q: 'What did you hear?', o: [['Buenas tardes', 'Right: good afternoon.'], ['Buenas noches', 'That ends in no-ches, not tar-des.'], ['Buenos días', 'That starts with buenos, with an o.'], ['Hasta luego', 'That is a goodbye.']] },
    { t: 'type', q: 'Write in Spanish: Please.', a: ['Por favor'], why: '*Por favor* is always two words.' },
    { t: 'order', q: 'Very well, thanks. And you?', a: 'Muy bien, gracias. ¿Y tú?', why: '*Muy* (very) goes before *bien* (well).' },
    { t: 'mc', q: 'In *¿qué?*, the letters qu sound like:', o: [['k', 'Right: qu is just k, and the u is silent.'], ['kw', 'That is the English habit from words like “queen”.'], ['ch', 'Spanish writes that sound ch, as in *noche*.'], ['s', 'Qu is never an s sound.']] },
    { t: 'dict', say: 'Hasta luego', q: 'Listen and write what you hear.', why: 'The h is silent, so you hear “asta” but write *hasta*.' }
  ],
  dialogue: { title: 'On the stairs', lines: [['A', 'Hola, buenos días.', 'Hi, good morning.'], ['B', 'Buenos días. ¿Qué tal?', 'Good morning. How’s it going?'], ['A', 'Muy bien, gracias. ¿Y tú?', 'Very well, thanks. And you?'], ['B', 'Bien, bien. Hasta luego.', 'Good, good. See you later.'], ['A', '¡Hasta luego!', 'See you later!']] },
  link: ['Language Transfer: Complete Spanish, tracks 1-2', 'https://www.languagetransfer.org/complete-spanish'],
  reading: 'animales',
  practice: { t: 'speak', title: 'Shadow the greetings', intro: 'Play each line, then say it straight after the voice. Copy the rhythm as well as the sounds.', lines: ['Hola, buenos días.', '¿Qué tal?', 'Muy bien, gracias. ¿Y tú?', 'Perdón, no entiendo.', 'Más despacio, por favor.', 'Hasta luego.'], check: ['My vowels were short and steady', 'I kept the h silent', 'I said each line without looking'] }
},
{
  id: 'w1d2', week: 1, day: 2, title: 'What’s your name?', can: 'Say who you are and ask someone’s name',
  teach: [
    { h: 'Two ways to give your name', ex: [['Me llamo Alex.', 'My name is Alex. (literally: I call myself Alex)'], ['Soy Alex.', 'I’m Alex.'], ['¿Cómo te llamas?', 'What’s your name?']], tip: 'Don’t mix them. “Me llamo es Alex” is a very common beginner mistake.' },
    { h: 'Ser: the singular forms', p: '*Ser* means “to be”. Use it for who or what someone is.', table: [['Person', 'Ser', 'Example'], ['yo (I)', '*soy*', '*Yo soy Marta.*'], ['tú (you)', '*eres*', '*Tú eres Carlos.*'], ['él / ella (he / she)', '*es*', '*Ella es Ana.*'], ['usted (you, formal)', '*es*', '*¿Usted es el señor Ruiz?*']] },
    { h: 'Drop the pronoun', p: 'The verb already shows who you mean, so *Soy Alex* is more natural than *Yo soy Alex*. Add the pronoun for contrast: *Yo soy Alex y ella es Marta.*' },
    { h: 'Tú or usted?', p: 'Use *tú* with friends, family, and people your age. Use *usted* to show respect, for example with an older stranger. *Usted* takes the same verb form as he and she: *¿Cómo se llama usted?*' },
    { h: 'Where the stress falls', p: 'If a word ends in a vowel, n, or s, stress the second-to-last syllable: *ca-sa*, *gra-cias*. Otherwise stress the last: *us-ted*. A written accent overrides both rules: *a-diós*, *per-dón*.' }
  ],
  cards: [['¿Cómo te llamas?', 'What’s your name? (informal)'], ['Me llamo Alex.', 'My name is Alex.'], ['¿Cómo se llama usted?', 'What’s your name? (formal)'], ['Encantado. / Encantada.', 'Pleased to meet you. (a man says / a woman says)'], ['Mucho gusto.', 'Nice to meet you. (anyone)'], ['Tú eres Marta, ¿verdad?', 'You’re Marta, right?'], ['Ella es mi amiga.', 'She’s my friend.'], ['Él es mi hermano.', 'He’s my brother.'], ['¿Quién es?', 'Who is it? / Who is he or she?'], ['Soy yo.', 'It’s me.']],
  drills: [
    { t: 'mc', q: '___ Carlos. (I’m Carlos.)', o: [['Soy', 'Right: the *yo* form of *ser*.'], ['Es', 'This is he, she, or formal you.'], ['Eres', 'This is informal you.'], ['Me llamo es', 'Use *me llamo* or *soy*, never *me llamo* plus *es*.']] },
    { t: 'mc', q: 'You meet your friend’s grandmother. How do you ask her name?', o: [['¿Cómo se llama usted?', 'Right: this is the respectful form.'], ['¿Cómo te llamas?', 'Correct Spanish, but informal.'], ['¿Quién eres?', 'This is “who are you?”, which is informal and abrupt.'], ['¿Cómo me llamo?', 'This asks “what’s my name?”']] },
    { t: 'type', q: 'Complete: Tú ___ Marta, ¿verdad?', a: ['eres'], why: '*Tú* goes with *eres*.' },
    { t: 'mc', q: 'Why is *Soy Ana* usually better than *Yo soy Ana*?', o: [['The verb already shows the person', 'Right: *soy* can only mean “I am”.'], ['*Yo* is rude', 'It isn’t rude, just often unnecessary.'], ['*Yo* is only for men', '*Yo* works for everyone.'], ['*Yo soy* is ungrammatical', 'It’s correct, and useful for contrast.']] },
    { t: 'order', q: 'She is my friend.', a: 'Ella es mi amiga', why: 'The word order matches English.' },
    { t: 'listen', say: '¿Cómo te llamas?', q: 'What is the speaker asking?', o: [['Your name', 'Right: “what’s your name?”'], ['How you are', 'That would be *¿Qué tal?*'], ['Who she is', 'That would be *¿Quién es?*'], ['Where you’re from', 'You’ll learn that tomorrow.']] },
    { t: 'type', q: 'Write in Spanish: My name is Alex.', a: ['Me llamo Alex', 'Soy Alex', 'Yo me llamo Alex', 'Mi nombre es Alex', 'Yo soy Alex'], why: '*Me llamo Alex* is the most common way. *Soy Alex* also works.' },
    { t: 'mc', q: 'Which syllable is stressed in *usted*?', o: [['The last: us-TED', 'Right: it ends in d, so the last syllable is stressed.'], ['The first: US-ted', 'That applies to words ending in a vowel, n, or s.'], ['Both equally', 'Spanish words have one main stress.'], ['It depends on the sentence', 'Word stress is fixed.']] }
  ],
  dialogue: { title: 'At a party', lines: [['A', 'Hola, soy Marta. ¿Cómo te llamas?', 'Hi, I’m Marta. What’s your name?'], ['B', 'Me llamo Carlos.', 'My name is Carlos.'], ['A', 'Encantada, Carlos.', 'Pleased to meet you, Carlos.'], ['B', 'Mucho gusto. ¿Y ella? ¿Quién es?', 'Nice to meet you. And her? Who is she?'], ['A', 'Ella es Ana, mi amiga.', 'She’s Ana, my friend.']] },
  link: ['Language Transfer: Complete Spanish, tracks 3-4', 'https://www.languagetransfer.org/complete-spanish'],
  reading: 'leer',
  practice: { t: 'write', title: 'Your first message', intro: 'Write a message to a new classmate in 2-3 short sentences. Greet them, say your name, and ask theirs.', model: 'Hola, ¿qué tal? Me llamo Alex. ¿Cómo te llamas?', check: ['I opened my question with ¿', 'I used *me llamo* or *soy*, not both together', 'I ended politely or with a question'] }
},
{
  id: 'w1d3', week: 1, day: 3, title: 'Where are you from?', can: 'Say where you’re from and what you speak',
  teach: [
    { h: 'Ser: the plural forms', table: [['Person', 'Ser', 'Example'], ['nosotros / nosotras (we)', '*somos*', '*Somos amigos.*'], ['[[vosotros / vosotras (you all, informal)||ustedes (you all)]]', '[[*sois*||*son*]]', '[[*¿Sois de Madrid?*||*¿Ustedes son de Lima?*]]'], ['ellos / ellas (they)', '*son*', '*Son de México.*']],
      tip: '[[In Spain, *vosotros* is the everyday “you all”, and *ustedes* is the formal one. Latin America uses *ustedes* for both.||Latin America uses *ustedes* for every “you all”. In Spain you’ll also hear the informal *vosotros sois*.]]' },
    { h: 'Ser de: origin', p: 'Use *ser* + *de* for where someone is from. In questions, *de* goes first: *¿De dónde eres?*', ex: [['¿De dónde eres?', 'Where are you from?'], ['Soy de Bangladés.', 'I’m from Bangladesh.'], ['Marta es de España.', 'Marta is from Spain.']] },
    { h: 'Nationalities', p: 'These take no capital letter. Most change for gender, but those ending in -í or -e don’t.', table: [['Country', 'Man', 'Woman'], ['España', '*español*', '*española*'], ['México', '*mexicano*', '*mexicana*'], ['Bangladés', '*bangladesí*', '*bangladesí*'], ['Estados Unidos', '*estadounidense*', '*estadounidense*']] },
    { h: 'Saying no', p: 'Put *no* before the verb. You don’t need a word for “do”.', ex: [['No soy de aquí.', 'I’m not from here.'], ['No, no soy español.', 'No, I’m not Spanish.'], ['Hablo un poco de español.', 'I speak a little Spanish.']] }
  ],
  cards: [['¿De dónde eres?', 'Where are you from? (informal)'], ['Soy de Bangladés.', 'I’m from Bangladesh.'], ['No soy de aquí.', 'I’m not from here.'], ['Somos estudiantes.', 'We’re students.'], ['[[¿Sois de Madrid?||¿Ustedes son de Lima?]]', '[[Are you all from Madrid?||Are you all from Lima?]]'], ['Ellos son de México.', 'They’re from Mexico.'], ['Ella es española.', 'She’s Spanish.'], ['Hablo un poco de español.', 'I speak a little Spanish.'], ['Hablo inglés y bengalí.', 'I speak English and Bengali.'], ['¿Hablas inglés?', 'Do you speak English?']],
  drills: [
    { t: 'mc', q: 'Nosotros ___ estudiantes.', o: [['somos', 'Right: the *nosotros* form.'], ['son', 'This is for they or *ustedes*.'], ['soy', 'This is for I.'], ['eres', 'This is for informal you, one person.']] },
    { t: 'mc', q: 'How do you say “I’m not from here”?', o: [['No soy de aquí.', 'Right: *no* goes directly before the verb.'], ['Soy no de aquí.', '*No* can’t follow the verb here.'], ['No de aquí.', 'The verb is missing.'], ['No soy aquí.', '“From” needs *de*.']] },
    { t: 'type', q: 'Write in Spanish: Where are you from? (informal)', a: ['¿De dónde eres?', '¿De dónde eres tú?', '¿Tú de dónde eres?'], why: 'Spanish can’t leave “from” at the end, so *de* starts the question.' },
    { t: 'mc', only: 'es', q: 'You ask two friends in Spain: ¿___ de Madrid?', o: [['Sois', 'Right: the *vosotros* form.'], ['Eres', 'This is for one person.'], ['Son', 'This is for they, or a formal group.'], ['Somos', 'This is for we.']] },
    { t: 'mc', only: 'la', q: 'You ask two friends in Peru: ¿Ustedes ___ de Lima?', o: [['son', 'Right: *ustedes* takes *son*.'], ['eres', 'This is for one person.'], ['sois', 'This goes with *vosotros*, used in Spain.'], ['somos', 'This is for we.']] },
    { t: 'mc', q: 'Marta is from Spain. Marta es ___.', o: [['española', 'Right: feminine, with no capital letter.'], ['español', 'This is the masculine form.'], ['Española', 'Nationalities aren’t capitalised in Spanish.'], ['España', 'This is the country.']] },
    { t: 'listen', say: 'Son de México', q: 'Who is from Mexico?', o: [['They are', 'Right: *son* is “they are”.'], ['I am', 'That would be *soy*.'], ['We are', 'That would be *somos*.'], ['She is', 'That would be *es*.']] },
    { t: 'order', q: 'I speak a little Spanish.', a: 'Hablo un poco de español', why: '“A little” before a language is *un poco de*.' },
    { t: 'dict', say: 'Somos estudiantes', q: 'Listen and write what you hear.', why: 'Spanish avoids starting a word with s + consonant, so it’s **es**tudiante, not “studiante”.' }
  ],
  dialogue: { title: 'A language exchange', lines: [['A', 'Hola. ¿De dónde eres?', 'Hi. Where are you from?'], ['B', 'Soy de Bangladés. ¿Y tú?', 'I’m from Bangladesh. And you?'], ['A', 'Soy española, de Sevilla. ¿Hablas inglés?', 'I’m Spanish, from Seville. Do you speak English?'], ['B', 'Sí. Hablo inglés, bengalí y un poco de español.', 'Yes. I speak English, Bengali, and a little Spanish.'], ['A', '¡Muy bien!', 'Very good!']] },
  link: ['Dreaming Spanish: pick a Superbeginner video', 'https://www.dreaming.com/spanish'],
  reading: 'discipulo',
  practice: { t: 'role', title: 'Role-play: meeting a traveller', intro: 'Play the question, answer aloud, then compare with the example. Your answers can be different.', turns: [['Hola, ¿qué tal?', 'Muy bien, gracias. ¿Y tú?'], ['Bien, gracias. ¿Cómo te llamas?', 'Me llamo Alex.'], ['Mucho gusto. ¿De dónde eres?', 'Soy de Bangladés. ¿Y tú?'], ['Soy de México. ¿Hablas inglés?', 'Sí, hablo inglés y un poco de español.']], check: ['I answered every question aloud', 'I asked something back', 'I used *soy de* for my country'] }
},
{
  id: 'w1d4', week: 1, day: 4, title: 'Gender and articles', can: 'Use el, la, un and una with everyday things',
  teach: [
    { h: 'Every noun has a gender', p: 'It’s a grammar category, and mostly has nothing to do with the object itself. Always learn a noun together with *el* or *la*.', table: [['', 'the', 'a / an', 'the (plural)'], ['Masculine', '*el libro*', '*un libro*', '*los libros*'], ['Feminine', '*la mesa*', '*una mesa*', '*las mesas*']] },
    { h: 'Good clues', p: 'The ending usually tells you.', table: [['Ending', 'Usually', 'Examples'], ['-o', 'masculine', '*el libro*, *el amigo*'], ['-a', 'feminine', '*la casa*, *la mesa*'], ['-ción, -dad', 'feminine', '*la canción*, *la ciudad*'], ['-e or consonant', 'either: learn it', '*la noche*, *el hotel*']] },
    { h: 'Exceptions worth knowing now', ex: [['el día', 'the day'], ['el problema', 'the problem'], ['la mano', 'the hand'], ['la foto', 'the photo (short for fotografía)']], tip: '*El agua* is feminine but takes *el*, because *la agua* would run two stressed a sounds together. The plural is normal: *las aguas*.' },
    { h: 'Plurals', p: 'Add -s after a vowel: *casa*, *casas*. Add -es after a consonant: *hotel*, *hoteles*. A final -z becomes -ces: *lápiz*, *lápices*.' }
  ],
  cards: [['¿Qué es esto?', 'What is this?'], ['Es un libro.', 'It’s a book.'], ['Una mesa para dos, por favor.', 'A table for two, please.'], ['La casa es grande.', 'The house is big.'], ['Es un problema.', 'It’s a problem.'], ['Los amigos de Ana', 'Ana’s friends'], ['Es la mano.', 'It’s the hand.'], ['El agua, por favor.', 'The water, please.'], ['Es mi [[móvil||celular]].', 'It’s my mobile phone.'], ['Las llaves de la casa', 'the house keys']],
  drills: [
    { t: 'mc', q: '___ mesa es grande.', o: [['La', 'Right: *mesa* is feminine and singular.'], ['El', 'This is masculine; *mesa* is feminine.'], ['Las', 'This is plural, but there is one table.'], ['Los', 'This is masculine and plural.']] },
    { t: 'mc', q: 'Es ___ problema.', o: [['un', 'Right: *problema* is masculine despite its -a.'], ['una', 'The trap: many words ending in -ma are masculine.'], ['la', 'Wrong gender, and it means “the”.'], ['unos', 'This is plural.']] },
    { t: 'type', q: 'Make it plural: el hotel', a: ['los hoteles'], why: 'Consonant ending: add -es. *El* becomes *los*.' },
    { t: 'mc', q: 'Which word is feminine?', o: [['ciudad', 'Right: words ending in -dad are feminine.'], ['día', 'It ends in -a, but it’s *el día*.'], ['libro', 'It’s *el libro*.'], ['problema', 'It’s *el problema*.']] },
    { t: 'type', q: 'Add “the”: ___ mano', a: ['la'], why: '*La mano* is a common exception: it ends in -o but is feminine.' },
    { t: 'mc', q: 'What is the plural of *lápiz* (pencil)?', o: [['lápices', 'Right: z changes to c before e.'], ['lápizes', 'The -es is right, but z becomes c.'], ['lápizs', 'After a consonant, add -es.'], ['lápiz', 'The word does change.']] },
    { t: 'listen', say: 'Los libros', q: 'One or more than one?', o: [['More than one', 'Right: *los* and the final -s are plural.'], ['One', 'One would be *el libro*.']] },
    { t: 'order', q: 'A table for two, please.', a: 'Una mesa para dos, por favor', why: '*Mesa* is feminine, so it takes *una*.' }
  ],
  dialogue: { title: 'What’s this?', lines: [['A', '¿Qué es esto?', 'What is this?'], ['B', 'Es una foto de mi ciudad.', 'It’s a photo of my city.'], ['A', '¿Y las llaves?', 'And the keys?'], ['B', 'Son las llaves de la casa.', 'They’re the house keys.'], ['A', '¿Es un problema?', 'Is it a problem?'], ['B', 'No, no es un problema.', 'No, it’s not a problem.']] },
  link: ['Language Transfer: Complete Spanish, tracks 5-6', 'https://www.languagetransfer.org/complete-spanish'],
  reading: 'cocinando',
  practice: { t: 'write', title: 'Label your room', intro: 'Write six things you can see, each with un or una. Then rewrite three of them in the plural with los or las.', model: 'un libro, una mesa, un móvil, una foto, una silla, un lápiz\nlos libros, las mesas, los lápices', check: ['Every noun has an article', 'I checked the gender of anything I was unsure of', 'My plurals end in -s or -es'] }
},
{
  id: 'w1d5', week: 1, day: 5, title: 'Numbers and age', can: 'Count to 30, say your age, and give a phone number',
  teach: [
    { h: '0 to 15', p: '*cero*, *uno*, *dos*, *tres*, *cuatro*, *cinco*, *seis*, *siete*, *ocho*, *nueve*, *diez*, *once*, *doce*, *trece*, *catorce*, *quince*' },
    { h: '16 to 30', p: 'These are built from ten or twenty plus a number, written as one word: *dieciséis*, *diecisiete*, *dieciocho*, *diecinueve*, *veinte*, *veintiuno*, *veintidós*, *veintitrés*, *veinticuatro*, *veinticinco*, *veintiséis*, *veintisiete*, *veintiocho*, *veintinueve*, *treinta*',
      tip: 'Before a masculine noun, *uno* becomes *un*: *un libro*, *veintiún años*. Before a feminine noun it’s *una*.' },
    { h: 'Tener: you “have” years', p: 'Age uses *tener* (to have), not *ser*.', table: [['Person', 'Tener'], ['yo', '*tengo*'], ['tú', '*tienes*'], ['él / ella / usted', '*tiene*']], ex: [['¿Cuántos años tienes?', 'How old are you?'], ['Tengo veinticinco años.', 'I’m twenty-five.'], ['Tengo dos hermanos.', 'I have two siblings (or brothers).']], tip: 'Keep the ñ in *años*. *Ano* without it means “anus”.' },
    { h: 'Phone numbers', p: 'You can say them digit by digit: *Mi número es el cero, uno, siete…*' }
  ],
  cards: [['¿Cuántos años tienes?', 'How old are you? (informal)'], ['Tengo veinticinco años.', 'I’m twenty-five years old.'], ['Ella tiene quince años.', 'She’s fifteen.'], ['¿Tienes hermanos?', 'Do you have any brothers or sisters?'], ['Tengo dos hermanos.', 'I have two siblings. / I have two brothers.'], ['No tengo [[coche||carro]].', 'I don’t have a car.'], ['¿Cuál es tu número de teléfono?', 'What’s your phone number?'], ['Son diez euros.', 'That’s ten euros.'], ['once, doce, trece, catorce, quince', '11, 12, 13, 14, 15'], ['veinte, treinta', '20, 30']],
  drills: [
    { t: 'mc', q: 'How do you say “I’m twenty”?', o: [['Tengo veinte años.', 'Right: you “have” twenty years.'], ['Soy veinte años.', 'This copies English. Age uses *tener*.'], ['Tengo veinte.', 'Fine as a short answer, but the full sentence needs *años*.'], ['Tienes veinte años.', 'This means “you are twenty”.']] },
    { t: 'type', q: 'Write in words: 15', a: ['quince'], why: '11 to 15 are irregular: once, doce, trece, catorce, quince.' },
    { t: 'listen', say: 'Doce', q: 'Which number?', o: [['12', 'Right: *doce*.'], ['2', 'That is *dos*.'], ['10', 'That is *diez*.'], ['13', 'That is *trece*.']] },
    { t: 'mc', q: '¿Cuántos años ___ Marta?', o: [['tiene', 'Right: the *ella* form.'], ['tienes', 'This is for *tú*.'], ['tengo', 'This is for *yo*.'], ['es', 'Age uses *tener*.']] },
    { t: 'type', q: 'Write in words: 22', a: ['veintidós'], why: 'It’s one word with an accent: *veintidós*.' },
    { t: 'listen', say: 'Veinticinco', q: 'Which number?', o: [['25', 'Right: *veinticinco*.'], ['15', 'That is *quince*.'], ['24', 'That is *veinticuatro*.'], ['27', 'That is *veintisiete*.']] },
    { t: 'mc', q: 'Tengo ___ hermano.', o: [['un', 'Right: *uno* shortens before a masculine noun.'], ['uno', 'This is for counting, not before a noun.'], ['una', '*Hermano* is masculine.'], ['unos', 'This is plural.']] },
    { t: 'order', q: 'How old are you?', a: '¿Cuántos años tienes?', why: 'Literally “how many years do you have?”' }
  ],
  dialogue: { title: 'Signing up at the gym', lines: [['A', '¿Cómo se llama usted?', 'What’s your name?'], ['B', 'Me llamo Ana López.', 'My name is Ana López.'], ['A', '¿Cuántos años tiene?', 'How old are you?'], ['B', 'Tengo veintitrés años.', 'I’m twenty-three.'], ['A', '¿Cuál es su número de teléfono?', 'What’s your phone number?'], ['B', 'Es el seis, uno, dos, cinco, cinco, cinco, cero, uno, ocho.', 'It’s 612 555 018.'], ['A', 'Gracias. Son veinte euros.', 'Thank you. That’s twenty euros.']] },
  link: ['Dreaming Spanish: a Superbeginner video about numbers or age', 'https://www.dreaming.com/spanish'],
  reading: 'clase',
  practice: { t: 'speak', title: 'Numbers aloud', intro: 'Play and repeat. Then count from 0 to 30 without the app, and say your own age and phone number.', lines: ['cero, uno, dos, tres, cuatro, cinco', 'seis, siete, ocho, nueve, diez', 'once, doce, trece, catorce, quince', 'dieciséis, diecisiete, dieciocho, diecinueve, veinte', '¿Cuántos años tienes?', 'Tengo veinticinco años.'], check: ['I counted 0-30 without help', 'I said my age with *tengo*', 'I said my phone number digit by digit'] }
},
{
  id: 'w1d6', week: 1, day: 6, title: 'Describing people and filling in a form', can: 'Describe people, name your job, and complete a form',
  teach: [
    { h: 'Adjectives agree', p: 'An adjective matches its noun in gender and number.', table: [['', 'Masculine', 'Feminine'], ['Singular', '*un chico alto*', '*una chica alta*'], ['Plural', '*chicos altos*', '*chicas altas*']], tip: 'Adjectives ending in -e, and most ending in a consonant, change only for plural: *una casa grande*, *dos casas grandes*.' },
    { h: 'Adjectives usually follow the noun', ex: [['una casa blanca', 'a white house'], ['un libro interesante', 'an interesting book'], ['Es una persona muy simpática.', 'He or she is a very nice person.']], tip: '*Persona* is always feminine, even when you’re talking about a man.' },
    { h: 'Jobs take no “a”', p: 'Say *Soy estudiante*, not *Soy un estudiante*. The article returns if you describe the job: *Es una profesora muy buena.*', ex: [['¿A qué te dedicas?', 'What do you do?'], ['Soy ingeniero. / Soy ingeniera.', 'I’m an engineer. (man / woman)'], ['Trabajo en una oficina.', 'I work in an office.']] },
    { h: 'Words on a form', table: [['Spanish', 'English'], ['*nombre*', 'first name'], ['*apellido(s)*', 'surname(s)'], ['*edad*', 'age'], ['*nacionalidad*', 'nationality'], ['*profesión*', 'occupation'], ['*correo electrónico*', 'email'], ['*firma*', 'signature']], tip: 'Need a spelling? Ask *¿Cómo se escribe?*' }
  ],
  cards: [['¿A qué te dedicas?', 'What do you do (for a living)?'], ['Soy estudiante.', 'I’m a student.'], ['Trabajo en una oficina.', 'I work in an office.'], ['Es una persona muy simpática.', 'He or she is a very nice person.'], ['Mis amigos son altos.', 'My friends are tall.'], ['Es un libro interesante.', 'It’s an interesting book.'], ['Es una casa blanca.', 'It’s a white house.'], ['¿Cómo se escribe?', 'How do you spell it?'], ['nombre y apellidos', 'first name and surnames'], ['¿Cuál es tu correo electrónico?', 'What’s your email address?']],
  drills: [
    { t: 'mc', q: 'Ana y Marta son ___.', o: [['altas', 'Right: feminine and plural.'], ['alta', 'This is singular; there are two people.'], ['altos', 'This is masculine, or for a mixed group.'], ['alto', 'This is masculine and singular.']] },
    { t: 'mc', q: 'How do you say “I’m a student”?', o: [['Soy estudiante.', 'Right: no article with a job or role.'], ['Soy un estudiante.', 'This copies English; drop the article.'], ['Tengo estudiante.', '*Tener* means to have.'], ['Es estudiante.', 'This means “he or she is a student”.']] },
    { t: 'order', q: 'It’s an interesting book.', a: 'Es un libro interesante', why: 'The adjective comes after the noun.' },
    { t: 'type', q: 'Complete: Es una casa ___. (white)', a: ['blanca'], why: '*Casa* is feminine, so *blanco* becomes *blanca*.' },
    { t: 'mc', q: 'Carlos es una persona muy ___.', o: [['simpática', 'Right: it agrees with *persona*, which is feminine.'], ['simpático', 'The trap: it agrees with *persona*, not with Carlos.'], ['simpáticas', 'This is plural.'], ['simpáticos', 'This is masculine and plural.']] },
    { t: 'mc', q: 'On a form, where do you write your surname?', o: [['Apellidos', 'Right.'], ['Nombre', 'This is your first name.'], ['Firma', 'This is your signature.'], ['Edad', 'This is your age.']] },
    { t: 'listen', say: '¿A qué te dedicas?', q: 'What is the speaker asking about?', o: [['Your job', 'Right: “what do you do?”'], ['Your age', 'That would be *¿Cuántos años tienes?*'], ['Your name', 'That would be *¿Cómo te llamas?*'], ['Your country', 'That would be *¿De dónde eres?*']] },
    { t: 'dict', say: 'Trabajo en una oficina', q: 'Listen and write what you hear.', why: '*Trabajo* means “I work”. The j is a throaty h sound.' }
  ],
  dialogue: { title: 'New at the office', lines: [['A', '¿Quién es la chica alta?', 'Who’s the tall girl?'], ['B', 'Es Marta. Es una persona muy simpática.', 'That’s Marta. She’s a very nice person.'], ['A', '¿A qué se dedica?', 'What does she do?'], ['B', 'Es ingeniera. ¿Y tú? ¿A qué te dedicas?', 'She’s an engineer. And you? What do you do?'], ['A', 'Soy estudiante, pero trabajo en una oficina pequeña.', 'I’m a student, but I work in a small office.']] },
  link: ['Language Transfer: Complete Spanish, tracks 7-8', 'https://www.languagetransfer.org/complete-spanish'],
  reading: 'escuela',
  practice: { t: 'form', title: 'Fill in a registration form', intro: 'Complete the form in Spanish. Your answers stay on this device.', fields: ['Nombre', 'Apellidos', 'Edad', 'Nacionalidad', 'Profesión', 'Lenguas'], extra: 'Ahora escribe dos frases sobre ti. (Now write two sentences about yourself.)', model: 'Soy de Daca y tengo veinticinco años. Soy estudiante y hablo bengalí, inglés y un poco de español.', check: ['My nationality has no capital letter', 'I left out *un/una* before my occupation', 'I used *tengo* for my age'] }
},
{
  id: 'w1d7', week: 1, day: 7, title: 'Review and catch up', can: 'Introduce yourself for 30 seconds without notes', review: true,
  teach: [
    { h: 'The week on one page', table: [['You want to...', 'Say'], ['greet someone', '*Hola, ¿qué tal?*'], ['give your name', '*Me llamo…* / *Soy…*'], ['say where you’re from', '*Soy de…*'], ['give your age', '*Tengo … años.*'], ['say what you do', '*Soy…* / *Trabajo en…*'], ['say what you speak', '*Hablo…*'], ['get help', '*Perdón, no entiendo. Más despacio, por favor.*']] },
    { h: 'Four traps to remember', p: '1. Age uses *tener*: *Tengo veinte años.*<br>2. No article with jobs: *Soy estudiante.*<br>3. *Me llamo* and *es* don’t go together.<br>4. *El problema* and *el día*, but *la mano* and *la foto*.' }
  ],
  cards: [], drills: 'mix',
  dialogue: { title: 'Everything together', lines: [['A', 'Hola, buenas tardes. Me llamo Marta. ¿Y tú?', 'Hi, good afternoon. My name is Marta. And you?'], ['B', 'Soy Alex. Mucho gusto.', 'I’m Alex. Nice to meet you.'], ['A', '¿De dónde eres, Alex?', 'Where are you from, Alex?'], ['B', 'Soy de Bangladés. Tengo veinticinco años y soy estudiante.', 'I’m from Bangladesh. I’m twenty-five and I’m a student.'], ['A', 'Hablas muy bien español.', 'You speak Spanish very well.'], ['B', 'Gracias, hablo un poco. Más despacio, por favor.', 'Thanks, I speak a little. More slowly, please.']] },
  link: ['Dreaming Spanish: any two Superbeginner videos', 'https://www.dreaming.com/spanish'],
  reading: 'haciendo',
  practice: { t: 'speak', title: 'Your 30-second introduction', intro: 'Listen to the example, then record your own version without notes: greeting, name, origin, age, occupation, and languages.', lines: ['Hola, buenos días. Me llamo Alex.', 'Soy de Bangladés y tengo veinticinco años.', 'Soy estudiante.', 'Hablo bengalí, inglés y un poco de español.', 'Mucho gusto.'], check: ['I spoke for about 30 seconds', 'I didn’t read from notes', 'I used *soy*, *tengo* and *hablo* correctly', 'Someone could understand my name and country'] }
}
);

/* Checkpoint: d = the lesson each question tests */
COURSE.checks[1] = [
  { d: 'w1d1', t: 'mc', q: 'It’s 9 p.m. How do you greet someone?', o: [['Buenas noches', 'Used from evening onwards.'], ['Buenos días', 'This is for the morning.'], ['Hasta luego', 'This is a goodbye.'], ['Por favor', 'This means “please”.']] },
  { d: 'w1d1', t: 'type', q: 'Write in Spanish: I don’t understand.', a: ['No entiendo', 'Yo no entiendo', 'Perdón, no entiendo', 'No comprendo'], why: '*No* goes before the verb.' },
  { d: 'w1d1', t: 'listen', say: 'Más despacio, por favor', q: 'What does the speaker want?', o: [['You to speak more slowly', '*Más despacio* is “more slowly”.'], ['You to repeat your name', 'There’s no question about a name.'], ['A table', 'That would include *una mesa*.'], ['To say goodbye', 'That would be *hasta luego*.']] },
  { d: 'w1d2', t: 'mc', q: '¿Cómo ___ llamas?', o: [['te', '*Te llamas* goes with *tú*.'], ['se', '*Se* goes with *llama*.'], ['me', '*Me* goes with *llamo*.'], ['tú', 'The verb needs *te*.']] },
  { d: 'w1d2', t: 'mc', q: 'Ella ___ mi amiga.', o: [['es', 'The *ella* form of *ser*.'], ['eres', 'This is for *tú*.'], ['soy', 'This is for *yo*.'], ['son', 'This is for they.']] },
  { d: 'w1d2', t: 'mc', q: 'Which sentence is wrong?', o: [['Me llamo es Ana.', '*Me llamo* already contains the verb.'], ['Me llamo Ana.', 'This is correct.'], ['Soy Ana.', 'This is correct.'], ['Yo soy Ana.', 'This is correct, with emphasis on “I”.']] },
  { d: 'w1d3', t: 'type', q: 'Write in Spanish: We are from Mexico.', a: ['Somos de México', 'Nosotros somos de México', 'Nosotras somos de México'], why: '*Nosotros* takes *somos*, and origin takes *de*.' },
  { d: 'w1d3', t: 'mc', q: 'Carlos ___ español.', o: [['no es', '*No* goes before the verb.'], ['es no', '*No* can’t follow the verb.'], ['no', 'The verb is missing.'], ['no soy', 'This is for *yo*.']] },
  { d: 'w1d3', t: 'listen', say: '¿De dónde eres?', q: 'Which answer fits?', o: [['Soy de Bangladés.', 'The question is where you’re from.'], ['Me llamo Alex.', 'This answers a question about your name.'], ['Tengo veinte años.', 'This answers a question about your age.'], ['Muy bien, gracias.', 'This answers “how are you?”']] },
  { d: 'w1d4', t: 'mc', q: '___ días', o: [['Los', '*Día* is masculine, and this is plural.'], ['Las', '*Día* ends in -a but is masculine.'], ['El', 'This is singular.'], ['La', 'This is feminine and singular.']] },
  { d: 'w1d4', t: 'type', q: 'Make it plural: la ciudad', a: ['las ciudades'], why: 'Consonant ending: add -es.' },
  { d: 'w1d4', t: 'mc', q: 'Es ___ foto.', o: [['una', '*Foto* is feminine, short for *fotografía*.'], ['un', '*Foto* ends in -o but is feminine.'], ['el', '*Foto* is feminine.'], ['unas', 'This is plural.']] },
  { d: 'w1d5', t: 'listen', say: 'Diecisiete', q: 'Which number?', o: [['17', '*Diecisiete*.'], ['16', 'That is *dieciséis*.'], ['7', 'That is *siete*.'], ['27', 'That is *veintisiete*.']] },
  { d: 'w1d5', t: 'mc', q: 'Mi hermano ___ quince años.', o: [['tiene', 'Age uses *tener*.'], ['es', 'This copies English.'], ['tengo', 'This is for *yo*.'], ['está', 'Age uses *tener*.']] },
  { d: 'w1d5', t: 'type', q: 'Write in words: 14', a: ['catorce'], why: 'once, doce, trece, **catorce**, quince' },
  { d: 'w1d6', t: 'mc', q: 'Son dos chicas ___.', o: [['simpáticas', 'Feminine and plural.'], ['simpática', 'This is singular.'], ['simpáticos', 'This is masculine or mixed.'], ['simpático', 'This is masculine and singular.']] },
  { d: 'w1d6', t: 'order', q: 'It’s a white house.', a: 'Es una casa blanca', why: 'The adjective follows the noun and agrees with it.' },
  { d: 'w1d6', t: 'mc', q: '¿A qué te dedicas?', o: [['Soy ingeniera.', 'The question is about your job.'], ['Soy de Sevilla.', 'This says where you’re from.'], ['Tengo dos hermanos.', 'This is about family.'], ['Encantada.', 'This is “pleased to meet you”.']] },
  { d: 'w1d4', t: 'dict', say: 'Las llaves de la casa', q: 'Listen and write what you hear.', why: '*Llaves* (keys) starts with ll.' },
  { d: 'w1d3', t: 'dict', say: 'Hablo un poco de español', q: 'Listen and write what you hear.', why: 'The h in *hablo* is silent.' }
];
