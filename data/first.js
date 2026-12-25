/* First steps: seven short days before week 1, for someone who knows no Spanish. Load after week1.js and days1.js.
   first: [Spanish, sounds like, meaning, tip]. At most 5 new phrases a day.
   scene: at most 4 lines (6 on the review day), using only phrases already taught. The learner is B.
   tests/test_app.py enforces these limits. [[Spain||Latin America]] = variant text. {name}, {place}, {Place} = the learner's own details. */
(() => {
const day = (n, title, can, first, scene, lines) => ({ id: `w0d${n}`, week: 0, day: n, title, can, first, teach: [], cards: [], drills: [], dialogue: { title: scene, lines } });

COURSE.weeks.unshift({ n: 0, title: 'First steps', can: 'Start here if you know almost no Spanish. A few phrases a day, one at a time.' });
COURSE.plan.unshift(['Start', 'First steps: 25 everyday phrases, no grammar']);
COURSE.lessons.unshift(
  day(1, 'Saying hello', 'Greet someone and say you’re fine', [
    ['Hola', 'OH-la', 'Hi', 'The h is silent.'],
    ['Buenos días', 'BWEH-nos DEE-as', 'Good morning', 'You know this one. Say it until about lunchtime.'],
    ['¿Qué tal?', 'keh TAL', 'How’s it going?', 'Let your voice rise at the end.'],
    ['Bien', 'byen', 'Fine', 'One quick beat, not “bee-en”.'],
    ['Gracias', '[[GRA-thyas||GRA-syas]]', 'Thank you', '[[In most of Spain, the c here sounds like th in “think”.||The c here sounds like s.]]']
  ], 'Good morning', [['A', 'Hola, buenos días.', 'Hi, good morning.'], ['B', 'Buenos días. ¿Qué tal?', 'Good morning. How’s it going?'], ['A', 'Bien, gracias.', 'Fine, thank you.']]),

  day(2, 'Yes, no, and coffee', 'Accept a coffee', [
    ['¿Y tú?', 'ee TOO', 'And you?', 'Use it to return any question.'],
    ['Sí', 'see', 'Yes', 'Keep it short.'],
    ['No', 'noh', 'No', 'Like English, but shorter.'],
    ['Por favor', 'por fa-BOR', 'Please', 'The v sounds like a soft b.'],
    ['Un café', 'oon ka-FEH', 'A coffee', 'The accent mark shows which part is louder.']
  ], 'A coffee?', [['A', 'Hola. ¿Qué tal?', 'Hi. How’s it going?'], ['B', 'Bien, gracias. ¿Y tú?', 'Fine, thank you. And you?'], ['A', 'Bien. ¿Un café?', 'Fine. A coffee?'], ['B', 'Sí, por favor.', 'Yes, please.']]),

  day(3, 'When you’re lost', 'Say you don’t understand', [
    ['Perdón', 'pehr-DON', 'Sorry', 'It also works for “excuse me”.'],
    ['No entiendo', 'noh en-TYEN-doh', 'I don’t understand', 'The most useful phrase this week.'],
    ['Más despacio', '[[mas des-PA-thyo||mas des-PA-syo]]', 'More slowly', 'Add “por favor” to be polite.']
  ], 'Too fast', [['A', '¿Un café?', 'A coffee?'], ['B', 'Perdón, no entiendo. Más despacio, por favor.', 'Sorry, I don’t understand. More slowly, please.'], ['A', '¿Un… café?', 'A… coffee?'], ['B', '¡Sí! Gracias.', 'Yes! Thank you.']]),

  day(4, 'Afternoon, night, goodbye', 'Greet people later in the day and say goodbye', [
    ['Buenas tardes', 'BWEH-nas TAR-des', 'Good afternoon', 'Notice “buenas” here, but “buenos días”. Just copy it for now.'],
    ['Buenas noches', 'BWEH-nas NO-ches', 'Good evening, good night', 'Use it to arrive or to leave.'],
    ['Un té', 'oon TEH', 'A tea', 'Same pattern as “un café”.'],
    ['De nada', 'deh NA-da', 'You’re welcome', 'The reply to “gracias”.'],
    ['Hasta luego', 'AS-ta LWEH-go', 'See you later', 'Another silent h.']
  ], 'A tea, please', [['A', 'Buenas tardes. ¿Un café?', 'Good afternoon. A coffee?'], ['B', 'No, un té, por favor. Gracias.', 'No, a tea, please. Thank you.'], ['A', 'De nada. ¡Hasta luego!', 'You’re welcome. See you later!'], ['B', '¡Hasta luego!', 'See you later!']]),

  day(5, 'Your name', 'Say your name and ask someone else’s', [
    ['Me llamo {name}', 'meh YA-mo {nameSound}', 'My name is {name}', 'The double l sounds like y in “yes”.'],
    ['¿Cómo te llamas?', 'KO-mo teh YA-mas', 'What’s your name?', 'The same “llam” as in “me llamo”.'],
    ['Mucho gusto', 'MOO-cho GOOS-to', 'Nice to meet you', 'Anyone can say it to anyone.']
  ], 'Nice to meet you', [['A', 'Hola. Me llamo Ana. ¿Cómo te llamas?', 'Hi. My name is Ana. What’s your name?'], ['B', 'Me llamo {name}.', 'My name is {name}.'], ['A', 'Mucho gusto, {name}.', 'Nice to meet you, {name}.'], ['B', 'Mucho gusto.', 'Nice to meet you.']]),

  day(6, 'Where you’re from', 'Say where you’re from', [
    ['¿De dónde eres?', 'deh DON-deh EH-res', 'Where are you from?', 'Learn it whole, as if it were one word.'],
    ['Soy de {place}', 'soy deh {placeSound}', 'I’m from {Place}', 'Change the last word to name any place.'],
    ['¿Hablas español?', 'A-blas es-pan-YOL', 'Do you speak Spanish?', 'The ñ sounds like ny in “canyon”.'],
    ['Un poco', 'oon PO-ko', 'A little', 'Your honest answer from today on.']
  ], 'Where are you from?', [['A', '¿De dónde eres?', 'Where are you from?'], ['B', 'Soy de {place}. ¿Y tú?', 'I’m from {Place}. And you?'], ['A', 'Soy de Madrid. ¿Hablas español?', 'I’m from Madrid. Do you speak Spanish?'], ['B', 'Sí, un poco.', 'Yes, a little.']]),

  day(7, 'Your first conversation', 'Meet someone, with nothing new to learn', [],
    'Meeting Marta', [['A', 'Hola. Me llamo Marta. ¿Cómo te llamas?', 'Hi. My name is Marta. What’s your name?'], ['B', 'Me llamo {name}. Mucho gusto.', 'My name is {name}. Nice to meet you.'], ['A', '¿De dónde eres?', 'Where are you from?'], ['B', 'Soy de {place}.', 'I’m from {Place}.'], ['A', '¿Un café?', 'A coffee?'], ['B', 'Sí, por favor. Gracias.', 'Yes, please. Thank you.']])
);
})();
