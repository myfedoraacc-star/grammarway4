// Question bank: original hard tests. Each test has 3 parts.
// Items reuse the practice formats, plus a topic key ("unit-section") at the end:
// c  [type, text, "opt|opt|opt|opt", correctIndex, why, topic]
// f  [type, sentence, wrong words, correction, why, topic]
// t  [type, first sentence, KEY, second sentence with ___, "answer|alt", why, topic]
// w  [type, text with ___, BASE, "answer|alt", why, topic]
window.TESTS = window.TESTS || [];
TESTS.push(
{id:1,title:"Tenses",units:[1],parts:[
 [
  ["c","By the time the rescue team arrived, the climbers ___ in the snow for over twelve hours.","had been trapped|were trapped|have been trapped|had trapped",0,"Duration before a past moment, passive → had been trapped.","1-6"],
  ["c","I ___ to ring you all week, but something always comes up.","'ve been meaning|'d meant|mean|was meaning",0,"An unfinished period (all week, still now) → present perfect continuous.","1-3"],
  ["c","Don't call at eight — we ___ dinner then. Call at ten, by which time we ___.","'ll be having / 'll have finished|'ll have / 'll finish|'re having / finish|'ll have had / 'll be finishing",0,"In progress at 8 → future continuous; complete by 10 → future perfect.","1-9"],
  ["c","This is the first time I ___ a speech in front of so many people.","'ve given|gave|give|'m giving",0,"This is the first time … → present perfect.","1-2"],
  ["c","She ___ the piano beautifully, but this evening she ___ terribly — she must be nervous.","plays / is playing|is playing / plays|played / was playing|has played / plays",0,"General ability → simple; what's happening this evening → continuous.","1-1"],
  ["c","When I got to the station, I realised I ___ my ticket on the kitchen table.","'d left|left|was leaving|have left",0,"Earlier than another past action → past perfect.","1-6"],
  ["c","Our flight ___ at 06:40, so we need to leave home by four.","leaves|will leave|is leaving|has left",0,"Timetables use the present simple.","1-0"],
  ["c","I'll lend you the book as soon as I ___ it.","'ve finished|'ll finish|'ll have finished|finished",0,"Time clause about the future → present perfect, never will.","1-10"]
 ],[
  ["f","I have been knowing Sara since we were at primary school together.","been knowing","known","know is a state verb: I have known."],
  ["f","When I was a child, we would live in a small house near the river.","would","used to","would isn't used for past states."],
  ["f","The phone rang while I had a shower, so I missed the call.","had","was having","The longer, interrupted action → past continuous."],
  ["f","By the end of next year, they will be finishing the new metro line.","will be finishing","will have finished","Complete before a future time → future perfect."],
  ["f","Prices are rising steadily since the beginning of the year.","are rising","have been rising","since + an action continuing to now → present perfect continuous."],
  ["f","She is used to work long hours, so the new job doesn't scare her.","work","working","be used to + -ing."],
  ["f","He hardly never misses a training session, even in winter.","hardly never","hardly ever|almost never","hardly is already negative: hardly ever."],
  ["f","Before she will leave for Canada, she'll have to sell her flat.","will leave","leaves","No will after before in a future time clause."]
 ].map((x,i)=>[...x,["1-5","1-8","1-6","1-9","1-3","1-8","1-4","1-10"][i]]),[
  ["t","I haven't been to the theatre for ages.","LAST","The ___ to the theatre was ages ago.","last time I went|last time I was","the last time + past simple.","1-7"],
  ["t","It's three years since I last saw my cousin.","SEEN","I ___ three years.","haven't seen my cousin for|have not seen my cousin for","Present perfect + for.","1-2"],
  ["t","She started working here in 2015 and she's still here.","BEEN","She ___ 2015.","has been working here since|has been working since|'s been working here since","Duration up to now → present perfect continuous + since.","1-3"],
  ["t","Driving on the left still feels strange to me.","USED","I'm still not ___ on the left.","used to driving","be used to + -ing.","1-8"],
  ["t","The meeting will start before I arrive.","STARTED","By the time I arrive, the meeting ___ .","will have started","Complete before a future moment → future perfect.","1-9"],
  ["t","We were just about to leave when the phone rang.","POINT","We were on ___ when the phone rang.","the point of leaving","be on the point of + -ing.","1-11"],
  ["t","I've never eaten such delicious plov.","EVER","This is the most delicious plov I ___ .","have ever eaten|'ve ever eaten","Superlative + present perfect + ever.","1-2"],
  ["t","He started the essay at nine and was still writing it at midnight.","BEEN","By midnight, he ___ the essay for three hours.","had been writing","Duration up to a past moment → past perfect continuous.","1-6"]
 ]
]},
{id:2,title:"Infinitives, -ing forms and participles",units:[2],parts:[
 [
  ["c","We regret ___ you that your application has been unsuccessful.","to inform|informing|to have informed|inform",0,"regret to = formal bad news now.","2-6"],
  ["c","The suspect denied ___ anywhere near the scene of the crime.","having been|to have been|to be|have been",0,"deny + -ing (perfect for an earlier time).","2-1"],
  ["c","She was made ___ the whole essay again.","to rewrite|rewrite|rewriting|rewritten",0,"Passive of make → be made to.","2-4"],
  ["c","It's no good ___ to persuade him — he never changes his mind.","trying|to try|try|tried",0,"It's no good + -ing.","2-3"],
  ["c","The bridge is said ___ in just eighteen months.","to have been built|to be built|to build|having been built",0,"Past and passive → to have been + p.p.","2-0"],
  ["c","I'll never forget ___ the summit just as the sun came up.","reaching|to reach|reach|to have reached",0,"forget + -ing = a memory.","2-6"],
  ["c","The windows badly need ___, but nobody has the time.","cleaning|to clean|clean|be cleaned",0,"need + -ing has a passive meaning.","2-7"],
  ["c","___ the instructions twice, she began to assemble the shelves.","Having read|Reading having|Read|To have read",0,"Finished before the next action → Having + p.p.","2-9"]
 ],[
  ["f","He suggested us to take the earlier train.","us to take","that we take|taking","suggest + -ing or a that-clause."],
  ["f","I'm really looking forward to meet your parents.","meet","meeting","to is a preposition here → -ing."],
  ["f","She lets her children to stay up late on Fridays.","to stay","stay","let + object + bare infinitive."],
  ["f","The documentary was so bored that half the audience left.","bored","boring","The thing causing the feeling → -ing."],
  ["f","It was very generous for you to pay for everyone's dinner.","for","of","Character adjectives: generous of you."],
  ["f","They don't permit to smoke anywhere on the campus.","to smoke","smoking","permit with no object → -ing."],
  ["f","The water was enough warm for the children to swim in.","enough warm","warm enough","enough goes after the adjective."],
  ["f","Do you remember to lock the door when we left this morning?","to lock","locking","Recalling a past action → remember + -ing."]
 ].map((x,i)=>[...x,["2-3","2-3","2-4","2-9","2-2","2-7","2-8","2-6"][i]]),[
  ["t","It's a pity I didn't learn to swim as a child.","REGRET","I ___ to swim as a child.","regret not learning|regret not having learnt|regret not having learned","regret + (not) -ing about the past.","2-6"],
  ["t","People think the painting was stolen in the 1970s.","THOUGHT","The painting ___ in the 1970s.","is thought to have been stolen","Personal passive with a perfect passive infinitive.","2-0"],
  ["t","He was too young to see the film on his own.","ENOUGH","He wasn't ___ the film on his own.","old enough to see","not + adjective + enough + to.","2-8"],
  ["t","My parents didn't let me go to the concert.","ALLOWED","I ___ to the concert.","wasn't allowed to go|was not allowed to go","let → be allowed to.","2-4"],
  ["t","Everyone must arrive on time — that's essential.","FOR","It's essential ___ on time.","for everyone to arrive","Different subject → for + person + to-infinitive.","2-5"],
  ["t","After she had finished her degree, she moved abroad.","HAVING","___ her degree, she moved abroad.","Having finished","Perfect participle clause.","2-9"],
  ["t","There's no point in arguing with him.","WORTH","It ___ with him.","isn't worth arguing|is not worth arguing|'s not worth arguing","It's not worth + -ing.","2-3"],
  ["t","Somebody should repair this chair.","NEEDS","This chair ___ .","needs repairing|needs to be repaired","need + -ing (passive meaning).","2-7"]
 ]
]},
{id:3,title:"Adjectives, adverbs and comparisons",units:[3],parts:[
 [
  ["c","She bought a ___ rug at the bazaar.","beautiful old Persian woollen|Persian beautiful old woollen|old beautiful woollen Persian|woollen Persian old beautiful",0,"Opinion → age → origin → material.","3-0"],
  ["c","The ___ you leave, the ___ the traffic will be.","earlier / lighter|early / light|earliest / lightest|more early / more light",0,"the + comparative, the + comparative.","3-4"],
  ["c","This year's results are ___ better than last year's.","considerably|very|too|most",0,"Use considerably/much/far with comparatives, not very.","3-3"],
  ["c","He's been working very ___ lately and ___ ever goes out.","hard / hardly|hardly / hard|hard / hard|hardly / hardly",0,"hard = with effort; hardly = almost not.","3-1"],
  ["c","Of the two candidates, Rustam is ___.","the more experienced|the most experienced|more experienced than|most experienced",0,"Comparing two in formal English → the + comparative.","3-2"],
  ["c","The new stadium holds ___ the old one.","three times as many people as|three times more as people|as many three times people as|three times as much people than",0,"multiple + as many/much + noun + as.","3-4"],
  ["c","Please speak ___ — the baby's just fallen asleep.","more quietly|quietlier|more quiet|quietly more",0,"Comparative of an -ly adverb → more + adverb.","3-2"],
  ["c","___ his brother, Timur is very shy.","Like|As|Alike|Such as",0,"Like = similar to. As would mean 'in the role of'.","3-5"]
 ],[
  ["f","My grandmother is the elder member of our family.","elder","eldest|oldest","Superlative needed: the eldest/oldest."],
  ["f","She was an afraid child who never went out after dark.","afraid","frightened|scared","afraid can't come before a noun."],
  ["f","That was by far the more exciting match of the tournament.","more","most","by far + superlative."],
  ["f","The flight was much more cheaper than we had expected.","more cheaper","cheaper","Don't use more with -er."],
  ["f","We went on a two-weeks holiday to Turkey last summer.","two-weeks","two-week","Compound adjective: singular noun."],
  ["f","He smiled friendly at the new students.","friendly","in a friendly way","friendly is an adjective, not an adverb."],
  ["f","Your essay is quite similar than mine.","than","to","similar to."],
  ["f","She sings as good as a professional.","good","well","The verb needs an adverb: well."]
 ].map((x,i)=>[...x,["3-2","3-0","3-3","3-3","3-0","3-1","3-4","3-1"][i]]),[
  ["t","I've never seen such a boring film.","MOST","It's the ___ seen.","most boring film I've ever|most boring film I have ever","Superlative + present perfect.","3-2"],
  ["t","Ali is much shorter than his brother.","NOWHERE","Ali is ___ his brother.","nowhere near as tall as","nowhere near as … as = much less.","3-4"],
  ["t","As you get older, you become wiser.","THE","___ you get, the wiser you become.","The older","the + comparative, the + comparative.","3-4"],
  ["t","Prices are going up all the time.","AND","Prices are getting ___ .","higher and higher","comparative and comparative = gradual change.","3-4"],
  ["t","This hotel is far better than the one we stayed in last year.","NOT","The hotel we stayed in last year was ___ this one.","not nearly as good as|not as good as|not anywhere near as good as","not (nearly) as … as.","3-4"],
  ["t","Her new job pays double what her old one did.","AS","Her new job pays ___ her old one.","twice as much as","twice as much as.","3-4"],
  ["t","Nobody in the team runs faster than Lola.","FASTEST","Lola is ___ the team.","the fastest runner in|the fastest in","Superlative + in.","3-2"],
  ["t","He drives more carefully than his sister.","CARELESS","His sister is ___ than him.","a more careless driver","Change adverb + verb into adjective + noun.","3-1"]
 ]
]},
{id:4,title:"Nouns, articles and word formation",units:[4],parts:[
 [
  ["c","Could you give me ___ on how to write a CV?","some advice|an advice|some advices|a few advice",0,"advice is uncountable.","4-1"],
  ["c","___ Andes stretch along ___ west coast of South America.","The / the|— / the|The / —|— / —",0,"Mountain ranges and compass regions take the.","4-5"],
  ["c","The news about the factory closures ___ shocked the whole town.","has|have|are|were",0,"news takes a singular verb.","4-3"],
  ["c","He was taken to ___ hospital after the crash, and his wife went to ___ hospital to see him.","— / the|the / —|the / the|a / a",0,"As a patient: no article; visiting the building: the.","4-5"],
  ["c","I need ___ scissors to cut this ribbon.","a pair of|a piece of|a couple|one",0,"Pair nouns are counted with a pair of.","4-3"],
  ["c","Several ___ stopped to help the injured cyclist.","passers-by|passer-bys|passers-bys|passer-by's",0,"Plural goes on the main noun.","4-2"],
  ["c","Most of the ___ was destroyed in the fire.","equipment|equipments|equipment's|equipments'",0,"equipment is uncountable.","4-1"],
  ["c","She plays ___ cello in ___ orchestra in Tashkent.","the / an|— / an|the / the|a / an",0,"Instruments take the; a non-specific orchestra takes an.","4-5"]
 ],[
  ["f","We had a terrible weather during our holiday.","a","—","weather is uncountable: no a."],
  ["f","The police has arrested two men in connection with the robbery.","has","have","police takes a plural verb."],
  ["f","She is studying the economics at university.","the","—","School subjects take no article."],
  ["f","His behaviour at the meeting was completely unresponsible.","unresponsible","irresponsible","ir- before r."],
  ["f","Two sheeps escaped from the farm last night.","sheeps","sheep","sheep is the same in the plural."],
  ["f","I'm just going to the cash machine to get some moneys.","moneys","money","money is uncountable."],
  ["f","Physics are my favourite subject this year.","are","is","School subjects take a singular verb."],
  ["f","The interview was conducted by a very experienced interviewee.","interviewee","interviewer","-er = the one who asks; -ee = the one asked."]
 ].map((x,i)=>[...x,["4-1","4-3","4-5","4-6","4-0","4-1","4-3","4-6"][i]]),[
  ["w","The ___ of the new law caused protests across the country.","INTRODUCE","introduction","Noun from a verb: -tion.","4-6"],
  ["w","Her ___ to help others is truly admirable.","WILLING","willingness","Noun from an adjective: -ness.","4-6"],
  ["w","The instructions were completely ___ and very confusing.","LOGIC","illogical","il- + logic + -al.","4-6"],
  ["w","The ___ between the two families lasted for generations.","FRIEND","friendship","-ship for a relationship.","4-6"],
  ["w","The film was criticised for its ___ of violence.","PORTRAY","portrayal","Noun from a verb: -al.","4-6"],
  ["t","There is a lot of furniture in the room.","PIECES","There are ___ in the room.","a lot of pieces of furniture|lots of pieces of furniture|many pieces of furniture","Make uncountable nouns countable with pieces of.","4-1"],
  ["w","Many towns in the region suffer from high ___.","EMPLOY","unemployment","un- + employ + -ment.","4-6"],
  ["w","She was praised for the ___ of her research.","ORIGINAL","originality","Noun from an adjective: -ity.","4-6"]
 ]
]},
{id:5,title:"Modal verbs",units:[5],parts:[
 [
  ["c","You ___ bought me a present — but thank you, it's lovely!","needn't have|didn't need to|mustn't have|couldn't have",0,"Not necessary, but done → needn't have + p.p.","5-2"],
  ["c","He ___ seen me; he walked right past without saying hello.","can't have|mustn't have|needn't have|shouldn't have",0,"Sure it didn't happen → can't have.","5-3"],
  ["c","The fire spread quickly, but all the guests ___ escape.","were able to|could|can|might",0,"A single achievement → was/were able to.","5-1"],
  ["c","Passengers ___ use mobile phones during take-off.","are not allowed to|don't have to|needn't|haven't to",0,"A rule that forbids → not allowed to.","5-4"],
  ["c","I'm not sure where Kamila is. She ___ be in the library, or she ___ gone home.","could / might have|must / can't have|can / must have|should / mustn't have",0,"Possibility now → could; possibility in the past → might have.","5-3"],
  ["c","You ___ to have told her the truth — she would have understood.","ought|should|must|had",0,"ought to have + p.p. = criticism of the past.","5-5"],
  ["c","We ___ wear a uniform at my old school, but now we can wear what we like.","had to|must|should|ought",0,"Past obligation → had to.","5-2"],
  ["c","The parcel was posted on Monday, so it ___ arrive by Thursday at the latest.","should|must|can|would",0,"should = what we expect will probably happen.","5-3"]
 ],[
  ["f","You mustn't come to the meeting if you're busy — it's optional.","mustn't","don't have to","Optional → don't have to; mustn't means forbidden."],
  ["f","She can't have forgot about the party — I reminded her this morning.","forgot","forgotten","Modal + have + past participle."],
  ["f","After three hours, he could finally repair the engine.","could","was able to|managed to","A single achievement → was able to."],
  ["f","\"May I use your phone?\" \"Of course you might.\"","might","can|may","Give permission with can or may."],
  ["f","You had better to call your parents before they start to worry.","to call","call","had better + bare infinitive."],
  ["f","We didn't need to hurry, but we did, so we arrived far too early.","didn't need to hurry","needn't have hurried","We hurried unnecessarily → needn't have hurried."],
  ["f","Who may be ringing the doorbell at this time of night?","may","could|might","may isn't used in questions about possibility."],
  ["f","Students are supposed handing in their essays by Friday.","handing","to hand","be supposed + to-infinitive."]
 ].map((x,i)=>[...x,["5-2","5-3","5-1","5-4","5-5","5-2","5-3","5-6"][i]]),[
  ["t","I'm sure he didn't take your umbrella.","CAN'T","He ___ your umbrella.","can't have taken|cannot have taken","Sure it didn't happen → can't have + p.p.","5-3"],
  ["t","It wasn't necessary for you to cook, but thanks.","NEEDN'T","You ___ , but thanks.","needn't have cooked|need not have cooked","Done but unnecessary.","5-2"],
  ["t","It was wrong of you to shout at him.","SHOULDN'T","You ___ at him.","shouldn't have shouted|should not have shouted","Criticism of the past.","5-5"],
  ["t","Perhaps she missed the bus.","MIGHT","She ___ the bus.","might have missed","Possibility in the past.","5-3"],
  ["t","It's against the rules to park here.","ALLOWED","You ___ here.","aren't allowed to park|are not allowed to park|'re not allowed to park","Rules → be allowed to.","5-4"],
  ["t","Everyone expects the results to be published soon.","SUPPOSED","The results ___ published soon.","are supposed to be","be supposed to = expected.","5-6"],
  ["t","I strongly advise you to see a lawyer.","BETTER","You ___ a lawyer.","had better see|'d better see","had better + bare infinitive.","5-5"],
  ["t","Despite the noise, I managed to get some sleep.","ABLE","Despite the noise, I ___ some sleep.","was able to get","managed to = was able to.","5-1"]
 ]
]}
);
