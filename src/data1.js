// Units 1-4. Rules summarised from Grammarway 4; examples written fresh.
// Section rule format: [title, explanation, example]
// Cards: [front, back]   Mistakes: [wrong, right, tip]   Quiz: [question, [options], correctIndex, why]
window.UNITS = [];
UNITS.push({
 id:1, title:"Tenses", sub:"Present, past and future forms", pages:"6–29",
 sections:[
  {h:"Present simple", rules:[
   ["Permanent states, habits, routines","Things that are generally true about you or happen regularly.","She teaches at a primary school. I cycle to work most days."],
   ["General truths and laws of nature","Facts that are always true.","Ice melts above 0°C."],
   ["Timetables and programmes","Fixed schedules for transport, cinemas, events — even about the future.","The ferry leaves at 6:15 tomorrow."],
   ["Commentaries, reviews, narration","Live sports commentary, describing a film or play, telling a story vividly.","Silva passes to Ito, and Ito scores!"],
   ["Instructions and directions","A softer alternative to the imperative.","You turn left at the bakery and then you cross the bridge."],
   ["Time expressions","usually, often, always, every day/week, in the morning, at night, at the weekend, on Mondays","We always eat out on Fridays."]
  ]},
  {h:"Present continuous", rules:[
   ["Happening now","An action in progress at the moment of speaking.","Quiet — the baby is sleeping."],
   ["Temporary actions around now","Going on these days, but not necessarily this second.","I'm reading a great novel this month."],
   ["always / constantly + continuous","Very frequent actions, usually to show annoyance.","You're always leaving the lights on!"],
   ["Fixed arrangements","Plans already arranged for the near future, often with time/place set.","We're meeting the landlord on Thursday."],
   ["Changing situations","Trends and developing situations.","Prices are going up every month."],
   ["Time expressions","now, at the moment, at present, these days, still, nowadays, today, tonight","At present she's working from home."]
  ]},
  {h:"Present perfect", rules:[
   ["Started in the past, continues now","Often with state verbs and for/since.","They've known each other since 2015."],
   ["Recently finished, result visible now","The evidence is in front of you.","He's just painted the door — don't touch it."],
   ["Unstated time in the past","When is unknown or unimportant; the fact matters.","I've lost my keys."],
   ["Time period not over yet","today, this morning/week/month…","I've drunk three coffees today. (BUT: I drank five yesterday.)"],
   ["Announcing news","Present perfect for the headline, past simple for the details.","Scientists have found a new species. They discovered it in a cave in May."],
   ["Time expressions","for, since, already, yet, always, just, ever, never, so far, today, this week, how long, lately, recently, still (in negatives)","Have you ever tried sushi?"]
  ]},
  {h:"Present perfect continuous", rules:[
   ["Emphasis on duration up to now","With for, since, all morning/day…","She's been practising the piano for two hours."],
   ["Activity with a visible result now","The action may or may not be finished.","My eyes are red because I've been swimming."],
   ["Irritation or criticism","Someone has been doing something annoying.","Who's been using my laptop?"],
   ["live, work, teach, feel","These can take perfect or perfect continuous with no real difference.","I've lived / I've been living here for ten years."],
   ["Number vs duration","Perfect = how many/how much. Perfect continuous = how long.","I've written six emails. / I've been writing emails all morning."]
  ]},
  {h:"Adverbs of frequency", rules:[
   ["Position","Before the main verb, but after be, auxiliaries and modals.","He rarely complains. She is often late. You can always ask me."],
   ["In short answers","Before the auxiliary.","'Do you walk to school?' 'Yes, I usually do.'"],
   ["Longer expressions","every day, twice a week, most evenings → start or end of the sentence.","We visit Grandma once a month."],
   ["Negative-meaning adverbs","never, seldom, rarely are never used with not.","I rarely watch TV. (NOT: I don't rarely…)"]
  ]},
  {h:"State verbs", rules:[
   ["What they are","Verbs that describe states rather than actions; normally not used in continuous forms.","I know the answer. (NOT: I'm knowing)"],
   ["Groups","Likes/dislikes (like, love, hate, prefer), senses (see, hear, smell, taste, feel, look, sound), perception (know, believe, understand, remember, seem), others (be, own, belong, need, cost, contain, mean, weigh).","This bag belongs to Ana."],
   ["Senses with can/could","For what we perceive right now.","I can hear music next door."],
   ["Change of meaning","Some state verbs become actions with a different meaning: think (believe/consider), taste, smell, feel, see (understand/meet), look, have, weigh, fit, appear, be.","I think it's fine. / I'm thinking about moving. — I see what you mean. / I'm seeing the dentist at 4."],
   ["be vs being","is = character; is being = behaviour right now.","He's usually calm, but he's being very rude today."],
   ["enjoy, look, feel, hurt, ache","enjoy can be continuous for a specific occasion; look (appearance), feel (emotion), hurt, ache work in either form.","My back hurts / is hurting."]
  ]},
  {h:"Past simple vs past continuous vs past perfect", rules:[
   ["Past simple","Finished action at a definite stated or implied time; actions one after another; past habits and states.","I moved to Leeds in 2019. She locked the door, then left."],
   ["Past continuous","Action in progress at a past moment; longer action interrupted by a shorter one; two actions at the same time; background in a story.","I was cooking when the lights went out."],
   ["Past perfect","Action before another past action or past time; result visible in the past.","When we arrived, the film had already started."],
   ["Past perfect continuous","Duration of an action before another past action; result visible in the past.","Her hands were dirty — she'd been gardening all afternoon."],
   ["before / after","Past perfect or past simple both fine — the order is already clear.","We left after it (had) stopped snowing."],
   ["Unfulfilled hopes","hope, expect, think, mean in past simple, past continuous or past perfect for something that didn't happen.","I'd hoped to finish early, but I couldn't."],
   ["Time expressions","Past simple: yesterday, last week, three days ago, in 1999. Past continuous: while, when, as, all day. Past perfect: before, after, already, just, for, since, by, by the time, until.","By the time I called, he had left."]
  ]},
  {h:"Past simple vs present perfect", rules:[
   ["Past simple = no link to now","Definite finished time, actions that can't be repeated, or a time period that is over. Also for people who are no longer alive.","Mozart wrote over 600 works."],
   ["Present perfect = linked to now","Unstated time, still continuing, could happen again, time period not over.","This author has written ten novels (and may write more)."]
  ]},
  {h:"used to / would / be used to / get used to", rules:[
   ["used to + infinitive","Past habits and states that are no longer true. Can usually be replaced by past simple.","We used to live in a tiny flat."],
   ["Not for single/counted events","Use past simple for one definite time or a number of times.","I went to the gym four times last week. (NOT used to go)"],
   ["would + infinitive","Repeated past actions only — not states.","Every summer we would swim in the lake. (NOT: we would have a dog)"],
   ["be used to + noun / -ing","Be accustomed to something.","She's used to working nights."],
   ["get used to + noun / -ing","Become accustomed — the process of adapting.","You'll soon get used to driving on the left."]
  ]},
  {h:"Future forms", rules:[
   ["will (future simple)","Predictions based on opinion (think, expect, probably), on-the-spot decisions, promises, threats, offers, requests, and things we can't control.","I think it'll rain. — I'll get the door! — I promise I'll call."],
   ["be going to","Plans and intentions, decisions made before speaking, and predictions with evidence now.","Look at those clouds — it's going to pour."],
   ["going to + will together","Use going to for the plan, will for the details or comments.","I'm going to throw a party. I'll invite everyone."],
   ["Present continuous for movement verbs","With go/come, prefer present continuous over going to.","I'm going to the shops later."],
   ["Future continuous","In progress at a future time; the result of routine or arrangement; politely asking about someone's plans.","This time tomorrow I'll be flying to Rome. Will you be using the car tonight?"],
   ["Future perfect","Finished before a stated future time (by, by then, by the time, before, until in negatives).","I'll have finished the report by Friday."],
   ["Future perfect continuous","Duration up to a future point.","By June she'll have been working here for a decade."],
   ["Guesses about now/past","will / will be -ing / will have for confident assumptions.","That'll be the postman. Dad will have left work by now."]
  ]},
  {h:"Time clauses and if/when", rules:[
   ["No future after time words","After when, while, before, after, until, as soon as, once, by the time, if, unless, in case, as long as → present simple or present perfect.","Text me as soon as you land."],
   ["when as a question word","Takes a future form.","When will the results be out? I don't know when they'll arrive."],
   ["if meaning whether","After I wonder, I don't know, I doubt → future is fine.","I doubt if she'll come."]
  ]},
  {h:"will / won't / shall and other future expressions", rules:[
   ["will you…?","Orders or requests; won't for refusal (even for machines); wouldn't for past refusal.","The printer won't work. I asked him, but he wouldn't help."],
   ["shall I / we…?","Offers, suggestions, asking for instructions.","Shall I carry that? Shall we order pizza?"],
   ["be to + infinitive","Formal arrangements.","The minister is to open the bridge on Monday."],
   ["be about to / on the point of","The very near future.","The train is about to leave."],
   ["be due to","Timetables.","The flight is due to land at 9."],
   ["be sure / bound / certain to","Certainty about the future.","They're bound to win."],
   ["Future in the past","was going to / was to / was about to / was on the point of -ing for plans that didn't happen.","I was about to call you when you walked in."]
  ]}
 ],
 cards:[
  ["present simple — 5 uses","States & routines · general truths · timetables · commentaries/reviews/narration · instructions"],
  ["present continuous with always","Annoying, very frequent actions: 'You're always interrupting!'"],
  ["present perfect vs past simple","Perfect = link to now (unstated time, unfinished period). Past simple = finished, stated time."],
  ["I've typed 4 letters vs I've been typing all day","Perfect stresses number/result; perfect continuous stresses duration."],
  ["Which verbs take perfect OR perfect continuous with no change?","live, work, teach, feel"],
  ["think vs am thinking","think = believe (state); am thinking = considering (action)"],
  ["He is rude vs He is being rude","Character vs behaviour right now"],
  ["Past continuous: 4 uses","In progress at a past time · interrupted action · simultaneous actions · story background"],
  ["Past perfect continuous","Duration before another past event, or a past result: 'She was tired; she'd been running.'"],
  ["used to vs would","used to = habits AND states; would = repeated actions only, never states"],
  ["be used to vs get used to","be = already accustomed; get = becoming accustomed. Both + noun / -ing"],
  ["will vs going to (prediction)","will = opinion; going to = evidence you can see"],
  ["will vs going to (decision)","will = decided now; going to = decided before"],
  ["Future continuous — polite use","'Will you be using the printer?' asks about plans without pressure"],
  ["Future perfect time words","by, by then, by the time, before; until/till only in negatives"],
  ["Tense after 'as soon as', 'when', 'if'","Present simple/perfect — never will"],
  ["be bound to","Certainty about the future: 'It's bound to rain.'"],
  ["Future in the past","was going to / was about to / was on the point of -ing — plan that didn't happen"],
  ["Adverb of frequency position","Before main verb; after be/auxiliary/modal; before auxiliary in short answers"],
  ["Use of the present simple for the future","Timetables and programmes: 'The match starts at 8.'"]
 ],
 mistakes:[
  ["I'll call you when I will finish.","I'll call you when I finish.","No will after time words."],
  ["I have read this book a month ago.","I read this book a month ago.","ago = finished time → past simple."],
  ["I'm learning English since 2018.","I've been learning English since 2018.","since + ongoing action → present perfect (continuous)."],
  ["When was the last time you have been to the cinema?","When was the last time you went to the cinema?","'the last time' points to a finished moment."],
  ["He hasn't still bought a laptop.","He still hasn't bought a laptop.","still goes before the negative auxiliary."],
  ["They haven't reached yet a decision.","They haven't reached a decision yet.","yet goes at the end."],
  ["They will have returned until noon.","They will have returned by noon.","by = not later than; until only in negatives."],
  ["I used to go to the gym twice last week.","I went to the gym twice last week.","Counted, definite events → past simple."],
  ["She had left school six months ago.","She had left school six months before.","ago with now; before with a past point."],
  ["Take an umbrella in case it will rain.","Take an umbrella in case it rains.","in case is a time/condition word → present."]
 ],
 quiz:[
  ["The bus to the airport ___ at 7:40 every morning.",["leaves","is leaving","has left"],0,"Timetables use the present simple."],
  ["Her eyes are red. She ___.",["has cried","has been crying","cried"],1,"Duration with a visible result now."],
  ["When I got home, my flatmate ___ the dinner already.",["cooked","was cooking","had cooked"],2,"Finished before another past action."],
  ["We ___ a dog when I was a kid.",["would have","used to have","were used to have"],1,"would can't be used with states like have (possess)."],
  ["Look out! You ___ that vase!",["will knock","are going to knock","knock"],1,"Prediction from evidence right now."],
  ["By next June, I ___ here for ten years.",["will work","will have been working","am working"],1,"Duration up to a future point."],
  ["I don't know when she ___ back.",["comes","will come","has come"],1,"when is a question word here, so future is fine."],
  ["The soup ___ delicious.",["is tasting","tastes","has tasted"],1,"taste = have a flavour (state)."]
 ]
});

