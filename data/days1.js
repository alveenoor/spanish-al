/* Week 1 in the six-step format: meet, shadow, swap, read aloud, make it yours, remember.
   Lesson ids, flashcards and grammar notes stay in week1.js. Load this file after it.
   scene: a dialogue using the day's phrases. swaps: [phrase to change, meaning, [[prompt, Spanish], ...]].
   read: a short text made of words already taught (at least 90%, checked by tests/test_app.py); fresh = words shown first.
   focus: 'in' = more reading today, 'out' = more speaking and writing. */
(() => {
const day = (id, x) => { const { scene, practice, ...flow } = x, l = COURSE.lessons.find(l => l.id === id); l.flow = flow; l.dialogue = scene; if (practice) l.practice = practice; };

day('w1d1', {
  focus: 'in', setup: 'You meet your neighbour on the stairs. She offers you something, but she speaks fast.',
  scene: { title: 'On the stairs', lines: [['B', 'Hola, buenos días.', 'Hi, good morning.'], ['A', 'Buenos días. ¿Qué tal?', 'Good morning. How’s it going?'], ['B', 'Muy bien, gracias. ¿Y tú?', 'Very well, thanks. And you?'], ['A', 'Bien, gracias. ¿Un café?', 'Fine, thanks. A coffee?'], ['B', 'Perdón, no entiendo. Más despacio, por favor.', 'Sorry, I don’t understand. More slowly, please.'], ['A', '¿Un… café?', 'A… coffee?'], ['B', '¡Ah, sí! Un café, por favor. Gracias.', 'Oh, yes! A coffee, please. Thank you.'], ['A', 'De nada.', 'You’re welcome.'], ['B', 'Hasta luego.', 'See you later.'], ['A', '¡Hasta luego!', 'See you later!']] },
  swaps: [
    ['Buenos días.', 'Good morning.', [['It’s 3 in the afternoon.', 'Buenas tardes.'], ['It’s 10 at night.', 'Buenas noches.']]],
    ['Un café, por favor.', 'A coffee, please.', [['A tea, please.', 'Un té, por favor.'], ['Two coffees, please.', 'Dos cafés, por favor.']]],
    ['Muy bien, gracias. ¿Y tú?', 'Very well, thanks. And you?', [['Fine, thanks. And you?', 'Bien, gracias. ¿Y tú?'], ['Not very well. And you?', 'No muy bien. ¿Y tú?']]],
    ['Perdón, no entiendo.', 'Sorry, I don’t understand.', [['Yes, I understand.', 'Sí, entiendo.'], ['Sorry. More slowly, please.', 'Perdón. Más despacio, por favor.']]]
  ],
  read: { title: 'Un té, por favor', fresh: [['Muchas gracias.', 'Thank you very much.']], text: [['Hola, buenas tardes.', 'Hi, good afternoon.'], ['Buenas tardes. ¿Qué tal?', 'Good afternoon. How’s it going?'], ['Bien, gracias. ¿Un té?', 'Fine, thanks. A tea?'], ['Perdón, no entiendo.', 'Sorry, I don’t understand.'], ['¿Un… té?', 'A… tea?'], ['¡Ah, un té! Sí, por favor.', 'Oh, a tea! Yes, please.'], ['Muchas gracias.', 'Thank you very much.'], ['De nada. ¡Hasta luego!', 'You’re welcome. See you later!']], ask: [['¿Qué tal?', 'Muy bien, gracias. ¿Y tú?'], ['¿Un té?', 'Sí, por favor.']] },
  practice: { t: 'role', title: 'Your turn on the stairs', intro: 'Play each line and answer aloud as yourself. Then compare. Your answers can be different.', turns: [['Hola, buenos días.', 'Buenos días. ¿Qué tal?'], ['Muy bien, gracias. ¿Y tú?', 'Bien, gracias.'], ['¿Un café?', 'Sí, por favor. Gracias.'], ['De nada. ¡Hasta luego!', '¡Hasta luego!']], check: ['I answered without reading', 'I kept the h silent in *hola* and *hasta*', 'My vowels were short and steady'] }
});

day('w1d2', {
  focus: 'out', setup: 'At a party, you think you know someone.',
  scene: { title: 'At a party', lines: [['B', 'Hola. Tú eres Marta, ¿verdad?', 'Hi. You’re Marta, right?'], ['A', 'Sí, soy yo. ¿Cómo te llamas?', 'Yes, that’s me. What’s your name?'], ['B', 'Me llamo Alex. Mucho gusto.', 'My name is Alex. Nice to meet you.'], ['A', 'Encantada, Alex.', 'Pleased to meet you, Alex.'], ['B', '¿Quién es ella?', 'Who is she?'], ['A', 'Ella es Ana. Es mi amiga.', 'She’s Ana. She’s my friend.'], ['B', '¿Y él? ¿Quién es?', 'And him? Who is he?'], ['A', 'Él es mi hermano. Se llama Carlos.', 'He’s my brother. His name is Carlos.']] },
  swaps: [
    ['Me llamo Alex.', 'My name is Alex.', [['My name is Ana.', 'Me llamo Ana.'], ['I’m Ana.', 'Soy Ana.'], ['Her name is Ana.', 'Se llama Ana.']]],
    ['Ella es mi amiga.', 'She’s my friend.', [['He’s my friend.', 'Él es mi amigo.'], ['She’s my sister.', 'Ella es mi hermana.'], ['He’s my brother.', 'Él es mi hermano.']]],
    ['¿Cómo te llamas?', 'What’s your name?', [['Ask an older stranger, politely.', '¿Cómo se llama usted?'], ['Ask who she is.', '¿Quién es ella?']]],
    ['Tú eres Marta, ¿verdad?', 'You’re Marta, right?', [['You’re Carlos, right?', 'Tú eres Carlos, ¿verdad?'], ['She’s Ana, right?', 'Ella es Ana, ¿verdad?']]]
  ],
  read: { title: 'Mi amiga Ana', fresh: [], text: [['Hola. Me llamo Marta.', 'Hi. My name is Marta.'], ['Él es Carlos. Es mi hermano.', 'He’s Carlos. He’s my brother.'], ['Ella es Ana. Es mi amiga.', 'She’s Ana. She’s my friend.'], ['¿Y él? ¿Quién es?', 'And him? Who is he?'], ['Se llama Alex. Es mi amigo.', 'His name is Alex. He’s my friend.'], ['Y tú, ¿cómo te llamas?', 'And you, what’s your name?']], ask: [['¿Quién es Carlos?', 'Es el hermano de Marta.'], ['¿Cómo te llamas?', 'Me llamo Alex. Mucho gusto.']] }
});

day('w1d3', {
  focus: 'in', setup: 'You and a classmate are waiting for a bus. Someone starts a conversation.',
  scene: { title: 'At the bus stop', lines: [['A', '¿[[Sois||Ustedes son]] de Madrid?', 'Are you two from Madrid?'], ['B', 'No, no soy de aquí. Somos estudiantes.', 'No, I’m not from here. We’re students.'], ['A', '¿De dónde eres?', 'Where are you from?'], ['B', 'Soy de Bangladés. ¿Y tú?', 'I’m from Bangladesh. And you?'], ['A', 'Soy española, de Madrid. ¿Y ellos?', 'I’m Spanish, from Madrid. And them?'], ['B', 'Ellos son de México.', 'They’re from Mexico.'], ['A', '¿Hablas inglés?', 'Do you speak English?'], ['B', 'Sí. Hablo inglés y bengalí.', 'Yes. I speak English and Bengali.'], ['A', '¡Y hablas español!', 'And you speak Spanish!'], ['B', 'Hablo un poco de español.', 'I speak a little Spanish.']] },
  swaps: [
    ['Soy de Bangladés.', 'I’m from Bangladesh.', [['I’m from Dhaka.', 'Soy de Daca.'], ['I’m not from Madrid.', 'No soy de Madrid.'], ['She’s from Mexico.', 'Ella es de México.'], ['We’re from here.', 'Somos de aquí.']]],
    ['Hablo inglés.', 'I speak English.', [['I speak Bengali.', 'Hablo bengalí.'], ['I speak a little English.', 'Hablo un poco de inglés.'], ['She speaks English.', 'Ella habla inglés.'], ['Do you speak Spanish?', '¿Hablas español?']]],
    ['Somos estudiantes.', 'We’re students.', [['They’re students.', 'Ellos son estudiantes.'], ['We’re not students.', 'No somos estudiantes.']]]
  ],
  read: { title: 'Somos estudiantes', fresh: [['Somos amigos.', 'We’re friends.']], text: [['Hola, soy Ana. Soy española, de Madrid.', 'Hi, I’m Ana. I’m Spanish, from Madrid.'], ['Hablo español y un poco de inglés.', 'I speak Spanish and a little English.'], ['Ella es Marta. Es mi amiga.', 'She’s Marta. She’s my friend.'], ['Marta no es de aquí. Es de México.', 'Marta isn’t from here. She’s from Mexico.'], ['¿Y él? ¿Quién es?', 'And him? Who is he?'], ['Se llama Alex. Es de Bangladés.', 'His name is Alex. He’s from Bangladesh.'], ['Alex habla bengalí, inglés y un poco de español.', 'Alex speaks Bengali, English, and a little Spanish.'], ['Somos estudiantes y somos amigos.', 'We’re students and we’re friends.']], ask: [['¿De dónde es Marta?', 'Es de México.'], ['¿Quién es de Bangladés?', 'Alex.'], ['¿De dónde eres tú?', 'Soy de Bangladés, de Daca.']] }
});

day('w1d4', {
  focus: 'out', setup: 'A friend helps you empty your bag. Watch the glass of water.',
  scene: { title: 'What’s in the bag?', lines: [['A', '¿Qué es esto?', 'What is this?'], ['B', 'Es un libro. Es de Ana.', 'It’s a book. It’s Ana’s.'], ['A', '¿Y esto?', 'And this?'], ['B', 'Es mi [[móvil||celular]].', 'It’s my phone.'], ['A', '¿Y las llaves?', 'And the keys?'], ['B', 'Son las llaves de la casa.', 'They’re the house keys.'], ['A', '¿La casa es grande?', 'Is the house big?'], ['B', 'Sí, es una casa grande. ¡Perdón, el agua!', 'Yes, it’s a big house. Sorry, the water!'], ['A', '¡El libro de Ana! ¿Es un problema?', 'Ana’s book! Is it a problem?'], ['B', 'Sí… es un problema.', 'Yes… it’s a problem.']] },
  swaps: [
    ['Es un libro.', 'It’s a book.', [['It’s a table.', 'Es una mesa.'], ['It’s a house.', 'Es una casa.'], ['It’s not a problem.', 'No es un problema.']]],
    ['La casa es grande.', 'The house is big.', [['The table is big.', 'La mesa es grande.'], ['The book is big.', 'El libro es grande.'], ['The books are big.', 'Los libros son grandes.']]],
    ['Las llaves de la casa', 'the house keys', [['Ana’s friends', 'los amigos de Ana'], ['Marta’s book', 'el libro de Marta'], ['my brother’s house', 'la casa de mi hermano']]],
    ['Una mesa para dos, por favor.', 'A table for two, please.', [['A coffee for Ana, please.', 'Un café para Ana, por favor.'], ['The water, please.', 'El agua, por favor.']]]
  ],
  read: { title: 'Las llaves de Ana', fresh: [], text: [['Es la casa de Ana. Es una casa grande.', 'It’s Ana’s house. It’s a big house.'], ['Ana, ¿y las llaves?', 'Ana, what about the keys?'], ['¿Las llaves? ¡Es un problema!', 'The keys? That’s a problem!'], ['¿Qué es esto? Es un libro.', 'What’s this? It’s a book.'], ['¿Y esto? Es el [[móvil||celular]] de Ana.', 'And this? It’s Ana’s phone.'], ['¿Y esto? ¡Son las llaves de la casa!', 'And this? It’s the house keys!']], ask: [['¿La casa de Ana es grande?', 'Sí, es una casa grande.'], ['¿Qué es esto? (Show something near you.)', 'Es un libro.']] }
});

day('w1d5', {
  focus: 'in', setup: 'You’re buying tickets with your younger sister.',
  scene: { title: 'At the ticket desk', lines: [['A', 'Buenas tardes. ¿Cuántos años tienes?', 'Good afternoon. How old are you?'], ['B', 'Tengo veinticinco años.', 'I’m twenty-five.'], ['A', '¿Y ella?', 'And her?'], ['B', 'Es mi hermana. Ella tiene quince años.', 'She’s my sister. She’s fifteen.'], ['A', '¿Tienes [[coche||carro]]?', 'Do you have a car?'], ['B', 'No, no tengo [[coche||carro]].', 'No, I don’t have a car.'], ['A', 'Son diez euros. ¿Cuál es tu número de teléfono?', 'That’s ten euros. What’s your phone number?'], ['B', 'Es el uno, cuatro, cinco, ocho, tres.', 'It’s one, four, five, eight, three.'], ['A', '¡Más despacio, por favor!', 'More slowly, please!']] },
  swaps: [
    ['uno, dos, tres', '1, 2, 3', [['4, 5, 6', 'cuatro, cinco, seis'], ['7, 8, 9, 10', 'siete, ocho, nueve, diez'], ['11, 12, 13, 14, 15', 'once, doce, trece, catorce, quince']]],
    ['Tengo veinticinco años.', 'I’m twenty-five.', [['I’m twenty.', 'Tengo veinte años.'], ['She’s thirty.', 'Ella tiene treinta años.'], ['How old is Ana?', '¿Cuántos años tiene Ana?']]],
    ['Tengo dos hermanos.', 'I have two brothers (or siblings).', [['I have one brother.', 'Tengo un hermano.'], ['I have one sister.', 'Tengo una hermana.'], ['I don’t have any siblings.', 'No tengo hermanos.'], ['Do you have a car?', '¿Tienes [[coche||carro]]?']]],
    ['Son diez euros.', 'That’s ten euros.', [['That’s five euros.', 'Son cinco euros.'], ['That’s twelve euros.', 'Son doce euros.'], ['That’s twenty euros.', 'Son veinte euros.']]]
  ],
  read: { title: 'Los hermanos de Ana', fresh: [['pero', 'but']], text: [['Me llamo Ana y tengo veinte años.', 'My name is Ana and I’m twenty.'], ['Tengo dos hermanos.', 'I have two brothers.'], ['Carlos tiene treinta años y habla inglés.', 'Carlos is thirty and speaks English.'], ['Él tiene una casa grande.', 'He has a big house.'], ['Mi hermano Alex tiene quince años.', 'My brother Alex is fifteen.'], ['No tiene [[coche||carro]], pero tiene un [[móvil||celular]].', 'He doesn’t have a car, but he has a phone.'], ['¿Y tú? ¿Tienes hermanos?', 'And you? Do you have brothers or sisters?']], ask: [['¿Cuántos años tiene Ana?', 'Tiene veinte años.'], ['¿Quién tiene una casa grande?', 'Carlos.'], ['¿Tienes hermanos?', 'Sí, tengo una hermana.']] }
});

day('w1d6', {
  focus: 'out', setup: 'You’re signing up for a language exchange, and your friend Marta is with you.',
  scene: { title: 'Signing up', lines: [['A', 'Hola. ¿Nombre y apellidos?', 'Hi. First name and surname?'], ['B', 'Alex Rahman.', 'Alex Rahman.'], ['A', 'Perdón, ¿cómo se escribe?', 'Sorry, how do you spell it?'], ['B', 'Con hache. Es un nombre interesante, ¿verdad?', 'With an h. It’s an interesting name, isn’t it?'], ['A', 'Sí. ¿A qué te dedicas?', 'Yes. What do you do?'], ['B', 'Soy estudiante y trabajo en una oficina.', 'I’m a student and I work in an office.'], ['A', '¿Y ella? ¿Quién es?', 'And her? Who is she?'], ['B', 'Es mi amiga Marta. Es una persona muy simpática.', 'She’s my friend Marta. She’s a very nice person.'], ['A', '¿Cuál es tu correo electrónico?', 'What’s your email address?'], ['B', '¿Mi correo? Un momento, por favor.', 'My email? One moment, please.']] },
  swaps: [
    ['Trabajo en una oficina.', 'I work in an office.', [['I don’t work in an office.', 'No trabajo en una oficina.'], ['I work in Madrid.', 'Trabajo en Madrid.'], ['Marta works in an office.', 'Marta trabaja en una oficina.']]],
    ['Es un libro interesante.', 'It’s an interesting book.', [['It’s a big book.', 'Es un libro grande.'], ['She’s an interesting person.', 'Es una persona interesante.'], ['It’s a very interesting house.', 'Es una casa muy interesante.']]],
    ['Mis amigos son altos.', 'My friends are tall.', [['My brother is tall.', 'Mi hermano es alto.'], ['My sister is tall.', 'Mi hermana es alta.'], ['My friends are nice.', 'Mis amigos son simpáticos.']]],
    ['Es una casa blanca.', 'It’s a white house.', [['It’s a white book.', 'Es un libro blanco.'], ['It’s a white table.', 'Es una mesa blanca.']]]
  ],
  read: { title: 'Mi amiga Marta', fresh: [['su hermano', 'her brother (also: his brother)']], text: [['Marta es mi amiga. Es alta y muy simpática.', 'Marta is my friend. She’s tall and very nice.'], ['Trabaja en una oficina en Madrid.', 'She works in an office in Madrid.'], ['Es una oficina grande y blanca.', 'It’s a big white office.'], ['Su hermano es estudiante.', 'Her brother is a student.'], ['Tiene un libro muy interesante.', 'He has a very interesting book.'], ['Y tú, ¿a qué te dedicas?', 'And you, what do you do?']], ask: [['¿Cómo es Marta?', 'Es alta y muy simpática.'], ['¿A qué te dedicas?', 'Soy estudiante.']] }
});

day('w1d7', {
  focus: 'out', setup: 'You meet someone new. You can now follow the whole conversation.',
  scene: { title: 'Everything together', lines: [['A', 'Hola, buenas tardes. Me llamo Marta. ¿Y tú?', 'Hi, good afternoon. My name is Marta. And you?'], ['B', 'Soy Alex. Mucho gusto.', 'I’m Alex. Nice to meet you.'], ['A', '¿De dónde eres, Alex?', 'Where are you from, Alex?'], ['B', 'Soy de Bangladés. Tengo veinticinco años.', 'I’m from Bangladesh. I’m twenty-five.'], ['A', '¿A qué te dedicas?', 'What do you do?'], ['B', 'Soy estudiante. ¿Y tú?', 'I’m a student. And you?'], ['A', 'Trabajo en una oficina. ¡Hablas muy bien español!', 'I work in an office. You speak Spanish very well!'], ['B', 'Gracias, hablo un poco. Más despacio, por favor.', 'Thanks, I speak a little. More slowly, please.']] },
  swaps: [
    ['Soy Alex.', 'I’m Alex. (Now talk about Marta.)', [['She’s Marta.', 'Es Marta.'], ['She’s from Mexico.', 'Es de México.'], ['She’s thirty.', 'Tiene treinta años.'], ['She speaks English.', 'Habla inglés.'], ['She works in an office.', 'Trabaja en una oficina.']]],
    ['¿Y tú?', 'And you? (Now ask the full question.)', [['Ask someone’s name.', '¿Cómo te llamas?'], ['Ask where they’re from.', '¿De dónde eres?'], ['Ask how old they are.', '¿Cuántos años tienes?'], ['Ask what they do.', '¿A qué te dedicas?'], ['Ask if they speak English.', '¿Hablas inglés?']]]
  ],
  read: { title: 'Me llamo Marta', fresh: [['muchos amigos', 'a lot of friends'], ['Es muy simpático.', 'He’s very nice.']], text: [['Me llamo Marta y soy de México.', 'My name is Marta and I’m from Mexico.'], ['Tengo treinta años y trabajo en una oficina.', 'I’m thirty and I work in an office.'], ['Hablo español y un poco de inglés.', 'I speak Spanish and a little English.'], ['Mi hermano se llama Carlos. Es alto y muy simpático.', 'My brother’s name is Carlos. He’s tall and very nice.'], ['Tiene veinte años y es estudiante.', 'He’s twenty and he’s a student.'], ['Mi amigo Alex no es de México. Es de Bangladés.', 'My friend Alex isn’t from Mexico. He’s from Bangladesh.'], ['Habla bengalí, inglés y un poco de español.', 'He speaks Bengali, English, and a little Spanish.'], ['No tiene [[coche||carro]], pero tiene muchos amigos.', 'He doesn’t have a car, but he has a lot of friends.']], ask: [['¿A qué se dedica Marta?', 'Trabaja en una oficina.'], ['¿Quién es estudiante?', 'Carlos.'], ['¿Y tú? ¿Quién eres?', 'Me llamo Alex y soy de Bangladés.']], story: 'animales' }
});
})();
