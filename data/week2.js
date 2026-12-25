/* Week 2. The markup is explained at the top of week1.js. */
(() => {
const LT = n => [`Language Transfer: Complete Spanish, tracks ${n}`, 'https://www.languagetransfer.org/complete-spanish'];
const DS = t => [`Dreaming Spanish: ${t}`, 'https://www.dreaming.com/spanish'];
COURSE.weeks.push({ n: 2, title: 'Things, numbers and dates', can: 'Point things out, say whose they are, and give dates, addresses, and phone numbers.' });
COURSE.lessons.push(
{
  id: 'w2d1', week: 2, day: 1, title: 'This, that, and colours', can: 'Point to things and say what colour they are',
  teach: [
    { h: 'This and that', p: 'These words match the noun in gender and number, and replace *el* or *la*.', table: [['', 'this / these', 'that / those'], ['Masculine', '*este libro*, *estos libros*', '*ese libro*, *esos libros*'], ['Feminine', '*esta casa*, *estas casas*', '*esa casa*, *esas casas*']], tip: 'For things far from both of you, there’s a third set: *aquel*, *aquella*, *aquellos*, *aquellas*. For now, just recognise it.' },
    { h: 'When you don’t know what it is', p: 'Use *esto* (this) or *eso* (that). They never go before a noun.', ex: [['¿Qué es esto?', 'What is this?'], ['Eso es un regalo.', 'That’s a present.']] },
    { h: 'Colours', p: 'Colours are adjectives, so they follow the noun and agree with it.', table: [['Change for gender and number', 'Change only for number'], ['*rojo*, *roja* (red)', '*azul*, *azules* (blue)'], ['*negro*, *negra* (black)', '*verde*, *verdes* (green)'], ['*blanco*, *blanca* (white)', '*gris*, *grises* (grey)'], ['*amarillo*, *amarilla* (yellow)', '*marrón*, *marrones* (brown)']], ex: [['¿De qué color es esa camisa?', 'What colour is that shirt?'], ['Estos zapatos son negros.', 'These shoes are black.']] }
  ],
  cards: [['¿Qué es eso?', 'What is that?'], ['Este libro es interesante.', 'This book is interesting.'], ['Esta camisa es azul.', 'This shirt is blue.'], ['Estos zapatos son negros.', 'These shoes are black.'], ['Esas flores son rojas.', 'Those flowers are red.'], ['¿De qué color es?', 'What colour is it?'], ['Ese bolso es muy bonito.', 'That bag is very pretty.'], ['Eso es un regalo.', 'That’s a present.'], ['una puerta verde', 'a green door'], ['Esta es mi amiga Ana.', 'This is my friend Ana.']],
  drills: [
    { t: 'mc', q: '___ casa es bonita. (This)', o: [['Esta', 'Right: *casa* is feminine and singular.'], ['Este', 'This is masculine.'], ['Esto', '*Esto* never goes before a noun.'], ['Estas', 'This is plural.']] },
    { t: 'mc', q: 'You find a strange object. You ask:', o: [['¿Qué es esto?', 'Right: use the neutral form for something unidentified.'], ['¿Qué es este?', 'This needs a masculine noun you both already know.'], ['¿Quién es esto?', '*Quién* is for people.'], ['¿Qué esto es?', 'The verb comes straight after *qué*.']] },
    { t: 'type', q: 'Complete: Las flores son ___. (red)', a: ['rojas'], why: 'Feminine and plural, like *flores*.' },
    { t: 'mc', q: 'Dos camisas ___', o: [['azules', 'Right: after a consonant, add -es.'], ['azul', 'This is singular.'], ['azulas', '*Azul* has no feminine form.'], ['azulos', '*Azul* has no -o form.']] },
    { t: 'order', q: 'These shoes are black.', a: 'Estos zapatos son negros', why: 'All four words are plural.' },
    { t: 'listen', say: 'Esos libros son verdes', q: 'What is the speaker describing?', o: [['Those green books', 'Right: *esos* is “those”.'], ['These green books', 'That would be *estos*.'], ['That green book', 'That would be *ese libro*.'], ['Those red books', '*Verdes* is green.']] },
    { t: 'type', q: 'Write in Spanish: that book', a: ['ese libro', 'aquel libro'], why: '*Ese* is masculine, like *libro*.' },
    { t: 'dict', say: 'Esta camisa es blanca', q: 'Listen and write what you hear.', why: '*Esta*, *camisa* and *blanca* all agree.' }
  ],
  dialogue: { title: 'At a market stall', lines: [['A', 'Perdón, ¿qué es esto?', 'Excuse me, what is this?'], ['B', 'Es un bolso de Marruecos.', 'It’s a bag from Morocco.'], ['A', 'Es muy bonito. ¿Y ese bolso rojo?', 'It’s very pretty. And that red bag?'], ['B', 'Ese es de España.', 'That one is from Spain.'], ['A', 'Este azul, por favor.', 'This blue one, please.'], ['B', 'Muy bien. Son quince euros.', 'Very good. That’s fifteen euros.']] },
  link: LT('9-10'), reading: 'ropa',
  practice: { t: 'speak', title: 'Point and say', intro: 'Repeat the lines. Then point to six things around you and name each one with its colour, using *este* or *esta*.', lines: ['Este libro es azul.', 'Esta mesa es blanca.', 'Estos zapatos son negros.', 'Esas flores son rojas.', '¿De qué color es esto?'], check: ['I matched *este* or *esta* to each noun', 'My colours agreed with the nouns', 'I described six real things'] }
},
{
  id: 'w2d2', week: 2, day: 2, title: 'Whose is it?', can: 'Say what belongs to whom',
  teach: [
    { h: 'My, your, his, her', p: 'These go before the noun, with no article. Add -s for more than one thing.', table: [['Owner', 'One thing', 'Several things'], ['my', '*mi libro*', '*mis libros*'], ['your (tú)', '*tu libro*', '*tus libros*'], ['his, her, their, your (usted)', '*su libro*', '*sus libros*']], tip: 'The -s counts the things, not the owners: *su casa* can be “their house”.' },
    { h: 'Our and your (plural)', p: '[[*Nuestro* and *vuestro* also change for gender.||*Nuestro* also changes for gender. Latin America uses *su* for “your” (you all); Spain also has *vuestro*.]]', table: [['Owner', 'Masculine', 'Feminine'], ['our', '*nuestro amigo*', '*nuestra casa*'], ['your (you all)', '[[*vuestro amigo*||*su amigo*]]', '[[*vuestra casa*||*su casa*]]']] },
    { h: 'No apostrophe s', p: 'Say “the book of Ana”: *el libro de Ana*. With *el*, *de* contracts to *del*: *la puerta del hotel*.', ex: [['¿De quién es este móvil?', 'Whose phone is this?'], ['Es de Carlos.', 'It’s Carlos’s.'], ['Es el coche de mi hermana.', 'It’s my sister’s car.']] }
  ],
  cards: [['¿De quién es este libro?', 'Whose book is this?'], ['Es de Carlos.', 'It’s Carlos’s.'], ['Mis amigos son de México.', 'My friends are from Mexico.'], ['¿Es tu bolso?', 'Is it your bag? (informal)'], ['Nuestra casa es pequeña.', 'Our house is small.'], ['Su nombre, por favor.', 'Your name, please. (formal)'], ['la puerta del hotel', 'the hotel door'], ['Es la hermana de Ana.', 'She’s Ana’s sister.'], ['Estos son mis padres.', 'These are my parents.'], ['¿Dónde están mis llaves?', 'Where are my keys?']],
  drills: [
    { t: 'mc', q: '___ amigos son simpáticos. (My)', o: [['Mis', 'Right: plural, because there are several friends.'], ['Mi', 'This is for one friend.'], ['Los mis', 'Don’t add an article before a possessive.'], ['Míos', 'This form doesn’t go before a noun.']] },
    { t: 'mc', q: 'How do you say “Ana’s house”?', o: [['la casa de Ana', 'Right: “the house of Ana”.'], ['Ana’s casa', 'Spanish has no apostrophe s.'], ['la Ana casa', 'You need *de*.'], ['su casa de Ana', 'Use *su* or *de Ana*, not both.']] },
    { t: 'type', q: 'Complete: la puerta ___ hotel (of the)', a: ['del'], why: '*De* + *el* always becomes *del*.' },
    { t: 'mc', q: 'Two parents talk about their one daughter: ___ hija', o: [['nuestra', 'Right: “our”, feminine because of *hija*.'], ['nuestro', '*Hija* is feminine.'], ['nuestras', 'There is only one daughter.'], ['nosotros', 'This means “we”.']] },
    { t: 'mc', q: '*Su libro* cannot mean:', o: [['my book', 'Right: that’s *mi libro*.'], ['his book', '*Su* covers his.'], ['their book', '*Su* covers their.'], ['your book (formal)', '*Su* goes with *usted*.']] },
    { t: 'order', q: 'Whose book is this?', a: '¿De quién es este libro?', why: 'Literally “of whom is this book?”' },
    { t: 'listen', say: 'Es el coche de mi hermana', q: 'Whose car is it?', o: [['My sister’s', 'Right: *de mi hermana*.'], ['My brother’s', 'That would be *de mi hermano*.'], ['Mine', 'That would be *mi coche*.'], ['Your sister’s', 'That would be *de tu hermana*.']] },
    { t: 'type', q: 'Write in Spanish: our house', a: ['nuestra casa'], why: '*Nuestra* agrees with *casa*.' }
  ],
  dialogue: { title: 'Lost property', lines: [['A', '¿De quién es este bolso?', 'Whose bag is this?'], ['B', 'Es de mi hermana.', 'It’s my sister’s.'], ['A', '¿Y estas llaves? ¿Son tus llaves?', 'And these keys? Are they your keys?'], ['B', 'No, no son mis llaves. Son de Carlos.', 'No, they’re not my keys. They’re Carlos’s.'], ['A', '¿Carlos es tu hermano?', 'Is Carlos your brother?'], ['B', 'No, es nuestro profesor.', 'No, he’s our teacher.']] },
  link: DS('a Superbeginner video'), reading: 'dos',
  practice: { t: 'write', title: 'People and their things', intro: 'Write five sentences about things that belong to you, a friend, and your family. Use at least one *mi*, one *mis*, one *su*, and one *de* + name.', model: 'Mi móvil es negro. Mis zapatos son blancos. Esta es Marta y su bolso es rojo. El coche de Carlos es viejo. Nuestra casa es pequeña.', check: ['No article before *mi*, *tu* or *su*', 'I used -s when there were several things', 'I used *de* + name, with no apostrophe'] }
},
{
  id: 'w2d3', week: 2, day: 3, title: 'Numbers to 100', can: 'Understand and give prices and numbers up to 100',
  teach: [
    { h: 'The tens', p: '*treinta* (30), *cuarenta* (40), *cincuenta* (50), *sesenta* (60), *setenta* (70), *ochenta* (80), *noventa* (90), *cien* (100)', tip: '60 and 70 differ by one sound: *sesenta* has s, like *seis*; *setenta* has t, like *siete*.' },
    { h: 'From 31 on: three words', p: 'Join tens and units with *y*: *treinta y uno*, *cuarenta y cinco*, *noventa y nueve*. Up to 29, it was one word: *veintinueve*.', ex: [['treinta y un libros', '31 books (uno becomes un)'], ['treinta y una casas', '31 houses']] },
    { h: 'Prices', ex: [['¿Cuánto es?', 'How much is it? (the total)'], ['¿Cuánto cuesta esta camisa?', 'How much does this shirt cost?'], ['¿Cuánto cuestan estos zapatos?', 'How much do these shoes cost?'], ['Son cuarenta y cinco euros.', 'That’s forty-five euros.']], tip: 'Use *cuesta* for one thing and *cuestan* for several.' }
  ],
  cards: [['¿Cuánto es?', 'How much is it? (the total)'], ['¿Cuánto cuesta esta camisa?', 'How much does this shirt cost?'], ['¿Cuánto cuestan estos zapatos?', 'How much do these shoes cost?'], ['Cuesta cincuenta euros.', 'It costs fifty euros.'], ['Son treinta y cinco euros.', 'That’s thirty-five euros.'], ['cuarenta, cincuenta, sesenta', '40, 50, 60'], ['setenta, ochenta, noventa, cien', '70, 80, 90, 100'], ['Es muy caro.', 'It’s very expensive.'], ['Es barato.', 'It’s cheap.'], ['Mi abuelo tiene setenta y dos años.', 'My grandfather is seventy-two.']],
  drills: [
    { t: 'listen', say: 'Sesenta y siete', q: 'Which number?', o: [['67', 'Right.'], ['77', 'That is *setenta y siete*, with a t.'], ['76', 'That is *setenta y seis*.'], ['66', 'That is *sesenta y seis*.']] },
    { t: 'type', q: 'Write in words: 45', a: ['cuarenta y cinco'], why: 'From 31 up, use three separate words.' },
    { t: 'mc', q: '¿Cuánto ___ estos zapatos?', o: [['cuestan', 'Right: several shoes, so plural.'], ['cuesta', 'This is for one item.'], ['es', 'This asks for a total.'], ['cuánto', 'You need a verb here.']] },
    { t: 'mc', q: 'How do you write 38?', o: [['treinta y ocho', 'Right.'], ['treintaiocho', 'You may see this, but three words is the standard form to learn.'], ['treinta ocho', 'The *y* is missing.'], ['tres y ocho', 'That is “3 and 8”.']] },
    { t: 'listen', say: 'Son cincuenta y nueve euros', q: 'How much is it?', o: [['€59', 'Right.'], ['€95', 'That is *noventa y cinco*.'], ['€69', 'That is *sesenta y nueve*.'], ['€49', 'That is *cuarenta y nueve*.']] },
    { t: 'type', q: 'Write in words: 100', a: ['cien'], why: 'Exactly 100 is *cien*.' },
    { t: 'mc', q: 'Tengo treinta y ___ libros.', o: [['un', 'Right: *uno* shortens before a masculine noun.'], ['uno', 'This is for counting without a noun.'], ['una', '*Libros* is masculine.'], ['unos', 'The number itself doesn’t become plural.']] },
    { t: 'order', q: 'How much does this shirt cost?', a: '¿Cuánto cuesta esta camisa?', why: '*Cuánto* comes first, then the verb.' }
  ],
  dialogue: { title: 'In a clothes shop', lines: [['A', 'Buenas tardes. ¿Cuánto cuesta esta camisa?', 'Good afternoon. How much does this shirt cost?'], ['B', 'Cuesta treinta y cinco euros.', 'It costs thirty-five euros.'], ['A', '¿Y estos zapatos?', 'And these shoes?'], ['B', 'Setenta y nueve euros.', 'Seventy-nine euros.'], ['A', 'Uf, es muy caro. Solo la camisa, por favor.', 'Oof, that’s very expensive. Just the shirt, please.'], ['B', 'Muy bien. Son treinta y cinco.', 'Very good. That’s thirty-five.']] },
  link: LT('11-12'), reading: 'contando',
  practice: { t: 'speak', title: 'Numbers at speed', intro: 'Repeat the lines. Then look at prices or page numbers around you and say ten of them aloud without stopping.', lines: ['treinta, cuarenta, cincuenta', 'sesenta, setenta, ochenta', 'noventa, cien', 'treinta y uno, cuarenta y dos, cincuenta y tres', '¿Cuánto cuesta? Cuesta sesenta y siete euros.'], check: ['I can tell *sesenta* from *setenta*', 'I said ten numbers without a long pause', 'I used *y* between tens and units'] }
},
{
  id: 'w2d4', week: 2, day: 4, title: 'Days of the week', can: 'Say what day it is and when things happen',
  teach: [
    { h: 'The seven days', p: '*lunes*, *martes*, *miércoles*, *jueves*, *viernes*, *sábado*, *domingo*', tip: 'Days take no capital letter, and in Spanish-speaking countries the week normally starts on *lunes*.' },
    { h: '“On” is el or los', p: 'Spanish doesn’t use *en* with days.', ex: [['El lunes tengo clase.', 'On Monday I have class.'], ['Los lunes tengo clase.', 'On Mondays I have class.'], ['Tengo clase de lunes a viernes.', 'I have class from Monday to Friday.']], tip: 'Monday to Friday don’t change in the plural: *el lunes*, *los lunes*. The weekend does: *los sábados*, *los domingos*.' },
    { h: 'Today and tomorrow', ex: [['¿Qué día es hoy?', 'What day is it today?'], ['Hoy es jueves.', 'Today is Thursday.'], ['Mañana es viernes.', 'Tomorrow is Friday.'], ['el fin de semana', 'the weekend']] }
  ],
  cards: [['¿Qué día es hoy?', 'What day is it today?'], ['Hoy es lunes.', 'Today is Monday.'], ['Mañana es martes.', 'Tomorrow is Tuesday.'], ['Los miércoles tengo clase.', 'On Wednesdays I have class.'], ['El jueves tengo una reunión.', 'On Thursday I have a meeting.'], ['de lunes a viernes', 'from Monday to Friday'], ['el fin de semana', 'the weekend'], ['El sábado es mi día favorito.', 'Saturday is my favourite day.'], ['¡Hasta mañana!', 'See you tomorrow!'], ['¡Buen fin de semana!', 'Have a good weekend!']],
  drills: [
    { t: 'mc', q: '“On Monday I have class.”', o: [['El lunes tengo clase.', 'Right: *el* covers “on”.'], ['En lunes tengo clase.', 'This copies English.'], ['Lunes tengo clase.', 'The article is missing.'], ['Los lunes tengo clase.', 'This means every Monday.']] },
    { t: 'type', q: 'Hoy es martes. Mañana es ___.', a: ['miércoles'], why: 'Martes, **miércoles**, jueves. Remember the accent.' },
    { t: 'mc', q: '*Los viernes* means:', o: [['on Fridays', 'Right: a repeated day.'], ['this Friday', 'That would be *este viernes*.'], ['on Friday', 'That would be *el viernes*.'], ['on Thursdays', 'That would be *los jueves*.']] },
    { t: 'listen', say: 'El jueves tengo una reunión', q: 'When is the meeting?', o: [['Thursday', 'Right: *jueves*.'], ['Tuesday', 'That is *martes*.'], ['Friday', 'That is *viernes*.'], ['Monday', 'That is *lunes*.']] },
    { t: 'mc', q: 'Which is written correctly?', o: [['Hoy es sábado.', 'Right: no capital, and an accent.'], ['Hoy es Sábado.', 'Days aren’t capitalised.'], ['Hoy es el sábado.', 'No article after *hoy es*.'], ['Hoy está sábado.', 'Days use *ser*.']] },
    { t: 'order', q: 'I have class from Monday to Friday.', a: 'Tengo clase de lunes a viernes', why: '*De… a…* is “from… to…”, with no articles.' },
    { t: 'type', q: 'Write in Spanish: What day is it today?', a: ['¿Qué día es hoy?', '¿Hoy qué día es?'], why: '*Qué* carries an accent in questions.' },
    { t: 'dict', say: 'Mañana es domingo', q: 'Listen and write what you hear.', why: '*Mañana* means both “tomorrow” and “morning”.' }
  ],
  dialogue: { title: 'Finding a day', lines: [['A', '¿Qué día es hoy?', 'What day is it today?'], ['B', 'Hoy es miércoles.', 'Today is Wednesday.'], ['A', '¿Tienes clase mañana?', 'Do you have class tomorrow?'], ['B', 'Sí, tengo clase los martes y los jueves.', 'Yes, I have class on Tuesdays and Thursdays.'], ['A', '¿Y el sábado?', 'And on Saturday?'], ['B', 'No, el fin de semana no tengo clase.', 'No, I don’t have class at the weekend.'], ['A', 'Perfecto. ¡Hasta el sábado!', 'Perfect. See you on Saturday!']] },
  link: DS('a Superbeginner video about the week or a routine'), reading: 'semana',
  practice: { t: 'write', title: 'My week', intro: 'Write what you have on five different days. Useful nouns: *clase*, *trabajo*, *una reunión*, *un examen*, *gimnasio*.', model: 'Los lunes tengo clase de español. El martes tengo una reunión. Los miércoles tengo gimnasio. El jueves tengo un examen. El fin de semana no tengo trabajo.', check: ['I used *el* or *los*, never *en*, before days', 'I wrote the days without capitals', '*Miércoles* and *sábado* have their accents'] }
},
{
  id: 'w2d5', week: 2, day: 5, title: 'Months, dates, and birthdays', can: 'Say dates and talk about birthdays',
  teach: [
    { h: 'The twelve months', p: '*enero*, *febrero*, *marzo*, *abril*, *mayo*, *junio*, *julio*, *agosto*, *septiembre*, *octubre*, *noviembre*, *diciembre*', tip: 'Months take no capital letter. “In May” is *en mayo*.' },
    { h: 'Dates', p: 'Use *el* + number + *de* + month. These are ordinary numbers: “the five of May”.', ex: [['Hoy es cinco de mayo.', 'Today is the 5th of May.'], ['El examen es el veinte de junio.', 'The exam is on 20 June.']], tip: 'For the 1st, Latin America says *el primero de mayo*. Spain says *el uno de mayo* or *el primero de mayo*.' },
    { h: 'Birthdays', ex: [['¿Cuándo es tu cumpleaños?', 'When is your birthday?'], ['Mi cumpleaños es el doce de octubre.', 'My birthday is on 12 October.'], ['¡Feliz cumpleaños!', 'Happy birthday!']], tip: '*Cumpleaños* ends in -s even for one birthday: *el cumpleaños*, *los cumpleaños*.' },
    { h: 'The four seasons', p: '*la primavera* (spring), *el verano* (summer), *el otoño* (autumn), *el invierno* (winter)' }
  ],
  cards: [['¿Cuándo es tu cumpleaños?', 'When is your birthday?'], ['Mi cumpleaños es el doce de octubre.', 'My birthday is on 12 October.'], ['¡Feliz cumpleaños!', 'Happy birthday!'], ['Hoy es tres de enero.', 'Today is the 3rd of January.'], ['El examen es en junio.', 'The exam is in June.'], ['enero, febrero, marzo, abril', 'January, February, March, April'], ['mayo, junio, julio, agosto', 'May, June, July, August'], ['septiembre, octubre, noviembre, diciembre', 'September, October, November, December'], ['la primavera y el verano', 'spring and summer'], ['el otoño y el invierno', 'autumn and winter']],
  drills: [
    { t: 'mc', q: 'How do you say “on 20 June”?', o: [['el veinte de junio', 'Right: *el* + number + *de* + month.'], ['en veinte junio', 'Use *el*, and add *de*.'], ['el veinte junio', 'The *de* is missing.'], ['junio el veinte', 'The day comes first.']] },
    { t: 'type', q: 'enero, febrero, ___', a: ['marzo'], why: 'March is *marzo*.' },
    { t: 'mc', q: 'El examen es ___ mayo.', o: [['en', 'Right: “in” + month is *en*.'], ['el', 'You need a day number for that.'], ['a', 'Months take *en*.'], ['de', 'This joins a day to its month.']] },
    { t: 'listen', say: 'Mi cumpleaños es el quince de julio', q: 'When is the birthday?', o: [['15 July', 'Right.'], ['15 June', '*Junio* has an n; *julio* has an l.'], ['5 July', 'That is *el cinco de julio*.'], ['14 July', 'That is *el catorce de julio*.']] },
    { t: 'order', q: 'When is your birthday?', a: '¿Cuándo es tu cumpleaños?', why: '*Cuándo* carries an accent in questions.' },
    { t: 'mc', q: 'Which season comes after *el verano*?', o: [['el otoño', 'Right: autumn.'], ['la primavera', 'Spring comes before summer.'], ['el invierno', 'Winter comes after autumn.'], ['agosto', 'This is a month.']] },
    { t: 'type', q: 'Write in Spanish: Happy birthday!', a: ['¡Feliz cumpleaños!'], why: 'Literally “happy completes-years”.' },
    { t: 'dict', say: 'Hoy es ocho de noviembre', q: 'Listen and write what you hear.', why: 'There’s no *el* after *hoy es*.' }
  ],
  dialogue: { title: 'Birthday plans', lines: [['A', '¿Cuándo es tu cumpleaños?', 'When is your birthday?'], ['B', 'Es el dos de abril. ¿Y tu cumpleaños?', 'It’s on 2 April. And yours?'], ['A', 'El treinta y uno de diciembre.', 'The 31st of December.'], ['B', '¡En invierno! ¿Cuántos años tienes?', 'In winter! How old are you?'], ['A', 'Tengo veintiocho.', 'I’m twenty-eight.'], ['B', 'Mi hermano también tiene veintiocho años.', 'My brother is twenty-eight too.']] },
  link: LT('13-14'), reading: 'meses',
  practice: { t: 'speak', title: 'Dates aloud', intro: 'Repeat the lines. Then say today’s date, your birthday, and the birthdays of three people you know.', lines: ['¿Cuándo es tu cumpleaños?', 'Mi cumpleaños es el doce de octubre.', 'Hoy es tres de enero.', 'El examen es el veinte de junio.', '¡Feliz cumpleaños!'], check: ['I used *de* between the day and the month', 'I can tell *junio* from *julio*', 'I said four real dates'] }
},
{
  id: 'w2d6', week: 2, day: 6, title: 'Addresses, email, and spelling', can: 'Give your contact details and spell your name',
  teach: [
    { h: 'The alphabet', p: 'Listen, then practise the letters in your own name.', table: [['Letters', 'Names'], ['a, b, c, d, e', '*a*, *be*, *ce*, *de*, *e*'], ['f, g, h, i, j', '*efe*, *ge*, *hache*, *i*, *jota*'], ['k, l, m, n, ñ', '*ka*, *ele*, *eme*, *ene*, *eñe*'], ['o, p, q, r, s', '*o*, *pe*, *cu*, *erre*, *ese*'], ['t, u, v, w', '*te*, *u*, *uve*, [[*uve doble*||*doble u*]]'], ['x, y, z', '*equis*, *ye* (or *i griega*), *zeta*']], tip: 'Watch the vowels: Spanish *e* sounds like English A, and *i* like English E.' },
    { h: 'Your address', p: 'The number comes after the street name.', ex: [['¿Cuál es tu dirección?', 'What’s your address?'], ['Calle Mayor, número doce', '12 Mayor Street'], ['el código postal', 'the postcode']] },
    { h: 'Email', p: '@ is *arroba*, a dot is *punto*, a hyphen is *guion*, and an underscore is *guion bajo*.', ex: [['ana punto ruiz arroba correo punto com', 'ana.ruiz@correo.com']] }
  ],
  cards: [['¿Cuál es tu dirección?', 'What’s your address? (informal)'], ['Mi dirección es calle Mayor, número doce.', 'My address is 12 Mayor Street.'], ['el código postal', 'the postcode'], ['arroba', '@ (at)'], ['punto', 'dot (in an email address)'], ['¿Cómo se escribe tu apellido?', 'How do you spell your surname?'], ['Se escribe con hache.', 'It’s spelled with an h.'], ['¿Puede repetir, por favor?', 'Can you repeat that, please? (formal)'], ['¿Tienes correo electrónico?', 'Do you have an email address?'], ['¿Con be o con uve?', 'With a b or with a v?']],
  drills: [
    { t: 'mc', q: 'How is the letter *j* called?', o: [['jota', 'Right.'], ['ge', 'This is g.'], ['hache', 'This is h.'], ['ye', 'This is y.']] },
    { t: 'mc', q: 'Which address is in the usual Spanish order?', o: [['Calle Sol, 25', 'Right: street, then number.'], ['25 Calle Sol', 'This is the English order.'], ['Sol Calle 25', '*Calle* comes before the name.'], ['Calle 25 Sol', 'The number goes last.']] },
    { t: 'type', q: 'What is @ called in Spanish?', a: ['arroba', 'la arroba'], why: 'It was originally an old unit of weight.' },
    { t: 'listen', say: 'Ge, a, erre, ce, i, a', q: 'Which surname is being spelled?', o: [['García', 'Right: g, a, r, c, i, a. In writing, the i has an accent.'], ['Garzía', 'Z would be *zeta*.'], ['Jarcía', 'J would be *jota*.'], ['Gracía', 'The r would come second.']] },
    { t: 'listen', say: 'Calle Mayor, número sesenta y dos', q: 'What is the house number?', o: [['62', 'Right.'], ['72', 'That is *setenta y dos*.'], ['52', 'That is *cincuenta y dos*.'], ['12', 'That is *doce*.']] },
    { t: 'order', q: 'How do you spell your surname?', a: '¿Cómo se escribe tu apellido?', why: 'Literally “how is your surname written?”' },
    { t: 'mc', q: 'You didn’t catch something at an office. You say:', o: [['¿Puede repetir, por favor?', 'Right, and politely formal.'], ['De nada.', 'This means “you’re welcome”.'], ['¿De quién es?', 'This means “whose is it?”'], ['Hasta mañana.', 'This means “see you tomorrow”.']] },
    { t: 'type', q: 'Write in Spanish: What’s your address? (informal)', a: ['¿Cuál es tu dirección?'], why: 'Use *cuál*, not *qué*, to ask for a specific detail.' }
  ],
  dialogue: { title: 'Registering at a language school', lines: [['A', '¿Cómo se escribe su apellido?', 'How do you spell your surname?'], ['B', 'Erre, u, i, zeta. Ruiz.', 'R, U, I, Z. Ruiz.'], ['A', '¿Cuál es su dirección?', 'What’s your address?'], ['B', 'Calle Luna, número cuarenta y tres.', '43 Luna Street.'], ['A', '¿Y su correo electrónico?', 'And your email address?'], ['B', 'Ana punto ruiz arroba correo punto com.', 'ana.ruiz@correo.com.'], ['A', '¿Puede repetir, por favor?', 'Can you repeat that, please?']] },
  link: DS('a Superbeginner video'), reading: 'mesas',
  practice: { t: 'form', title: 'Sign up for a course', intro: 'Complete the form in Spanish. Made-up details are fine; everything stays on this device.', fields: ['Nombre y apellidos', 'Fecha de nacimiento (day, month, year)', 'Nacionalidad', 'Dirección', 'Código postal', 'Correo electrónico'], extra: 'Then write how you would say your email address aloud, using *arroba* and *punto*.', model: 'ana punto ruiz arroba correo punto com', check: ['I wrote the street before the number', 'I can spell my full name aloud in Spanish', 'I can say my email address aloud'] }
},
{
  id: 'w2d7', week: 2, day: 7, title: 'Review and catch up', can: 'Give your full details aloud without notes', review: true,
  teach: [
    { h: 'The week on one page', table: [['You want to...', 'Say'], ['ask what something is', '*¿Qué es esto?*'], ['ask whose it is', '*¿De quién es?*'], ['ask the price', '*¿Cuánto cuesta?* / *¿Cuánto cuestan?*'], ['ask the day', '*¿Qué día es hoy?*'], ['say when', '*el lunes*, *los lunes*, *en mayo*, *el cinco de mayo*'], ['ask for a spelling', '*¿Cómo se escribe?*']] },
    { h: 'Four traps to remember', p: '1. No *en* before days: *el lunes*.<br>2. No article before *mi*, *tu*, *su*.<br>3. *De* + *el* = *del*.<br>4. *Sesenta* is 60 and *setenta* is 70.' }
  ],
  cards: [], drills: 'mix',
  dialogue: { title: 'A phone booking', lines: [['A', 'Buenos días. ¿Su nombre, por favor?', 'Good morning. Your name, please?'], ['B', 'Marta López.', 'Marta López.'], ['A', '¿Para qué día?', 'For what day?'], ['B', 'Para el viernes, catorce de marzo.', 'For Friday, 14 March.'], ['A', '¿Cuál es su número de teléfono?', 'What’s your phone number?'], ['B', 'Es el seis, uno, dos, cinco, cinco, cinco, cero, siete, cuatro.', 'It’s 612 555 074.'], ['A', 'Muy bien. Son treinta y ocho euros.', 'Very good. That’s thirty-eight euros.']] },
  link: DS('any two Superbeginner videos'), reading: 'cortesia',
  practice: { t: 'role', title: 'Role-play: at reception', intro: 'Play each question, answer aloud with your own details, then compare.', turns: [['Buenos días. ¿Cómo se llama usted?', 'Buenos días. Me llamo Alex Khan.'], ['¿Cómo se escribe su apellido?', 'Ka, hache, a, ene.'], ['¿Cuál es su número de teléfono?', 'Es el cero, uno, siete, cinco, cinco, cinco…'], ['¿Cuándo es su cumpleaños?', 'Es el doce de octubre.'], ['Gracias. ¿Tiene correo electrónico?', 'Sí. Es alex arroba correo punto com.']], check: ['I spelled my surname aloud', 'I gave a date with *el … de …*', 'I answered without reading'] }
}
);

COURSE.checks[2] = [
  { d: 'w2d1', t: 'mc', q: '___ zapatos son muy bonitos. (These)', o: [['Estos', 'Masculine and plural.'], ['Estas', 'This is feminine.'], ['Este', 'This is singular.'], ['Esto', 'This never goes before a noun.']] },
  { d: 'w2d1', t: 'type', q: 'Complete: La puerta es ___. (black)', a: ['negra'], why: '*Puerta* is feminine.' },
  { d: 'w2d1', t: 'mc', q: 'Los coches son ___.', o: [['grises', 'After a consonant, add -es.'], ['gris', 'This is singular.'], ['grisos', '*Gris* has no -o form.'], ['grisas', '*Gris* has no -a form.']] },
  { d: 'w2d2', t: 'mc', q: 'Es ___ libro ___ Ana.', o: [['el, de', '“The book of Ana”.'], ['su, de', 'Use *su* or *de Ana*, not both.'], ['el, su', '“Of” is *de*.'], ['de, el', 'The order is article, noun, *de*, owner.']] },
  { d: 'w2d2', t: 'type', q: 'Write in Spanish: my friends', a: ['mis amigos', 'mis amigas'], why: 'Several friends, so *mis*.' },
  { d: 'w2d2', t: 'listen', say: '¿De quién son estas llaves?', q: 'What is the question?', o: [['Whose keys are these?', '*De quién* is “whose”.'], ['Where are the keys?', 'That would start with *dónde*.'], ['How much are the keys?', 'That would use *cuánto cuestan*.'], ['What are these?', 'That would be *¿qué son?*']] },
  { d: 'w2d3', t: 'listen', say: 'Setenta y cuatro', q: 'Which number?', o: [['74', '*Setenta* has a t, like *siete*.'], ['64', 'That is *sesenta y cuatro*.'], ['47', 'That is *cuarenta y siete*.'], ['84', 'That is *ochenta y cuatro*.']] },
  { d: 'w2d3', t: 'type', q: 'Write in words: 53', a: ['cincuenta y tres'], why: 'Three separate words.' },
  { d: 'w2d3', t: 'mc', q: '¿Cuánto ___ este bolso?', o: [['cuesta', 'One bag, so singular.'], ['cuestan', 'This is for several things.'], ['cuesto', 'This would mean “I cost”.'], ['tiene', 'This means “has”.']] },
  { d: 'w2d4', t: 'mc', q: 'You have Spanish every Tuesday:', o: [['Los martes tengo español.', '*Los* shows it repeats.'], ['El martes tengo español.', 'This is one Tuesday.'], ['En martes tengo español.', 'Days don’t take *en*.'], ['Martes tengo español.', 'The article is missing.']] },
  { d: 'w2d4', t: 'type', q: 'Hoy es jueves. Mañana es ___.', a: ['viernes'], why: 'Jueves, **viernes**, sábado.' },
  { d: 'w2d5', t: 'mc', q: 'Mi cumpleaños es ___ ocho ___ agosto.', o: [['el, de', '*El ocho de agosto*.'], ['en, de', 'A full date takes *el*.'], ['el, en', 'Day and month are joined by *de*.'], ['de, el', 'The order is reversed.']] },
  { d: 'w2d5', t: 'listen', say: 'El examen es el once de junio', q: 'When is the exam?', o: [['11 June', '*Once* is 11.'], ['11 July', 'That would be *julio*.'], ['12 June', 'That would be *doce*.'], ['1 June', 'That would be *uno* or *primero*.']] },
  { d: 'w2d6', t: 'mc', q: 'ana@correo.com is read as:', o: [['ana arroba correo punto com', '@ is *arroba*, and dot is *punto*.'], ['ana punto correo arroba com', 'These two are swapped.'], ['ana en correo punto com', '@ isn’t translated as *en*.'], ['ana arroba correo guion com', '*Guion* is a hyphen.']] },
  { d: 'w2d6', t: 'type', q: 'Write in Spanish: How do you spell it?', a: ['¿Cómo se escribe?'], why: 'Literally “how is it written?”' },
  { d: 'w2d4', t: 'dict', say: 'De lunes a viernes', q: 'Listen and write what you hear.', why: 'No capitals and no articles.' }
];
})();
