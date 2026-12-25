/* Week 4. The markup is explained at the top of week1.js. */
(() => {
const LT = n => [`Language Transfer: Complete Spanish, tracks ${n}`, 'https://www.languagetransfer.org/complete-spanish'];
const DS = t => [`Dreaming Spanish: ${t}`, 'https://www.dreaming.com/spanish'];
COURSE.weeks.push({ n: 4, title: 'Family and people', can: 'Talk about your family, describe people, and give reasons.' });
COURSE.lessons.push(
{
  id: 'w4d1', week: 4, day: 1, title: 'My family', can: 'Say who is in your family',
  teach: [
    { h: 'The family', table: [['Man', 'Woman', 'Meaning'], ['*el padre*', '*la madre*', 'father / mother'], ['*el hermano*', '*la hermana*', 'brother / sister'], ['*el hijo*', '*la hija*', 'son / daughter'], ['*el abuelo*', '*la abuela*', 'grandfather / grandmother'], ['*el tío*', '*la tía*', 'uncle / aunt'], ['*el primo*', '*la prima*', 'cousin']], tip: 'Dad and mum are *papá* and *mamá*, with the stress at the end. *Papa* without the accent means “potato” in Latin America, and “pope”.' },
    { h: 'The masculine plural covers everyone', p: 'A mixed group takes the masculine plural. That gives some words two meanings:', ex: [['mis padres', 'my parents (or: my fathers)'], ['mis hermanos', 'my brothers and sisters (or: my brothers)'], ['mis abuelos', 'my grandparents'], ['sus hijos', 'their children (or: their sons)']], tip: '*Parientes* looks like “parents” but means “relatives”.' },
    { h: 'Married, single', ex: [['Mi hermana está casada.', 'My sister is married.'], ['Mi primo está soltero.', 'My cousin is single.'], ['Mi marido se llama Luis.', 'My husband’s name is Luis.'], ['Mi mujer es médica.', 'My wife is a doctor.']], tip: '*Mi esposo* and *mi esposa* also mean husband and wife, and are the usual words in much of Latin America.' }
  ],
  cards: [['Mi familia es grande.', 'My family is big.'], ['Mis padres viven en Sylhet.', 'My parents live in Sylhet.'], ['Tengo un hermano y dos hermanas.', 'I have one brother and two sisters.'], ['¿Tienes hijos?', 'Do you have children?'], ['Mi abuela tiene ochenta años.', 'My grandmother is eighty.'], ['Mis tíos tienen una tienda.', 'My uncle and aunt have a shop.'], ['Mi prima estudia Medicina.', 'My cousin (female) studies Medicine.'], ['Mi hermana está casada.', 'My sister is married.'], ['Mi [[marido||esposo]] se llama Luis.', 'My husband’s name is Luis.'], ['No tengo hermanos.', 'I don’t have any brothers or sisters.']],
  drills: [
    { t: 'mc', q: 'Your mother’s sister is your:', o: [['tía', 'Right: aunt.'], ['prima', 'A *prima* is your aunt’s daughter.'], ['abuela', 'This is your grandmother.'], ['hija', 'This is your daughter.']] },
    { t: 'mc', q: '*Mis padres* usually means:', o: [['my parents', 'Right: the masculine plural covers father and mother.'], ['my relatives', 'That is *mis parientes*.'], ['my fathers', 'Possible, but “my parents” is the usual meaning.'], ['my father', 'That is *mi padre*.']] },
    { t: 'type', q: 'Complete: El hijo de mi tío es mi ___.', a: ['primo'], why: 'Your uncle’s son is your cousin.' },
    { t: 'mc', q: 'Ana has one brother and one sister. She says: Tengo dos ___.', o: [['hermanos', 'Right: a mixed group takes the masculine plural.'], ['hermanas', 'This would mean two sisters.'], ['hermano y hermana', 'After *dos* you need one plural noun.'], ['parientes', 'This means relatives in general.']] },
    { t: 'listen', say: 'Mi abuelo tiene setenta y ocho años', q: 'Who is it, and how old?', o: [['My grandfather, 78', 'Right.'], ['My grandmother, 78', 'That would be *mi abuela*.'], ['My grandfather, 68', 'That would be *sesenta y ocho*.'], ['My brother, 78', 'That would be *mi hermano*.']] },
    { t: 'order', q: 'My uncle and aunt have a shop.', a: 'Mis tíos tienen una tienda', why: '*Mis tíos* covers uncle and aunt together.' },
    { t: 'type', q: 'Write in Spanish: Do you have children? (informal)', a: ['¿Tienes hijos?', '¿Tú tienes hijos?'], why: '*Hijos* covers sons and daughters, and needs no article here.' },
    { t: 'mc', q: '“My sister is married.”', o: [['Mi hermana está casada.', 'Right: feminine, to match *hermana*.'], ['Mi hermana está casado.', '*Casado* is for a man.'], ['Mi hermana tiene casada.', 'This is “is”, not “has”.'], ['Mi hermana está cansada.', 'One letter off: this means she’s tired.']] }
  ],
  dialogue: { title: 'Looking at photos', lines: [['A', '¿Quiénes son estas personas?', 'Who are these people?'], ['B', 'Son mis abuelos y mis tíos.', 'They’re my grandparents and my aunt and uncle.'], ['A', '¿Y este chico?', 'And this boy?'], ['B', 'Es mi primo Daniel. Tiene doce años.', 'He’s my cousin Daniel. He’s twelve.'], ['A', '¿Tienes hermanos?', 'Do you have brothers or sisters?'], ['B', 'Sí, una hermana. Está casada y tiene dos hijos.', 'Yes, a sister. She’s married and has two children.'], ['A', '¡Qué familia tan grande!', 'What a big family!']] },
  link: LT('21-22'), reading: 'familia',
  practice: { t: 'write', title: 'My family tree', intro: 'Write six sentences about your family. Give names, ages, and one fact about each person, such as a job or a city.', model: 'Mi familia es grande. Mi padre se llama Rafiq y tiene cincuenta y seis años. Mi madre es profesora. Tengo un hermano y una hermana. Mi hermana está casada y vive en Chittagong. Mis abuelos viven con mis padres.', check: ['I used *tener* for ages', 'I used *mis* for more than one person', 'I left out *un/una* before jobs'] }
},
{
  id: 'w4d2', week: 4, day: 2, title: 'Tener in full', can: 'Say what people have, need, and feel',
  teach: [
    { h: 'All the forms', p: 'You know *tengo*, *tienes*, *tiene*. The vowel changes from e to ie, except in the *yo* form and with [[*nosotros* and *vosotros*||*nosotros*]].', table: [['Person', 'Tener'], ['yo', '*tengo*'], ['tú', '*tienes*'], ['él, ella, usted', '*tiene*'], ['nosotros', '*tenemos*'], ['[[vosotros||ustedes]]', '[[*tenéis*||*tienen*]]'], ['ellos, ellas[[, ustedes||]]', '*tienen*']] },
    { h: 'Feelings you “have”', p: 'Where English says “I am”, Spanish often says “I have”.', ex: [['Tengo hambre.', 'I’m hungry.'], ['Tengo sed.', 'I’m thirsty.'], ['Tengo frío.', 'I’m cold.'], ['Tengo calor.', 'I’m hot.'], ['Tengo sueño.', 'I’m sleepy.'], ['Tengo miedo.', 'I’m afraid.'], ['Tienes razón.', 'You’re right.'], ['Tenemos prisa.', 'We’re in a hurry.']] },
    { h: 'Very hungry', p: 'These are nouns, so “very” is *mucho* or *mucha*, never *muy*: *Tengo mucha hambre*, *Tengo mucho frío*.', tip: '*Hambre*, *sed*, *razón* and *prisa* are feminine. *Frío*, *calor*, *sueño* and *miedo* are masculine.' }
  ],
  cards: [['Tengo hambre.', 'I’m hungry.'], ['¿Tienes sed?', 'Are you thirsty?'], ['Tengo mucho frío.', 'I’m very cold.'], ['Tenemos prisa.', 'We’re in a hurry.'], ['Tienes razón.', 'You’re right.'], ['Los niños tienen sueño.', 'The children are sleepy.'], ['Tiene miedo de los perros.', 'He or she is afraid of dogs.'], ['Tenemos dos gatos.', 'We have two cats.'], ['Hoy no tengo tiempo.', 'I don’t have time today.'], ['¿[[Tenéis||Tienen]] calor?', 'Are you all hot?']],
  drills: [
    { t: 'mc', q: '“I’m hungry.”', o: [['Tengo hambre.', 'Right: you “have” hunger.'], ['Soy hambre.', 'This says you *are* hunger itself.'], ['Estoy hambre.', '*Hambre* is a noun, so it needs *tener*.'], ['Tengo hombre.', 'Careful: *hombre* means “man”.']] },
    { t: 'type', q: 'Complete: Nosotros ___ tres hijos. (tener)', a: ['tenemos'], why: 'No vowel change with *nosotros*.' },
    { t: 'mc', q: 'Tengo ___ sed.', o: [['mucha', 'Right: *sed* is a feminine noun.'], ['muy', '*Muy* goes with adjectives, and *sed* is a noun.'], ['mucho', '*Sed* is feminine.'], ['muchas', 'This is plural.']] },
    { t: 'mc', q: 'Mis padres ___ un coche rojo.', o: [['tienen', 'Right: they, with e changing to ie.'], ['tenen', 'The vowel changes to ie.'], ['tiene', 'This is for one person.'], ['tenemos', 'This is for we.']] },
    { t: 'listen', say: 'Tenemos mucha prisa', q: 'What is the speaker saying?', o: [['We’re in a real hurry', 'Right: *prisa* is hurry.'], ['We’re very hungry', 'That would be *hambre*.'], ['They’re in a hurry', 'That would be *tienen*.'], ['We’re very thirsty', 'That would be *sed*.']] },
    { t: 'type', q: 'Write in Spanish: You’re right. (informal)', a: ['Tienes razón', 'Tú tienes razón'], why: 'Literally “you have reason”.' },
    { t: 'order', q: 'The children are sleepy.', a: 'Los niños tienen sueño', why: '*Sueño* means sleepiness, and also “dream”.' },
    { t: 'mc', q: 'It’s 5 degrees and you have no coat. You say:', o: [['Tengo frío.', 'Right.'], ['Soy frío.', 'This describes a cold personality.'], ['Tengo calor.', 'This means you’re hot.'], ['Tengo sueño.', 'This means you’re sleepy.']] }
  ],
  dialogue: { title: 'A long car journey', lines: [['A', 'Mamá, tengo sed.', 'Mum, I’m thirsty.'], ['B', 'Tenemos agua. ¿Tienes hambre también?', 'We have water. Are you hungry too?'], ['A', 'Sí, tengo mucha hambre.', 'Yes, I’m very hungry.'], ['B', '¿Y tu hermana?', 'And your sister?'], ['A', 'Ella no tiene hambre. Tiene sueño.', 'She’s not hungry. She’s sleepy.'], ['B', 'Tienes razón. Es muy tarde.', 'You’re right. It’s very late.']] },
  link: DS('a Superbeginner video about family'), reading: 'pelo',
  practice: { t: 'speak', title: 'How do you feel?', intro: 'Repeat the lines. Then look away and say how you’d feel in these situations: a hot day, no lunch, two in the morning, a late bus.', lines: ['Tengo hambre.', 'Tengo mucha sed.', 'Tienes razón.', 'Tenemos prisa.', 'Los niños tienen sueño.', 'No tengo tiempo.'], check: ['I used *tengo*, not *soy*, for feelings', 'I said *mucha hambre*, not *muy hambre*', 'I went through all the forms of *tener* without looking'] }
},
{
  id: 'w4d3', week: 4, day: 3, title: 'What do they look like?', can: 'Describe someone’s appearance',
  teach: [
    { h: 'Ser for looks', p: 'Use *ser* with these adjectives. They all agree.', table: [['One', 'Opposite'], ['*alto, alta* (tall)', '*bajo, baja* (short)'], ['*joven* (young)', '*mayor* (older, elderly)'], ['*delgado, delgada* (slim)', '*gordo, gorda* (fat)'], ['*guapo, guapa* (good-looking)', '*feo, fea* (ugly)'], ['*moreno, morena* (dark-haired)', '*rubio, rubia* (blond)']], tip: '*Mayor* is kinder than *viejo* for people. *Gordo* is blunt, so use it with care.' },
    { h: 'Tener for hair and eyes', p: 'Use *el* or *los* here, not “his” or “her”.', ex: [['Tiene el pelo largo.', 'He or she has long hair.'], ['Tiene el pelo corto y negro.', 'He or she has short black hair.'], ['Tiene los ojos verdes.', 'He or she has green eyes.']] },
    { h: 'Llevar for what someone wears', ex: [['Lleva gafas.', 'He or she wears glasses.'], ['Lleva una camisa azul.', 'He or she is wearing a blue shirt.'], ['Mi padre lleva barba.', 'My father has a beard.']], tip: 'Glasses are *gafas* in Spain, and *lentes* or *anteojos* in much of Latin America.' }
  ],
  cards: [['¿Cómo es tu hermano?', 'What’s your brother like?'], ['Es alto y delgado.', 'He’s tall and slim.'], ['Mi madre es baja.', 'My mother is short.'], ['Tiene el pelo largo.', 'He or she has long hair.'], ['Tiene los ojos marrones.', 'He or she has brown eyes.'], ['Lleva [[gafas||lentes]].', 'He or she wears glasses.'], ['Es joven y muy guapa.', 'She’s young and very good-looking.'], ['Mi abuelo es mayor.', 'My grandfather is elderly.'], ['Lleva una camisa blanca.', 'He or she is wearing a white shirt.'], ['Mi padre lleva barba.', 'My father has a beard.']],
  drills: [
    { t: 'mc', q: '*¿Cómo es Marta?* asks:', o: [['what Marta is like', 'Right: it asks for a description.'], ['how Marta is feeling', 'That would be *¿Cómo está Marta?*'], ['who Marta is', 'That would be *¿Quién es Marta?*'], ['where Marta is', 'That would be *¿Dónde está Marta?*']] },
    { t: 'mc', q: '“She has green eyes.”', o: [['Tiene los ojos verdes.', 'Right: *los*, and the colour is plural.'], ['Tiene sus ojos verdes.', 'Spanish uses *los* here.'], ['Es ojos verdes.', 'Eyes take *tener*.'], ['Tiene los ojos verde.', '*Ojos* is plural, so *verdes*.']] },
    { t: 'type', q: 'Complete: Mi hermana es ___. (tall)', a: ['alta'], why: 'Feminine, to match *hermana*.' },
    { t: 'mc', q: 'Carlos ___ el pelo corto.', o: [['tiene', 'Right: hair takes *tener*.'], ['es', '*Es* goes with adjectives such as *alto*.'], ['está', 'Hair length isn’t said this way.'], ['hace', 'This means “does” or “makes”.']] },
    { t: 'listen', say: 'Es bajo y lleva barba', q: 'Who fits?', o: [['A short man with a beard', 'Right.'], ['A tall man with a beard', 'Tall is *alto*.'], ['A short man with glasses', 'Glasses are *gafas* or *lentes*.'], ['A short woman with long hair', 'That would be *baja*, with *pelo largo*.']] },
    { t: 'order', q: 'He has short black hair.', a: 'Tiene el pelo corto y negro', why: 'Both adjectives follow *pelo*.' },
    { t: 'type', q: 'Write in Spanish: He is wearing a blue shirt.', a: ['Lleva una camisa azul', 'Él lleva una camisa azul'], why: '*Llevar* covers wearing.' },
    { t: 'mc', q: 'Mis abuelos son ___.', o: [['mayores', 'Right: plural, by adding -es.'], ['mayor', 'This is singular.'], ['mayoras', '*Mayor* has no feminine form.'], ['más viejo', 'This is singular, and less kind.']] }
  ],
  dialogue: { title: 'Meeting at the airport', lines: [['A', 'Mi primo llega hoy. ¿Tienes tiempo?', 'My cousin arrives today. Do you have time?'], ['B', 'Sí. ¿Cómo es?', 'Yes. What’s he like?'], ['A', 'Es alto y delgado. Tiene el pelo negro.', 'He’s tall and slim. He has black hair.'], ['B', '¿Lleva barba?', 'Does he have a beard?'], ['A', 'No, pero lleva una camiseta roja.', 'No, but he’s wearing a red T-shirt.'], ['B', '¿Es ese chico?', 'Is it that guy?'], ['A', 'No, ese chico es muy bajo.', 'No, that guy is very short.']] },
  link: LT('23-24'), reading: 'cara',
  practice: { t: 'write', title: 'Describe two people', intro: 'Describe a family member and someone famous in four sentences each: build, hair, eyes, clothes. Ask someone to guess the famous person if you can.', model: 'Mi hermano es alto y delgado. Tiene el pelo corto y negro. Tiene los ojos marrones. Lleva gafas.\n\nEs una mujer joven. Es morena. Tiene el pelo largo. Lleva un vestido negro.', check: ['I used *ser* for build, *tener* for hair and eyes, *llevar* for clothes', 'Every adjective agrees', 'I wrote *el pelo* and *los ojos*, not *su* or *sus*'] }
},
{
  id: 'w4d4', week: 4, day: 4, title: 'Personality', can: 'Say what someone is like, and how much',
  teach: [
    { h: 'What people are like', table: [['Quality', 'Opposite'], ['*simpático* (nice)', '*antipático* (unpleasant)'], ['*trabajador* (hard-working)', '*perezoso* (lazy)'], ['*divertido* (fun)', '*aburrido* (boring)'], ['*abierto* (outgoing)', '*tímido* (shy)'], ['*inteligente* (clever)', '*tonto* (silly)'], ['*alegre* (cheerful)', '*serio* (serious)']], tip: '*Trabajador* becomes *trabajadora*. *Inteligente* and *alegre* don’t change for gender.' },
    { h: 'How much?', p: 'Put these before the adjective. They never change form.', table: [['Word', 'Strength', 'Example'], ['*muy*', 'very', '*Es muy divertida.*'], ['*bastante*', 'quite', '*Es bastante alto.*'], ['*un poco*', 'a bit', '*Es un poco serio.*'], ['*no… muy*', 'not very', '*No es muy abierto.*'], ['*no… nada*', 'not at all', '*No es nada tímida.*']], tip: '*Un poco* normally goes with negative qualities: *un poco aburrido*, not *un poco simpático*.' },
    { h: 'Muy or mucho?', p: '*Muy* goes before adjectives and before words like *bien*. *Mucho* goes after verbs, and before nouns, where it agrees.', ex: [['Es muy trabajadora.', 'She’s very hard-working.'], ['Trabaja mucho.', 'He or she works a lot.'], ['Tiene muchos amigos.', 'He or she has a lot of friends.']] }
  ],
  cards: [['Es muy simpático.', 'He’s very nice.'], ['Mi hermana es bastante tímida.', 'My sister is quite shy.'], ['Es un poco serio.', 'He’s a bit serious.'], ['Mi madre es muy trabajadora.', 'My mother is very hard-working.'], ['Eres muy divertido.', 'You’re great fun. (to a man)'], ['No es nada aburrida.', 'She’s not boring at all.'], ['Tiene muchos amigos.', 'He or she has a lot of friends.'], ['Trabajas mucho.', 'You work a lot.'], ['Es una chica inteligente.', 'She’s a clever girl.'], ['Mis primos son alegres.', 'My cousins are cheerful.']],
  drills: [
    { t: 'mc', q: 'Mi abuela es ___ alegre.', o: [['muy', 'Right: *muy* before an adjective.'], ['mucho', '*Mucho* doesn’t go before adjectives.'], ['mucha', '*Mucha* goes before a noun.'], ['muchas', 'This goes before a plural noun.']] },
    { t: 'mc', q: 'Mi padre trabaja ___.', o: [['mucho', 'Right: after a verb.'], ['muy', '*Muy* can’t stand alone after a verb.'], ['muchos', 'After a verb it doesn’t change.'], ['bastantes', 'After a verb it would be *bastante*.']] },
    { t: 'type', q: 'What is the feminine of *trabajador*?', a: ['trabajadora'], why: 'Adjectives ending in -dor add -a.' },
    { t: 'mc', q: 'Which is strongest?', o: [['Es muy tímido.', 'Right: “very”.'], ['Es bastante tímido.', 'This is “quite”.'], ['Es un poco tímido.', 'This is “a bit”.'], ['No es nada tímido.', 'This is “not at all”.']] },
    { t: 'mc', q: 'Tengo ___ amigas en Daca.', o: [['muchas', 'Right: it agrees with *amigas*.'], ['muy', '*Muy* never goes before a noun.'], ['mucho', '*Amigas* is feminine and plural.'], ['muchos', '*Amigas* is feminine.']] },
    { t: 'listen', say: 'Marta es bastante seria, pero no es aburrida', q: 'What is Marta like?', o: [['Quite serious but not boring', 'Right.'], ['Quite boring but not serious', 'The two are swapped.'], ['Very serious and boring', '*Bastante* is “quite”, and she isn’t boring.'], ['Not serious at all', 'That would be *no es nada seria*.']] },
    { t: 'order', q: 'My sister is quite shy.', a: 'Mi hermana es bastante tímida', why: '*Bastante* doesn’t change, but *tímida* agrees.' },
    { t: 'type', q: 'Write in Spanish: She has a lot of friends.', a: ['Tiene muchos amigos', 'Ella tiene muchos amigos', 'Tiene muchas amigas', 'Ella tiene muchas amigas'], why: '*Muchos* agrees with *amigos*.' }
  ],
  dialogue: { title: 'The new flatmate', lines: [['A', '¿Cómo es tu compañera de piso?', 'What’s your flatmate like?'], ['B', 'Es muy simpática, pero un poco tímida.', 'She’s very nice, but a bit shy.'], ['A', '¿Es trabajadora?', 'Is she hard-working?'], ['B', 'Sí, trabaja mucho. Es médica.', 'Yes, she works a lot. She’s a doctor.'], ['A', '¿Y tiene muchos amigos?', 'And does she have a lot of friends?'], ['B', 'No muchos, pero son muy divertidos.', 'Not many, but they’re great fun.']] },
  link: DS('a Superbeginner video describing a person'), reading: 'zama',
  practice: { t: 'speak', title: 'My best friend', intro: 'Repeat the lines. Then record 40 seconds about a friend: appearance, personality, and what they do. Use *muy*, *bastante* and *un poco*.', lines: ['Mi amiga se llama Nadia.', 'Es alta y tiene el pelo largo.', 'Es muy divertida y bastante trabajadora.', 'Es un poco tímida con otras personas.', 'Tiene muchos amigos.'], check: ['I used *muy* and *mucho* in the right places', 'I used three words for “how much”', 'I spoke for about 40 seconds'] }
},
{
  id: 'w4d5', week: 4, day: 5, title: 'Giving reasons', can: 'Explain why with porque, and link ideas with que',
  teach: [
    { h: 'Why and because', p: 'You’ve met *¿por qué?* (why) and *porque* (because). Now build fuller reasons.', ex: [['¿Por qué estudias español?', 'Why are you studying Spanish?'], ['Porque tengo amigos en Perú.', 'Because I have friends in Peru.'], ['No trabajo hoy porque es domingo.', 'I’m not working today because it’s Sunday.']] },
    { h: 'So: por eso', p: 'Turn the order round with *por eso* (“that’s why”, “so”).', ex: [['Es domingo. Por eso no trabajo.', 'It’s Sunday. That’s why I’m not working.'], ['Tengo un examen y por eso estudio mucho.', 'I have an exam, so I’m studying a lot.']] },
    { h: 'Que joins a description to a noun', p: '*Que* means “who”, “which” or “that”. English can drop it; Spanish never does.', ex: [['Tengo un amigo que vive en Madrid.', 'I have a friend who lives in Madrid.'], ['Es un libro que leo mucho.', 'It’s a book (that) I read a lot.'], ['La chica que lleva gafas es mi prima.', 'The girl who wears glasses is my cousin.']], tip: 'No accent on this *que*. The one with an accent, *qué*, asks a question.' },
    { h: 'I think that…', ex: [['Creo que tienes razón.', 'I think you’re right.'], ['Creo que Ana es médica.', 'I think Ana is a doctor.']] }
  ],
  cards: [['No trabajo hoy porque es domingo.', 'I’m not working today because it’s Sunday.'], ['Por eso estudio español.', 'That’s why I study Spanish.'], ['Tengo un amigo que vive en Madrid.', 'I have a friend who lives in Madrid.'], ['La chica que habla es mi prima.', 'The girl who’s talking is my cousin.'], ['Creo que tienes razón.', 'I think you’re right.'], ['Creo que no.', 'I don’t think so.'], ['Creo que sí.', 'I think so.'], ['¿Por qué no comes?', 'Why aren’t you eating?'], ['Porque no tengo hambre.', 'Because I’m not hungry.'], ['Es un libro que leo mucho.', 'It’s a book that I read a lot.']],
  drills: [
    { t: 'mc', q: 'Tengo una amiga ___ trabaja en un banco.', o: [['que', 'Right: “who”, with no accent.'], ['qué', 'The accent is for questions.'], ['quién', 'This asks “who?”'], ['porque', 'This means “because”.']] },
    { t: 'mc', q: 'Tengo sueño. ___ no estudio más.', o: [['Por eso', 'Right: the second idea is the result.'], ['Porque', 'This would introduce the cause.'], ['Por qué', 'This asks “why”.'], ['Que', 'This joins a description to a noun.']] },
    { t: 'type', q: 'Write in Spanish: I think so.', a: ['Creo que sí', 'Yo creo que sí'], why: 'Literally “I believe that yes”.' },
    { t: 'mc', q: '“It’s a city I visit a lot.”', o: [['Es una ciudad que visito mucho.', 'Right: Spanish keeps *que*.'], ['Es una ciudad visito mucho.', 'You can’t drop *que*.'], ['Es una ciudad quien visito mucho.', '*Quien* is for people.'], ['Es una ciudad qué visito mucho.', 'No accent here.']] },
    { t: 'order', q: 'I think you’re right.', a: 'Creo que tienes razón', why: '*Creo que* + a full sentence.' },
    { t: 'listen', say: 'No como porque no tengo hambre', q: 'Why isn’t the speaker eating?', o: [['They’re not hungry', 'Right.'], ['They’re not thirsty', 'That would be *sed*.'], ['They don’t have time', 'That would be *tiempo*.'], ['They’re in a hurry', 'That would be *prisa*.']] },
    { t: 'type', q: 'Complete: El chico ___ lleva barba es mi hermano. (who)', a: ['que'], why: '*Que* works for people and things.' },
    { t: 'dict', say: 'Creo que Ana tiene razón', q: 'Listen and write what you hear.', why: '*Razón* has an accent on the o.' }
  ],
  dialogue: { title: 'Who is that?', lines: [['A', '¿Quién es la mujer que habla con tu padre?', 'Who’s the woman talking to your father?'], ['B', 'Es mi tía Rosa. Tiene un hijo que vive en Londres.', 'That’s my aunt Rosa. She has a son who lives in London.'], ['A', '¿Por eso habla inglés?', 'Is that why she speaks English?'], ['B', 'Creo que no. Habla inglés porque es profesora.', 'I don’t think so. She speaks English because she’s a teacher.'], ['A', '¡Tiene una voz muy alegre!', 'She has a very cheerful voice!'], ['B', 'Sí, es la persona más divertida de mi familia.', 'Yes, she’s the most fun person in my family.']] },
  link: LT('25-26'), reading: 'tios',
  practice: { t: 'role', title: 'Role-play: tell me why', intro: 'Answer each question with a reason, using *porque*, *por eso* or *que*.', turns: [['¿Por qué estudias español?', 'Porque es un idioma que hablan muchas personas.'], ['¿Tienes un amigo que habla español?', 'Sí, tengo un amigo que vive en México.'], ['¿Por qué trabajas tanto?', 'Porque tengo un examen. Por eso estudio mucho.'], ['¿Crees que el español es difícil?', 'Creo que no, pero tiene muchos verbos.']], check: ['I kept *que* where English drops it', 'I used both *porque* and *por eso*', 'I gave a full sentence every time'] }
},
{
  id: 'w4d6', week: 4, day: 6, title: 'Comparing and introducing people', can: 'Introduce people and compare them simply',
  teach: [
    { h: 'Introductions', ex: [['Te presento a mi hermana.', 'This is my sister. (literally: I present my sister to you)'], ['Este es mi amigo Carlos.', 'This is my friend Carlos.'], ['Encantado de conocerte.', 'Pleased to meet you. (a man says)'], ['Igualmente.', 'Likewise. / You too.']] },
    { h: 'More than, less than', p: 'Use *más* or *menos* + adjective + *que*.', ex: [['Ana es más alta que Luis.', 'Ana is taller than Luis.'], ['Mi hermano es menos serio que yo.', 'My brother is less serious than I am.']], tip: 'After *que*, use *yo* and *tú*: *más alto que yo*.' },
    { h: 'Older, younger, better, worse', p: 'Four common ones have their own word.', table: [['Word', 'Meaning', 'Example'], ['*mayor*', 'older', '*Soy mayor que tú.*'], ['*menor*', 'younger', '*Mi hermana es menor que yo.*'], ['*mejor*', 'better', '*Este libro es mejor.*'], ['*peor*', 'worse', '*Mi español es peor que tu inglés.*']] },
    { h: 'The same', p: 'Use *tan* + adjective + *como*: *Eres tan alto como mi padre* (you’re as tall as my father).' }
  ],
  cards: [['Te presento a mi hermana.', 'This is my sister. (introducing her)'], ['Este es mi amigo Carlos.', 'This is my friend Carlos.'], ['Igualmente.', 'Likewise. / You too.'], ['Ana es más alta que Luis.', 'Ana is taller than Luis.'], ['Es menos serio que yo.', 'He’s less serious than I am.'], ['Mi hermano mayor vive en Italia.', 'My older brother lives in Italy.'], ['Soy menor que mi hermana.', 'I’m younger than my sister.'], ['Este libro es mejor.', 'This book is better.'], ['Eres tan alto como mi padre.', 'You’re as tall as my father. (to a man)'], ['¿Quién es mayor, tú o ella?', 'Who’s older, you or her?']],
  drills: [
    { t: 'mc', q: 'Luis es más alto ___ yo.', o: [['que', 'Right: “than” is *que*.'], ['de', 'You need *que* before a person.'], ['como', '*Como* goes with *tan*.'], ['qué', 'No accent: it isn’t a question.']] },
    { t: 'mc', q: '“My younger sister”', o: [['mi hermana menor', 'Right.'], ['mi hermana más pequeño', '*Hermana* needs *pequeña*.'], ['mi hermana mayor', 'This is “older”.'], ['mi hermana mejor', 'This is “better”.']] },
    { t: 'type', q: 'Complete: Eres ___ alta como mi madre. (as)', a: ['tan'], why: '*Tan… como* is “as… as”.' },
    { t: 'mc', q: 'Someone says *Encantada de conocerte*. You reply:', o: [['Igualmente.', 'Right: “likewise”.'], ['De nada.', 'This answers “thank you”.'], ['Tampoco.', 'This agrees with a negative.'], ['Por eso.', 'This means “that’s why”.']] },
    { t: 'mc', q: 'Which is correct?', o: [['Este hotel es mejor.', 'Right: one word for “better”.'], ['Este hotel es más bueno.', 'For quality, use *mejor*.'], ['Este hotel es más mejor.', 'Don’t double it.'], ['Este hotel es mayor bueno.', '*Mayor* is about age or size.']] },
    { t: 'order', q: 'Ana is taller than Luis.', a: 'Ana es más alta que Luis', why: '*Alta* agrees with Ana.' },
    { t: 'listen', say: 'Mi hermano es menor que yo, pero es más alto', q: 'What do we know about the brother?', o: [['He’s younger and taller', 'Right.'], ['He’s older and taller', 'Older is *mayor*.'], ['He’s younger and shorter', 'Shorter would be *más bajo*.'], ['He’s the same height', 'That would be *tan alto como*.']] },
    { t: 'type', q: 'Write in Spanish: My brother is older than I am.', a: ['Mi hermano es mayor que yo'], why: '*Mayor* already includes “more”.' }
  ],
  dialogue: { title: 'Bringing a friend home', lines: [['A', 'Mamá, te presento a Lucía.', 'Mum, this is Lucía.'], ['B', 'Encantada, Lucía. ¿Eres compañera de Diego?', 'Pleased to meet you, Lucía. Are you a classmate of Diego’s?'], ['A', 'Sí, pero ella es mejor estudiante que yo.', 'Yes, but she’s a better student than I am.'], ['B', 'Creo que tienes razón, hijo. ¿Tienes hermanos, Lucía?', 'I think you’re right, son. Do you have brothers or sisters, Lucía?'], ['A', 'Tiene una hermana mayor que es médica.', 'She has an older sister who’s a doctor.'], ['B', '¡Qué bien! ¿[[Tenéis||Tienen]] hambre?', 'How nice! Are you two hungry?']] },
  link: DS('a Superbeginner video about friends or family'), reading: 'khalai',
  practice: { t: 'write', title: 'Compare your family', intro: 'Write six sentences comparing people you know. Use *más… que*, *menos… que*, *tan… como*, *mayor* and *menor*.', model: 'Mi hermano es mayor que yo. Es más alto que mi padre. Mi hermana es menos seria que mi madre. Soy menor que mis primos. Mi abuela es tan divertida como mi tía. Mi padre cocina mejor que yo.', check: ['I used *que* for “than”', 'I used *como* after *tan*', 'The adjective agrees with the first person'] }
},
{
  id: 'w4d7', week: 4, day: 7, title: 'Review and catch up', can: 'Describe your family for a minute without notes', review: true,
  teach: [
    { h: 'The week on one page', table: [['You want to...', 'Say'], ['ask what someone is like', '*¿Cómo es?*'], ['describe build', '*Es alto y delgado.*'], ['describe hair or eyes', '*Tiene el pelo corto.*'], ['describe clothes', '*Lleva una camisa azul.*'], ['say how you feel', '*Tengo hambre, sed, frío, sueño.*'], ['give a reason', '*Porque…* / *Por eso…*'], ['compare', '*más… que*, *menos… que*, *tan… como*']] },
    { h: 'Five traps to remember', p: '1. *Tengo hambre*, never *soy hambre*.<br>2. *Muy* before adjectives, *mucho* after verbs and before nouns.<br>3. *Mis padres* are my parents; *parientes* are relatives.<br>4. Never drop *que*: *un amigo que vive aquí*.<br>5. *Mejor*, not *más bueno*.' }
  ],
  cards: [], drills: 'mix',
  dialogue: { title: 'My family in one minute', lines: [['A', '¿Tienes una familia grande?', 'Do you have a big family?'], ['B', 'Bastante grande. Tengo dos hermanas y muchos primos.', 'Quite big. I have two sisters and a lot of cousins.'], ['A', '¿Tus hermanas son mayores que tú?', 'Are your sisters older than you?'], ['B', 'Una es mayor y la otra es menor.', 'One is older and the other is younger.'], ['A', '¿Y cómo son?', 'And what are they like?'], ['B', 'La mayor es seria y muy trabajadora. La menor es muy divertida.', 'The older one is serious and very hard-working. The younger one is great fun.'], ['A', '¿[[Vivís||Viven]] juntos?', 'Do you all live together?'], ['B', 'No, mi hermana mayor está casada y vive en Sylhet.', 'No, my older sister is married and lives in Sylhet.']] },
  link: DS('any two Superbeginner videos'), reading: 'primos',
  practice: { t: 'speak', title: 'One minute on your family', intro: 'Listen to the example lines, then record a full minute without notes: who they are, what they look like, what they’re like, and one comparison.', lines: ['Mi familia es bastante grande.', 'Mi madre es baja y tiene el pelo negro.', 'Es muy trabajadora y un poco seria.', 'Mi hermano es mayor que yo.', 'Tengo una prima que vive en España.'], check: ['I spoke for about a minute', 'I described both looks and personality', 'I used *que* and *porque*', 'I made at least one comparison'] }
}
);

COURSE.checks[4] = [
  { d: 'w4d1', t: 'mc', q: 'La madre de mi madre es mi ___.', o: [['abuela', 'Your mother’s mother is your grandmother.'], ['tía', 'This is your aunt.'], ['prima', 'This is your cousin.'], ['hermana', 'This is your sister.']] },
  { d: 'w4d1', t: 'type', q: 'Write in Spanish: my parents', a: ['mis padres', 'mis papás'], why: '*Parientes* means relatives.' },
  { d: 'w4d1', t: 'listen', say: 'Mi tío tiene dos hijas', q: 'Who has two daughters?', o: [['My uncle', '*Tío* is uncle.'], ['My aunt', 'That would be *mi tía*.'], ['My son', 'That would be *mi hijo*.'], ['My cousin', 'That would be *mi primo*.']] },
  { d: 'w4d2', t: 'mc', q: 'Los niños tienen ___ hambre.', o: [['mucha', '*Hambre* is a feminine noun.'], ['muy', '*Muy* doesn’t go before nouns.'], ['muchos', '*Hambre* is singular.'], ['bastantes', '*Hambre* is singular.']] },
  { d: 'w4d2', t: 'type', q: 'Write in Spanish: We’re in a hurry.', a: ['Tenemos prisa', 'Nosotros tenemos prisa', 'Nosotras tenemos prisa'], why: 'Hurry takes *tener*.' },
  { d: 'w4d2', t: 'mc', q: 'Ana ___ razón.', o: [['tiene', '“To be right” is *tener razón*.'], ['es', 'This copies English.'], ['está', 'This copies English.'], ['tienen', 'This is for they.']] },
  { d: 'w4d3', t: 'mc', q: 'Mi primo ___ los ojos azules.', o: [['tiene', 'Eyes and hair take *tener*.'], ['es', '*Ser* goes with adjectives such as *alto*.'], ['lleva', 'This is for clothes and glasses.'], ['hay', 'This means “there is”.']] },
  { d: 'w4d3', t: 'type', q: 'Complete: Mis hermanas son ___. (short, not tall)', a: ['bajas'], why: 'Feminine and plural.' },
  { d: 'w4d3', t: 'listen', say: '¿Cómo es tu profesora?', q: 'What is being asked?', o: [['What your teacher is like', '*¿Cómo es?* asks for a description.'], ['How your teacher is feeling', 'That would be *¿Cómo está?*'], ['Who your teacher is', 'That would be *¿Quién es?*'], ['Where your teacher is', 'That would be *¿Dónde está?*']] },
  { d: 'w4d4', t: 'mc', q: 'Mi hermana estudia ___ y es ___ inteligente.', o: [['mucho, muy', '*Mucho* after a verb, *muy* before an adjective.'], ['muy, mucho', 'These are the wrong way round.'], ['mucho, mucho', 'Before an adjective, use *muy*.'], ['mucha, muy', 'After a verb, *mucho* doesn’t change.']] },
  { d: 'w4d4', t: 'type', q: 'Complete: Mi tía es muy ___. (hard-working)', a: ['trabajadora'], why: 'The feminine of *trabajador*.' },
  { d: 'w4d5', t: 'mc', q: 'Tengo un hermano ___ vive en Roma.', o: [['que', '*Que* is “who” here.'], ['quién', 'This is a question word.'], ['qué', 'This is a question word.'], ['por eso', 'This means “that’s why”.']] },
  { d: 'w4d5', t: 'order', q: 'I’m not eating because I’m not hungry.', a: 'No como porque no tengo hambre', why: '*Porque*, one word, gives the reason.' },
  { d: 'w4d5', t: 'mc', q: 'Es mi cumpleaños. ___ tengo una fiesta.', o: [['Por eso', 'The party is the result.'], ['Porque', 'This would introduce the cause.'], ['Creo que', 'This means “I think that”.'], ['Pero', 'There’s no contrast.']] },
  { d: 'w4d6', t: 'mc', q: 'Mi coche es ___ que tu coche.', o: [['mejor', '“Better” is one word.'], ['más bueno', 'For quality, use *mejor*.'], ['tan bueno', '*Tan* goes with *como*.'], ['más mejor', 'Don’t double it.']] },
  { d: 'w4d6', t: 'type', q: 'Complete: Soy más alto ___ mi padre.', a: ['que'], why: '“Than” is *que*.' },
  { d: 'w4d6', t: 'dict', say: 'Mi hermano mayor es muy alto', q: 'Listen and write what you hear.', why: '*Mayor* follows *hermano*, like most adjectives.' }
];
})();