UNITS.push({
 id:2, title:"Infinitive · -ing · Too/Enough · Participles", sub:"Verb patterns", pages:"30–41",
 sections:[
  {h:"Forms of the infinitive", rules:[
   ["Present (to) do / (to) be done","Refers to the present or future.","She hopes to be chosen for the team."],
   ["Continuous (to) be doing","Something happening right now.","He seems to be enjoying himself."],
   ["Perfect (to) have done / (to) have been done","Happened before the main verb. Common after seem, appear, believe, claim, expect and modals.","She claims to have met the president."],
   ["Perfect continuous (to) have been doing","Duration before the main verb.","He appears to have been working all night."]
  ]},
  {h:"Forms of the -ing form", rules:[
   ["Simple doing / being done","Present or future reference.","I hate being interrupted."],
   ["Perfect having done / having been done","Happened before the main verb; simple -ing is often fine too.","He denied having taken / taking the money."]
  ]},
  {h:"The to-infinitive is used…", rules:[
   ["For purpose","Why someone does something.","I went out to buy bread."],
   ["After certain verbs","agree, appear, decide, expect, hope, plan, promise, refuse, manage, offer, afford, intend…","They refused to pay."],
   ["After adjectives of feeling, willingness, character","happy, glad, willing, eager, reluctant, clever, kind, lucky, fortunate","She was lucky to escape."],
   ["It + be + adjective + of + person","For character adjectives.","It was kind of you to wait."],
   ["After something/anywhere/nothing etc.","To show necessity or possibility.","There's nothing to eat."],
   ["After too / enough","See the too/enough section.","He's too tired to drive."],
   ["It + be + adjective/noun","Introducing an idea.","It's vital to stay hydrated. It's my dream to sail round the world."],
   ["Unexpected result (often with only)","Something surprising or unpleasant follows.","We ran to the station, only to find the train had gone."],
   ["After the first/last/next/best","Ordinals and superlatives.","She was the last to leave."],
   ["After question words","With ask, learn, explain, wonder, decide, find out… (but why + clause).","Can you show me how to use this?"],
   ["Two infinitives with and/or","Drop the second to.","I'd like to stay and help."]
  ]},
  {h:"The -ing form is used…", rules:[
   ["As a noun (subject)","Activity as a thing.","Running clears my head."],
   ["After certain verbs","admit, avoid, consider, deny, enjoy, fancy, finish, imagine, involve, keep, mind, miss, postpone, practise, risk, suggest, can't stand…","Would you mind closing the window?"],
   ["General preference","like, love, hate, prefer, enjoy + -ing (but would like/love/prefer + to).","I love baking. I'd love to bake you a cake."],
   ["After set expressions","be busy, it's no use, it's (not) worth, there's no point (in), can't help, have difficulty/trouble (in), what's the use of","It's no use complaining."],
   ["After spend / waste / lose + time/money","How time or money is used.","We spent hours looking for parking."],
   ["After prepositions","Including the preposition to in look forward to, be used to, object to, in addition to.","I'm looking forward to seeing you."],
   ["Senses + -ing = part of an action","see, hear, watch, notice, feel + -ing for an incomplete action; + bare infinitive for the whole action.","I heard her singing (a bit of it). I heard her sing (the whole song)."]
  ]},
  {h:"The bare infinitive is used…", rules:[
   ["After modals","can, must, should… (but ought to).","You should rest."],
   ["After let, make, see, hear, feel","Active voice.","They made me wait."],
   ["Passive = to-infinitive","be made / be heard / be seen + to.","I was made to wait."],
   ["After had better / would rather","Advice and preference.","You'd better hurry."],
   ["help","Takes to-infinitive or bare infinitive.","She helped me (to) move."]
  ]},
  {h:"Subject of the infinitive / -ing", rules:[
   ["Same subject → omit it","No need to repeat.","I want to go."],
   ["Different subject","Infinitive: object pronoun/noun. -ing: object pronoun, possessive or name.","I want him to go. I remember his / him winning."],
   ["for + person + to-infinitive","After arrange, wait, ask; adjectives like easy, important, necessary; nouns like idea, mistake; too/enough; purpose.","It's important for everyone to vote."]
  ]},
  {h:"Verbs that change meaning", rules:[
   ["forget / remember","+ to = (not) remember a duty; + -ing = (not) recall a memory.","Remember to lock up. I remember locking up."],
   ["go on","+ to = move on to something new; + -ing = continue.","She went on to win the final."],
   ["mean","+ to = intend; + -ing = involve.","Moving means selling the car."],
   ["regret","+ to = sorry to announce (say/tell/inform); + -ing = sorry about the past.","We regret to inform you… I regret quitting."],
   ["try","+ to = make an effort; + -ing = experiment.","Try restarting the router."],
   ["stop","+ to = pause in order to; + -ing = quit.","He stopped to buy water. He stopped buying water."],
   ["be sorry","+ to = apologise for now; for + -ing = for earlier.","Sorry to bother you. Sorry for being late."],
   ["like","+ to = think it's right/wise; + -ing = enjoy.","I like to pay bills early. I like cooking."],
   ["be afraid","+ to = unwilling to do; of + -ing = worried it might happen.","She's afraid to jump. She's afraid of falling."]
  ]},
  {h:"Verbs with little or no change", rules:[
   ["begin, start, continue, intend, bother","to or -ing — but never two -ing forms in a row.","It's starting to rain. (NOT starting raining)"],
   ["advise, allow, permit, recommend, encourage","+ object + to; passive + to; no object + -ing.","They allow us to park. Parking is not allowed. They don't allow parking."],
   ["need / require / want + -ing","Passive meaning — something must be done.","The car needs washing (= needs to be washed)."]
  ]},
  {h:"Too and enough", rules:[
   ["too = more than needed (negative)","too + adjective/adverb (+ for sb) + to-infinitive","The box is too heavy for me to lift."],
   ["enough = as much as needed (positive)","adjective/adverb + enough + to-infinitive","She's old enough to vote."],
   ["enough + noun","enough goes before nouns.","We have enough chairs."],
   ["not … enough","Negative meaning.","He didn't study hard enough to pass."]
  ]},
  {h:"Participles", rules:[
   ["-ing vs -ed adjectives","-ing describes the cause; -ed describes how someone feels.","The film was boring, so I was bored."],
   ["Instead of a relative clause","Shorter and smoother.","The man standing by the door is my uncle."],
   ["Reason","Replace because/as.","Being tired, she went to bed early."],
   ["Time","After / before / having done.","Having finished dinner, we went for a walk."],
   ["Sequence in narratives","Replaces the first of two quick actions.","Opening the letter, he gasped."],
   ["Avoid repeating past continuous","Two simultaneous actions.","She sat by the fire reading."]
  ]}
 ],
 cards:[
  ["Perfect infinitive","to have + past participle → action before the main verb: 'He seems to have left.'"],
  ["Verbs + to-infinitive (8)","agree, decide, expect, hope, plan, promise, refuse, manage"],
  ["Verbs + -ing (8)","admit, avoid, consider, deny, enjoy, finish, mind, suggest"],
  ["would like vs like","would like + to (specific); like + -ing (general)"],
  ["look forward to …","+ -ing: 'to' is a preposition here"],
  ["I saw him cross vs crossing","bare inf = whole action; -ing = part of it"],
  ["make in the passive","be made + to: 'I was made to apologise.'"],
  ["remember to vs remember -ing","to = don't forget a task; -ing = recall a memory"],
  ["stop to vs stop -ing","to = pause in order to; -ing = give up"],
  ["try to vs try -ing","to = attempt; -ing = experiment"],
  ["regret to","Formal announcement: 'We regret to inform you…'"],
  ["mean to vs mean -ing","intend vs involve"],
  ["advise/allow with no object","+ -ing: 'They don't allow smoking.'"],
  ["needs + -ing","Passive meaning: 'The grass needs cutting.'"],
  ["too vs enough","too = excess (negative); enough = sufficient (positive). enough goes AFTER adjectives, BEFORE nouns"],
  ["It was kind ___ you","of — character adjectives take of + person"],
  ["only + to-infinitive","Unexpected result: 'He arrived only to find it closed.'"],
  ["-ed vs -ing adjective","-ed = feeling; -ing = cause"],
  ["Having + past participle","Shows an action finished before the next one"],
  ["for + person + to","'It's easy for kids to learn languages.'"]
 ],
 mistakes:[
  ["I'm looking forward to see you.","I'm looking forward to seeing you.","to is a preposition → -ing."],
  ["She suggested to go out.","She suggested going out.","suggest + -ing (or that-clause)."],
  ["He made me to wait.","He made me wait.","make + bare infinitive in the active."],
  ["It's starting getting dark.","It's starting to get dark.","Avoid two -ing forms together."],
  ["The film was very bored.","The film was very boring.","-ing for the thing that causes the feeling."],
  ["She isn't enough old to drive.","She isn't old enough to drive.","enough follows the adjective."],
  ["It was kind for you to help.","It was kind of you to help.","Character adjectives take of."],
  ["I don't know why to go.","I don't know why I should go.","why is followed by a clause, not an infinitive."]
 ],
 quiz:[
  ["I'll never forget ___ the Alps for the first time.",["to see","seeing","see"],1,"forget + -ing = a memory."],
  ["Did you remember ___ the oven off?",["turning","to turn","turn"],1,"remember + to = a task."],
  ["The walls need ___.",["painting","to paint","paint"],0,"need + -ing has a passive meaning."],
  ["She was seen ___ the building.",["leave","to leave","left"],1,"Passive of see takes to-infinitive."],
  ["He's too short ___ the shelf.",["reaching","for reach","to reach"],2,"too + adjective + to-infinitive."],
  ["___ the bad news, she burst into tears.",["Hearing","Heard","To hear"],0,"Participle for one action right before another."],
  ["He claims ___ the lottery twice.",["to win","to have won","winning"],1,"The winning happened before the claim."],
  ["If you can't sleep, try ___ some warm milk.",["to drink","drinking","drink"],1,"try + -ing = experiment."]
 ]
});

