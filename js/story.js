// ─────────────────────────────────────────────────────────────
//  EDIT ME: the gift message shown on every ending screen.
// ─────────────────────────────────────────────────────────────
const GIFT = {
  message: "Happy Christmas, Tom! Made with love (and only mild mockery) by Joel. 🎄",
};

// How the story works
//  text:    string, or function(state) → string
//  cast:    who is on screen. s = sprite name, x = position, plus optional emote / flip / y
//  fx:      changes when you enter a node or pick a choice: {dad, cool, mem, moby, set:{flag:value}}
//  choices: [{t: label, to: node id (or function(state)), fx, if: function(state) → show it?}]
//  ending:  makes a node an ending
//
//  THE THING (spoiler): Jack's nursery nativity at 3pm. He is Sheep Number Three.
//  Collect clues (BRAIN) to remember it. Grab the costume from the hallway to be a legend.

const BRAIN_NEEDED = 4;

const STORY = {

start: {
  time:'05:47', scene:'bedroom',
  cast:[{s:'tomHead', x:116, y:54, emote:'z'}, {s:'jack', x:140, y:46}],
  text:"The last week before Christmas. 5:47am. Brighton is dark. The seagulls are asleep.\n\nJack is not.\n\nBOING. A four-year-old lands on your bladder.\n\n\"DADDY. Daddy. Daddy. BAAAAAA.\"\n\nAnna's side of the bed is cold. She left at five for the London train. Big board meeting. She's very important.",
  choices:[
    {t:"Baa back at him. Commit to the bit.", to:'baa', fx:{dad:1, mem:1}},
    {t:"Reach for the Switch. \"One quest, mate. Then pancakes.\"", to:'switch', fx:{cool:1}},
    {t:"\"Five more minutes.\" (It is never five minutes.)", to:'snooze', fx:{dad:-1, mem:1}},
  ]
},

baa: {
  time:'05:52', scene:'bedroom',
  cast:[{s:'tom', x:70, emote:'♪'}, {s:'jack', x:96}],
  text:"You baa. He baas. It escalates into a full farmyard. Next door's dog joins in.\n\n\"Why are we being sheep, mate?\"\n\n\"Because I'm a SHEEP, Daddy,\" he says, like you're an idiot.\n\nSomething flickers at the back of your brain... then it's gone. Like a seagull with a chip.",
  choices:[{t:"Pancakes. Downstairs. Go.", to:'kitchen'}]
},

switch: {
  time:'06:20', scene:'bedroom',
  cast:[{s:'tom', x:70, emote:'!'}, {s:'jack', x:96, emote:'♥'}],
  text:"You boot up the Switch. Jack \"helps\".\n\nIn four minutes he has sold your rarest sword, renamed your character POO DAD and adopted eleven cats.\n\nHonestly? You're a bit proud of his negotiating.",
  choices:[{t:"Pancakes. Downstairs. Go.", to:'kitchen'}]
},

snooze: {
  time:'07:41', scene:'kitchen',
  cast:[{s:'tom', x:60, emote:'?'}, {s:'jack', x:100}],
  text:"You wake at 7:41. The house is quiet. Too quiet.\n\nDownstairs, Jack has poured an entire box of Cheerios across the kitchen floor.\n\n\"It's a field,\" he explains. \"For the sheeps.\"\n\nSheeps. Hmm. Why does that ring a bell?",
  choices:[{t:"Step carefully over the field.", to:'kitchen'}]
},

kitchen: {
  time:'07:50', scene:'kitchen',
  cast:[{s:'tom', x:120, emote:'?'}, {s:'jack', x:40}],
  text:"The kitchen. Fairy lights. Cold coffee. On the fridge, a yellow Post-it in Anna's handwriting:\n\n\"DON'T FORGET THE THING TODAY. You KNOW what the thing is. Love you, A x\nP.S. I mean it, Tom.\"\n\nYou do not know what the thing is.\n\nYour phone buzzes. Two different friends are \"outside now!\" to take you to two different 8am breakfasts. You said yes to both. In the same voice note.",
  fx:{booked:'two breakfasts'},
  choices:[
    {t:"Text Anna: \"what's the thing? x\"", to:'text_anna'},
    {t:"Search the house like a detective.", to:'hallway'},
    {t:"It'll come to me. It always does. (It never does.)", to:'dropoff'},
  ]
},

text_anna: {
  time:'07:55', scene:'kitchen',
  cast:[{s:'tom', x:120, phone:true}, {s:'jack', x:40}],
  fx:{mem:1},
  text:"You send it. Three dots appear. Disappear. Appear.\n\nANNA: I am LITERALLY presenting to the board right now\nANNA: You KNOW what it is\nANNA: 🐑\n\nA sheep. Great. Very helpful. Very \"exec\".",
  choices:[
    {t:"A sheep?! Search the house for more clues.", to:'hallway'},
    {t:"Sheep. Got it. Totally got it. Out the door.", to:'dropoff'},
  ]
},

hallway: {
  time:'08:05', scene:'hallway',
  cast:[{s:'tom', x:50, emote:'?'}],
  text:"The hallway. Scene of the crime.\n\nBy the door, under a mountain of wellies, is a big blue bag with something white and fluffy poking out.\n\nOn the wall: the nursery calendar, covered in felt-tip.",
  choices:[
    {t:"Inspect the fluffy thing.", to:'bag', fx:{set:{costume:true}}},
    {t:"Read the calendar.", to:'calendar', fx:{mem:1, set:{calendar:true}}},
  ]
},

bag: {
  time:'08:09', scene:'hallway',
  cast:[{s:'tom', x:76, emote:'?'}],
  text:"It's a tiny fluffy onesie. With ears.\n\nA dog? A cloud? A very small yeti?\n\nYou decide it's probably a cushion and stuff it in your work bag anyway, because Anna left it by the door and you have been married a long time.",
  choices:[
    {t:"Read the calendar too.", to:'calendar', fx:{mem:1, set:{calendar:true}}, if:s=>!s.flags.calendar},
    {t:"Out the door. We're late.", to:'dropoff'},
  ]
},

calendar: {
  time:'08:12', scene:'hallway',
  cast:[{s:'tom', x:34, emote:'!'}],
  text:"December is a riot of felt-tip. Today's square has a white blob with legs, a star, and \"3PM!!!\" in Anna's writing.\n\nA cloud's birthday? A very important cloud?\n\nYou nod slowly, like a detective who has solved nothing.",
  choices:[
    {t:"Check out the fluffy thing by the door.", to:'bag', fx:{set:{costume:true}}, if:s=>!s.flags.costume},
    {t:"Out the door. We're late.", to:'dropoff'},
  ]
},

dropoff: {
  time:'08:40', scene:'street',
  cast:[{s:'tom', x:30}, {s:'jack', x:56}, {s:'girl', x:70}, {s:'jack', x:84, flip:true}, {s:'teacher', x:120}],
  text:"Nursery drop-off. Brighton drizzle, falling sideways. You've also arrived with two extra children, because you told two other dads you'd \"grab theirs too\". You don't fully know whose they are.\n\nMiss Penny beams at you. \"Big day! See you at three, Tom, and don't forget the—\"\n\nBehind her, a child touches Jack's snack. Jack screams like a fire alarm. You never hear the end of the sentence.\n\nOn your way out, a child in a dinosaur coat points at you and shouts \"HARRY POTTER BUT OLD!\"\n\nRight. Work.",
  fx:{look:'Harry Potter (but old)', booked:'three school runs'},
  choices:[
    {t:"Run to the studio along the seafront. (Your physio said, and we quote, \"Ease back in, Tom. GENTLY.\")", to:'run', fx:{cool:1}},
    {t:"Get the bus. Top deck, front seat, like a king.", to:'bus'},
  ]
},

run: {
  time:'09:05', scene:'seafront',
  cast:[{s:'tomRun', x:60, outfit:'run'}, {s:'fan', x:130, flip:true, emote:'!'}],
  fx:{moby:1, booked:'the club run'},
  text:"You run along the seafront. The wind is 40mph and blowing directly into your face, as is Brighton tradition. Your surgically rebuilt knee makes a noise like someone stepping on bubble wrap.\n\nForty members of your running club thunder past the other way. You said you'd lead today's club run. You also said you'd be at work. They wave. You wave.\n\nA man in a bobble hat points a chip at you.\n\n\"OI! MOBY! PLAY PORCELAIN!\"",
  choices:[
    {t:"Sign his chip paper: \"Moby x\"", to:'moby_sign', fx:{cool:1, mem:1, set:{moby:true}}},
    {t:"\"I'm not Moby, mate. I'm a creative director.\"", to:'moby_correct'},
    {t:"Pretend you didn't hear. SPRINT.", to:'pb', fx:{cool:2}},
  ]
},

moby_sign: {
  time:'09:08', scene:'seafront',
  cast:[{s:'tom', x:96, outfit:'run'}, {s:'fan', x:120, flip:true, emote:'♥'}],
  text:"He's thrilled. He asks what you're working on.\n\n\"A new album,\" you hear yourself say. \"About... sheep.\"\n\nWhy did you say sheep?\n\n\"Your best since Play,\" he whispers, welling up. A seagull steals his chips. Then yours. You didn't even have chips.",
  choices:[{t:"Jog on to the studio.", to:'studio'}]
},

moby_correct: {
  time:'09:08', scene:'seafront',
  cast:[{s:'tom', x:96, outfit:'run'}, {s:'fan', x:120, flip:true, emote:'?'}],
  text:"He thinks about this for a long time.\n\n\"Creative director,\" he says. \"So... like Moby.\"\n\nYou let it go. You have been letting it go since 1999.",
  choices:[{t:"Jog on to the studio.", to:'studio'}]
},

pb: {
  time:'09:20', scene:'seafront',
  fx:{look:'Lex Luthor'},
  cast:[{s:'tomRun', x:120, outfit:'run', emote:'!'}],
  text:"Lungs: on fire. Legs: jelly. Knee: making a formal complaint. Pride: immense.\n\nYour watch buzzes. NEW 5K PB.\n\nBy the time you reach the studio you've had 47 kudos. Three are from Moby fan accounts. One is from a Lex Luthor cosplay group.",
  choices:[{t:"Walk into the studio like a hero. A sweaty hero.", to:'studio'}]
},

bus: {
  time:'09:00', scene:'bus',
  cast:[{s:'tom', x:40, phone:true}, {s:'girl', x:130, y:71, flip:true, emote:'?'}],
  fx:{moby:1, booked:'the dentist'},
  text:"Top deck. Front seat. You are the captain of the number 7.\n\nHeadphones on. A noughties indie playlist. You air-drum the whole of a song about a girl from a Northern town and miss your stop by four stops. A text: \"Your dentist appointment started 10 minutes ago.\" Fair enough.\n\nA small girl across the aisle stares at you for a full minute. Then:\n\n\"Mummy. Is that MOBY?\"",
  choices:[
    {t:"Nod. Wave mysteriously.", to:'bus_wave', fx:{cool:1, set:{moby:true}}},
    {t:"\"No, I'm Tom. I make video games!\"", to:'bus_tom', fx:{dad:1}},
  ]
},

bus_wave: {
  time:'09:14', scene:'bus',
  cast:[{s:'tom', x:40, emote:'♪'}, {s:'girl', x:130, y:71, flip:true, emote:'♥'}],
  text:"You give her a slow, mysterious wave. She waves back. Her mum films it.\n\nBy lunchtime it has 30,000 views, captioned \"MOBY ON THE NUMBER 7??\"\n\nYou get off. Eventually.",
  choices:[{t:"Walk back four stops to the studio.", to:'studio'}]
},

bus_tom: {
  time:'09:14', scene:'bus',
  cast:[{s:'tom', x:40, emote:'!'}, {s:'girl', x:130, y:71, flip:true}],
  text:"\"Do you make Bluey?\"\n\"No.\"\n\"Do you make Minecraft?\"\n\"No.\"\n\nShe loses interest in you, instantly and forever.\n\nYou get off. Eventually.",
  choices:[{t:"Walk back four stops to the studio.", to:'studio'}]
},

studio: {
  time:'10:00', scene:'studio',
  cast:[{s:'tom', x:150}, {s:'sam', x:20}],
  fx:{look:'Walter White', booked:'a mortgage meeting'},
  text:"The studio. Creative Director. The big chair. (It's a beanbag. Your back is in its forties and hates it.)\n\nYour 10am has turned up twice: the whole pitch team, and a man from the bank about your mortgage. He's sat at the back. He seems to be enjoying himself.\n\nThe new intern whispers to Sam that you look \"exactly like the Breaking Bad guy\". Sam does not correct them.\n\nSam, Lead Designer, clicks to slide one of the big greenlight pitch.\n\n\"So... it's a cosy farming game?\"\n\nEveryone turns to you. Say something visionary.",
  choices:[
    {t:"\"Love it. But what if it was a soulslike?\"", to:'pitch_souls', fx:{cool:1, set:{pitch:'souls'}}},
    {t:"\"What if... the hero was a sheep?\"", to:'pitch_sheep', fx:{mem:1, set:{pitch:'sheep'}}},
    {t:"\"Can you pet the dog?\"", to:'pitch_dog', fx:{cool:1, set:{pitch:'dog'}}},
    {t:"\"Love it. But the soundtrack is ALL pop punk.\"", to:'pitch_punk', fx:{cool:2, set:{pitch:'punk'}}},
  ]
},

pitch_souls: {
  time:'10:04', scene:'studio',
  cast:[{s:'tom', x:150}, {s:'sam', x:20, emote:'!'}],
  text:"\"A cosy farming... soulslike,\" Sam repeats, slowly.\n\nSilence.\n\nThen, from the back: \"Turnips that parry.\" Someone gasps. The whiteboard fills in minutes.\n\nYou are a visionary. You have no idea what just happened.",
  choices:[{t:"Nod wisely. Wait for lunch.", to:'lunch'}]
},

pitch_sheep: {
  time:'10:04', scene:'studio',
  cast:[{s:'tom', x:150, emote:'?'}, {s:'sam', x:20}],
  text:"\"A sheep,\" says Sam. \"Like... a woolly protagonist?\"\n\n\"Yeah,\" you hear yourself say. \"Little ears. Fluffy. On a stage, maybe. At about... three o'clock?\"\n\nEveryone writes this down. Somewhere in your skull, your brain is banging on a door and shouting.",
  choices:[{t:"Nod wisely. Wait for lunch.", to:'lunch'}]
},

pitch_punk: {
  time:'10:04', scene:'studio',
  cast:[{s:'tom', x:150, emote:'♪'}, {s:'sam', x:20, emote:'?'}],
  text:"\"A cosy farming game,\" you say, \"where every crop is harvested to a pop-punk banger. Power chords. A key change on the turnips. A bridge where everyone jumps.\"\n\nSam, who was born in 2001, looks it up.\n\n\"Oh,\" says Sam. \"Oh, these slap.\"\n\nYou feel seventeen. Your knee feels ninety.",
  choices:[{t:"Nod wisely. Wait for lunch.", to:'lunch'}]
},

pitch_dog: {
  time:'10:04', scene:'studio',
  cast:[{s:'tom', x:150, emote:'♥'}, {s:'sam', x:20}],
  text:"\"Can you pet the dog?\"\n\n\"There... isn't a dog.\"\n\n\"There is now.\"\n\nThe team cheers. Morale up 300%. This is what they pay you for.",
  choices:[{t:"Nod wisely. Wait for lunch.", to:'lunch'}]
},

lunch: {
  time:'12:30', scene:'studio',
  cast:[{s:'tom', x:110, emote:'?'}, {s:'sam', x:70}],
  fx:{mem:1, booked:'two lunches'},
  text:s=>"Lunch. You check your bag. You have brought: a banana, a USB-C cable, a Game Boy with no batteries, a gig ticket stub from 2004" + (s.flags.costume ? " and a fluffy onesie with ears" : "") + ".\n\nNo lunch. You do have two lunch meetings, though: an old uni friend and a recruiter, both now sitting at the same table, both looking at you. You introduce them to each other and back away.\n\nSam leans over. \"Hey, isn't today Jack's thing? In stand-up on Monday you said, and I quote, 'Someone remind me about Jack's thing on Thursday.'\"\n\nIt's Thursday.",
  choices:[
    {t:"Ring the nursery. Swallow your pride.", to:'call_nursery', fx:{mem:9}},
    {t:"Think REALLY hard. You've got this.", to:s=> s.mem>=BRAIN_NEEDED ? 'epiphany' : 'blank'},
    {t:"First... one quick playtest of the new build.", to:'playtest', fx:{mem:9, set:{late:true}}},
  ]
},

call_nursery: {
  time:'12:34', scene:'studio',
  cast:[{s:'tom', x:110, phone:true}, {s:'sam', x:70}],
  text:"\"Little Pebbles Nursery, Miss Penny speaking!\"\n\n\"Hi, it's Tom, Jack's dad. Random question. Is there... a thing today?\"\n\nA long pause. The pause of a woman who has met a lot of dads.\n\n\"The nativity, Tom. Three o'clock. Jack is Sheep Number Three. He has been practising his baa for six weeks.\"",
  choices:[{t:"OH. Oh no. Oh yes. OK.", to:'clash'}]
},

epiphany: {
  time:'12:36', scene:'studio',
  cast:[{s:'tom', x:110, emote:'!'}, {s:'sam', x:70}],
  fx:{mem:9},
  text:"You close your eyes.\n\nBaa-ing at dawn. Anna's 🐑. The blob with legs. 3PM!!! \"See you at three, Tom.\"\n\nThe clues slot together like the best puzzle you've ever designed.\n\nYou stand up so fast the beanbag makes a noise.",
  choices:[{t:"IT'S—", to:'clash'}]
},

playtest: {
  time:'14:47', scene:'playtest',
  cast:[{s:'tom', x:10, phone:true}],
  text:"\"One quick round.\"\n\nYou look up. The office is empty. It's 2:47pm.\n\nYou've found a bug where the farmer can T-pose through walls. You have also found 4 missed calls from Anna and a text:\n\nANNA: NATIVITY. 3PM. SHEEP. TOM.\nANNA: 🐑🐑🐑🐑🐑",
  choices:[{t:"Oh no.", to:'clash'}]
},

clash: {
  fx:{booked:'the 3pm (x3)'},
  time:s=> s.flags.late ? '14:48' : '12:38', scene:s=> s.flags.late ? 'playtest' : 'studio',
  cast:[{s:'tom', x:88, phone:true, emote:'!'}],
  text:"Hang on. Your phone is buzzing. You don't own a calendar (\"calendars are for people with no imagination\"), so you check your email for the first time this week.\n\nToday at 3pm you have ALSO said yes to:\n\n- Follow-up for your knee surgery (Orthopaedics, 3:00pm), rescheduled four times already\n- A call with the publisher in Los Angeles (3:00pm)\n\nYou are triple-booked. Again. Sam, very quietly, slides a paper calendar across the desk. You use it as a coaster.",
  choices:[
    {t:"Move the knee appointment. Fifth time lucky.", to:'remember', fx:{dad:1, set:{clash:'knee'}}},
    {t:"Send Sam to the publisher call. Lend him your glasses.", to:'remember', fx:{cool:1, set:{clash:'sam'}}},
    {t:"Do all three at once. How hard can it be?", to:'remember', fx:{cool:1, set:{clash:'triple'}}},
  ]
},

remember: {
  time:s=> s.flags.late ? '14:48' : '12:40', scene:s=> s.flags.late ? 'playtest' : 'studio',
  cast:[{s:'tom', x:88, emote:'!'}],
  text:s=>{
    let t = "IT'S JACK'S NATIVITY.\n\nHe is Sheep Number Three. Curtain up at 3pm. He's been practising his baa for six weeks, and you have heard every single one.\n\n";
    t += s.flags.late ? "It's 2:48. The nursery is twenty minutes away. " : "It's 12:40. Plenty of time. (There is never plenty of time.) ";
    t += s.flags.costume ? "\n\nAnd the \"cushion\" in your bag... is the SHEEP COSTUME. Past Tom, you absolute legend."
                         : "\n\nAnd the costume is... still in the hallway at home. Under the wellies.";
    return t;
  },
  choices:[
    {t:"Stroll to the nursery like a functioning adult.", to:'hall', if:s=>!s.flags.late && s.flags.costume},
    {t:"Leg it home for the costume. The knee has been fixed once. It can be fixed again.", to:'home_dash', if:s=>!s.flags.late && !s.flags.costume, fx:{dad:1, set:{costume:true}}},
    {t:"Make a costume from office supplies. You're a creative director. Direct some creativity.", to:'improv', if:s=>!s.flags.late && !s.flags.costume, fx:{cool:1, set:{improv:true, shirt:'off'}}},
    {t:"RUN. This is what all those 6am runs were for.", to:'late_run', if:s=>s.flags.late && s.flags.costume, fx:{dad:1}},
    {t:"RUN, and improvise a costume on the way.", to:'late_improv', if:s=>s.flags.late && !s.flags.costume, fx:{set:{improv:true, shirt:'off'}}},
    {t:"Order a taxi. Much more sensible.", to:'taxi', if:s=>s.flags.late, fx:{moby:1}},
  ]
},

home_dash: {
  time:'14:58', scene:'street',
  cast:[{s:'tomRun', x:60}],
  text:"You sprint home. You grab the bag. You sprint back.\n\nA seagull follows you the whole way, screaming, like a tiny furious running coach.\n\nIt's 2:58. You are drenched. You made it.",
  choices:[{t:"Into the hall!", to:'hall'}]
},

improv: {
  time:'13:30', scene:'studio',
  cast:[{s:'tom', x:120, emote:'♪'}, {s:'sam', x:60, emote:'!'}],
  text:"Creative Director mode: ACTIVATED.\n\nCotton wool from the first-aid kit. Two paper-cup ears. And for the body... you take off your own flannel shirt.\n\nThe team watches in silence as you hot-glue fluff to it.\n\nSam whispers: \"This is the best art direction he's done all year.\"",
  choices:[{t:"To the nativity!", to:'hall'}]
},

late_run: {
  time:'14:59', scene:'street',
  cast:[{s:'tomRun', x:80}],
  text:"You run. Your knee screams. You scream back. Through the Lanes. Past the Pavilion. Over a man doing tai chi. You hurdle a bin like an Olympian.\n\nYour watch says your heart rate is \"concerning\".\n\nYou burst into the nursery hall at 2:59 and 58 seconds.",
  choices:[{t:"Into the hall!", to:'hall'}]
},

late_improv: {
  time:'14:59', scene:'street',
  cast:[{s:'tomRun', x:80}],
  text:"You run, grabbing what you can: cotton wool from a chemist, two coffee-cup lids for ears... and you peel off your own flannel shirt, mid-sprint, like a dad superhero.\n\n2:59 and 58 seconds. You burst in, holding a flannel sheep.",
  choices:[{t:"Into the hall!", to:'hall'}]
},

taxi: {
  time:'15:24', scene:'street',
  cast:[{s:'tom', x:60, phone:true}],
  text:"\"Your driver, Gary, is 9 minutes away.\"\n\nGary is 9 minutes away for 22 minutes.\n\nWhen he finally arrives, Gary asks if you're Moby.",
  choices:[{t:"Sprint the last bit.", to:'hall_late', fx:{set:{lateHall:true}}}]
},

hall: {
  time:'15:00', scene:'nativity',
  cast:s=>[{s: s.flags.improv ? 'jackLumber' : 'jackSheep', x:90, y:57}, {s:'teacher', x:130, y:43}, {s:'tom', x:6, phone:true}],
  fx:{look:'a Bond villain'},
  text:s=>"The nursery hall. Tiny chairs. Tinsel. Forty parents filming on phones held at arm's length. A grandad squints at you and mutters \"Bond villain\".\n\nYou hand over the " + (s.flags.improv ? "flannel sheep" : "costume") + ". Jack looks at it. Then at you.\n\n" +
    (s.flags.improv ? "\"It's a LUMBERJACK sheep,\" he announces, thrilled. \"The best kind.\""
                    : "\"Daddy! You REMEMBERED!\"\n\n\"Course I did, mate,\" you lie, beautifully."),
  choices:[
    {t:"Uh oh. Why is the CD player making that noise?", to:'cd_break', if:s=>s.flags.moby, fx:{moby:1}},
    {t:"Lights. Camera. BAA.", to:s=> s.flags.clash==='triple' ? 'end_triple' : s.flags.improv ? 'end_lumber' : 'end_legend', if:s=>!s.flags.moby},
  ]
},

cd_break: {
  time:'15:03', scene:'nativity',
  cast:s=>[{s: s.flags.improv ? 'jackLumber' : 'jackSheep', x:90, y:57}, {s:'teacher', x:130, y:43, emote:'!'}, {s:'tom', x:6, emote:'?'}],
  text:"Disaster. The CD player chews up the nativity soundtrack with a horrible whirr. Miss Penny looks close to tears.\n\nA dad at the back stands up.\n\n\"Hang on. Isn't that MOBY?\"\n\nForty phones swing towards you.",
  choices:[
    {t:"Step up. Give them what they want.", to:'end_moby', fx:{cool:3}},
    {t:"\"Not Moby,\" you sigh, and hum Away in a Manger quietly.", to:s=> s.flags.clash==='triple' ? 'end_triple' : s.flags.improv ? 'end_lumber' : 'end_legend', fx:{dad:1}},
  ]
},

hall_late: {
  time:'15:25', scene:'nativity',
  fx:{look:'the boiler man'},
  cast:s=>[{s:'tom', x:70}, {s: s.flags.improv ? 'jackLumber' : 'jackSheep', x:96, y:86, emote:'♥'}],
  text:"You arrive at 3:25. The tiny chairs are being stacked. A shepherd is crying because he dropped his tea towel. The caretaker asks if you're \"here about the boiler\".\n\nThen a small sheep hurtles across the hall and headbutts you in the knees.\n\n\"DADDY! I was the BEST SHEEP!\"",
  choices:[{t:"Scoop him up.", to:'end_late'}]
},

blank: {
  time:'16:00', scene:'studio',
  cast:[{s:'tom', x:110, emote:'♪'}, {s:'sam', x:70, emote:'?'}],
  text:"You close your eyes and think really, really hard.\n\nYou think about a game you loved in 1997. Whether seagulls have knees. Whether you could pull off a beret.\n\nYou open your eyes. It's 4pm. You've designed an entire new level.\n\nYour phone has notifications from a knee clinic and Los Angeles. You ignore them. Your brain feels great.",
  choices:[{t:"Head home, whistling.", to:'home_eve'}]
},

home_eve: {
  time:'18:00', scene:'livingroom',
  cast:[{s:'tom', x:40, emote:'!'}, {s:'jackSheep', x:100, y:58}, {s:'anna', x:124, y:52, emote:'?'}],
  fx:{booked:'a gig AND a dinner'},
  text:"You get home, whistling. Jack is on the sofa in a fluffy onesie with ears. Anna is next to him, wearing The Face. Also in the living room: a babysitter you booked for tonight's gig, and the mate you invited round for dinner tonight instead of the gig.\n\n\"Daddy,\" says Jack. \"I was the best sheep.\"\n\nThe nativity. Sheep Number Three. Six weeks of baa-ing.\n\nOh no. Oh no no no.",
  choices:[{t:"Do what you do best. Make a game.", to:'end_forgot'}]
},

// ─────────────────────────── ENDINGS ───────────────────────────

end_legend: {
  time:'15:10', scene:'nativity',
  cast:[{s:'jackSheep', x:90, y:57, emote:'♪'}, {s:'teacher', x:130, y:43, emote:'♥'}, {s:'tom', x:6, emote:'♥'}],
  ending:{id:'legend', title:'LEGENDARY DAD'},
  text:"Jack does the best baa in nursery history. It's loud. It's long. A grandad weeps.\n\nIn a boardroom in London, Anna, watching your livestream under the table, mutes the CEO to cheer.\n\nANNA: You remembered!! x\n\nYou did. Sort of. Eventually. With help. It counts.",
},

end_lumber: {
  time:'15:10', scene:'nativity',
  cast:[{s:'jackLumber', x:90, y:57, emote:'♪'}, {s:'teacher', x:130, y:43}, {s:'tom', x:6, emote:'♥'}],
  ending:{id:'lumber', title:'THE LUMBERJACK SHEEP'},
  text:"Sheep Number Three steals the show in a cotton-wool-and-flannel masterpiece.\n\nThree parents ask where you bought it. \"It's a creative direction thing,\" you say, and leave it there.\n\nANNA: Is that YOUR SHIRT?? 😂❤️\n\nYou stand at the back in your grey t-shirt, freezing, happier than you've ever been.",
},

end_moby: {
  time:'15:10', scene:'nativity',
  cast:[{s:'jackSheep', x:90, y:57, emote:'♪'}, {s:'teacher', x:130, y:43, emote:'♥'}, {s:'tom', x:6, emote:'♪'}],
  ending:{id:'moby', title:'MOBY: LIVE AT LITTLE PEBBLES'},
  text:"They want Moby. They get pop punk.\n\nYou count in \"ONE TWO THREE FOUR\" and deliver Away in a Manger at 190bpm, with Jack on backing baas. You finish with a knee slide. Your knee will never forgive you.\n\nForty under-fives start a mosh pit. Mary crowd-surfs. Miss Penny is crying again, but in a good way.\n\nThe local news runs it: \"MOBY GOES POP PUNK AT SECRET NURSERY GIG\". Jack tells everyone his dad is \"basically famous\".",
},

end_late: {
  time:'15:30', scene:'nativity',
  cast:s=>[{s:'tom', x:70, emote:'♥'}, {s: s.flags.improv ? 'jackLumber' : 'jackSheep', x:96, y:86, emote:'♪'}],
  ending:{id:'late', title:'LATE BUT LOVED'},
  text:"You missed it. But Jack doesn't care, because Jack is four, and you are here.\n\nHe performs the whole thing again, just for you: the baa, the bow, and a bit he made up about a dinosaur.\n\nStanding ovation. (One person. Slightly crying.)\n\nANNA: Did you make it??\nYOU: I got the encore x",
},

end_triple: {
  time:'15:10', scene:'nativity',
  cast:[{s:'jackSheep', x:90, y:57, emote:'♪'}, {s:'teacher', x:130, y:43, emote:'?'}, {s:'tom', x:6, phone:true, emote:'!'}],
  ending:{id:'triple', title:'TRIPLE-BOOKED, TRIPLE-WINNING'},
  text:"Laptop on a tiny chair: Los Angeles. Phone on the other ear: the knee surgeon. Eyes on the stage: Jack.\n\nThe surgeon asks you to bend your knee. LA asks for \"the vision\". Jack baas, magnificently, straight into both calls.\n\nLA: \"...is that the game? The sheep thing? We love it. Greenlit.\"\nSURGEON: \"Mr Tom, are you at a nativity?\"\n\nAnna gets you a calendar for Christmas. You lose it by Boxing Day.",
},

end_forgot: {
  time:'21:00', scene:'livingroom',
  cast:[{s:'tom', x:60, emote:'♥'}, {s:'jackSheep', x:100, y:58, emote:'♪'}, {s:'anna', x:124, y:52, emote:'♥'}],
  ending:{id:'forgot', title:"SHEEP QUEST: DIRECTOR'S CUT"},
  text:"You forgot. Badly. But you're a creative director, and creative directors fix things.\n\nBy bedtime you've built Jack a tiny game: SHEEP QUEST. A brave sheep. A big stage. A boss fight against a giant CD player.\n\nJack plays it forty times. Anna plays it once, laughs, and kisses your head.\n\n\"You're an idiot,\" she says. \"But you're our idiot.\"",
},
};

const ENDINGS = [
  {id:'legend', title:'LEGENDARY DAD', hint:'Remember the thing AND the costume.'},
  {id:'lumber', title:'THE LUMBERJACK SHEEP', hint:'Remember the thing, but not the costume.'},
  {id:'moby',   title:'MOBY: LIVE AT LITTLE PEBBLES', hint:'Embrace being Moby.'},
  {id:'late',   title:'LATE BUT LOVED', hint:'Trust the taxi.'},
  {id:'triple', title:'TRIPLE-BOOKED, TRIPLE-WINNING', hint:'Say yes to everything.'},
  {id:'forgot', title:"SHEEP QUEST: DIRECTOR'S CUT", hint:'Forget. Completely.'},
];
