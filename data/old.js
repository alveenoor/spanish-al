/* The older, denser weeks 2-6 (week2.js to week6.js). They stay under Lessons as optional extra practice, outside the daily path.
   Load straight after them. Adding 100 to their number keeps them apart from units 2-6. Lesson ids don't change, so saved progress still fits.
   When units 4-6 are ready, archive those files and this one. */
COURSE.weeks.slice(-5).forEach(w => { w.n += 100; });
COURSE.lessons.filter(l => !l.first).forEach(l => { l.week += 100; if (l.mixWeeks) l.mixWeeks = l.mixWeeks.map(n => n + 100); });
COURSE.checks = Object.fromEntries(Object.entries(COURSE.checks).map(([n, c]) => [+n + 100, c]));
