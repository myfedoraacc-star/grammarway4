// Reference lists: irregular verbs, phrasal verbs, prepositions, confused words, tense table, spelling
window.IRREG = `be was/were been|bear bore born|beat beat beaten|become became become|begin began begun|bite bit bitten|blow blew blown|break broke broken|bring brought brought|build built built|burn burnt/burned burnt/burned|burst burst burst|buy bought bought|catch caught caught|choose chose chosen|come came come|cost cost cost|cut cut cut|deal dealt dealt|dig dug dug|do did done|draw drew drawn|dream dreamt/dreamed dreamt/dreamed|drink drank drunk|drive drove driven|eat ate eaten|fall fell fallen|feed fed fed|feel felt felt|fight fought fought|find found found|fly flew flown|forbid forbade forbidden|forget forgot forgotten|forgive forgave forgiven|freeze froze frozen|get got got|give gave given|go went gone|grow grew grown|hang hung hung|have had had|hear heard heard|hide hid hidden|hit hit hit|hold held held|hurt hurt hurt|keep kept kept|know knew known|lay laid laid|lead led led|learn learnt/learned learnt/learned|leave left left|lend lent lent|let let let|lie lay lain|light lit lit|lose lost lost|make made made|mean meant meant|meet met met|pay paid paid|put put put|read read read|ride rode ridden|ring rang rung|rise rose risen|run ran run|say said said|see saw seen|seek sought sought|sell sold sold|send sent sent|set set set|sew sewed sewn|shake shook shaken|shine shone shone|shoot shot shot|show showed shown|shut shut shut|sing sang sung|sink sank sunk|sit sat sat|sleep slept slept|smell smelt/smelled smelt/smelled|speak spoke spoken|spell spelt/spelled spelt/spelled|spend spent spent|spill spilt/spilled spilt/spilled|split split split|spoil spoilt/spoiled spoilt/spoiled|spread spread spread|stand stood stood|steal stole stolen|stick stuck stuck|sting stung stung|strike struck struck|swear swore sworn|sweep swept swept|swim swam swum|take took taken|teach taught taught|tear tore torn|tell told told|think thought thought|throw threw thrown|understand understood understood|wake woke woken|wear wore worn|win won won|write wrote written`.split('|').map(s=>s.split(' '));

