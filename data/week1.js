/* Course setup. Week 1's days are in days1.js; it has no checkpoint. The markup below is used by every week.
   Markup: *hola* = tappable Spanish audio, **x** = bold, [[Spain||Latin America]] = variant text.
   Multiple choice: the first option is the correct one (the app shuffles them).
   only:'es' / only:'la' = shown for that variant only. */
window.COURSE = window.COURSE || { weeks: [], lessons: [], checks: {}, mocks: {} };
COURSE.totalDays = 126; /* week 1 has 14 days, weeks 2-17 have 7 */
COURSE.plan = [
  ['1', 'Introductions, family, things, numbers to 10 (14 gentle days)'], ['2', 'Pointing things out, numbers, dates, contact details'], ['3-4', 'Regular verbs, tener, family, descriptions'],
  ['5-6', 'Gustar, questions, hobbies, food'], ['7-8', 'Estar, hay, places, directions'],
  ['9', 'Review and mock test 1'], ['10-11', 'Irregular verbs, time, daily routine'],
  ['12-13', 'Ir a + verb, querer, poder, invitations'], ['14-15', 'Shopping, travel, weather, object pronouns'],
  ['16', 'A first taste of the past tense'], ['17', 'Review and mock test 2']
];
COURSE.weeks.push({ n: 1, title: 'First contact', can: 'Introduce yourself, talk about people and things, and order in a café. 14 short days.' });