UNITS.push({
 id:3, title:"Adjectives · Adverbs · Comparisons", sub:"Describing and comparing", pages:"42–57",
 sections:[
  {h:"Adjectives", rules:[
   ["Form and position","Same form for singular and plural. Before nouns, or after be, look, seem, feel, smell, taste, sound.","These are old maps. The maps look old."],
   ["Opinion vs fact","Opinion (lovely, boring) comes before fact (size, age, colour…).","a charming little cottage"],
   ["Compound adjectives","present participle (a never-ending story), past participle (a hand-made scarf), number + noun with no plural (a ten-minute walk), well/badly + participle (well-paid).","a two-week holiday (NOT two-weeks)"],
   ["Nouns as adjectives","The first noun stays singular.","a shoe shop, shoe shops"],
   ["Material: gold vs golden","Noun of material = made of; -en adjective = looks like.","a gold ring / golden hair, a silk scarf / silky skin"],
   ["Order of adjectives","Opinion → size → age → shape → colour → origin → material → purpose → noun.","a lovely big old round red French wooden dining table"],
   ["Ordinal numbers first","first, second, last go before cardinal numbers.","the first three chapters"],
   ["Only after a verb","afraid, alike, alive, alone, ashamed, asleep, ill, glad, content.","The baby is asleep. (NOT an asleep baby)"],
   ["Only before a noun","chief, elder, eldest, former, indoor, outdoor, main, only, upper.","my elder sister, the main reason"],
   ["Don't stack too many","Use one to three adjectives at most.","a stylish black jacket"],
   ["the + adjective = group","the young, the poor, the rich, the elderly, the blind — takes a plural verb.","The elderly need good healthcare."]
  ]},
  {h:"Adverbs", rules:[
   ["What they do","Describe verbs, adjectives, other adverbs or whole sentences — how, where, when, how often, how much.","She speaks softly. It's extremely hot."],
   ["Forming -ly adverbs","Add -ly; -le → -ly (gently); consonant + y → -ily (happily); -ic → -ically (but publicly); -e keeps e (politely, but truly).","careful → carefully"],
   ["-ly adjectives","friendly, lovely, lonely, silly, lively are adjectives — use in a … way/manner.","She smiled at me in a friendly way."],
   ["Same form as adjective","hard, fast, early, late, high, low, deep, long, near, straight, daily, free.","a fast car / drive fast"],
   ["Two forms, different meanings","hard/hardly, late/lately, high/highly, near/nearly, free/freely, deep/deeply, most/mostly, short/shortly, pretty/prettily.","He works hard. He hardly works. (= almost not)"],
   ["hardly","Negative meaning; often with any, anyone, ever.","I hardly ever see her."],
   ["Order of adverbs","Manner → place → time.","She sang beautifully at the concert last night."]
  ]},
  {h:"Comparatives and superlatives", rules:[
   ["Comparative + than","Comparing two.","My bag is heavier than yours."],
   ["the + superlative + of/in","in for places and groups.","the tallest building in the city"],
   ["One syllable","-er / -est (double final consonant: big → bigger).","cheap → cheaper → cheapest"],
   ["Two syllables ending -y","-ier / -iest.","busy → busier → busiest"],
   ["clever, narrow, quiet, simple, gentle…","Either -er/-est or more/most.","quieter / more quiet"],
   ["Three or more syllables","more / most.","more expensive"],
   ["Irregular","good–better–best, bad–worse–worst, much/many–more–most, little–less–least, far–further/farther–furthest","This is the worst coffee I've had."],
   ["further vs farther / elder vs older","further also means 'more' (further information). elder only for family before a noun.","my elder brother, BUT he's older than me"]
  ]},
  {h:"Modifying comparisons", rules:[
   ["very + positive","Not with comparatives.","very cold"],
   ["much, far, a lot, even, a bit, a little, slightly + comparative","Show how big the difference is.","much better, slightly cheaper"],
   ["by far + superlative","Emphasis.","by far the best"],
   ["most + adjective = very","Formal.","That's most kind of you."],
   ["any / no + comparative","In questions and negatives.","It isn't any easier."]
  ]},
  {h:"Types of comparison", rules:[
   ["as … as / not so … as","Equality or inequality.","She's as tall as her mum. It's not as cold as yesterday."],
   ["twice / three times / half as … as","Multiples.","This flat is twice as big as ours."],
   ["the same as","Identical.","Your phone is the same as mine."],
   ["less … than / the least","Opposite of more.","This route is less busy than that one."],
   ["the + comparative, the + comparative","Two things change together.","The more you practise, the better you get."],
   ["comparative and comparative","Gradual change.","It's getting darker and darker."]
  ]},
  {h:"like vs as", rules:[
   ["like = similar to","Similarity; after feel, look, sound, smell, taste; with nouns/pronouns.","She sings like an angel. It tastes like chicken."],
   ["as = in the role of","Job or function.","He works as a nurse."],
   ["as in set phrases","as usual, as … as, known as, such as, as if, do as I say.","As usual, he was late."]
  ]}
 ],
 cards:[
  ["Order of adjectives","Opinion · Size · Age · Shape · Colour · Origin · Material · Purpose · Noun (OSASCOMP)"],
  ["a ten-minute walk","Number + noun compounds use the singular noun"],
  ["gold vs golden","gold = made of gold; golden = looks like gold"],
  ["Adjectives only after a verb","afraid, alike, alive, alone, ashamed, asleep, ill, glad"],
  ["Adjectives only before a noun","chief, elder, former, indoor, outdoor, main, only, upper"],
  ["the + adjective","A group of people + plural verb: 'The young are…'"],
  ["friendly → adverb?","No -ly form: use 'in a friendly way'"],
  ["hard vs hardly","hard = with effort; hardly = almost not"],
  ["late vs lately","late = not on time; lately = recently"],
  ["high vs highly","high = at a height; highly = very much ('highly recommended')"],
  ["near vs nearly","near = close; nearly = almost"],
  ["much / far / a lot + ___","comparative: 'much bigger'"],
  ["by far + ___","superlative: 'by far the best'"],
  ["elder vs older","elder = family, before a noun only; older = general, with than"],
  ["further (adj)","= more / additional: 'further details'"],
  ["the more…, the more…","Two things changing together"],
  ["like vs as","like = similar to; as = in the role of"],
  ["Adverb order","Manner → Place → Time"]
 ],
 mistakes:[
  ["She is elder than me.","She is older than me.","elder is not used with than."],
  ["This is the more expensive hotel in town.","This is the most expensive hotel in town.","Superlative for one of many."],
  ["It's very more interesting.","It's much more interesting.","very doesn't modify comparatives."],
  ["He drives very careful.","He drives very carefully.","Adverbs describe verbs."],
  ["a three-hours flight","a three-hour flight","Compound adjective = singular noun."],
  ["She works as a horse.","She works like a horse.","like = similarity; as = role."],
  ["The coffee is quite strong enough hot.","The coffee is hot enough.","enough follows the adjective; don't stack modifiers."]
 ],
 quiz:[
  ["She bought a ___ dress.",["silk beautiful long","beautiful long silk","long silk beautiful"],1,"Opinion → size → material."],
  ["He ___ ever goes out at weekends.",["hard","hardly","hardily"],1,"hardly = almost never."],
  ["This test was ___ easier than the last one.",["very","much","most"],1,"much modifies comparatives."],
  ["The ___ you start, the sooner you'll finish.",["early","earlier","earliest"],1,"the + comparative, the + comparative."],
  ["Her ring is made of ___.",["gold","golden","goldly"],0,"Material noun = made of."],
  ["He was ___ asleep when the phone rang.",["fast","fastly","quick"],0,"'fast asleep' — fast keeps the same form."],
  ["She has worked ___ a teacher for years.",["like","as","such"],1,"as = in the role of."]
 ]
});