// [verb, meaning, unit where it appears]
window.PHRASAL = [
 ["be after","want to get; chase",1],["be against","oppose",1],["be in for","be about to experience (usually something bad)",1],["be off","no longer like; be away from work/school",1],["be on","be showing (TV, cinema)",1],["be out of","have none left",1],["be over","be finished",1],["be up","be awake; be wrong ('What's up?')",1],
 ["break down","stop working; lose control emotionally; fail",1],["break into","enter by force; interrupt",1],["break out","start suddenly (war, fire); escape",1],["break up","end a relationship; stop for the holidays",1],
 ["bring about","cause to happen",2],["bring forward","propose; move to an earlier date",2],["bring on","cause (something unpleasant)",2],["bring out","publish; launch",2],["bring round","wake someone who fainted; persuade",2],["bring up","raise a child; mention a topic",2],
 ["call back","return a phone call",3],["call for","require; demand; collect someone",3],["call off","cancel",3],["call out","shout",3],["carry off","succeed at something difficult",3],["carry on","continue",3],["carry out","do; perform (a task, an experiment)",3],
 ["come across","find or meet by chance",3],["come along","hurry; make progress",3],["come by","obtain",3],["come down with","become ill with",3],["come into","inherit",3],["come off","succeed; become detached",3],["come out","be published; appear; go on strike",3],["come round","visit; regain consciousness",3],["come up","be mentioned; arise",3],["come up against","face (a problem)",3],["come up with","think of (an idea, a solution)",3],
 ["cut down (on)","reduce; fell a tree",4],["cut in","interrupt",4],["cut off","disconnect; isolate",4],["cut out","remove; omit",4],
 ["do up","fasten; renovate",4],["do with","need; want",4],["do without","manage without",4],["draw in","(days) get shorter; (train) arrive",4],["draw up","prepare (a document); (vehicle) stop",4],
 ["fall apart","break into pieces",5],["fall back on","use when other things fail",5],["fall behind","fail to keep up",5],["fall for","be tricked by; fall in love with",5],["fall out (with)","argue",5],["fall through","fail to happen",5],
 ["get across","communicate (an idea)",5],["get along/on with","have a good relationship",5],["get at","suggest; criticise",5],["get away with","not be punished for",5],["get by","manage to survive",5],["get down to","start working seriously on",5],["get over","recover from",5],["get round to","finally find time for",5],["get through","contact by phone; survive",5],
 ["give away","reveal; give for free",6],["give in","surrender; hand in",6],["give off","emit (smell, heat)",6],["give out","distribute; run out",6],["give up","stop doing; abandon",6],
 ["go ahead","proceed",6],["go back on","break (a promise)",6],["go by","(time) pass",6],["go down","decrease; (sun) set",6],["go in for","enter (a competition); enjoy as a hobby",6],["go into","investigate; enter a profession",6],["go off","explode; ring; (food) go bad",6],["go on","happen; continue",6],["go out","(light, fire) stop burning",6],["go over","examine; check",6],["go through","experience (something hard); examine",6],
 ["hold back","control (tears); stop someone progressing",7],["hold on","wait (on the phone)",7],["hold out","last; resist",7],["hold up","delay; rob with a weapon",7],
 ["keep off","stay away from",7],["keep on","continue",7],["keep out of","avoid (trouble)",7],["keep up with","stay at the same level as",7],
 ["let down","disappoint; lengthen (clothes)",8],["let off","not punish; explode (fireworks)",8],["let out","make wider; release",8],
 ["look after","take care of",8],["look down on","think you're better than",8],["look forward to","anticipate with pleasure",8],["look into","investigate",8],["look out (for)","be careful; watch for",8],["look through","read quickly",8],["look up","search for (in a dictionary)",8],["look up to","admire; respect",8],
 ["make for","move towards",9],["make off","run away",9],["make out","see/understand with difficulty",9],["make up","invent; become friends again; form",9],["make up for","compensate for",9],
 ["pass away","die",9],["pass off as","pretend to be",9],["pass out","faint",9],["pay back","return money; take revenge",9],["pull down","demolish",9],["pull through","recover from serious illness",9],["pull up","(vehicle) stop",9],
 ["put aside","save (money)",10],["put down","write; criticise",10],["put down to","attribute to",10],["put off","postpone; discourage",10],["put on","wear; gain (weight)",10],["put out","extinguish",10],["put through","connect by phone",10],["put up","give someone a place to stay; raise",10],["put up with","tolerate",10],
 ["run across","meet by chance",10],["run away","escape",10],["run down","criticise; knock down",10],["run into","meet by chance; crash into",10],["run out of","have none left",10],["run over","hit with a vehicle",10],
 ["see off","say goodbye at a station/airport",11],["see through","not be deceived by",11],["set off/out","start a journey",11],["set up","establish (a business)",11],["stand by","support; be ready",11],["stand for","represent; tolerate",11],["stand out","be noticeable",11],
 ["take after","resemble (a parent)",11],["take in","deceive; understand; make clothes smaller",11],["take off","remove; (plane) leave the ground; become successful",11],["take on","employ; accept (work)",11],["take over","gain control of",11],["take up","start a hobby; occupy (space/time)",11],
 ["turn away","refuse entry",12],["turn down","refuse; reduce (volume)",12],["turn into","become",12],["turn off/on","switch off/on",12],["turn out","prove to be; attend",12],["turn up","arrive; increase (volume)",12],["wear out","use until useless; exhaust",12],["work out","calculate; exercise; solve",12]
];

