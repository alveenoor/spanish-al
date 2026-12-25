/* Unit 3: things and dates. 14 short days in the format explained at the top of days1.js. Load after days2.js. */
(() => {
const LT = n => [`Language Transfer: Complete Spanish, tracks ${n}`, 'https://www.languagetransfer.org/complete-spanish'], DS = ['Dreaming Spanish: any Superbeginner video', 'https://www.dreaming.com/spanish'];
const day = (n, title, can, x) => { const { scene, lines, write, ...rest } = x; COURSE.lessons.push({ id: `w3s${n}`, week: 3, day: n, title, can, teach: [], cards: [], drills: [], dialogue: { title: scene, lines }, ...(write ? { practice: { t: 'write', title: 'Write a little', ...write } } : {}), ...rest }); };
COURSE.weeks.push({ n: 3, title: 'Things and dates', can: 'Point things out, say whose they are and what they cost, and talk about days and birthdays. 14 short days.' });

day(1, 'This one', 'Point to something near you', {
  first: [
    ['Este libro', 'ES-teh LEE-bro', 'This book', '“Este” goes with “el” words.'],
    ['Esta mesa', 'ES-ta MEH-sa', 'This table', '“Esta” goes with “la” words.'],
    ['Este es Carlos', 'ES-teh es KAR-los', 'This is Carlos', 'Another way to introduce a man.'],
    ['Esta es Ana', 'ES-ta es A-na', 'This is Ana', 'And a woman.']
  ],
  scene: 'Photos on a phone', lines: [['A', '¿Quién es?', 'Who is it?'], ['B', 'Esta es mi hermana.', 'This is my sister.'], ['A', '¿Y él?', 'And him?'], ['B', 'Este es mi amigo Hugo. Es muy simpático.', 'This is my friend Hugo. He’s very nice.'], ['A', '¿Y esta casa?', 'And this house?'], ['B', 'Es la casa de Hugo.', 'It’s Hugo’s house.']],
  swaps: [['Este libro', 'This book', [['this phone', '[[este móvil||este celular]]'], ['this coffee', 'este café'], ['This book is big.', 'Este libro es grande.']]], ['Esta es Ana', 'This is Ana', [['This is my friend Marta.', 'Esta es mi amiga Marta.'], ['This is my brother.', 'Este es mi hermano.'], ['This is my house.', 'Esta es mi casa.']]]],
  note: 'You already know *esto*, as in *¿Qué es esto?* Use *esto* when you can’t name the thing. Once you can, use *este* or *esta*: *este libro*, *esta mesa*.',
  read: { title: 'Esta es mi casa', text: [['Esta es mi casa. No es muy grande.', 'This is my house. It’s not very big.'], ['Este es mi libro de español.', 'This is my Spanish book.'], ['Este es mi hermano Carlos. Tiene veinte años.', 'This is my brother Carlos. He’s twenty.'], ['Y esta es mi amiga Ana. Es española.', 'And this is my friend Ana. She’s Spanish.'], ['¿Y tú? ¿Dónde vives?', 'And you? Where do you live?']] },
  extra: LT('17-18')
});

day(2, 'That one over there', 'Point to something further away and say it’s nice', {
  first: [
    ['¿Qué es eso?', 'keh es EH-so', 'What’s that?', 'For something not close to you.'],
    ['Es un regalo', 'es oon rreh-GA-lo', 'It’s a present', 'Start the r with a little roll.'],
    ['Ese bolso es bonito', 'EH-seh BOL-so es bo-NEE-to', 'That bag is nice', '“Bonito” means pretty or nice, for things.'],
    ['Esa camisa es bonita', 'EH-sa ka-MEE-sa es bo-NEE-ta', 'That shirt is nice', 'All the endings match: esa, camisa, bonita.']
  ],
  scene: 'What’s in the bag?', lines: [['A', '¿Qué es eso?', 'What’s that?'], ['B', 'Es un regalo para Ana.', 'It’s a present for Ana.'], ['A', '¿Es un libro?', 'Is it a book?'], ['B', 'No, es una camisa.', 'No, it’s a shirt.'], ['A', '¡Es muy bonita!', 'It’s very nice!'], ['B', '¡Gracias!', 'Thank you!']],
  swaps: [['Ese bolso es bonito', 'That bag is nice', [['That book is nice.', 'Ese libro es bonito.'], ['That house is big.', 'Esa casa es grande.'], ['This shirt is very nice.', 'Esta camisa es muy bonita.']]], ['Es un regalo', 'It’s a present', [['It’s a present for Carlos.', 'Es un regalo para Carlos.'], ['It’s not a present.', 'No es un regalo.']]]],
  note: 'A trick for the two pairs: “this” has a t, *este*, *esta*; “that” has none, *ese*, *esa*.',
  write: { intro: 'Look around the room. Write two or three lines about things near you and further away.', model: 'Este libro es bonito. Esa mesa es grande. Ese bolso es muy bonito.' }
});

day(3, 'What colour is it?', 'Ask about colours and name four', {
  first: [
    ['¿De qué color es?', 'deh keh ko-LOR es', 'What colour is it?', 'Don’t forget the “de” at the start.'],
    ['Es rojo', 'es RRO-ho', 'It’s red', 'Rolled r, then a strong h sound.'],
    ['Es azul', 'es a-[[THOOL||SOOL]]', 'It’s blue', 'The second part is louder.'],
    ['Es verde', 'es BEHR-deh', 'It’s green', 'The v sounds like a soft b.'],
    ['Es negro', 'es NEH-gro', 'It’s black', 'The e is like the one in “café”.']
  ],
  scene: 'Lost property', lines: [['A', 'Buenos días. ¿Es un bolso?', 'Good morning. Is it a bag?'], ['B', 'Sí, un bolso grande.', 'Yes, a big bag.'], ['A', '¿De qué color es?', 'What colour is it?'], ['B', 'Es negro.', 'It’s black.'], ['A', '¿Es este?', 'Is it this one?'], ['B', '¡Sí! ¡Gracias!', 'Yes! Thank you!']],
  swaps: [['Es rojo', 'It’s red', [['The book is red.', 'El libro es rojo.'], ['My phone is black.', '[[Mi móvil es negro.||Mi celular es negro.]]'], ['That bag isn’t blue.', 'Ese bolso no es azul.']]], ['¿De qué color es?', 'What colour is it?', [['What colour is the book?', '¿De qué color es el libro?'], ['What colour is that bag?', '¿De qué color es ese bolso?']]]],
  note: 'The colour goes after the thing: *un bolso rojo* is “a red bag”. Other describing words usually do too: *una casa grande*.',
  read: { title: 'Mi bolso verde', text: [['Este es mi bolso. Es verde y muy grande.', 'This is my bag. It’s green and very big.'], ['Tengo un libro azul y un [[móvil||celular]] negro.', 'I have a blue book and a black phone.'], ['Ese bolso rojo es el bolso de Ana.', 'That red bag is Ana’s bag.'], ['Es muy bonito.', 'It’s very nice.'], ['¿Y tú? ¿Tienes un bolso? ¿De qué color es?', 'And you? Do you have a bag? What colour is it?']] },
  extra: LT('19-20')
});

day(4, 'Colours that change', 'Describe clothes', {
  first: [
    ['La camisa es roja', 'la ka-MEE-sa es RRO-ha', 'The shirt is red', '“Rojo” becomes “roja” with a “la” word.'],
    ['La mesa es blanca', 'la MEH-sa es BLAN-ka', 'The table is white', 'With an “el” word, it’s “blanco”.'],
    ['Estos zapatos', '[[ES-tos tha-PA-tos||ES-tos sa-PA-tos]]', 'These shoes', '“Este” becomes “estos” for several things.'],
    ['Son negros', 'son NEH-gros', 'They’re black', 'Several things, so the colour takes -s too.']
  ],
  scene: 'In a clothes shop', lines: [['A', 'Buenas tardes.', 'Good afternoon.'], ['B', 'Buenas tardes. ¿De qué color es esa camisa?', 'Good afternoon. What colour is that shirt?'], ['A', 'Es blanca.', 'It’s white.'], ['B', '¿Y estos zapatos?', 'And these shoes?'], ['A', 'Son negros.', 'They’re black.'], ['B', 'Esa camisa y estos zapatos, por favor.', 'That shirt and these shoes, please.']],
  swaps: [['La camisa es roja', 'The shirt is red', [['The house is white.', 'La casa es blanca.'], ['The table is red.', 'La mesa es roja.'], ['This shirt is blue.', 'Esta camisa es azul.']]], ['Son negros', 'They’re black', [['These shoes are black.', 'Estos zapatos son negros.'], ['These shoes aren’t black.', 'Estos zapatos no son negros.']]]],
  note: 'Colours ending in -o have four forms: *rojo*, *roja*, *rojos*, *rojas*. *Verde* and *azul* have two: *verde*, *verdes* and *azul*, *azules*.',
  write: { intro: 'Write two or three lines about clothes you can see, with their colours.', model: 'Esta camisa es blanca. Estos zapatos son negros. Mi camisa es azul.' }
});

day(5, 'Whose is it?', 'Ask who something belongs to', {
  first: [
    ['¿De quién es?', 'deh KYEN es', 'Whose is it?', 'Word for word: of whom is it?'],
    ['Es de Carlos', 'es deh KAR-los', 'It’s Carlos’s', 'The same “de” as in “la casa de Ana”.'],
    ['¿Es tu bolso?', 'es too BOL-so', 'Is it your bag?', '“Tu” for a friend.'],
    ['Su casa', 'soo KA-sa', 'His house, her house', 'It’s also the polite “your house”.'],
    ['Mis llaves', 'mees YA-bes', 'My keys', '“Mi” becomes “mis” for several things.']
  ],
  scene: 'After the party', lines: [['A', '¿De quién es este bolso?', 'Whose bag is this?'], ['B', 'Es de Ana.', 'It’s Ana’s.'], ['A', '¿Y las llaves?', 'And the keys?'], ['B', 'Son mis llaves. Gracias.', 'They’re my keys. Thank you.'], ['A', '¿Es tu libro?', 'Is it your book?'], ['B', 'No, es de Carlos.', 'No, it’s Carlos’s.']],
  swaps: [['Es de Carlos', 'It’s Carlos’s', [['It’s my sister’s.', 'Es de mi hermana.'], ['They’re Ana’s.', 'Son de Ana.'], ['It’s not Carlos’s.', 'No es de Carlos.']]], ['¿Es tu bolso?', 'Is it your bag?', [['Is it your phone?', '[[¿Es tu móvil?||¿Es tu celular?]]'], ['It’s her bag.', 'Es su bolso.'], ['They’re my shoes.', 'Son mis zapatos.']]]],
  note: '*Mi*, *tu* and *su* add -s when you have several things: *mis llaves*, *tus llaves*, *sus llaves*. The -s counts the things, not the owners.',
  read: { title: 'La casa de Hugo', text: [['Esta es la casa de Hugo. Su casa es grande y blanca.', 'This is Hugo’s house. His house is big and white.'], ['Este es su [[móvil||celular]]. Es negro.', 'This is his phone. It’s black.'], ['¿De quién es ese libro? Es de Marta.', 'Whose book is that? It’s Marta’s.'], ['¿Y las llaves? ¿Son de Hugo?', 'And the keys? Are they Hugo’s?'], ['No. ¡Son mis llaves!', 'No. They’re my keys!']] },
  extra: DS
});

day(6, 'Where are my keys?', 'Look for things you’ve lost', {
  first: [
    ['¿Dónde están mis llaves?', 'DON-deh es-TAN mees YA-bes', 'Where are my keys?', '“Están” means “are” when you ask where things are.'],
    ['Tus zapatos', '[[toos tha-PA-tos||toos sa-PA-tos]]', 'Your shoes', '“Tu” becomes “tus”.'],
    ['Nuestra casa', 'NWES-tra KA-sa', 'Our house', '“Nuestra” goes with “la” words.'],
    ['Nuestro profesor', 'NWES-tro pro-feh-SOR', 'Our teacher', '“Nuestro” goes with “el” words. A woman is “profesora”.']
  ],
  scene: 'Late for class', lines: [['A', '¿Dónde están mis zapatos?', 'Where are my shoes?'], ['B', '¿De qué color son?', 'What colour are they?'], ['A', 'Son negros.', 'They’re black.'], ['B', '¿Son estos?', 'Is it these?'], ['A', '¡Sí! ¡Gracias!', 'Yes! Thank you!'], ['B', 'De nada. ¿Y dónde están mis llaves?', 'You’re welcome. And where are my keys?']],
  swaps: [['¿Dónde están mis llaves?', 'Where are my keys?', [['Where are your keys?', '¿Dónde están tus llaves?'], ['Where are Ana’s keys?', '¿Dónde están las llaves de Ana?'], ['Where are Ana and Carlos?', '¿Dónde están Ana y Carlos?']]], ['Nuestra casa', 'Our house', [['Our table is white.', 'Nuestra mesa es blanca.'], ['Our teacher is very nice.', 'Nuestro profesor es muy simpático.']]]],
  note: 'Spanish has two words for “are”. *Son* says who or what things are, and *están* says where they are. For one thing, it’s *está*: *¿Dónde está mi libro?* You’ll practise this properly later.',
  write: { intro: 'Write two or three lines about things that are yours, or yours and your family’s.', model: 'Nuestra casa no es grande. Mis zapatos son negros. Mi bolso es azul.' }
});

day(7, 'Halfway: whose is what?', 'Talk about people’s things, with nothing new to learn', {
  first: [],
  scene: 'After class', lines: [['A', '¿Es tu bolso?', 'Is it your bag?'], ['B', 'No, mi bolso es verde.', 'No, my bag is green.'], ['A', '¿De quién es este bolso?', 'Whose bag is this?'], ['B', 'Es de Marta.', 'It’s Marta’s.'], ['A', '¿Y dónde están tus llaves?', 'And where are your keys?'], ['B', 'Aquí, en mi bolso.', 'Here, in my bag.'], ['A', '¿Quién es él?', 'Who is he?'], ['B', 'Es nuestro profesor. Se llama Hugo.', 'He’s our teacher. His name is Hugo.']],
  read: { title: 'Un regalo para Marta', text: [['Tengo un regalo para mi amiga Marta.', 'I have a present for my friend Marta.'], ['Es un bolso rojo. Es muy bonito.', 'It’s a red bag. It’s very nice.'], ['Marta tiene una camisa roja y zapatos negros.', 'Marta has a red shirt and black shoes.'], ['Ana tiene un regalo para Marta: un libro.', 'Ana has a present for Marta: a book.'], ['¿Y Carlos? Carlos no tiene un regalo. ¡Perdón, Marta!', 'And Carlos? Carlos doesn’t have a present. Sorry, Marta!']] },
  write: { intro: 'Describe three or four things: what they are, their colour, and whose they are.', model: 'Este es mi libro. Es rojo. Esa camisa blanca es de mi hermano. Nuestra mesa es grande.' },
  extra: DS
});

day(8, 'Numbers to 100', 'Understand any number up to 100', {
  first: [
    ['Treinta y uno', 'TREYN-ta ee OO-no', '31', 'From 31 on, say the ten, then “y”, then the number.'],
    ['Cuarenta, cincuenta', '[[kwa-REN-ta, theen-KWEN-ta||kwa-REN-ta, seen-KWEN-ta]]', '40, 50', 'Listen for “cuatro” and “cinco”.'],
    ['Sesenta, setenta', 'seh-SEN-ta, seh-TEN-ta', '60, 70', 'S as in “seis”, t as in “siete”.'],
    ['Ochenta, noventa', 'o-CHEN-ta, no-BEN-ta', '80, 90', 'Listen for “ocho” and “nueve”.'],
    ['Cien', '[[thyen||syen]]', '100', 'Now count to 100 in tens.']
  ],
  scene: 'Did I hear that right?', lines: [['A', '¿Cuánto es, por favor?', 'How much is it, please?'], ['B', 'Son sesenta y tres euros.', 'That’s sixty-three euros.'], ['A', '¿Setenta y tres?', 'Seventy-three?'], ['B', 'No, sesenta y tres.', 'No, sixty-three.'], ['A', 'Muy bien. Gracias.', 'Very good. Thank you.']],
  swaps: [['Treinta y uno', '31', [['35', 'Treinta y cinco'], ['42', 'Cuarenta y dos'], ['76', 'Setenta y seis']]], ['Cien', '100', [['That’s one hundred euros.', 'Son cien euros.'], ['That’s ninety-nine euros.', 'Son noventa y nueve euros.'], ['He’s eighty-one.', 'Tiene ochenta y un años.']]]],
  note: 'Up to 29, numbers are one word: *veinticinco*. From 31 they’re three: *treinta y cinco*. As before, *uno* loses its last letter before a thing: *ochenta y un años*.',
  write: { intro: 'Write three things with made-up prices, using words for the numbers.', model: 'Un libro: quince euros. Una camisa: treinta y cinco euros. Una mesa: noventa euros.' }
});

day(9, 'What does it cost?', 'Ask the price of one thing and say what you think', {
  first: [
    ['¿Cuánto cuesta?', 'KWAN-to KWES-ta', 'How much does it cost?', 'For the price of one thing.'],
    ['Cuesta cuarenta euros', 'KWES-ta kwa-REN-ta EH-oo-ros', 'It costs forty euros', 'You can also just say the number and “euros”.'],
    ['Es caro', 'es KA-ro', 'It’s expensive', 'A single, light r.'],
    ['Es barato', 'es ba-RA-to', 'It’s cheap', 'It isn’t rude in Spanish: it can simply mean a good price.']
  ],
  scene: 'Two bags', lines: [['A', 'Buenas tardes.', 'Good afternoon.'], ['B', 'Buenas tardes. ¿Cuánto cuesta este bolso?', 'Good afternoon. How much does this bag cost?'], ['A', 'Cuesta noventa euros.', 'It costs ninety euros.'], ['B', 'Es muy caro. ¿Y ese?', 'It’s very expensive. And that one?'], ['A', 'Ese es barato. Cuesta veinte euros.', 'That one is cheap. It costs twenty euros.'], ['B', 'Muy bien. Ese, por favor.', 'Very good. That one, please.']],
  swaps: [['¿Cuánto cuesta?', 'How much does it cost?', [['How much does this shirt cost?', '¿Cuánto cuesta esta camisa?'], ['How much does that book cost?', '¿Cuánto cuesta ese libro?']]], ['Es caro', 'It’s expensive', [['The bag is very expensive.', 'El bolso es muy caro.'], ['It’s not cheap.', 'No es barato.'], ['This book is cheap.', 'Este libro es barato.']]]],
  note: 'Ask *¿Cuánto cuesta?* about one thing and *¿Cuánto es?* when you pay for everything. For several things, it’s *cuestan*: *¿Cuánto cuestan estos zapatos?* And *caro* changes as usual: *una camisa cara*.',
  read: { title: 'Muy caro', text: [['Ese bolso rojo es muy bonito.', 'That red bag is very nice.'], ['¿Cuánto cuesta? Cuesta ochenta y cinco euros.', 'How much does it cost? It costs eighty-five euros.'], ['¡Es muy caro! Tengo cuarenta euros.', 'It’s very expensive! I have forty euros.'], ['¿Y este bolso verde? Cuesta treinta euros.', 'And this green bag? It costs thirty euros.'], ['¡Muy bien! Es un regalo para mi hermana.', 'Very good! It’s a present for my sister.']] },
  extra: LT('21-22')
});

day(10, 'What day is it?', 'Name the days of the week', {
  first: [
    ['¿Qué día es hoy?', 'keh DEE-a es oy', 'What day is it today?', '“Hoy” sounds like the end of “boy”.'],
    ['Hoy es lunes', 'oy es LOO-nes', 'Today is Monday', 'Days take no capital letter.'],
    ['Martes, miércoles', 'MAR-tes, MYEHR-ko-les', 'Tuesday, Wednesday', 'Say them after “lunes”.'],
    ['Jueves, viernes', 'HWEH-bes, BYEHR-nes', 'Thursday, Friday', 'All five weekdays end in -s.'],
    ['Sábado, domingo', 'SA-ba-do, do-MEEN-go', 'Saturday, Sunday', 'Now say the whole week.']
  ],
  scene: 'Losing track', lines: [['A', 'Perdón, ¿qué día es hoy?', 'Excuse me, what day is it today?'], ['B', 'Hoy es jueves.', 'Today is Thursday.'], ['A', '¿No es viernes?', 'Isn’t it Friday?'], ['B', 'No, no. Es jueves.', 'No, no. It’s Thursday.'], ['A', 'Gracias. ¡Hasta luego!', 'Thank you. See you later!'], ['B', '¡Hasta luego!', 'See you later!']],
  swaps: [['Hoy es lunes', 'Today is Monday', [['Today is Wednesday.', 'Hoy es miércoles.'], ['Is today Sunday?', '¿Hoy es domingo?'], ['Today isn’t Friday.', 'Hoy no es viernes.']]], ['¡Hasta luego!', 'See you later!', [['See you on Tuesday!', '¡Hasta el martes!'], ['See you on Saturday!', '¡Hasta el sábado!']]]],
  note: 'In Spanish-speaking countries, the week usually starts on *lunes*. Calendars there show Monday first.',
  write: { intro: 'Write what day it is today. Then write all seven days from memory, and check them.', model: 'Hoy es jueves. Lunes, martes, miércoles, jueves, viernes, sábado, domingo.' }
});

day(11, 'Your week', 'Say what you do on different days', {
  first: [
    ['Mañana es martes', 'man-YA-na es MAR-tes', 'Tomorrow is Tuesday', '“Mañana” means “tomorrow”, and also “morning”.'],
    ['El lunes tengo clase', 'el LOO-nes TEN-go KLA-seh', 'On Monday I have class', '“El” does the job of “on”.'],
    ['Los lunes trabajo', 'los LOO-nes tra-BA-ho', 'On Mondays I work', '“Los” means every Monday.'],
    ['De lunes a viernes', 'deh LOO-nes a BYEHR-nes', 'From Monday to Friday', 'No “el” in this one.'],
    ['El fin de semana', 'el FEEN deh seh-MA-na', 'The weekend', 'It also means “at the weekend”.']
  ],
  scene: 'Comparing weeks', lines: [['A', '¿Tienes clase mañana?', 'Do you have class tomorrow?'], ['B', 'Sí, tengo clase de lunes a viernes. ¿Y tú?', 'Yes, I have class from Monday to Friday. And you?'], ['A', 'Tengo clase los martes y los jueves.', 'I have class on Tuesdays and Thursdays.'], ['B', '¿Trabajas el fin de semana?', 'Do you work at the weekend?'], ['A', 'Sí, el sábado trabajo.', 'Yes, on Saturday I work.'], ['B', 'Muy bien. ¡Hasta mañana!', 'Very good. See you tomorrow!']],
  swaps: [['El lunes tengo clase', 'On Monday I have class', [['On Friday I have class.', 'El viernes tengo clase.'], ['On Saturday I don’t have class.', 'El sábado no tengo clase.'], ['Do you have class on Wednesday?', '¿Tienes clase el miércoles?']]], ['Los lunes trabajo', 'On Mondays I work', [['On Thursdays I work.', 'Los jueves trabajo.'], ['I work from Monday to Friday.', 'Trabajo de lunes a viernes.'], ['I don’t work at the weekend.', 'No trabajo el fin de semana.']]]],
  note: 'One Monday is *el lunes*, and every Monday is *los lunes*. Never use *en* with days. Only the weekend days change in the plural: *los sábados*, *los domingos*.',
  read: { title: 'Mi semana', text: [['De lunes a viernes trabajo en una oficina.', 'From Monday to Friday I work in an office.'], ['Los martes y los jueves tengo clase de español.', 'On Tuesdays and Thursdays I have Spanish class.'], ['Nuestro profesor es muy simpático.', 'Our teacher is very nice.'], ['El fin de semana no trabajo.', 'At the weekend I don’t work.'], ['¿Y tú? ¿Trabajas de lunes a viernes?', 'And you? Do you work from Monday to Friday?']] },
  extra: DS
});

day(12, 'The date', 'Say the date, from January to June', {
  first: [
    ['Enero, febrero, marzo', '[[eh-NEH-ro, feh-BREH-ro, MAR-tho||eh-NEH-ro, feh-BREH-ro, MAR-so]]', 'January, February, March', 'Months take no capital letter.'],
    ['Abril, mayo, junio', 'a-BREEL, MA-yo, HOO-nyo', 'April, May, June', 'The j is a strong h.'],
    ['Hoy es cinco de mayo', '[[oy es THEEN-ko deh MA-yo||oy es SEEN-ko deh MA-yo]]', 'Today is the 5th of May', 'An ordinary number, then “de”, then the month.'],
    ['En enero', 'en eh-NEH-ro', 'In January', 'Months take “en”.']
  ],
  scene: 'Is it today?', lines: [['A', '¿Hoy es cinco de marzo?', 'Is today the 5th of March?'], ['B', 'No, hoy es cuatro de marzo.', 'No, today is the 4th of March.'], ['A', '¿Cuatro? El cinco de marzo tengo clase.', 'The 4th? On the 5th of March I have class.'], ['B', 'Sí, es mañana.', 'Yes, it’s tomorrow.'], ['A', 'Muy bien. ¡Gracias!', 'Very good. Thank you!']],
  swaps: [['Hoy es cinco de mayo', 'Today is the 5th of May', [['Today is the 10th of June.', 'Hoy es diez de junio.'], ['Is today the 2nd of April?', '¿Hoy es dos de abril?'], ['Tomorrow is the 6th of May.', 'Mañana es seis de mayo.']]], ['En enero', 'In January', [['in March', 'en marzo'], ['In February I don’t have class.', 'En febrero no tengo clase.']]]],
  note: 'For “on the 5th of May”, add *el*: *el cinco de mayo*. [[For the 1st, people in Spain say *el uno de mayo* or *el primero de mayo*.||For the 1st, Latin Americans usually say *el primero de mayo*.]]',
  write: { intro: 'Write two or three lines with dates from January to June. They can be made up.', model: 'Hoy es seis de marzo. Mañana es siete de marzo. En junio no trabajo.' }
});

day(13, 'Happy birthday!', 'Ask when someone’s birthday is', {
  first: [
    ['Julio, agosto, septiembre', 'HOO-lyo, a-GOS-to, sep-TYEM-breh', 'July, August, September', '“Junio” has an n and “julio” has an l.'],
    ['Octubre, noviembre, diciembre', '[[ok-TOO-breh, no-BYEM-breh, dee-THYEM-breh||ok-TOO-breh, no-BYEM-breh, dee-SYEM-breh]]', 'October, November, December', 'Now say all twelve months.'],
    ['¿Cuándo es tu cumpleaños?', 'KWAN-do es too koom-pleh-AN-yos', 'When is your birthday?', 'You can hear “años”, years, at the end.'],
    ['Es el diez de julio', '[[es el dyeth deh HOO-lyo||es el dyes deh HOO-lyo]]', 'It’s on the 10th of July', 'Use “el” for the day something happens.'],
    ['¡Feliz cumpleaños!', '[[feh-LEETH koom-pleh-AN-yos||feh-LEES koom-pleh-AN-yos]]', 'Happy birthday!', 'Word for word: happy years completed.']
  ],
  scene: 'A surprise', lines: [['A', '¿Cuándo es tu cumpleaños?', 'When is your birthday?'], ['B', 'Es el diez de julio. ¿Y tu cumpleaños?', 'It’s on the 10th of July. And your birthday?'], ['A', '¡Es hoy!', 'It’s today!'], ['B', '¿Hoy? ¡Feliz cumpleaños!', 'Today? Happy birthday!'], ['A', '¡Gracias!', 'Thank you!'], ['B', '¿Cuántos años tienes?', 'How old are you?']],
  swaps: [['Es el diez de julio', 'It’s on the 10th of July', [['It’s on the 3rd of October.', 'Es el tres de octubre.'], ['It’s on the 25th of December.', 'Es el veinticinco de diciembre.'], ['My birthday is in August.', 'Mi cumpleaños es en agosto.']]], ['¿Cuándo es tu cumpleaños?', 'When is your birthday?', [['When is Ana’s birthday?', '¿Cuándo es el cumpleaños de Ana?'], ['When is the class?', '¿Cuándo es la clase?']]]],
  note: '*Cumpleaños* ends in -s even for one birthday: *el cumpleaños de Ana*. Use *en* with a month alone, *en julio*, and *el* with a full date, *el diez de julio*.',
  read: { title: 'El cumpleaños de Ana', text: [['Hoy es ocho de septiembre. Es el cumpleaños de Ana.', 'Today is the 8th of September. It’s Ana’s birthday.'], ['Ana tiene veinticinco años.', 'Ana is twenty-five.'], ['Tengo un regalo para Ana: una camisa azul.', 'I have a present for Ana: a blue shirt.'], ['Mi cumpleaños es en noviembre.', 'My birthday is in November.'], ['¿Y tú? ¿Cuándo es tu cumpleaños?', 'And you? When is your birthday?']] },
  extra: LT('23-24')
});

day(14, 'A present for Carlos', 'Talk about dates, presents and prices, with nothing new to learn', {
  first: [],
  scene: 'Birthday shopping', lines: [['A', 'Mañana es el cumpleaños de Carlos.', 'Tomorrow is Carlos’s birthday.'], ['B', '¿Mañana? ¿Qué día es hoy?', 'Tomorrow? What day is it today?'], ['A', 'Hoy es sábado, nueve de abril.', 'Today is Saturday, the 9th of April.'], ['B', '¿Tienes un regalo?', 'Do you have a present?'], ['A', 'No. ¿Esa camisa es bonita?', 'No. Is that shirt nice?'], ['B', 'Sí, es muy bonita. ¿Cuánto cuesta?', 'Yes, it’s very nice. How much does it cost?'], ['A', 'Cuesta treinta y cinco euros.', 'It costs thirty-five euros.'], ['B', 'Muy bien. ¡Es un regalo muy bonito!', 'Very good. It’s a very nice present!']],
  read: { title: 'Nuestra clase', text: [['Los lunes y los miércoles tengo clase de inglés.', 'On Mondays and Wednesdays I have English class.'], ['Somos quince estudiantes. Nuestro profesor se llama Hugo.', 'There are fifteen of us students. Our teacher’s name is Hugo.'], ['Este es mi libro. Es azul y cuesta cuarenta euros. ¡Es caro!', 'This is my book. It’s blue and it costs forty euros. It’s expensive!'], ['Hoy es doce de diciembre. ¡Es el cumpleaños de Hugo!', 'Today is the 12th of December. It’s Hugo’s birthday!'], ['Ana tiene un regalo para Hugo: un bolso negro muy bonito.', 'Ana has a present for Hugo: a very nice black bag.'], ['¡Feliz cumpleaños, Hugo!', 'Happy birthday, Hugo!']] },
  write: { intro: 'Write four or five lines: today’s day and date, your birthday, what you do from Monday to Friday, and something you own with its colour.', model: 'Hoy es lunes, siete de junio. Mi cumpleaños es el dos de octubre. De lunes a viernes trabajo en una oficina. El fin de semana no trabajo. Mi bolso es negro y muy grande.' },
  extra: DS
});
})();
