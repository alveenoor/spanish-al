/* Unit 2: about you. 14 short days in the format explained at the top of days1.js. Load after days1.js and first.js. */
(() => {
const LT = n => [`Language Transfer: Complete Spanish, tracks ${n}`, 'https://www.languagetransfer.org/complete-spanish'], DS = ['Dreaming Spanish: any Superbeginner video', 'https://www.dreaming.com/spanish'];
const day = (n, title, can, x) => { const { scene, lines, write, ...rest } = x; COURSE.lessons.push({ id: `w2s${n}`, week: 2, day: n, title, can, teach: [], cards: [], drills: [], dialogue: { title: scene, lines }, ...(write ? { practice: { t: 'write', title: 'Write a little', ...write } } : {}), ...rest }); };
COURSE.weeks.push({ n: 2, title: 'About you', can: 'Give your age, phone number and email, spell a name, speak politely, and describe people. 14 short days.' });

day(1, 'Let me introduce you', 'Introduce one person to another', {
  first: [
    ['Te presento a Marta', 'teh preh-SEN-to a MAR-ta', 'Let me introduce you to Marta', 'Change the name to introduce anyone.'],
    ['Encantado', 'en-kan-TA-do', 'Pleased to meet you (a man says this)', 'The ending matches the person speaking.'],
    ['Encantada', 'en-kan-TA-da', 'Pleased to meet you (a woman says this)', 'If you’d rather not choose, “mucho gusto” works for everyone.'],
    ['Igualmente', 'ee-gwal-MEN-teh', 'You too', 'The easy reply to “encantado” or “mucho gusto”.']
  ],
  scene: 'Carlos’s sister', lines: [['A', 'Hola. Soy Ana, la hermana de Carlos.', 'Hi. I’m Ana, Carlos’s sister.'], ['B', 'Mucho gusto. Soy {name}.', 'Nice to meet you. I’m {name}.'], ['A', 'Encantada.', 'Pleased to meet you.'], ['B', 'Igualmente. Te presento a Marta.', 'You too. Let me introduce you to Marta.'], ['A', '¡Hola, Marta! Encantada.', 'Hi, Marta! Pleased to meet you.']],
  swaps: [['Te presento a Marta', 'Let me introduce you to Marta', [['Let me introduce you to Carlos.', 'Te presento a Carlos.'], ['Let me introduce you to my sister.', 'Te presento a mi hermana.'], ['Let me introduce you to my friend Ana.', 'Te presento a mi amiga Ana.']]], ['Encantado', 'Pleased to meet you', [['Ana says: Pleased to meet you, Carlos.', 'Encantada, Carlos.'], ['Carlos says: Pleased to meet you, Ana.', 'Encantado, Ana.']]]],
  note: 'A man says *encantado* and a woman says *encantada*. It depends on who is speaking, not on who they are speaking to.',
  read: { title: 'Mi hermana Ana', text: [['Hola, soy Marta.', 'Hi, I’m Marta.'], ['Te presento a mi hermana. Se llama Ana.', 'Let me introduce you to my sister. Her name is Ana.'], ['Ana es estudiante. Habla español y un poco de inglés.', 'Ana is a student. She speaks Spanish and a little English.'], ['¿Y tú? ¿Quién eres?', 'And you? Who are you?']] },
  extra: LT('9-10')
});

day(2, 'Being polite', 'Greet someone older, or someone you don’t know', {
  first: [
    ['Buenos días, señora', 'BWEH-nos DEE-as, sen-YO-ra', 'Good morning, madam', 'It also means “Mrs” before a surname.'],
    ['Buenos días, señor', 'BWEH-nos DEE-as, sen-YOR', 'Good morning, sir', 'It also means “Mr” before a surname.'],
    ['¿Cómo está usted?', 'KO-mo es-TA oos-TED', 'How are you? (polite)', '“Usted” is the polite word for “you”.'],
    ['¿Y usted?', 'ee oos-TED', 'And you? (polite)', 'The polite form of “¿y tú?”.'],
    ['¿Cómo se llama usted?', 'KO-mo seh YA-ma oos-TED', 'What’s your name? (polite)', 'You already know “se llama”.']
  ],
  scene: 'A new neighbour', lines: [['A', 'Buenos días. ¿Cómo está usted?', 'Good morning. How are you?'], ['B', 'Muy bien, gracias. ¿Y usted?', 'Very well, thank you. And you?'], ['A', 'Bien, gracias. ¿Cómo se llama usted?', 'Fine, thank you. What’s your name?'], ['B', 'Me llamo {name}. ¿Y usted?', 'My name is {name}. And you?'], ['A', 'Soy la señora Ruiz. Encantada.', 'I’m Mrs Ruiz. Pleased to meet you.'], ['B', 'Mucho gusto, señora Ruiz.', 'Nice to meet you, Mrs Ruiz.']],
  swaps: [['¿Cómo se llama usted?', 'What’s your name? (polite)', [['Where are you from? (polite)', '¿De dónde es usted?'], ['Do you speak English? (polite)', '¿Habla usted inglés?'], ['Are you Mr Ruiz?', '¿Es usted el señor Ruiz?']]], ['Buenos días, señora', 'Good morning, madam', [['Good afternoon, sir.', 'Buenas tardes, señor.'], ['Good evening, madam.', 'Buenas noches, señora.']]]],
  note: 'With *usted*, use the same verb form as for “he” or “she”: *¿Habla usted inglés?* [[In Spain, people use *usted* with older strangers and in formal places, and *tú* almost everywhere else.||Many Latin Americans use *usted* more often than people in Spain do.]]',
  write: { intro: 'You meet an older neighbour. Write two polite lines: greet them, and ask how they are.', model: 'Buenos días, señor. ¿Cómo está usted?' }
});

day(3, 'How old are you?', 'Count to 15 and ask someone’s age', {
  first: [
    ['Once, doce, trece', '[[ON-theh, DO-theh, TREH-theh||ON-seh, DO-seh, TREH-seh]]', '11, 12, 13', 'All three end the same way.'],
    ['Catorce, quince', '[[ka-TOR-theh, KEEN-theh||ka-TOR-seh, KEEN-seh]]', '14, 15', 'Now count from 10 to 15.'],
    ['¿Cuántos años tienes?', 'KWAN-tos AN-yos TYEH-nes', 'How old are you?', 'Word for word: how many years do you have?'],
    ['Tengo quince años', '[[TEN-go KEEN-theh AN-yos||TEN-go KEEN-seh AN-yos]]', 'I’m fifteen', 'In Spanish you have years.']
  ],
  scene: 'A friend’s little brother', lines: [['A', 'Hola. Soy Carlos.', 'Hi. I’m Carlos.'], ['B', 'Hola, Carlos. ¿Cuántos años tienes?', 'Hi, Carlos. How old are you?'], ['A', 'Tengo once años.', 'I’m eleven.'], ['B', '¿Y tienes hermanos?', 'And do you have brothers or sisters?'], ['A', 'Sí, tengo una hermana.', 'Yes, I have a sister.']],
  swaps: [['Tengo quince años', 'I’m fifteen', [['I’m twelve.', 'Tengo doce años.'], ['I’m fourteen.', 'Tengo catorce años.'], ['I’m not fifteen.', 'No tengo quince años.']]], ['¿Cuántos años tienes?', 'How old are you?', [['How many brothers and sisters do you have?', '¿Cuántos hermanos tienes?'], ['How many coffees? Thirteen.', '¿Cuántos cafés? Trece.']]]],
  note: 'Age uses *tengo* (I have), not *soy* (I am). Don’t leave out *años*, or people will wonder: fifteen what?',
  read: { title: 'Carlos y Hugo', text: [['Me llamo Carlos y tengo quince años.', 'My name is Carlos and I’m fifteen.'], ['Soy de México. Soy estudiante.', 'I’m from Mexico. I’m a student.'], ['Tengo un hermano. Se llama Hugo.', 'I have a brother. His name is Hugo.'], ['¿Y tú? ¿Cuántos años tienes?', 'And you? How old are you?']] },
  extra: LT('11-12')
});

day(4, 'How old is she?', 'Count to 20 and give other people’s ages', {
  first: [
    ['Dieciséis, diecisiete', '[[dyeh-thee-SEYS, dyeh-thee-SYEH-teh||dyeh-see-SEYS, dyeh-see-SYEH-teh]]', '16, 17', 'Listen for “diez y seis”, ten and six.'],
    ['Dieciocho, diecinueve', '[[dyeh-THYO-cho, dyeh-thee-NWEH-beh||dyeh-SYO-cho, dyeh-see-NWEH-beh]]', '18, 19', 'The same pattern: ten and eight, ten and nine.'],
    ['Veinte', 'BEYN-teh', '20', 'Now count from 15 to 20.'],
    ['Mi hermana tiene veinte años', 'mee ehr-MA-na TYEH-neh BEYN-teh AN-yos', 'My sister is twenty', '“Tiene” means “he has” or “she has”.']
  ],
  scene: 'More photos', lines: [['A', '¿Quién es ella?', 'Who is she?'], ['B', 'Es mi hermana. Se llama Ana.', 'She’s my sister. Her name is Ana.'], ['A', '¿Cuántos años tiene?', 'How old is she?'], ['B', 'Tiene veinte años.', 'She’s twenty.'], ['A', '¿Y él?', 'And him?'], ['B', 'Es mi hermano. Tiene dieciséis años.', 'He’s my brother. He’s sixteen.']],
  swaps: [['Mi hermana tiene veinte años', 'My sister is twenty', [['My brother is eighteen.', 'Mi hermano tiene dieciocho años.'], ['Ana is nineteen.', 'Ana tiene diecinueve años.'], ['How old is Carlos?', '¿Cuántos años tiene Carlos?']]], ['Tiene', 'He has, she has', [['She has a brother.', 'Tiene un hermano.'], ['He doesn’t have the keys.', 'No tiene las llaves.']]]],
  note: 'You now have three forms: *tengo* (I have), *tienes* (you have), *tiene* (he or she has). With *usted*, use *tiene* too.',
  write: { intro: 'Write one or two lines about how old people in your family are. Use numbers up to 20, or invent some.', model: 'Mi hermana tiene diecisiete años. Mi hermano tiene veinte años.' }
});

day(5, 'How many of you?', 'Understand numbers up to 30', {
  first: [
    ['Veintiuno, veintidós', 'beyn-TYOO-no, beyn-tee-DOS', '21, 22', 'Twenty and one, squeezed into one word.'],
    ['Veinticinco', '[[beyn-tee-THEEN-ko||beyn-tee-SEEN-ko]]', '25', 'The others from 23 to 29 are built the same way.'],
    ['Treinta', 'TREYN-ta', '30', 'Compare it with “tres” and “trece”.'],
    ['¿Cuántos son?', 'KWAN-tos son', 'How many of you are there?', 'A waiter’s question. Answer with “somos” and a number.']
  ],
  scene: 'A big table', lines: [['A', 'Buenas tardes. ¿Cuántos son?', 'Good afternoon. How many of you are there?'], ['B', 'Somos diez.', 'There are ten of us.'], ['A', 'Muy bien. Una mesa para diez.', 'Very good. A table for ten.'], ['B', 'Diez cafés, por favor. ¿Cuánto es?', 'Ten coffees, please. How much is it?'], ['A', 'Son veinticinco euros.', 'That’s twenty-five euros.'], ['B', 'Gracias.', 'Thank you.']],
  swaps: [['¿Cuántos son?', 'How many of you are there?', [['There are four of us.', 'Somos cuatro.'], ['There are twenty-two of us.', 'Somos veintidós.'], ['There are thirty students.', 'Son treinta estudiantes.']]], ['Veinticinco', '25', [['She’s twenty-five.', 'Tiene veinticinco años.'], ['That’s thirty euros.', 'Son treinta euros.']]]],
  note: 'From 21 to 29, it’s *veinti-* plus the number: *veintitrés*, *veinticuatro*, *veintiséis*, *veintisiete*, *veintiocho*, *veintinueve*. Before a thing, 21 loses its last letter: *veintiún años*.',
  read: { title: 'La oficina de Hugo', text: [['Me llamo Hugo. Trabajo en una oficina grande.', 'My name is Hugo. I work in a big office.'], ['Somos veintidós.', 'There are twenty-two of us.'], ['Marta es de México. Tiene treinta años.', 'Marta is from Mexico. She’s thirty.'], ['Carlos es de aquí y tiene veinticinco años.', 'Carlos is from here and he’s twenty-five.'], ['¿Y tú? ¿Trabajas en una oficina?', 'And you? Do you work in an office?']] },
  extra: DS
});

day(6, 'Your phone number', 'Ask for a phone number and give yours', {
  first: [
    ['Cero', '[[THEH-ro||SEH-ro]]', 'Zero', 'Phone numbers can be read one digit at a time.'],
    ['¿Cuál es tu número?', 'kwal es too NOO-meh-ro', 'What’s your number?', '“Tu” with no accent means “your”.'],
    ['Mi número de teléfono', 'mee NOO-meh-ro deh teh-LEH-fo-no', 'My phone number', 'Phone numbers often start with “es el…”.'],
    ['Otra vez, por favor', '[[O-tra BETH, por fa-BOR||O-tra BES, por fa-BOR]]', 'Again, please', 'You’ll need this one with numbers.'],
    ['¿Tienes WhatsApp?', 'TYEH-nes WA-sap', 'Do you have WhatsApp?', 'Very common in Spanish-speaking countries.']
  ],
  scene: 'Swapping numbers', lines: [['A', '¿Tienes WhatsApp?', 'Do you have WhatsApp?'], ['B', 'Sí. ¿Cuál es tu número?', 'Yes. What’s your number?'], ['A', 'Es el seis, uno, dos, cero…', 'It’s six, one, two, zero…'], ['B', 'Perdón, otra vez, por favor. Más despacio.', 'Sorry, again, please. More slowly.'], ['A', 'Seis… uno… dos… cero.', 'Six… one… two… zero.'], ['B', 'Muy bien. ¡Gracias!', 'Very good. Thank you!']],
  swaps: [['¿Cuál es tu número?', 'What’s your number?', [['What’s your phone number?', '¿Cuál es tu número de teléfono?'], ['What’s Ana’s number?', '¿Cuál es el número de Ana?']]], ['Otra vez, por favor', 'Again, please', [['Sorry, I don’t understand. Again, please.', 'Perdón, no entiendo. Otra vez, por favor.'], ['A coffee, please.', 'Un café, por favor.']]]],
  note: '*Tú* with an accent means “you”; *tu* without one means “your”. They sound the same.',
  write: { intro: 'Write your phone number in words, one digit at a time. A made-up one is fine.', model: 'Mi número de teléfono es el seis, uno, dos, cinco, cero, cuatro.' }
});

day(7, 'Halfway: signing up', 'Give your details to a stranger, with nothing new to learn', {
  first: [],
  scene: 'At a sports centre', lines: [['A', 'Buenos días. ¿Cómo se llama usted?', 'Good morning. What’s your name?'], ['B', 'Buenos días. Me llamo {name}.', 'Good morning. My name is {name}.'], ['A', '¿De dónde es usted?', 'Where are you from?'], ['B', 'Soy de {place}.', 'I’m from {Place}.'], ['A', '¿Y el número de teléfono?', 'And the phone number?'], ['B', 'Es el seis, uno, dos, cero…', 'It’s six, one, two, zero…'], ['A', 'Otra vez, por favor.', 'Again, please.'], ['B', 'Sí. Seis, uno, dos, cero…', 'Yes. Six, one, two, zero…']],
  read: { title: 'Mi hermano Hugo', text: [['Hola, soy Marta. Tengo veintidós años.', 'Hi, I’m Marta. I’m twenty-two.'], ['Te presento a mi hermano. Se llama Hugo.', 'Let me introduce you to my brother. His name is Hugo.'], ['Hugo tiene diecinueve años y es estudiante.', 'Hugo is nineteen and he’s a student.'], ['Ella es Ana. Es mi amiga. Tiene veinte años.', 'She’s Ana. She’s my friend. She’s twenty.'], ['Somos estudiantes y somos amigos.', 'We’re students and we’re friends.']] },
  write: { intro: 'Introduce a friend or relative in three or four short lines: their name, age, and where they’re from.', model: 'Te presento a Carlos. Es mi hermano. Tiene veinticinco años. Es de Madrid.' },
  extra: DS
});

day(8, 'How do you spell it?', 'Ask how a name is spelled', {
  first: [
    ['¿Cómo se escribe?', 'KO-mo seh es-KREE-beh', 'How do you spell it?', 'Word for word: how is it written?'],
    ['A, e, i, o, u', 'a, eh, ee, o, oo', 'A, E, I, O, U', 'Short, clear sounds. They never change.'],
    ['Mi apellido es Ruiz', 'mee a-peh-YEE-do es [[rrweeth||rrwees]]', 'My surname is Ruiz', 'Put your own surname at the end.'],
    ['Con hache', 'kon A-cheh', 'With an H', '“Hache” is the name of the silent letter.']
  ],
  scene: 'An unusual spelling', lines: [['A', 'Hola. Me llamo Hugo.', 'Hi. My name is Hugo.'], ['B', 'Mucho gusto. ¿Cómo se escribe?', 'Nice to meet you. How do you spell it?'], ['A', 'Se escribe con hache.', 'It’s spelled with an H.'], ['B', '¿Y el apellido?', 'And the surname?'], ['A', 'Mi apellido es Ruiz, con u, i.', 'My surname is Ruiz, with U, I.'], ['B', 'Muy bien. ¡Gracias, Hugo!', 'Very good. Thank you, Hugo!']],
  swaps: [['¿Cómo se escribe?', 'How do you spell it?', [['How do you spell Marta?', '¿Cómo se escribe Marta?'], ['How do you spell the surname?', '¿Cómo se escribe el apellido?']]], ['Con hache', 'With an H', [['Hugo is spelled with an H.', 'Hugo se escribe con hache.'], ['Is it with an E?', '¿Es con e?'], ['It’s with an I, right?', 'Es con i, ¿verdad?']]]],
  note: 'Tap the letters in your own name: *a*, *be*, *ce*, *de*, *e*, *efe*, *ge*, *hache*, *i*, *jota*, *ka*, *ele*, *eme*, *ene*, *eñe*, *o*, *pe*, *cu*, *erre*, *ese*, *te*, *u*, *uve*, [[*uve doble*||*doble u*]], *equis*, *ye*, *zeta*. There’s no need to learn them all now.',
  write: { intro: 'Write your name and surname in two short lines. To spell your name aloud, open “Why it works” in the Change it step and tap the letters.', model: 'Me llamo {name}. Mi apellido es Ruiz.' }
});

day(9, 'Nationalities', 'Say someone’s nationality', {
  first: [
    ['Es español', 'es es-pan-YOL', 'He’s Spanish', 'The same word as the language, with no capital letter.'],
    ['Es española', 'es es-pan-YO-la', 'She’s Spanish', 'Add -a for a woman.'],
    ['Es mexicano', 'es meh-hee-KA-no', 'He’s Mexican', 'The x sounds like h, as in “México”.'],
    ['Es mexicana', 'es meh-hee-KA-na', 'She’s Mexican', 'The same change as “amigo” and “amiga”.'],
    ['Soy bangladesí', 'soy ban-gla-deh-SEE', 'I’m Bangladeshi', 'Words ending in -í are the same for men and women.']
  ],
  scene: 'Who’s from where?', lines: [['A', '¿Carlos es español?', 'Is Carlos Spanish?'], ['B', 'No, es mexicano. Ana es española.', 'No, he’s Mexican. Ana is Spanish.'], ['A', '¿Y tú? ¿De dónde eres?', 'And you? Where are you from?'], ['B', 'Soy de {place}. ¿Y tú?', 'I’m from {Place}. And you?'], ['A', 'Soy mexicana.', 'I’m Mexican.']],
  swaps: [['Es español', 'He’s Spanish', [['She’s Spanish.', 'Es española.'], ['Is Marta Mexican?', '¿Marta es mexicana?'], ['He’s not Mexican.', 'No es mexicano.']]], ['Soy bangladesí', 'I’m Bangladeshi', [['She’s Bangladeshi.', 'Es bangladesí.'], ['My friend Carlos isn’t Bangladeshi.', 'Mi amigo Carlos no es bangladesí.']]]],
  note: 'Three patterns cover most nationalities. Words ending in -o change to -a: *mexicano*, *mexicana*. Words ending in a consonant add -a: *inglés*, *inglesa*. Words ending in -í, -e or -ense stay the same: *bangladesí*, *estadounidense*.',
  read: { title: 'Cuatro amigos', text: [['Somos cuatro amigos.', 'We’re four friends.'], ['Soy Ana. Soy española y tengo veinte años.', 'I’m Ana. I’m Spanish and I’m twenty.'], ['Hugo es español. Es de Madrid.', 'Hugo is Spanish. He’s from Madrid.'], ['Marta es mexicana. Habla un poco de inglés.', 'Marta is Mexican. She speaks a little English.'], ['Carlos es mexicano. Tiene dieciocho años.', 'Carlos is Mexican. He’s eighteen.']] },
  extra: LT('13-14')
});

day(10, 'What are they like?', 'Describe a person', {
  first: [
    ['Es alto', 'es AL-to', 'He’s tall', 'For a man or a boy.'],
    ['Es alta', 'es AL-ta', 'She’s tall', 'For a woman or a girl.'],
    ['Es simpático', 'es seem-PA-tee-ko', 'He’s nice', 'It means friendly, not “sympathetic”.'],
    ['Es simpática', 'es seem-PA-tee-ka', 'She’s nice', 'The -a again.'],
    ['Es joven', 'es HO-ben', 'He’s young, she’s young', 'This one doesn’t change.']
  ],
  scene: 'In the group photo', lines: [['A', '¿Quién es él?', 'Who is he?'], ['B', 'Es Carlos, mi hermano.', 'It’s Carlos, my brother.'], ['A', '¡Es muy alto!', 'He’s very tall!'], ['B', 'Sí, y es muy simpático.', 'Yes, and he’s very nice.'], ['A', '¿Y ella?', 'And her?'], ['B', 'Es mi amiga Ana. Es joven y muy simpática.', 'She’s my friend Ana. She’s young and very nice.']],
  swaps: [['Es alto', 'He’s tall', [['Marta is tall.', 'Marta es alta.'], ['My brother isn’t tall.', 'Mi hermano no es alto.'], ['Is she very tall?', '¿Es muy alta?']]], ['Es simpática', 'She’s nice', [['Hugo is nice.', 'Hugo es simpático.'], ['She’s young and nice.', 'Es joven y simpática.']]]],
  note: 'A describing word matches the person: *Carlos es alto*, *Ana es alta*. If it ends in anything other than -o, it usually stays the same: *joven*, *grande*.',
  write: { intro: 'Describe someone you know in two or three short lines.', model: 'Marta es mi amiga. Es joven y alta. Es muy simpática.' }
});

day(11, 'Talking to a group', 'Ask a group of people about themselves', {
  first: [
    ['Somos españoles', 'SO-mos es-pan-YO-les', 'We’re Spanish', 'After a consonant, add -es for more than one.'],
    ['Son simpáticos', 'son seem-PA-tee-kos', 'They’re nice', 'After a vowel, just add -s.'],
    ['[[¿De dónde sois?||¿De dónde son ustedes?]]', '[[deh DON-deh SOYS||deh DON-deh son oos-TEH-des]]', 'Where are you all from?', '[[“Sois” means “you are”, to two or more people.||“Ustedes” means “you”, to two or more people.]]'],
    ['[[¿Sois amigos?||¿Ustedes son amigos?]]', '[[SOYS a-MEE-gos||oos-TEH-des son a-MEE-gos]]', 'Are you friends?', 'Asked to two or more people.']
  ],
  scene: 'You’re with Ana and Hugo', lines: [['A', 'Hola. [[¿De dónde sois?||¿De dónde son ustedes?]]', 'Hi. Where are you all from?'], ['B', 'Soy de {place}. Ana y Hugo son españoles.', 'I’m from {Place}. Ana and Hugo are Spanish.'], ['A', '[[¿Sois estudiantes?||¿Ustedes son estudiantes?]]', 'Are you students?'], ['B', 'Sí, somos estudiantes.', 'Yes, we’re students.'], ['A', '[[¿Y sois amigos?||¿Y son amigos?]]', 'And are you friends?'], ['B', 'Sí. Son muy simpáticos.', 'Yes. They’re very nice.']],
  swaps: [['Son simpáticos', 'They’re nice', [['They’re Spanish.', 'Son españoles.'], ['They’re very nice.', 'Son muy simpáticos.'], ['We’re not Spanish.', 'No somos españoles.']]], ['[[¿Sois amigos?||¿Ustedes son amigos?]]', 'Are you friends?', [['Are you students?', '[[¿Sois estudiantes?||¿Ustedes son estudiantes?]]'], ['Are you from here?', '[[¿Sois de aquí?||¿Ustedes son de aquí?]]']]]],
  note: '[[In Spain, *vosotros* is “you” for a group of friends, and its form of “are” is *sois*. In a formal place you’ll hear *ustedes son* instead, which is also what all of Latin America uses.||*Ustedes* is “you” for any group, friendly or formal, and it takes *son*. In Spain, friends say *vosotros sois* instead.]]',
  read: { title: 'Tres estudiantes', text: [['Somos Marta, Hugo y Ana.', 'We’re Marta, Hugo and Ana.'], ['Somos estudiantes y somos amigos.', 'We’re students and we’re friends.'], ['Hugo y Ana son españoles. Marta es mexicana.', 'Hugo and Ana are Spanish. Marta is Mexican.'], ['Hugo es muy alto. Ana no es alta.', 'Hugo is very tall. Ana isn’t tall.'], ['¿Y tú? ¿Eres estudiante?', 'And you? Are you a student?']] },
  extra: DS
});

day(12, 'Filling in a form', 'Understand a simple form and complete it', {
  first: [
    ['Nombre', 'NOM-breh', 'First name', 'It can also mean your full name.'],
    ['Apellidos', 'a-peh-YEE-dos', 'Surnames', 'Many Spanish speakers have two. If you have one, write one.'],
    ['Edad', 'eh-DAD', 'Age', 'Write just the number.'],
    ['Nacionalidad', '[[na-thyo-na-lee-DAD||na-syo-na-lee-DAD]]', 'Nationality', 'Many Spanish words in -dad match English words in -ty.'],
    ['¿Cuál es su apellido?', 'kwal es soo a-peh-YEE-do', 'What’s your surname? (polite)', '“Su” is the polite “your”.']
  ],
  scene: 'At the language school', lines: [['A', 'Buenos días. ¿Cuál es su nombre?', 'Good morning. What’s your name?'], ['B', 'Me llamo {name}.', 'My name is {name}.'], ['A', '¿Y su apellido?', 'And your surname?'], ['B', 'Mi apellido es Ruiz.', 'My surname is Ruiz.'], ['A', '¿Cuál es su nacionalidad?', 'What’s your nationality?'], ['B', 'Soy de {place}.', 'I’m from {Place}.']],
  swaps: [['¿Cuál es su apellido?', 'What’s your surname? (polite)', [['What’s your name? (polite)', '¿Cuál es su nombre?'], ['What’s your phone number? (polite)', '¿Cuál es su número de teléfono?'], ['What’s your surname? (to a friend)', '¿Cuál es tu apellido?']]], ['Edad', 'Age', [['Age: twenty-two', 'Edad: veintidós'], ['First name: Ana', 'Nombre: Ana']]]],
  note: '*Tu* is “your” for a friend, and *su* is “your” for someone you call *usted*. On a form, nationality is usually written in the feminine, because it describes *la nacionalidad*: *española*, *mexicana*.',
  write: { intro: 'Copy the four headings from today and fill in your own details. The example is for Ana.', model: 'Nombre: Ana\nApellidos: Ruiz\nEdad: veinticinco\nNacionalidad: española' }
});

day(13, 'Where you live, and your email', 'Say where you live and swap email addresses', {
  first: [
    ['¿Dónde vives?', 'DON-deh BEE-bes', 'Where do you live?', 'Both v’s sound like a soft b.'],
    ['Vivo en Madrid', 'BEE-bo en ma-DREED', 'I live in Madrid', 'Change the last word to name your own town.'],
    ['¿Cuál es tu correo?', 'kwal es too ko-RREH-o', 'What’s your email address?', 'It’s short for “correo electrónico”.'],
    ['Arroba', 'a-RRO-ba', 'At (the @ sign)', 'Roll the rr if you can. Nobody minds if you can’t.'],
    ['Punto com', 'POON-to kom', 'Dot com', '“Punto” is a dot or a full stop.']
  ],
  scene: 'Staying in touch', lines: [['A', '¿Vives aquí?', 'Do you live here?'], ['B', 'Sí, vivo en Madrid. ¿Y tú?', 'Yes, I live in Madrid. And you?'], ['A', 'Vivo en México.', 'I live in Mexico.'], ['B', '¿Cuál es tu correo?', 'What’s your email address?'], ['A', 'Es marta, arroba, correo, punto com.', 'It’s marta@correo.com.'], ['B', 'Muy bien. ¡Gracias!', 'Very good. Thank you!']],
  swaps: [['Vivo en Madrid', 'I live in Madrid', [['I live here.', 'Vivo aquí.'], ['I live in a big house.', 'Vivo en una casa grande.'], ['I don’t live in Mexico.', 'No vivo en México.']]], ['¿Dónde vives?', 'Where do you live?', [['Do you live in Madrid?', '¿Vives en Madrid?'], ['You live here, right?', 'Vives aquí, ¿verdad?']]]],
  note: '*Vivo* and *vives* follow the pattern you know: -o for “I”, -s for “you”. Use *en* for the place you live in, and *de* for the place you’re from.',
  read: { title: 'Un correo de Ana', text: [['Hola, {name}:', 'Hi {name},'], ['Soy Ana, la amiga de Marta.', 'I’m Ana, Marta’s friend.'], ['Soy española y vivo en Madrid. Trabajo en una oficina.', 'I’m Spanish and I live in Madrid. I work in an office.'], ['¿Dónde vives? ¿Cuántos años tienes?', 'Where do you live? How old are you?'], ['Mi número es el seis, uno, dos, cero… ¿Tienes WhatsApp?', 'My number is six, one, two, zero… Do you have WhatsApp?'], ['¡Hasta luego!', 'See you later!']] },
  extra: LT('15-16')
});

day(14, 'All about you', 'Answer questions about yourself politely, with nothing new to learn', {
  first: [],
  scene: 'Signing up for a class', lines: [['A', 'Buenas tardes. ¿Cómo está usted?', 'Good afternoon. How are you?'], ['B', 'Muy bien, gracias. ¿Y usted?', 'Very well, thank you. And you?'], ['A', 'Bien, gracias. ¿Cuál es su nombre?', 'Fine, thank you. What’s your name?'], ['B', 'Me llamo {name}.', 'My name is {name}.'], ['A', '¿Cómo se escribe?', 'How do you spell it?'], ['B', 'Más despacio, por favor.', 'More slowly, please.'], ['A', '¿Cómo… se… escribe?', 'How… do you… spell it?'], ['B', '¡Sí! Se escribe {name}.', 'Yes! It’s spelled {name}.']],
  read: { title: 'Marta y Hugo', text: [['Me llamo Marta y mi apellido es Ruiz.', 'My name is Marta and my surname is Ruiz.'], ['Soy mexicana. Tengo treinta años y vivo en Madrid.', 'I’m Mexican. I’m thirty and I live in Madrid.'], ['Te presento a mi amigo Hugo. Se escribe con hache.', 'Let me introduce you to my friend Hugo. It’s spelled with an H.'], ['Hugo es español. Es alto, joven y muy simpático.', 'Hugo is Spanish. He’s tall, young and very nice.'], ['Tiene una hermana. Se llama Ana y tiene veintiuno.', 'He has a sister. Her name is Ana and she’s twenty-one.'], ['¿Y tú? ¿Dónde vives?', 'And you? Where do you live?']] },
  write: { intro: 'Write everything you can now say about yourself: name, age, nationality, where you live, work or study. Then add a line about a friend.', model: 'Me llamo {name}. Tengo treinta años. Soy de {place} y vivo en Madrid. Trabajo en una oficina. Mi amiga Ana es española. Es muy simpática.' },
  extra: DS
});
})();