window.PREPS = {
 "Verbs":["accuse sb of","agree with sb / to sth","apologise for","approve of","believe in","belong to","blame sb for","complain about","concentrate on","consist of","depend on","insist on","object to","prevent sb from","rely on","succeed in","suffer from","worry about"],
 "Adjectives":["afraid of","angry with sb / about sth","aware of","bad at","capable of","different from","famous for","fond of","good at","interested in","jealous of","keen on","proud of","responsible for","similar to","tired of","used to"],
 "Nouns":["advantage of / over","advice on","attitude to","cause of","demand for","difference between","increase in","reason for","solution to","threat to"],
 "at …":["at the age of","at first","at last","at the end (of)","at once","at risk","at a time","at the weekend"],
 "by …":["by accident","by bus/car/train","by chance","by cheque","by heart","by mistake","by the way","by far"],
 "in …":["in advance","in cash","in charge (of)","in common","in danger","in debt","in detail","in the end","in time","in general","in love"],
 "on …":["on average","on behalf of","on business","on foot","on holiday","on purpose","on time","on the contrary","on a diet"],
 "out of …":["out of breath","out of date","out of order","out of reach","out of work","out of control"],
 "under …":["under pressure","under control","under construction","under no circumstances"]
};

window.TENSES = [
 ["Present simple","I work / he works","Do you work?","I don't work"],
 ["Present continuous","I am working","Are you working?","I'm not working"],
 ["Present perfect","I have worked","Have you worked?","I haven't worked"],
 ["Present perfect continuous","I have been working","Have you been working?","I haven't been working"],
 ["Past simple","I worked","Did you work?","I didn't work"],
 ["Past continuous","I was working","Were you working?","I wasn't working"],
 ["Past perfect","I had worked","Had you worked?","I hadn't worked"],
 ["Past perfect continuous","I had been working","Had you been working?","I hadn't been working"],
 ["Future simple","I will work","Will you work?","I won't work"],
 ["be going to","I am going to work","Are you going to work?","I'm not going to work"],
 ["Future continuous","I will be working","Will you be working?","I won't be working"],
 ["Future perfect","I will have worked","Will you have worked?","I won't have worked"],
 ["Future perfect continuous","I will have been working","Will you have been working?","I won't have been working"]
];

window.SPELLING = [
 ["3rd person -s","Most verbs + s. -ss, -sh, -ch, -x, -o → -es (watches, goes). Consonant + y → -ies (studies); vowel + y → -s (plays)."],
 ["-ing","Drop final -e (make → making, but see → seeing). -ie → -ying (lie → lying). Double the last consonant after one stressed short vowel (run → running, begin → beginning). In British English, -l doubles after a vowel (travel → travelling)."],
 ["-ed","-e → add -d (live → lived). Consonant + y → -ied (cry → cried); vowel + y → -ed (stay → stayed). Double the consonant as with -ing (stop → stopped)."],
 ["Plurals","Most + s. -s, -ss, -sh, -ch, -x, -o → -es (boxes, tomatoes; but photos, pianos). Consonant + y → -ies. -f/-fe → -ves (knife → knives; but roofs, chiefs, cliffs)."],
 ["Comparatives","One syllable: double consonant after short vowel (big → bigger). -e → -r/-st (nice → nicer). Consonant + y → -ier/-iest."]
];

// Unit of each phrasal verb box in the book, by base verb (checked against the book)
(()=>{const BOX={be:1,break:1,bring:2,call:2,carry:2,come:3,cut:3,do:4,draw:4,fall:4,get:5,give:6,go:6,hold:7,keep:7,let:7,look:8,make:8,pass:8,pay:9,pull:9,put:9,run:10,see:10,set:11,stand:11,take:11,turn:12,wear:12,work:12};
 PHRASAL.forEach(p=>{const v=p[0].split(' ')[0];p[2]=BOX[v]||0})})();