UNITS.push({
 id:4, title:"Nouns · Articles · Word Formation", sub:"Countables, a/an/the, prefixes & suffixes", pages:"58–69",
 sections:[
  {h:"Nouns", rules:[
   ["Kinds","abstract (love), proper (Paris), concrete (table), collective (team).","Freedom matters."],
   ["Same word for men and women","Most job nouns: doctor, teacher, pilot — but actor/actress, waiter/waitress, prince/princess.","My aunt is a surgeon."],
   ["Irregular plurals","man–men, woman–women, child–children, foot–feet, tooth–teeth, mouse–mice, goose–geese, ox–oxen, person–people.","Two mice ran past."],
   ["Same in singular and plural","sheep, deer, fish, aircraft, spacecraft, hovercraft, crossroads, means, series, species.","One species / two species"]
  ]},
  {h:"Countable and uncountable", rules:[
   ["Countable","Singular or plural; a/an/the/my in the singular; some/any/many/few in the plural.","an apple, some apples, many apples"],
   ["Uncountable","No plural; singular verb; no a/an; some/any/much/little.","Information is power."],
   ["Common uncountables","Food (bread, rice, meat), liquids (water, oil), materials (glass, wood), abstract (advice, knowledge, help), and: luggage, baggage, furniture, news, research, hair, weather, money, accommodation, traffic, equipment.","Can you give me some advice?"],
   ["Making them countable","a piece of advice, a loaf of bread, a bar of soap, a bottle of water, a slice of cake, a jar of jam, a carton of milk, a tube of toothpaste.","two pieces of furniture"],
   ["Change of meaning","glass/a glass, paper/a paper, hair/a hair, iron/an iron, wood/a wood, room/a room, time/a time, experience/an experience.","The vase is glass. I'd like a glass of juice."],
   ["Quantifiers","Countable: a couple of, several, (a) few, many, a number of, both. Uncountable: much, (a) little, a great deal of, a large amount of. Both: some, any, a lot of, lots of, plenty of, no.","plenty of time / plenty of chairs"]
  ]},
  {h:"Compound nouns", rules:[
   ["noun + noun","Plural on the second noun.","bus stop → bus stops"],
   ["-ing / adjective + noun","Plural on the noun.","washing machine → washing machines"],
   ["noun + preposition + noun","Plural on the first noun.","mother-in-law → mothers-in-law"]
  ]},
  {h:"Singular or plural verb?", rules:[
   ["Singular verb","School subjects (physics, economics), sports (athletics), games (darts), illnesses (measles), news; amounts of money/time/distance.","The news is good. Ten miles is a long way."],
   ["Group nouns","family, team, jury, staff, class — singular as a unit, plural for the members.","The team is strong. The team are arguing among themselves."],
   ["Plural verb","clothes, people, police, stairs, goods, cattle, premises, surroundings, earnings.","The police are on their way."],
   ["Pairs","trousers, jeans, glasses, scissors, pyjamas — plural verb; use 'a pair of' to count.","Where are my glasses? I need a new pair of jeans."]
  ]},
  {h:"a / an / one", rules:[
   ["a/an","Singular countable, any one; with be and have; jobs; Mr/Mrs for someone unknown; rates (£3 a kilo, twice a day); exclamations (What a day!); fractions and numbers (a hundred).","She's an engineer. A Mr Price phoned."],
   ["No a/an","Uncountables and plurals (use some); an adjective with no noun.","We need some eggs. This ring is expensive."],
   ["one","To stress the number, contrast with others, or with day/week/year for a story or future.","One day you'll thank me."],
   ["one / ones","Avoid repeating a noun: a red one, this one, which ones?","I don't like this mug; I'll take that one."]
  ]},
  {h:"the vs no article", rules:[
   ["the — specific or already known","When you can answer 'which one?'.","I bought a lamp and a rug. The rug is grey."],
   ["the — unique things","the sun, the internet, the Earth","The moon looks huge tonight."],
   ["the — places with 'the'","cinemas, theatres, hotels, museums, newspapers, ships, organisations; rivers, seas, oceans, canals, deserts, mountain ranges, island groups; countries with Republic/Kingdom/States; names with of; the equator, the north of …","the Thames, the Alps, the UK, the Tower of London"],
   ["the — instruments, families, nationalities","play the violin; the Smiths; the French, the Japanese.","She plays the cello."],
   ["the — titles","the Queen, the President (but Queen Elizabeth).","The Prime Minister arrived."],
   ["No article — general meaning","Plural/uncountable nouns in general.","Cats are independent. Honey is sweet."],
   ["No article — names","People, cities, streets, squares, parks, single mountains, lakes, continents, most countries, stations, airports named after people/places.","Lake Como, Hyde Park, Heathrow Airport"],
   ["No article — sports, meals, languages, days","play tennis, have lunch, speak Spanish, on Monday","We have dinner at 8."],
   ["bed, school, church, hospital, prison, university","No the when used for their main purpose; the when visiting.","He's in hospital (a patient). His wife went to the hospital to visit him."],
   ["Other notes","the beach, the station, the cinema, the countryside, the weather; usually no the with television (but 'turn off the TV'); the optional with seasons.","Let's go to the beach."],
   ["Talking about a whole species","a/the + singular, or plural with no article.","The whale is a mammal. Whales are mammals."]
  ]},
  {h:"Word formation", rules:[
   ["Prefixes of meaning","anti- (against), bi- (two), co- (with), ex- (former), inter- (between), mis- (wrongly), mono- (one), multi- (many), non- (not), out- (better), over- (too much), post- (after), pre- (before), pro- (for), re- (again), semi- (half), sub- (under), super- (more), trans- (across), under- (not enough).","rewrite, overcook, ex-boss"],
   ["Negative prefixes","un- (unhappy), in- (incorrect), im- before p/m/b (impossible), il- before l (illegal), ir- before r (irregular), dis- (dislike), de- (defrost).","irresponsible, illogical"],
   ["People suffixes","-er/-or (teacher, actor), -ant/-ent (assistant, student), -ist (artist), -ian (librarian), -ee (employee), -ess (actress).","interviewer / interviewee"],
   ["Noun suffixes","-age, -al, -ance/-ence, -ation, -ion, -ment, -ness, -ship, -ity, -hood, -dom.","enjoy → enjoyment, kind → kindness, free → freedom"],
   ["Adjective suffixes","-able/-ible, -al, -ful, -less, -ive, -ous, -y, -ic, -ish.","care → careful / careless, fame → famous"],
   ["Verb suffixes","-ise/-ize, -en, -ify.","short → shorten, simple → simplify"]
  ]}
 ],
 cards:[
  ["Uncountable traps","advice, information, luggage, furniture, news, research, hair, weather, accommodation, equipment"],
  ["a ___ of bread / soap / advice","loaf · bar · piece"],
  ["a glass vs glass","a glass = a drinking glass; glass = material"],
  ["Plural of mother-in-law","mothers-in-law"],
  ["Physics / news / measles + verb?","Singular verb"],
  ["police / people / clothes + verb?","Plural verb"],
  ["Team is / team are?","is = as a unit; are = individual members"],
  ["£5 ___ kilo","a — rates use a/an"],
  ["Rivers, seas, mountain ranges","Take the: the Danube, the Pacific, the Andes"],
  ["Lakes, single mountains, continents","No the: Lake Baikal, Everest, Asia"],
  ["go to school vs go to the school","No the = to study; the = visit the building"],
  ["the + nationality ending -sh/-ch/-ese","the Spanish, the French, the Chinese"],
  ["Negative prefix before l / r / p,m,b","il- · ir- · im-"],
  ["-er vs -ee","-er = does the action; -ee = receives it (employer/employee)"],
  ["Same singular & plural (5)","sheep, deer, fish, aircraft, species"],
  ["Hotels/shops named after founders ending in -s","No the: Harrods, Lloyds Bank"]
 ],
 mistakes:[
  ["She gave me an advice.","She gave me some advice / a piece of advice.","advice is uncountable."],
  ["The news are bad.","The news is bad.","news takes a singular verb."],
  ["The police is coming.","The police are coming.","police takes a plural verb."],
  ["I love the nature.","I love nature.","General meaning → no article."],
  ["He plays the football.","He plays football.","No article with sports."],
  ["She's in the bed with flu.","She's in bed with flu.","bed for its purpose → no the."],
  ["We climbed the Mount Everest.","We climbed Mount Everest.","Single mountains take no the."],
  ["I bought new furnitures.","I bought new furniture.","furniture has no plural."]
 ],
 quiz:[
  ["Can you give me some ___ about the hotel?",["informations","information","an information"],1,"Uncountable."],
  ["Mathematics ___ my favourite subject.",["is","are","were"],0,"School subjects take singular verbs."],
  ["She plays ___ piano beautifully.",["a","the","—"],1,"Musical instruments take the."],
  ["We sailed across ___ Atlantic.",["the","a","—"],0,"Oceans take the."],
  ["They live near ___ Lake Geneva.",["the","a","—"],2,"Lakes take no article."],
  ["His behaviour was completely ___.",["unresponsible","irresponsible","inresponsible"],1,"ir- before r."],
  ["My ___ are coming to dinner.",["sister-in-laws","sisters-in-law","sisters-in-laws"],1,"Plural on the first noun."]
 ]
});
