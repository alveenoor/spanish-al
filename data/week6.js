/* Week 6. The markup is explained at the top of week1.js. */
(() => {
const LT = n => [`Language Transfer: Complete Spanish, tracks ${n}`, 'https://www.languagetransfer.org/complete-spanish'];
const DS = t => [`Dreaming Spanish: ${t}`, 'https://www.dreaming.com/spanish'];
COURSE.weeks.push({ n: 6, title: 'Food and eating out', can: 'Shop for food, order a meal, and pay for it.' });
COURSE.lessons.push(
{
  id: 'w6d1', week: 6, day: 1, title: 'Food and drink', can: 'Name everyday food and say what you eat',
  teach: [
    { h: 'What’s on the table', table: [['Food', 'Meaning'], ['*el pan*', 'bread'], ['*el arroz*', 'rice'], ['*la carne*', 'meat'], ['*el pollo*', 'chicken'], ['*el pescado*', 'fish'], ['*los huevos*', 'eggs'], ['*el queso*', 'cheese'], ['*la verdura*', 'vegetables'], ['*la fruta*', 'fruit'], ['[[*las patatas*||*las papas*]]', 'potatoes']], tip: 'A fish in the sea is *un pez*. On your plate it’s *pescado*.' },
    { h: 'Drinks', p: '*el agua* (water), *la leche* (milk), *el té* (tea), *el café* (coffee), [[*el zumo*||*el jugo*]] (juice), *la cerveza* (beer), *el vino* (wine)', tip: 'Juice is *zumo* in Spain and *jugo* in Latin America.' },
    { h: 'The meals', table: [['Meal', 'Verb', 'Usual time in Spain'], ['*el desayuno*', '*desayunar*', '7-10 in the morning'], ['*la comida*, *el almuerzo*', '*comer*, *almorzar*', '2-4 in the afternoon'], ['*la cena*', '*cenar*', '9-11 at night']], ex: [['Desayuno pan con tomate.', 'I have bread with tomato for breakfast.'], ['Ceno en casa.', 'I have dinner at home.']], tip: 'No word for “have”: *desayuno café*, not *tengo café*. Meal times are earlier in much of Latin America.' }
  ],
  cards: [['¿Qué desayunas?', 'What do you have for breakfast?'], ['Desayuno pan con queso.', 'I have bread and cheese for breakfast.'], ['Como arroz con pollo.', 'I eat chicken and rice.'], ['No como carne.', 'I don’t eat meat.'], ['Me gusta el pescado.', 'I like fish. (as food)'], ['Un [[zumo||jugo]] de naranja, por favor.', 'An orange juice, please.'], ['Bebo un vaso de leche.', 'I drink a glass of milk.'], ['Cenamos a las nueve.', 'We have dinner at nine.'], ['Soy vegetariano. / Soy vegetariana.', 'I’m vegetarian. (a man says / a woman says)'], ['La verdura es muy sana.', 'Vegetables are very healthy.']],
  drills: [
    { t: 'mc', q: '“I have coffee for breakfast.”', o: [['Desayuno café.', 'Right: the verb already means “have for breakfast”.'], ['Tengo café para desayuno.', 'This copies English.'], ['Desayuno es café.', 'This says “breakfast is coffee”, without its article.'], ['Ceno café.', '*Cenar* is about dinner.']] },
    { t: 'mc', q: 'You order fish in a restaurant. You ask for:', o: [['pescado', 'Right: fish as food.'], ['pez', 'This is a live fish.'], ['peces', 'These are live fish, plural.'], ['pecado', 'One letter off: this means “sin”.']] },
    { t: 'type', q: 'What is the evening meal called?', a: ['la cena', 'cena'], why: 'The verb is *cenar*.' },
    { t: 'mc', q: 'Which one is a drink?', o: [['la leche', 'Right: milk.'], ['el queso', 'This is cheese.'], ['el arroz', 'This is rice.'], ['los huevos', 'These are eggs.']] },
    { t: 'listen', say: 'Normalmente ceno verdura y huevos', q: 'What does the speaker usually have for dinner?', o: [['Vegetables and eggs', 'Right.'], ['Fruit and eggs', 'Fruit is *fruta*.'], ['Vegetables and cheese', 'Cheese is *queso*.'], ['Vegetables and fish', 'Fish is *pescado*.']] },
    { t: 'order', q: 'I drink a glass of milk.', a: 'Bebo un vaso de leche', why: '*Un vaso de* + drink.' },
    { t: 'type', q: 'Write in Spanish: I don’t eat meat.', a: ['No como carne', 'Yo no como carne'], why: 'No article is needed when you mean “any meat”.' },
    { t: 'dict', say: 'Como arroz con pollo', q: 'Listen and write what you hear.', why: '*Pollo* has ll, which sounds like y.' }
  ],
  dialogue: { title: 'Breakfast habits', lines: [['A', '¿Qué desayunas normalmente?', 'What do you usually have for breakfast?'], ['B', 'Un café con leche y pan con tomate. ¿Y tú?', 'A white coffee and bread with tomato. And you?'], ['A', 'Té y huevos. Los domingos como fruta también.', 'Tea and eggs. On Sundays I have fruit too.'], ['B', '¿Y a qué hora cenas?', 'And what time do you have dinner?'], ['A', 'A las ocho. ¿Y tú?', 'At eight. And you?'], ['B', '¡A las diez! En España cenamos tarde.', 'At ten! In Spain we have dinner late.']] },
  link: LT('33-34'), reading: 'otono',
  practice: { t: 'write', title: 'A day of food', intro: 'Write what you normally have for breakfast, lunch, and dinner, what you drink, and what you never eat.', model: 'Normalmente desayuno té y pan con huevos. Como arroz con pescado o pollo. Por la tarde bebo té con leche. Ceno a las nueve. Me gusta mucho la verdura. Nunca como queso.', check: ['I used *desayuno*, *como* and *ceno* as verbs', 'I didn’t use *tengo* for meals', 'I used at least eight food words'] }
},
{
  id: 'w6d2', week: 6, day: 2, title: 'How much, how many', can: 'Talk about quantities of food',
  teach: [
    { h: 'A lot, a little', p: '*Mucho* and *poco* agree with the noun that follows.', table: [['', 'Can’t count it', 'Can count it'], ['a lot of', '*mucho arroz*, *mucha leche*', '*muchos huevos*, *muchas patatas*'], ['little, few', '*poco arroz*, *poca leche*', '*pocos huevos*, *pocas patatas*'], ['too much, too many', '*demasiado pan*, *demasiada sal*', '*demasiados huevos*']] },
    { h: 'Un poco de', p: '*Poco* sounds negative (“not much”). *Un poco de* is neutral (“some, a little”).', ex: [['Tengo poca leche.', 'I don’t have much milk.'], ['Tengo un poco de leche.', 'I have a little milk.']] },
    { h: 'Containers and weights', p: 'Join them with *de*.', table: [['Spanish', 'Meaning'], ['*un kilo de tomates*', 'a kilo of tomatoes'], ['*medio kilo de carne*', 'half a kilo of meat'], ['*un litro de leche*', 'a litre of milk'], ['*una botella de agua*', 'a bottle of water'], ['*una barra de pan*', 'a loaf (baguette) of bread'], ['*un paquete de arroz*', 'a packet of rice'], ['*una docena de huevos*', 'a dozen eggs']], tip: '*Medio kilo* takes no *un*.' },
    { h: 'Some and any', p: 'Spanish often leaves these out: *Tenemos pan* (we have some bread), *No hay leche* (there isn’t any milk).' }
  ],
  cards: [['Medio kilo de tomates, por favor.', 'Half a kilo of tomatoes, please.'], ['una botella de agua', 'a bottle of water'], ['No hay leche.', 'There isn’t any milk.'], ['Tenemos muchos huevos.', 'We have a lot of eggs.'], ['Bebo poca agua.', 'I don’t drink much water.'], ['Un poco de sal, por favor.', 'A little salt, please.'], ['Comes demasiado azúcar.', 'You eat too much sugar.'], ['una docena de huevos', 'a dozen eggs'], ['¿Cuánto arroz tenemos?', 'How much rice do we have?'], ['Hay poco pan.', 'There isn’t much bread.']],
  drills: [
    { t: 'mc', q: 'Tenemos ___ patatas.', o: [['pocas', 'Right: feminine and plural.'], ['poco', 'It has to agree with *patatas*.'], ['un poco de', 'This is for things you don’t count.'], ['poca', '*Patatas* is plural.']] },
    { t: 'mc', q: '*Tengo un poco de queso* means:', o: [['I have some cheese', 'Right: a neutral “a little”.'], ['I have hardly any cheese', 'That would be *tengo poco queso*.'], ['I have no cheese', 'That would be *no tengo queso*.'], ['I have too much cheese', 'That would be *demasiado queso*.']] },
    { t: 'type', q: 'Complete: una botella ___ agua', a: ['de'], why: 'Containers join with *de*.' },
    { t: 'mc', q: '“half a kilo of meat”', o: [['medio kilo de carne', 'Right: no *un*.'], ['un medio kilo de carne', 'Leave out *un*.'], ['media kilo de carne', '*Kilo* is masculine.'], ['medio kilo carne', 'You need *de*.']] },
    { t: 'listen', say: 'Un litro de leche y una docena de huevos', q: 'What’s on the list?', o: [['A litre of milk and twelve eggs', 'Right.'], ['A litre of milk and two eggs', '*Docena* is twelve.'], ['A litre of water and twelve eggs', 'Water is *agua*.'], ['Half a litre of milk and twelve eggs', 'Half would be *medio litro*.']] },
    { t: 'type', q: 'Complete: Bebes ___ café. (too much)', a: ['demasiado'], why: '*Café* is masculine and singular.' },
    { t: 'order', q: 'There isn’t any milk.', a: 'No hay leche', why: 'No word for “any” is needed.' },
    { t: 'mc', q: 'Hay ___ sal en la sopa.', o: [['mucha', 'Right: *sal* is feminine.'], ['mucho', '*La sal* is feminine.'], ['muy', '*Muy* never goes before a noun.'], ['muchas', 'You don’t count salt.']] }
  ],
  dialogue: { title: 'What do we need?', lines: [['A', '¿Tenemos huevos?', 'Do we have any eggs?'], ['B', 'Sí, pero pocos. Hay tres.', 'Yes, but not many. There are three.'], ['A', '¿Y cuánta leche hay?', 'And how much milk is there?'], ['B', 'No hay leche. Tenemos demasiado queso.', 'There’s no milk. We have too much cheese.'], ['A', 'Entonces, una docena de huevos y dos litros de leche.', 'So, a dozen eggs and two litres of milk.'], ['B', 'Y una barra de pan, por favor.', 'And a loaf of bread, please.']] },
  link: DS('a Superbeginner video about cooking'), reading: 'cocodrilo',
  practice: { t: 'write', title: 'A shopping list', intro: 'Write a list of ten things for the week with exact amounts. Then write three sentences about what you have at home, using *mucho*, *poco* and *un poco de*.', model: 'un kilo de arroz, medio kilo de tomates, una docena de huevos, dos litros de leche, un paquete de té, una botella de aceite, un kilo de patatas, medio kilo de pollo, una barra de pan, seis naranjas\n\nTengo mucho arroz. Tengo pocas naranjas. Tengo un poco de leche.', check: ['I joined amounts with *de*', '*Mucho* and *poco* agree with each noun', 'I wrote *medio kilo* without *un*'] }
},
{
  id: 'w6d3', week: 6, day: 3, title: 'At the market', can: 'Buy food and ask for what you want',
  teach: [
    { h: 'Querer: to want', p: 'The e becomes ie, except with [[*nosotros* and *vosotros*||*nosotros*]].', table: [['Person', 'Querer'], ['yo', '*quiero*'], ['tú', '*quieres*'], ['él, ella, usted', '*quiere*'], ['nosotros', '*queremos*'], ['[[vosotros||ustedes]]', '[[*queréis*||*quieren*]]'], ['ellos, ellas[[, ustedes||]]', '*quieren*']], tip: '*Te quiero* means “I love you”. Context makes it clear.' },
    { h: 'What the seller says', ex: [['¿Quién es el siguiente?', 'Who’s next?'], ['¿Qué le pongo?', 'What can I get you? (Spain)'], ['¿Qué desea?', 'What would you like?'], ['¿Algo más?', 'Anything else?']] },
    { h: 'What you say', ex: [['Quería un kilo de manzanas.', 'I’d like a kilo of apples.'], ['¿Tiene naranjas?', 'Do you have oranges?'], ['¿A cuánto están los tomates?', 'How much are the tomatoes?'], ['Nada más, gracias.', 'Nothing else, thanks.']], tip: '*Quería* is a polite “I’d like”. *Quiero* is fine at a market but more direct.' },
    { h: 'Fruit and vegetables', p: '*la manzana* (apple), *la naranja* (orange), *el plátano* (banana), *el limón* (lemon), *el tomate* (tomato), *la cebolla* (onion), *la zanahoria* (carrot), *el ajo* (garlic)' }
  ],
  cards: [['Quería un kilo de manzanas.', 'I’d like a kilo of apples.'], ['¿Qué quieres comer?', 'What do you want to eat?'], ['¿Tiene naranjas?', 'Do you have oranges? (formal)'], ['¿A cuánto están los tomates?', 'How much are the tomatoes?'], ['¿Algo más?', 'Anything else?'], ['Nada más, gracias.', 'Nothing else, thanks.'], ['Queremos dos cebollas.', 'We want two onions.'], ['¿Quién es el siguiente?', 'Who’s next?'], ['No quiero ajo.', 'I don’t want garlic.'], ['Mis hijos quieren plátanos.', 'My children want bananas.']],
  drills: [
    { t: 'type', q: 'Complete: Yo ___ dos limones. (querer)', a: ['quiero'], why: 'e changes to ie.' },
    { t: 'mc', q: 'Nosotros ___ un kilo de arroz.', o: [['queremos', 'Right: no change with *nosotros*.'], ['quieremos', 'The change skips *nosotros*.'], ['quieren', 'This is for they.'], ['quiero', 'This is for I.']] },
    { t: 'mc', q: 'The seller says *¿Algo más?* You’ve finished. You say:', o: [['Nada más, gracias.', 'Right: “nothing else”.'], ['Sí, gracias.', 'This invites another question.'], ['No más algo.', 'This isn’t a Spanish phrase.'], ['De nada.', 'This means “you’re welcome”.']] },
    { t: 'mc', q: 'Which is the most polite?', o: [['Quería medio kilo de queso.', 'Right: “I’d like”.'], ['Quiero medio kilo de queso.', 'This is fine but direct.'], ['Dame medio kilo de queso.', 'This is “give me”, for people you know.'], ['Medio kilo de queso.', 'This is the bare order, with no courtesy.']] },
    { t: 'listen', say: '¿A cuánto están las naranjas?', q: 'What does the customer want to know?', o: [['The price of the oranges', 'Right: used for prices that change daily.'], ['Where the oranges are', 'That would be *¿dónde están?*'], ['How many oranges there are', 'That would be *¿cuántas hay?*'], ['Whether the oranges are good', 'That would use *buenas*.']] },
    { t: 'order', q: 'What do you want to eat?', a: '¿Qué quieres comer?', why: '*Querer* + dictionary form.' },
    { t: 'type', q: 'Write in Spanish: Anything else?', a: ['¿Algo más?', '¿Alguna cosa más?'], why: 'Literally “something more?”' },
    { t: 'mc', q: 'Which isn’t a fruit or vegetable?', o: [['el jamón', 'Right: this is ham.'], ['la cebolla', 'This is an onion.'], ['el limón', 'This is a lemon.'], ['la zanahoria', 'This is a carrot.']] }
  ],
  dialogue: { title: 'At the fruit stall', lines: [['A', 'Buenos días. ¿Qué desea?', 'Good morning. What would you like?'], ['B', 'Quería un kilo de tomates. ¿A cuánto están?', 'I’d like a kilo of tomatoes. How much are they?'], ['A', 'A dos euros el kilo. ¿Algo más?', 'Two euros a kilo. Anything else?'], ['B', 'Sí, seis naranjas y medio kilo de cebollas.', 'Yes, six oranges and half a kilo of onions.'], ['A', '¿Quiere plátanos? Son muy buenos.', 'Do you want bananas? They’re very good.'], ['B', 'No, gracias. Nada más. ¿Cuánto es?', 'No, thank you. Nothing else. How much is it?'], ['A', 'Son cinco euros con cincuenta.', 'That’s five euros fifty.']] },
  link: LT('35-36'), reading: 'castigo',
  practice: { t: 'role', title: 'Role-play: buy your vegetables', intro: 'You’re the customer. Answer the seller, and ask at least one price.', turns: [['Buenos días. ¿Qué desea?', 'Buenos días. Quería un kilo de tomates.'], ['Muy bien. ¿Algo más?', 'Sí. ¿A cuánto están las manzanas?'], ['A tres euros el kilo. Son muy buenas.', 'Entonces, un kilo, por favor.'], ['Aquí tiene. ¿Quiere algo más?', 'No, nada más, gracias. ¿Cuánto es?'], ['Son cinco euros.', 'Aquí tiene. Gracias.']], check: ['I used *quería* to be polite', 'I asked for a price', 'I gave exact amounts'] }
},
{
  id: 'w6d4', week: 6, day: 4, title: 'Numbers to 1,000', can: 'Understand bigger prices and numbers',
  teach: [
    { h: 'The hundreds', table: [['Number', 'Spanish'], ['100', '*cien*'], ['101', '*ciento uno*'], ['200', '*doscientos*'], ['300', '*trescientos*'], ['400', '*cuatrocientos*'], ['500', '*quinientos*'], ['600', '*seiscientos*'], ['700', '*setecientos*'], ['800', '*ochocientos*'], ['900', '*novecientos*'], ['1,000', '*mil*']], tip: 'Three are irregular: *quinientos*, *setecientos*, *novecientos*.' },
    { h: 'Cien or ciento?', p: 'Exactly 100 is *cien*, also before a noun: *cien euros*. From 101 to 199, use *ciento*: *ciento veinte*.' },
    { h: 'Building numbers', p: '*Y* goes only between tens and units.', ex: [['ciento cuarenta y cinco', '145'], ['doscientos ocho', '208 (no y)'], ['seiscientos treinta', '630 (no y)'], ['mil quinientos', '1,500']] },
    { h: 'Hundreds agree', p: 'From 200 to 900 they change for feminine nouns: *doscientos euros*, but *doscientas personas*.' },
    { h: 'Euros and cents', p: '€3.50 is *tres euros con cincuenta* or *tres cincuenta*. Spain writes prices with a comma: 3,50 €.' }
  ],
  cards: [['cien euros', '100 euros'], ['ciento veinte', '120'], ['doscientos, trescientos, cuatrocientos', '200, 300, 400'], ['quinientos', '500'], ['setecientos', '700'], ['novecientos', '900'], ['mil', '1,000'], ['Son doscientos treinta y cinco euros.', 'That’s 235 euros.'], ['Hay doscientas personas.', 'There are 200 people.'], ['Cuesta tres euros con cincuenta.', 'It costs €3.50.']],
  drills: [
    { t: 'mc', q: 'How do you say 500?', o: [['quinientos', 'Right: irregular.'], ['cincocientos', 'This is logical, but wrong.'], ['cincuenta', 'This is 50.'], ['quince', 'This is 15.']] },
    { t: 'listen', say: 'Setecientos cincuenta', q: 'Which number?', o: [['750', 'Right.'], ['650', 'That is *seiscientos cincuenta*.'], ['715', 'That is *setecientos quince*.'], ['760', 'That is *setecientos sesenta*.']] },
    { t: 'type', q: 'Write in words: 120', a: ['ciento veinte'], why: '*Ciento* before another number, with no *y*.' },
    { t: 'mc', q: '___ casas', o: [['Trescientas', 'Right: feminine, to match *casas*.'], ['Trescientos', '*Casas* is feminine.'], ['Tres cien', 'It’s one word: *trescientas*.'], ['Trescienta', 'It’s always plural.']] },
    { t: 'listen', say: 'Son ciento cuarenta y ocho euros', q: 'How much is it?', o: [['€148', 'Right.'], ['€184', 'That is *ciento ochenta y cuatro*.'], ['€140.08', 'There’s no *con*, so there are no cents.'], ['€408', 'That is *cuatrocientos ocho*.']] },
    { t: 'mc', q: 'How do you say 208?', o: [['doscientos ocho', 'Right: no *y* after hundreds.'], ['doscientos y ocho', '*Y* goes only between tens and units.'], ['dos cero ocho', 'This reads out the digits.'], ['doscientos ochenta', 'This is 280.']] },
    { t: 'type', q: 'Write in words: 900', a: ['novecientos'], why: 'From *nove-*, not *nueve-*.' },
    { t: 'mc', q: 'On a menu in Spain, *12,50 €* is read:', o: [['doce euros con cincuenta', 'Right.'], ['doce mil cincuenta euros', 'The comma marks the cents.'], ['doce y cincuenta euros', 'Use *con*, not *y*, here.'], ['ciento veinticinco euros', 'This is €125.']] }
  ],
  dialogue: { title: 'Renting a room', lines: [['A', 'Hola. ¿Cuánto cuesta la habitación?', 'Hello. How much is the room?'], ['B', 'La grande, cuatrocientos cincuenta euros al mes.', 'The big one, 450 euros a month.'], ['A', '¿Y la pequeña?', 'And the small one?'], ['B', 'Trescientos ochenta. El agua es aparte.', '380. Water is extra.'], ['A', '¿Cuánto es el agua?', 'How much is the water?'], ['B', 'Unos veinte euros al mes.', 'About 20 euros a month.'], ['A', 'Entonces son cuatrocientos euros en total.', 'So that’s 400 euros in total.']] },
  link: DS('a Superbeginner video about shopping or money'), reading: 'monedas',
  practice: { t: 'speak', title: 'Big numbers aloud', intro: 'Repeat the lines. Then read ten prices or three-digit numbers around you aloud: page numbers, bills, product codes.', lines: ['cien, doscientos, trescientos', 'cuatrocientos, quinientos, seiscientos', 'setecientos, ochocientos, novecientos, mil', 'ciento cuarenta y cinco', 'Son doscientos treinta euros.', 'Cuesta tres euros con cincuenta.'], check: ['I said *quinientos*, *setecientos* and *novecientos* correctly', 'I left out *y* after hundreds', 'I read ten numbers aloud'] }
},
{
  id: 'w6d5', week: 6, day: 5, title: 'Ordering in a restaurant', can: 'Read a menu and order a meal',
  teach: [
    { h: 'The menu', table: [['Spanish', 'Meaning'], ['*la carta*', 'the menu'], ['*el menú del día*', 'set lunch at a fixed price'], ['*de primero*', 'as a first course'], ['*de segundo*', 'as a main course'], ['*de postre*', 'for dessert'], ['*para beber*', 'to drink'], ['*la ensalada*', 'salad'], ['*la sopa*', 'soup'], ['*el helado*', 'ice cream']], tip: 'False friend: *la carta* is the menu, and also a letter. In Latin America, *el menú* is the usual word for the menu itself.' },
    { h: 'The waiter asks, you answer', ex: [['¿Qué van a tomar?', 'What are you going to have?'], ['De primero, una ensalada, por favor.', 'A salad to start, please.'], ['De segundo, el pescado.', 'The fish as a main.'], ['¿Y para beber?', 'And to drink?'], ['Para mí, agua sin gas.', 'Still water for me.']] },
    { h: 'With and without', p: '*Con* is “with” and *sin* is “without”: *café con leche*, *café sin azúcar*, *agua con gas*.' },
    { h: 'Asking about a dish', ex: [['¿Qué es el gazpacho?', 'What is gazpacho?'], ['¿Lleva carne?', 'Does it have meat in it?'], ['Soy alérgico a los frutos secos.', 'I’m allergic to nuts. (a man says)']], tip: '*Llevar* here means “contain”. A woman says *alérgica*.' }
  ],
  cards: [['La carta, por favor.', 'The menu, please.'], ['¿Qué van a tomar?', 'What are you going to have?'], ['De primero, una sopa.', 'Soup to start.'], ['De segundo, el pollo.', 'The chicken as a main.'], ['¿Y para beber?', 'And to drink?'], ['Agua sin gas, por favor.', 'Still water, please.'], ['Un café con leche.', 'A white coffee.'], ['¿Lleva carne?', 'Does it have meat in it?'], ['De postre, un helado.', 'An ice cream for dessert.'], ['Una mesa para cuatro, por favor.', 'A table for four, please.']],
  drills: [
    { t: 'mc', q: 'You want to know if a dish contains pork. You ask:', o: [['¿Lleva cerdo?', 'Right: *llevar* means “contain” here.'], ['¿Es cerdo?', 'This asks if the whole dish is pork.'], ['¿Tiene un cerdo?', 'This asks if they own a pig.'], ['¿Quiere cerdo?', 'This asks if they want pork.']] },
    { t: 'type', q: 'Complete: café ___ azúcar (without)', a: ['sin'], why: 'The opposite of *con*.' },
    { t: 'mc', q: '*De segundo* introduces:', o: [['the main course', 'Right: literally “as second”.'], ['the dessert', 'That is *de postre*.'], ['a second drink', 'Drinks go with *para beber*.'], ['the starter', 'That is *de primero*.']] },
    { t: 'mc', q: 'The waiter asks *¿Y para beber?* You say:', o: [['Un agua con gas, por favor.', 'Right: sparkling water.'], ['El pollo, por favor.', 'This is food.'], ['Para dos, por favor.', 'This answers “for how many people?”'], ['Nada más de postre.', 'This is about dessert.']] },
    { t: 'listen', say: 'De primero, la ensalada, y de segundo, el pescado', q: 'What is the main course?', o: [['Fish', 'Right: *de segundo, el pescado*.'], ['Salad', 'That’s the starter.'], ['Soup', 'It isn’t mentioned.'], ['Chicken', 'It isn’t mentioned.']] },
    { t: 'order', q: 'A table for four, please.', a: 'Una mesa para cuatro, por favor', why: '*Para* + the number of people.' },
    { t: 'type', q: 'Write in Spanish: The menu, please.', a: ['La carta, por favor', 'El menú, por favor'], why: '*La carta* in Spain; *el menú* is common in Latin America.' },
    { t: 'mc', q: 'Marta is allergic to milk. She says:', o: [['Soy alérgica a la leche.', 'Right: feminine, and *a*.'], ['Soy alérgico a la leche.', 'This is what a man says.'], ['Estoy alérgica con leche.', 'Use *ser* and *a*.'], ['Tengo alérgica la leche.', 'Use *soy alérgica a*.']] }
  ],
  dialogue: { title: 'The set lunch', lines: [['A', 'Buenas tardes. ¿Qué van a tomar?', 'Good afternoon. What are you going to have?'], ['B', 'De primero, la sopa. ¿Lleva carne?', 'The soup to start. Does it have meat in it?'], ['A', 'No, es de verdura. ¿Y de segundo?', 'No, it’s vegetable. And for the main?'], ['B', 'El pescado con patatas.', 'The fish with potatoes.'], ['A', '¿Y para beber?', 'And to drink?'], ['B', 'Agua sin gas, por favor.', 'Still water, please.'], ['A', 'De postre hay fruta o helado.', 'For dessert there’s fruit or ice cream.'], ['B', 'Helado de limón, gracias.', 'Lemon ice cream, thanks.']] },
  link: LT('37-38'), reading: 'monedas2',
  practice: { t: 'role', title: 'Role-play: order your lunch', intro: 'You’re the customer. The menu: soup, salad; chicken, fish, vegetable rice; ice cream, fruit.', turns: [['Buenas tardes. ¿Para cuántas personas?', 'Buenas tardes. Para dos, por favor.'], ['Muy bien. ¿Qué van a tomar de primero?', 'Para mí, la ensalada. ¿Lleva queso?'], ['Sí, un poco. ¿Y de segundo?', 'El arroz con verdura, por favor.'], ['¿Y para beber?', 'Una botella de agua sin gas.'], ['¿Quieren postre?', 'Sí, un helado de limón.']], check: ['I used *de primero*, *de segundo* and *de postre*', 'I asked what was in a dish', 'I said *por favor* and *gracias*'] }
},
{
  id: 'w6d6', week: 6, day: 6, title: 'During the meal and paying', can: 'Ask for things, comment on food, and pay',
  teach: [
    { h: 'Something’s missing', p: '*Otro* and *otra* mean “another”. Never put *un* in front.', ex: [['¿Me trae un tenedor, por favor?', 'Could you bring me a fork, please?'], ['Otra botella de agua, por favor.', 'Another bottle of water, please.'], ['¿Me trae más pan?', 'Could you bring me more bread?']], table: [['On the table', 'Meaning'], ['*el tenedor*', 'fork'], ['*el cuchillo*', 'knife'], ['*la cuchara*', 'spoon'], ['*el vaso*', 'glass'], ['*el plato*', 'plate, dish'], ['*la servilleta*', 'napkin']] },
    { h: 'How is it?', p: 'For how food tastes right now, use *está*.', ex: [['Está muy rico.', 'It’s delicious.'], ['La sopa está fría.', 'The soup is cold.'], ['Está un poco salado.', 'It’s a bit salty.'], ['El café está muy caliente.', 'The coffee is very hot.']], tip: 'Food temperature is *caliente* or *frío*. *Tengo calor* is only for people.' },
    { h: 'Paying', ex: [['La cuenta, por favor.', 'The bill, please.'], ['¿Se puede pagar con tarjeta?', 'Can I pay by card?'], ['En efectivo.', 'In cash.'], ['Invito yo.', 'It’s on me.'], ['Quédese con el cambio.', 'Keep the change. (formal)']] }
  ],
  cards: [['La cuenta, por favor.', 'The bill, please.'], ['¿Me trae un tenedor, por favor?', 'Could you bring me a fork, please? (formal)'], ['Otra botella de agua, por favor.', 'Another bottle of water, please.'], ['Está muy rico.', 'It’s delicious.'], ['La sopa está fría.', 'The soup is cold.'], ['¿Se puede pagar con tarjeta?', 'Can I pay by card?'], ['En efectivo, por favor.', 'In cash, please.'], ['Invito yo.', 'It’s on me.'], ['¡Buen provecho!', 'Enjoy your meal!'], ['Está un poco salado.', 'It’s a bit salty.']],
  drills: [
    { t: 'mc', q: '“Another coffee, please.”', o: [['Otro café, por favor.', 'Right: no *un* before *otro*.'], ['Un otro café, por favor.', 'Spanish never puts *un* before *otro*.'], ['Más un café, por favor.', 'The words are in the wrong order.'], ['Otra café, por favor.', '*Café* is masculine.']] },
    { t: 'mc', q: 'Your soup is cold. You say:', o: [['La sopa está fría.', 'Right: its state right now.'], ['La sopa tiene frío.', 'Only people and animals *tienen frío*.'], ['La sopa es fría.', 'This describes a soup that’s always served cold.'], ['La sopa hace frío.', 'This is for weather.']] },
    { t: 'type', q: 'Write in Spanish: The bill, please.', a: ['La cuenta, por favor'], why: 'You’ll use this one a lot.' },
    { t: 'mc', q: 'You need something to cut your meat. You ask for:', o: [['un cuchillo', 'Right: a knife.'], ['una cuchara', 'This is a spoon.'], ['un tenedor', 'This is a fork.'], ['una servilleta', 'This is a napkin.']] },
    { t: 'listen', say: '¿Se puede pagar con tarjeta?', q: 'What does the customer want to do?', o: [['Pay by card', 'Right.'], ['Pay in cash', 'That would be *en efectivo*.'], ['See the menu', 'That would be *la carta*.'], ['Order another dish', 'That would use *otro plato*.']] },
    { t: 'order', q: 'Another bottle of water, please.', a: 'Otra botella de agua, por favor', why: '*Otra* agrees with *botella*.' },
    { t: 'type', q: 'Complete: Este pescado ___ muy rico. (is)', a: ['está'], why: 'How food tastes takes *está*.' },
    { t: 'mc', q: 'Your friend reaches for the bill, but you want to pay. You say:', o: [['Invito yo.', 'Right: “I’m inviting”.'], ['La cuenta, por favor.', 'This only asks for the bill.'], ['Buen provecho.', 'This wishes them a good meal.'], ['Nada más.', 'This means “nothing else”.']] }
  ],
  dialogue: { title: 'The end of a good meal', lines: [['A', '¿Qué tal el pescado?', 'How’s the fish?'], ['B', 'Está muy rico, pero las patatas están un poco saladas.', 'It’s delicious, but the potatoes are a bit salty.'], ['A', '¿Quieres más agua?', 'Do you want more water?'], ['B', 'Sí. Perdone, ¿me trae otra botella de agua?', 'Yes. Excuse me, could you bring me another bottle of water?'], ['A', 'Y la cuenta, por favor. ¿Se puede pagar con tarjeta?', 'And the bill, please. Can I pay by card?'], ['B', 'No, no, ¡invito yo!', 'No, no, it’s on me!']] },
  link: DS('a Superbeginner video about a restaurant'), reading: 'castigo2',
  practice: { t: 'speak', title: 'From complaint to payment', intro: 'Repeat the lines. Then act out a whole meal aloud alone: ask for something missing, comment on two dishes, and pay.', lines: ['Perdone, ¿me trae un tenedor?', 'Está muy rico.', 'La sopa está un poco fría.', 'Otra botella de agua, por favor.', 'La cuenta, por favor.', '¿Se puede pagar con tarjeta?'], check: ['I said *otra botella*, never *una otra*', 'I used *está* for the food', 'I got through the whole meal without notes'] }
},
{
  id: 'w6d7', week: 6, day: 7, title: 'Review and catch up', can: 'Get through a whole meal in Spanish', review: true, mixWeeks: [5, 6],
  teach: [
    { h: 'The week on one page', table: [['You want to...', 'Say'], ['say what you eat', '*Desayuno pan. Ceno arroz.*'], ['ask for an amount', '*Quería medio kilo de queso.*'], ['ask a market price', '*¿A cuánto están los tomates?*'], ['order', '*De primero… De segundo… Para beber…*'], ['ask what’s in it', '*¿Lleva carne?*'], ['comment', '*Está muy rico.*'], ['pay', '*La cuenta, por favor.*']] },
    { h: 'Five traps to remember', p: '1. *Desayuno café*, not *tengo café*.<br>2. *Otro café*, never *un otro café*.<br>3. *Cien euros*, but *ciento veinte euros*.<br>4. *Mucho* and *poco* agree with the noun.<br>5. *Quinientos*, *setecientos*, *novecientos*.' },
    { h: 'You’re a third of the way through', p: 'Look back at a dialogue from week 1. It should feel slow and easy now. If anything from weeks 1-5 still feels shaky, repeat its drills before moving on.' }
  ],
  cards: [], drills: 'mix',
  dialogue: { title: 'Lunch with a friend', lines: [['A', '¿Tienes hambre? Hay un restaurante que me gusta mucho.', 'Are you hungry? There’s a restaurant I like a lot.'], ['B', 'Sí, mucha. ¿Es caro?', 'Yes, very. Is it expensive?'], ['A', 'No, el menú del día cuesta doce euros con cincuenta.', 'No, the set lunch costs €12.50.'], ['B', '¡Qué bien! ¿Qué lleva la paella?', 'Great! What’s in the paella?'], ['A', 'Lleva arroz, pollo y verdura. Está muy rica.', 'It has rice, chicken, and vegetables. It’s delicious.'], ['B', 'Perfecto. De primero quiero una ensalada.', 'Perfect. I want a salad to start.'], ['A', 'Yo también. ¡Y hoy invito yo!', 'Me too. And today it’s on me!']] },
  link: DS('any two Superbeginner videos'), reading: 'tom2',
  practice: { t: 'write', title: 'A restaurant review', intro: 'Write 60-70 words about a place where you like to eat: where it is, what you order, prices, how the food is, and how often you go there.', model: 'Mi restaurante favorito es pequeño y barato. Como en este restaurante dos veces al mes con mis amigos. De primero siempre quiero la sopa de verdura. De segundo me gusta el arroz con pollo. Está muy rico y lleva muchas verduras. No me gusta el postre porque es demasiado dulce. Una comida cuesta unos trescientos cincuenta takas. Los camareros son muy simpáticos.', check: ['I used *está* for how the food tastes', 'I gave a price in words', 'I said how often I eat there', 'My text has 60-70 words'] }
}
);

COURSE.checks[6] = [
  { d: 'w6d1', t: 'mc', q: '¿Qué ___ por la mañana?', o: [['desayunas', '“Have for breakfast” is one verb.'], ['cenas', 'This is about dinner.'], ['tienes desayuno', 'Don’t translate “have”.'], ['desayuno', 'This is the *yo* form, or the noun.']] },
  { d: 'w6d1', t: 'type', q: 'What is “rice” in Spanish?', a: ['arroz', 'el arroz'], why: '*El arroz*, masculine.' },
  { d: 'w6d1', t: 'listen', say: 'No me gusta el queso, pero me encantan los huevos', q: 'What does the speaker love?', o: [['Eggs', '*Me encantan los huevos.*'], ['Cheese', 'They don’t like cheese.'], ['Bread', 'It isn’t mentioned.'], ['Fish', 'It isn’t mentioned.']] },
  { d: 'w6d2', t: 'mc', q: 'Hay ___ manzanas.', o: [['pocas', 'Feminine and plural.'], ['poco', 'It must agree.'], ['un poco', 'This is for things you don’t count.'], ['pocos', '*Manzanas* is feminine.']] },
  { d: 'w6d2', t: 'type', q: 'Complete: medio kilo ___ carne', a: ['de'], why: 'Amounts join with *de*.' },
  { d: 'w6d3', t: 'type', q: 'Complete: ¿Tú ___ fruta? (querer)', a: ['quieres'], why: 'e changes to ie.' },
  { d: 'w6d3', t: 'mc', q: 'How do you politely ask for a kilo of apples?', o: [['Quería un kilo de manzanas.', '*Quería* is “I’d like”.'], ['Quieres un kilo de manzanas.', 'This says “you want”.'], ['Un kilo manzanas quiero.', '*De* is missing.'], ['Tengo un kilo de manzanas.', 'This says you have them.']] },
  { d: 'w6d3', t: 'listen', say: '¿Algo más?', q: 'Which answer fits?', o: [['No, nada más, gracias.', 'The seller asks if you want anything else.'], ['Sí, soy yo.', 'This answers “who’s next?”'], ['Son dos euros.', 'This is the price.'], ['Hasta luego.', 'This is a goodbye.']] },
  { d: 'w6d4', t: 'listen', say: 'Quinientos sesenta y dos', q: 'Which number?', o: [['562', '*Quinientos* is 500.'], ['572', 'That is *quinientos setenta y dos*.'], ['552', 'That is *quinientos cincuenta y dos*.'], ['952', 'That is *novecientos cincuenta y dos*.']] },
  { d: 'w6d4', t: 'type', q: 'Write in words: 700', a: ['setecientos'], why: 'From *sete-*, not *siete-*.' },
  { d: 'w6d4', t: 'mc', q: 'El hotel cuesta ___ euros. (100)', o: [['cien', 'Exactly 100.'], ['ciento', 'This is for 101-199.'], ['cientos', 'This means “hundreds”.'], ['un cien', 'No *un*.']] },
  { d: 'w6d5', t: 'mc', q: '___, quiero un helado.', o: [['De postre', 'Ice cream is a dessert.'], ['De primero', 'This is for the starter.'], ['Para beber', 'This is for drinks.'], ['De segundo', 'This is for the main course.']] },
  { d: 'w6d5', t: 'mc', q: '¿___ carne esta sopa?', o: [['Lleva', 'It asks what the soup contains.'], ['Es', 'A soup isn’t meat.'], ['Quiere', 'The soup doesn’t want anything.'], ['Come', 'The soup doesn’t eat.']] },
  { d: 'w6d5', t: 'order', q: 'Still water, please.', a: 'Agua sin gas, por favor', why: 'Literally “water without gas”.' },
  { d: 'w6d6', t: 'mc', q: '¿Me trae ___ cuchara, por favor? (another)', o: [['otra', 'No *una* before it.'], ['una otra', 'Drop *una*.'], ['otro', '*Cuchara* is feminine.'], ['más', '*Más cuchara* would mean “more spoon”.']] },
  { d: 'w6d6', t: 'type', q: 'Complete: La sopa ___ fría. (is, right now)', a: ['está'], why: 'A state right now takes *estar*.' },
  { d: 'w6d6', t: 'dict', say: 'La cuenta, por favor', q: 'Listen and write what you hear.', why: 'The phrase to end any meal.' }
];
})();
