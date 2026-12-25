/* Course setup. Each unit's days are in daysN.js. The markup below is used everywhere.
   Markup: *hola* = tappable Spanish audio, **x** = bold, [[Spain||Latin America]] = variant text.
   Multiple choice: the first option is the correct one (the app shuffles them).
   only:'es' / only:'la' = shown for that variant only. */
window.COURSE = window.COURSE || { weeks: [], lessons: [], checks: {}, mocks: {} };
COURSE.totalDays = 175; /* First steps has 7 short days, then 12 units of 14 */
COURSE.plan = [
  ['1', 'Introductions, first things, numbers to 10'], ['2', 'About you: age, phone, spelling, being polite, nationalities, describing people'],
  ['3', 'Things and dates: colours, whose it is, numbers to 100, days, months, birthdays'], ['4', 'Work, study and family'],
  ['5', 'People and free time: looks, likes, hobbies'], ['6', 'Food: shopping, ordering, paying'], ['7', 'Home and town'],
  ['8', 'Getting around, and an optional mock test'], ['9', 'Your day: time and routine'], ['10', 'Plans and invitations'],
  ['11', 'Shopping, travel, weather, health'], ['12', 'A first taste of the past, full review, and an optional mock test']
];
COURSE.weeks.push({ n: 1, title: 'First contact', can: 'Introduce yourself, talk about people and things, and order in a café. 14 short days.' });
