const BATCHES=[
  {
    "exam": "51st BCS Special",
    "items": [
      [
        "Literature",
        "Arundhati Ray wrote—",
        [
          "The white Tiger",
          "A suitable Bay",
          "The Ministry of Utmost Happiness",
          "Midnight's Children"
        ],
        2,
        "The Ministry of Utmost Happiness (২০১৭) বইটির লেখক Arundhati Roy। The White Tiger লিখেছেন Aravind Adiga আর Midnight's Children লিখেছেন Salman Rushdie।"
      ],
      [
        "Antonym",
        "Choose the antonym of 'Ameliorate'.",
        [
          "Improve",
          "Mitigate",
          "Aggravate",
          "Rectify"
        ],
        2,
        "Ameliorate মানে উন্নত করা। Aggravate মানে অবস্থা আরও খারাপ করা, তাই এটিই বিপরীত শব্দ।"
      ],
      [
        "Sentence",
        "It ____ the persons who disobey rules.",
        [
          "are",
          "is",
          "may",
          "can"
        ],
        1,
        "এটি একটি cleft sentence: It + is + focus + who/that + clause। পূর্ণ বাক্য: It is the persons who disobey rules."
      ],
      [
        "Spelling",
        "Which word is correctly spelt?",
        [
          "Occurrence",
          "Disfunctionel",
          "Catastrophie",
          "Managable"
        ],
        0,
        "Occurrence বানানে double c ও double r থাকে। অন্যগুলোর সঠিক রূপ Dysfunctional, Catastrophe, Manageable।"
      ],
      [
        "Noun",
        "The Japanese are hard-working people. In this sentence, what kind of noun is 'people'?",
        [
          "Common noun",
          "Proper noun",
          "Collective noun",
          "Material noun"
        ],
        0,
        "এখানে people দিয়ে সাধারণ মানুষ বোঝানো হয়েছে, নির্দিষ্ট কোনো দল বা সংগঠন নয়, তাই এটি Common noun।"
      ],
      [
        "Literature",
        "Who is the author of Cymbeline?",
        [
          "William Shakespeare",
          "Christopher Marlowe",
          "John Webster",
          "Ben Johnson"
        ],
        0,
        "Cymbeline নাটকটি Shakespeare-এর লেখা।"
      ],
      [
        "Determiner",
        "Which of the following is used with both singular and plural nouns?",
        [
          "one",
          "any",
          "many",
          "few"
        ],
        1,
        "any দুই ধরনের noun-এর সঙ্গেই বসে (any book, any books)। one একবচনে, many ও few বহুবচনে ব্যবহার হয়।"
      ],
      [
        "Phrasal verb",
        "'Put up with' means -.",
        [
          "tolerate",
          "agree",
          "dislike",
          "disdain"
        ],
        0,
        "Put up with মানে সহ্য করা, অর্থাৎ tolerate।"
      ],
      [
        "Word form",
        "The adjective of 'woman' is-",
        [
          "womanhood",
          "women",
          "lady",
          "womanly"
        ],
        3,
        "woman-এর adjective হলো womanly (নারীসুলভ)। বাকিগুলো noun।"
      ],
      [
        "Synonym",
        "Choose the synonym of 'Substantial'.",
        [
          "Insignificant",
          "Insufficient",
          "Considerable",
          "Conditional"
        ],
        2,
        "Substantial ও Considerable দুটোরই অর্থ যথেষ্ট বা বড় পরিমাণ।"
      ],
      [
        "One word",
        "Land surrounded by water on three sides is called-",
        [
          "a Peninsula",
          "an Archipelago",
          "an Isthmus",
          "a Strait"
        ],
        0,
        "তিন দিকে পানিবেষ্টিত স্থলভাগ হলো Peninsula (উপদ্বীপ)। Archipelago মানে দ্বীপপুঞ্জ, Isthmus মানে যোজক, Strait মানে প্রণালি।"
      ],
      [
        "Sentence correction",
        "Which sentence is grammatically incorrect?",
        [
          "I wish I were a king.",
          "Would that I could be a king.",
          "Had I been a king.",
          "If I was a king."
        ],
        3,
        "অবাস্তব শর্তে If-এর পর were বসে (If I were a king)। তাই If I was a king ভুল ধরা হয়।"
      ],
      [
        "Word form",
        "What is the verb of 'Skin'?",
        [
          "Skinise",
          "Skine",
          "Skinify",
          "Skin"
        ],
        3,
        "Skin শব্দটি noun ও verb দুই রূপেই ব্যবহৃত হয় (চামড়া ছাড়ানো)।"
      ],
      [
        "Plural",
        "What is the plural form of 'Stratum'?",
        [
          "Stratam",
          "Strata",
          "Stratea",
          "Stratae"
        ],
        1,
        "Stratum ল্যাটিন শব্দ। এর বহুবচন Strata।"
      ],
      [
        "Participle",
        "Choose the sentence in which present participle is used.",
        [
          "The crying baby needs milk",
          "Does anyone like crying?",
          "His crying draws out attention.",
          "Please stop crying."
        ],
        0,
        "'crying baby'-তে crying, baby-কে বর্ণনা করছে, তাই এটি present participle। অন্য বাক্যগুলোতে crying একটি gerund।"
      ],
      [
        "Parts of speech",
        "What part of speech is 'loud' in the sentence \"Please don't speak loud\"?",
        [
          "adjective",
          "adverb",
          "verb",
          "noun"
        ],
        1,
        "এখানে loud, speak ক্রিয়াটিকে বিশেষায়িত করছে, তাই এটি adverb।"
      ],
      [
        "Agreement",
        "'She as well as her friends are working hard' is incorrect because of-",
        [
          "adverb",
          "main verb",
          "auxiliary verb",
          "noun"
        ],
        2,
        "as well as-এর আগের subject She একবচন, তাই auxiliary verb হবে is, are নয়।"
      ],
      [
        "Idiom",
        "'By the by' is synonymous with -.",
        [
          "by and by",
          "bye-bye",
          "by the way",
          "by chance"
        ],
        2,
        "By the by মানে by the way (প্রসঙ্গত)।"
      ],
      [
        "Paragraph",
        "Which of the following is used to conclude a paragraph?",
        [
          "Terminator",
          "Modulator",
          "Introducer",
          "Developer"
        ],
        0,
        "Paragraph-এর শেষ বাক্যকে Terminator বলা হয়। শুরুর অংশ Introducer আর মাঝের অংশ Developer।"
      ],
      [
        "Spelling",
        "নিচের কোনটি সঠিক বানান?",
        [
          "Sunami",
          "Concientions",
          "Questionaire",
          "Renaissance"
        ],
        3,
        "Renaissance সঠিক। বাকিগুলোর শুদ্ধ রূপ Tsunami, Conscientious, Questionnaire।"
      ],
      [
        "Sentence correction",
        "Choose the correct sentence.",
        [
          "Teacher should love students.",
          "Teacher should love student.",
          "A teacher should love student.",
          "Teachers should love students."
        ],
        3,
        "সাধারণভাবে বোঝাতে বহুবচন noun-এর আগে article লাগে না (Teachers … students)।"
      ],
      [
        "GK",
        "The United Nations Environment Programme (UNEP) কোন সালে প্রতিষ্ঠিত হয়?",
        [
          "১৯৪৮",
          "১৯৯০",
          "১৯৪৫",
          "১৯৭২"
        ],
        3,
        "স্টকহোমে মানব পরিবেশ সম্মেলনের পর ১৯৭২ সালে UNEP প্রতিষ্ঠিত হয়।"
      ]
    ]
  },
  {
    "exam": "50th BCS",
    "items": [
      [
        "Verb",
        "Which functions both as a transitive and an intransitive verb?",
        [
          "sleep",
          "arrive",
          "break",
          "die"
        ],
        2,
        "Break বাক্যের গঠনভেদে Transitive (কর্মসহ) ও Intransitive (কর্মছাড়া) উভয়ভাবেই কাজ করে (যেমন: I broke the glass / The glass broke)।"
      ],
      [
        "Conjunction",
        "Which one is a coordinating conjunction?",
        [
          "since",
          "lest",
          "as",
          "so"
        ],
        3,
        "FANBOYS (For, And, Nor, But, Or, Yet, So) হলো Coordinating conjunction; so ফলাফল বোঝাতে ব্যবহৃত হয়।"
      ],
      [
        "Preposition",
        "Candidates are required to get ___ the centre before 09:00 AM.",
        [
          "at",
          "to",
          "in",
          "into"
        ],
        1,
        "নির্দিষ্ট গন্তব্যে পৌঁছানো বোঝাতে Get + to ব্যবহৃত হয়।"
      ],
      [
        "Gerund",
        "‘It is no good falling in love at first sight’. Here the word “falling” is a/an–",
        [
          "participle",
          "infinitive",
          "gerund",
          "verbal noun"
        ],
        2,
        "It is no good/no use-এর পর verb + ing বসে Noun-এর কাজ করলে সেটি Gerund হয়।"
      ],
      [
        "Idiom",
        "The saying ‘Every cloud has its silver lining’ means:",
        [
          "bad weather is often replaced by good weather",
          "clouds often have shining surroundings",
          "every difficult situation has a more hopeful aspect though not apparent at the beginning",
          "clouds and sunshine go hand in hand"
        ],
        2,
        "প্রবাদটির রূপক অর্থ—সব বিপদ বা প্রতিকূলতার আড়ালেও আশার আলো বা ইতিবাচক দিক থাকে।"
      ],
      [
        "Idiom",
        "‘To have a shot’ means:",
        [
          "to open fire",
          "to take a photograph",
          "to make a try",
          "to test a gun"
        ],
        2,
        "To have a shot বা give it a shot একটি idiom, যার অর্থ কোনো কিছু করার চেষ্টা করা।"
      ],
      [
        "Clause",
        "The book [[that she recommended]] turned out to be very helpful. Here the underlined clause is a–",
        [
          "relative clause",
          "noun clause",
          "adverbial clause",
          "independent clause"
        ],
        0,
        "'that she recommended' অংশটি antecedent (The book) সম্পর্কে তথ্য দিচ্ছে এবং relative pronoun (that) দিয়ে শুরু হয়েছে, তাই এটি Relative clause।"
      ],
      [
        "Parts of speech",
        "Identify the sentence where ‘up’ functions as a noun–",
        [
          "He turned the volume up.",
          "Business confidence is on the up.",
          "We live just up the road.",
          "Our system should be up by afternoon."
        ],
        1,
        "On the up একটি idiom; এখানে 'up'-এর আগে article 'the' থাকায় এবং উন্নতির অবস্থা বোঝানোয় এটি Noun।"
      ],
      [
        "Gender",
        "What gender is the word ‘monarch’?",
        [
          "masculine",
          "feminine",
          "neuter",
          "common"
        ],
        3,
        "Monarch (রাজা বা রানী/রাষ্ট্রপ্রধান) নারী ও পুরুষ উভয়কেই বোঝায়, তাই এটি Common gender।"
      ],
      [
        "Preposition",
        "‘You will need a variety of skills, including leadership, endurance etc.’ In this sentence the word ‘including’ is a–",
        [
          "conjunction",
          "gerund",
          "participle",
          "preposition"
        ],
        3,
        "Including এখানে skills এবং leadership, endurance-এর মধ্যে সম্পর্ক স্থাপন করছে, তাই এটি Participial preposition।"
      ],
      [
        "Narration",
        "Helena said “I took the laptop home with me.” Its indirect form is–",
        [
          "Helena said that she took the laptop home with her",
          "Helena said that she had taken the laptop home with her",
          "Helena confirmed that she has taken the laptop home with her",
          "Helena told that she had taken the laptop home with her"
        ],
        1,
        "Reporting verb (said) past-এ থাকায় simple past (took) পরিবর্তন হয়ে past perfect (had taken) হবে এবং I/me হবে she/her।"
      ],
      [
        "Spelling",
        "Identify the incorrect spelling:",
        [
          "diletante",
          "homonym",
          "cromulent",
          "accubation"
        ],
        0,
        "সঠিক বানান dilettante (ডাবল 't' হবে), অর্থ শৌখিন বা অপেশাদার অনুরাগী।"
      ],
      [
        "Sentence",
        "Identify the compound sentence:",
        [
          "Either you do it or you will be fined",
          "Unless you do it, you will be fined",
          "Do it or I shall fine you",
          "You have to do it, otherwise I will fine you"
        ],
        2,
        "Coordinating conjunction (or) দুটি স্বাধীন clause যুক্ত করায় এটি Compound sentence।"
      ],
      [
        "Synonym",
        "Choose the synonym for ‘fright’:",
        [
          "placidity",
          "composure",
          "apprehension",
          "equanimity"
        ],
        2,
        "Fright অর্থ আকস্মিক ভয় বা আতঙ্ক; এর সমার্থক শব্দ apprehension (শঙ্কা বা ভয়)।"
      ],
      [
        "One word",
        "A person who leaves his/her own country to settle permanently in another is called a/an–",
        [
          "immigrant",
          "expatriate",
          "emigrant",
          "migrant"
        ],
        2,
        "নিজ দেশ ত্যাগ করে অন্য দেশে স্থায়ী হলে Emigrant (দেশত্যাগী), আর অন্য দেশে প্রবেশ করলে Immigrant (অভিবাসী)।"
      ],
      [
        "Synonym",
        "A synonym of the word ‘crepuscular’ is–",
        [
          "nocturnal",
          "diurnal",
          "cathemeral",
          "twilit"
        ],
        3,
        "Crepuscular অর্থ গোধূলি বা সন্ধ্যাকালীন আবছা আলো; এর সমার্থক twilit (গোধূলি-আলোকিত)।"
      ],
      [
        "One word",
        "A very large building in which aircraft are housed is called a/an–",
        [
          "terminal",
          "aerodrome",
          "hanger",
          "hangar"
        ],
        3,
        "বিমান রাখা বা মেরামতের বড় ঘরকে Hangar বলে (আর hanger হলো কাপড় ঝোলানোর হ্যাঙ্গার)।"
      ],
      [
        "Paragraph",
        "An element required in a paragraph for smooth flow of ideas is called a–",
        [
          "transition sentence",
          "topic sentence",
          "supporting sentence",
          "concluding sentence"
        ],
        0,
        "প্যারাগ্রাফে এক ভাব থেকে অন্য ভাবে মসৃণভাবে যাওয়ার সেতুবন্ধন তৈরি করে Transition sentence।"
      ],
      [
        "Voice",
        "‘The villagers believed that he was an honest leader.’ Passive form of this sentence is:",
        [
          "He was believed to be an honest leader",
          "He was believed to have been an honest leader",
          "He has been believed to be an honest leader",
          "He was believed he was an honest leader"
        ],
        0,
        "Personal passive-এ clause-এর subject (He) সামনে আসে এবং was থাকায় to be যুক্ত হয়ে He was believed to be an honest leader হয়।"
      ],
      [
        "Antonym",
        "What is the antonym of ‘percipience’?",
        [
          "shrewdness",
          "dullness",
          "discerning",
          "astuteness"
        ],
        1,
        "Percipience অর্থ সূক্ষ্মদর্শিতা বা প্রখর অন্তর্দৃষ্টি; এর বিপরীত শব্দ dullness (নির্বুদ্ধিতা/জড়তা)।"
      ],
      [
        "Spelling",
        "Pick the correctly spelt word–",
        [
          "conscientius",
          "consientious",
          "concientious",
          "conscientious"
        ],
        3,
        "সঠিক বানান conscientious (বিবেকবান বা দায়িত্বশীল)।"
      ],
      [
        "Literature",
        "In William Shakespeare’s play As You Like It, the Seven Ages of Man speech was delivered by–",
        [
          "Oliver",
          "Orlando",
          "Jaques",
          "Rosalind"
        ],
        2,
        "William Shakespeare-এর ‘As You Like It’ নাটকে দার্শনিক চরিত্র Jaques জীবনের সাতটি স্তর বা ‘Seven Ages of Man’ নিয়ে এই কালজয়ী সংলাপটি দেন, যেখানে মানুষের জন্ম থেকে বার্ধক্য পর্যন্ত জীবনকে একটি নাটকের মঞ্চের সাথে তুলনা করা হয়েছে।"
      ],
      [
        "Literature",
        "‘Let me not to the marriage of true minds/Admit impediments; love is not love/Which alters when it alteration finds’. Lines taken from a sonnet by ____.",
        [
          "Spencer",
          "Petrarch",
          "Shakespeare",
          "Donne"
        ],
        2,
        "পঙক্তিগুলো William Shakespeare-এর বিখ্যাত ‘Sonnet 116’ থেকে নেওয়া; এখানে কবি বুঝিয়েছেন, সময় বা পরিস্থিতি বদলালেও প্রকৃত ভালোবাসা কখনো বদলায় না, বরং ধ্রুবতারার মতো অটল থাকে।"
      ],
      [
        "Literature",
        "Which of these works contains a defence of the right of freedom of speech and expression?",
        [
          "Holy Living and Holy Dying",
          "Areopagitica",
          "Religio Medici",
          "A Free Man’s Worship"
        ],
        1,
        "John Milton ১৬৪৪ সালে সংবাদপত্র ও মত প্রকাশের স্বাধীনতার পক্ষে তাঁর বিখ্যাত গদ্যরচনা ‘Areopagitica’ রচনা করেন।"
      ],
      [
        "Literature",
        "In Gulliver’s Travels, which of these traits Swift does not show in his depiction of the land of the Lilliput?",
        [
          "pride",
          "lies",
          "peace & wisdom",
          "silly rules"
        ],
        2,
        "Jonathan Swift-এর ‘Gulliver’s Travels’ উপন্যাসে লিলিপুটদের সমাজে অহংকার (pride), মিথ্যাচার (lies) ও হাস্যকর নিয়ম (silly rules) থাকলেও শান্তি ও প্রজ্ঞা (peace & wisdom) ছিল না।"
      ],
      [
        "Literature",
        "The killing of albatross in The Rime of the Ancient Mariner was indicative of–",
        [
          "a trigger-happy Mariner",
          "the essential irrationality of man",
          "a superstitious Mariner",
          "the Mariner as a skillful fowler"
        ],
        1,
        "S. T. Coleridge-এর ‘The Rime of the Ancient Mariner’ কবিতায় কোনো কারণ ছাড়াই শুভ লক্ষণের প্রতীক অ্যালবাট্রস পাখিটিকে হত্যা করা মানুষের অযৌক্তিক ও ধ্বংসাত্মক প্রবৃত্তির (essential irrationality of man) প্রতীক।"
      ],
      [
        "Literature",
        "‘Poetry is the spontaneous overflow of powerful feeling: it takes its origin from emotion recollected in tranquility’ is a statement ascribed to–",
        [
          "Coleridge",
          "William Wordsworth",
          "TS Eliot",
          "IA Richards"
        ],
        1,
        "William Wordsworth ১৮০০ সালে প্রকাশিত তাঁর ‘Preface to Lyrical Ballads’-এ কবিতার এই কালজয়ী সংজ্ঞাটি দেন—শান্ত মনে পুরনো গভীর আবেগ রোমন্থন থেকেই কবিতার জন্ম হয়।"
      ],
      [
        "Literature",
        "Which of these is not characteristic of English Romantic Poetry?",
        [
          "Ordinary life",
          "Everyday language",
          "Expression of feelings rather than action or plot",
          "Inane and gaudy phraseology"
        ],
        3,
        "রোমান্টিক যুগের কবিরা সাধারণ মানুষের জীবন, সহজ ভাষা ও আবেগকে প্রাধান্য দিতেন; কৃত্রিম ও অর্থহীন শব্দচয়ন (Inane and gaudy phraseology) তাঁরা বর্জন করেছিলেন।"
      ],
      [
        "Literature",
        "The lines ‘A Book of Verses underneath the Bough,/A Jug of Wine, a Loaf of Bread -and Thou/Beside me singing in the Wilderness...’ are taken from a famous translation work by-",
        [
          "Scott Fitzgerald",
          "Edward Fitzgerald",
          "William Fitzgerald",
          "Gerald Fitzgerald"
        ],
        1,
        "পঙক্তিগুলো পারস্যের কবি ওমর খৈয়ামের রুবাইয়াত অবলম্বনে Edward Fitzgerald অনূদিত ‘Rubaiyat of Omar Khayyam’ থেকে নেওয়া, যেখানে প্রিয়জনের সান্নিধ্যে বর্তমান মুহূর্তকে উপভোগ করার আনন্দ ফুটে উঠেছে।"
      ],
      [
        "Literature",
        "In which of these poems did Matthew Arnold express a pessimistic worldview, reflecting on a world full of conflicts and lacking in joy, evincing an implicit criticism of Victorian era’s aggressive spirit?",
        [
          "Scholar Gipsy",
          "Dover Beach",
          "Rugby Chapel",
          "Immortality"
        ],
        1,
        "Matthew Arnold তাঁর ‘Dover Beach’ কবিতায় ভিক্টোরিয়ান যুগের বিশ্বাসহীনতা, আনন্দহীনতা ও সংঘাতময় পৃথিবীর এক বিষণ্ণ চিত্র তুলে ধরেছেন।"
      ],
      [
        "Literature",
        "Which novel chronicles intense, destructive love fueling multigenerational cruelty & obsession?",
        [
          "Jane Eyre",
          "Emma",
          "Wuthering Heights",
          "Persuasion"
        ],
        2,
        "Emily Brontë-এর একমাত্র উপন্যাস ‘Wuthering Heights’-এ হিথক্লিফ ও ক্যাথারিনের তীব্র ভালোবাসা, মোহ ও প্রতিশোধের আগুন কীভাবে প্রজন্মের পর প্রজন্মকে ধ্বংস করে, তা ফুটে উঠেছে।"
      ],
      [
        "Literature",
        "Which play is filled with nonsensical conversations, meaningless dialogues, and characters who often become forgetful?",
        [
          "Pygmalion",
          "The Skin Game",
          "Waiting for Godot",
          "Candida"
        ],
        2,
        "Samuel Beckett-এর অ্যাবসার্ড নাটক ‘Waiting for Godot’-এ চরিত্রগুলোর অর্থহীন সংলাপ ও স্মৃতিভ্রমের মাধ্যমে মানুষের অস্তিত্বের সংকট ও জীবনের লক্ষ্যহীনতা ফুটিয়ে তোলা হয়েছে।"
      ],
      [
        "Literature",
        "Themes like racial prejudice, oppressive power dynamics, unbridgeable gulf between Eastern & Western cultures, etc. are best exemplified in–",
        [
          "Shadow of the Moon by MM Kaye",
          "Bhowani Junction by John Masters",
          "Kim by Rudyard Kipling",
          "A Passage to India by EM Forster"
        ],
        3,
        "E. M. Forster-এর ‘A Passage to India’ উপন্যাসে ব্রিটিশ শাসিত ভারতে জাতিগত বৈষম্য এবং প্রাচ্য ও পাশ্চাত্য সংস্কৃতির মধ্যকার দুস্তর ব্যবধান ফুটে উঠেছে।"
      ]
    ]
  },
  {
    "exam": "49th BCS Special",
    "items": [
      [
        "Parts of speech",
        "‘After lunch we went for a leisurely stroll.’ Here ‘leisurely’ is a/an—",
        [
          "adverb",
          "adjective",
          "noun",
          "conjunction"
        ],
        1,
        "stroll (noun)-এর আগে বসে তাকে modify করায় ‘leisurely’ এখানে Adjective।"
      ],
      [
        "Verb",
        "Someone sneezed loudly at the back of the hall. In this sentence the verb ‘sneezed’ is –",
        [
          "causative",
          "intransitive",
          "transitive",
          "factitive"
        ],
        1,
        "‘sneezed’ verb-টির কোনো Object নেই, তাই এটি Intransitive verb।"
      ],
      [
        "Gerund",
        "‘They talked about going on a vacation.’ Here ‘going’ is a/an–",
        [
          "participle",
          "infinitive",
          "verbal noun",
          "gerund"
        ],
        3,
        "Preposition (about)-এর পরে বসে Noun-এর কাজ করায় ‘going’ একটি Gerund।"
      ],
      [
        "Parts of speech",
        "Select the sentence in which ‘better’ is an adverb:",
        [
          "We’re helping for better weather tomorrow.",
          "Sound travels better in water than in air.",
          "It’s hard to decide which one is better.",
          "He joined the gym to better his health."
        ],
        1,
        "এখানে ‘better’ শব্দটি verb (travels)-কে modify করছে, তাই এটি Adverb।"
      ],
      [
        "Preposition",
        "‘We work every day except Friday.’ In this sentence ‘except’ is a/an–",
        [
          "adjective",
          "noun",
          "preposition",
          "pronoun"
        ],
        2,
        "Noun (Friday)-এর আগে বসে বাক্যের অন্য অংশের সাথে সম্পর্ক স্থাপন করায় এটি Preposition।"
      ],
      [
        "Gender",
        "Which gender is the noun ‘neighbour’?",
        [
          "Masculine",
          "Feminine",
          "Neuter",
          "Common"
        ],
        3,
        "‘Neighbour’ (প্রতিবেশী) নারী ও পুরুষ উভয়কেই বোঝায়, তাই এটি Common gender।"
      ],
      [
        "Number",
        "Identify the word that can be used as both singular and plural",
        [
          "light",
          "shot",
          "criterion",
          "cannon"
        ],
        3,
        "‘Cannon’ (কামান)-এর Singular ও Plural রূপ একই।"
      ],
      [
        "Clause",
        "“We know [[that the earth is a planet]]” The underlined part is a/an–",
        [
          "noun clause",
          "adverbial clause",
          "adjective clause",
          "principal clause"
        ],
        0,
        "Clause-টি মূল verb (know)-এর Object হিসেবে ব্যবহৃত হওয়ায় এটি Noun clause।"
      ],
      [
        "Idiom",
        "The idiom ‘icing on the cake’ means–",
        [
          "a slice of the cake",
          "an attractive but unnecessary addition",
          "an attractive service",
          "an attractive and essential enhancement"
        ],
        1,
        "এর অর্থ ভালোর ওপর বাড়তি আকর্ষণীয় পাওনা (যা অপরিহার্য নয়)।"
      ],
      [
        "Idiom",
        "Fill in the blanks with appropriate words: ‘Selina knocked it ___ the park with her performance in culinary art’",
        [
          "outside",
          "out of",
          "inside",
          "off"
        ],
        1,
        "Knock it out of the park idiom-টির অর্থ দারুণ সাফল্য অর্জন করা।"
      ],
      [
        "Spelling",
        "Identify the incorrect spelling:",
        [
          "diletante",
          "homonym",
          "cromulent",
          "accubation"
        ],
        0,
        "সঠিক বানান dilettante (ডাবল 't' হবে)।"
      ],
      [
        "Sentence",
        "Identify the compound sentence:",
        [
          "Either you do it or you will be fined",
          "Unless you do it, you will be fined",
          "Do it or I shall fine you",
          "You have to do it, otherwise I will fine you"
        ],
        2,
        "Coordinating conjunction (or) দুটি স্বাধীন clause যুক্ত করায় এটি Compound sentence।"
      ],
      [
        "Spelling",
        "Pick the correctly spelt word–",
        [
          "conscientius",
          "consientious",
          "concientious",
          "conscientious"
        ],
        3,
        "সঠিক বানান conscientious (বিবেকবান)।"
      ],
      [
        "Synonym",
        "Choose the synonym for ‘fright’:",
        [
          "placidity",
          "composure",
          "apprehension",
          "equanimity"
        ],
        2,
        "‘Fright’ অর্থ ভয়/আতঙ্ক; সমার্থক শব্দ apprehension।"
      ],
      [
        "One word",
        "A person who leaves his/her own country to settle permanently in another is called a/an–",
        [
          "immigrant",
          "expatriate",
          "emigrant",
          "migrant"
        ],
        2,
        "নিজ দেশ ছেড়ে অন্য দেশে স্থায়ী হলে Emigrant।"
      ]
    ]
  },
  {
    "exam": "48th BCS Special",
    "items": [
      [
        "Parts of speech",
        "“She works [[hard]].” What part of speech is the underlined word?",
        [
          "Adjective",
          "Adverb",
          "Verb",
          "Noun"
        ],
        1,
        "‘hard’ শব্দটি ‘works’ (verb)-কে modify করে কাজের ধরন বোঝাচ্ছে, তাই এটি Adverb।"
      ],
      [
        "Preposition",
        "She succeeded ____ her good work.",
        [
          "because",
          "since",
          "because of",
          "as"
        ],
        2,
        "শূন্যস্থানের পর পূর্ণাঙ্গ clause না থেকে noun phrase (her good work) থাকায় prepositional phrase হিসেবে 'because of' বসবে।"
      ],
      [
        "Idiom",
        "What is the meaning of ‘French Leave’?",
        [
          "Leave on holidays",
          "Spending time in France",
          "Leave without permission",
          "Emergency leave"
        ],
        2,
        "'French Leave' একটি idiom, যার অর্থ অনুমতি না নিয়ে বা কাউকে না জানিয়ে ছুটি কাটানো বা প্রস্থান করা।"
      ],
      [
        "Idiom",
        "What does the idiom “take someone to task” means?",
        [
          "To give someone a task to do",
          "To praise someone for his task",
          "To rebuke someone",
          "To appoint someone"
        ],
        2,
        "'Take someone to task' idiom-টির অর্থ কোনো ভুলের জন্য কাউকে কঠোরভাবে তিরস্কার বা ভর্ৎসনা করা (to rebuke)।"
      ],
      [
        "Preposition",
        "Do you know the solution ____ the problem?",
        [
          "of",
          "for",
          "about",
          "to"
        ],
        3,
        "Appropriate preposition হিসেবে 'solution'-এর পর সর্বদা 'to' বসে (solution to a problem)।"
      ],
      [
        "Sentence correction",
        "Choose the correct sentence.",
        [
          "He resembles like his father.",
          "He resembles with his father.",
          "He resembles his father.",
          "He resembles similar to his father."
        ],
        2,
        "Resemble (সদৃশ হওয়া) একটি transitive verb, তাই এর পর সরাসরি object বসে; মাঝখানে with, like বা similar বসে না।"
      ],
      [
        "Sentence correction",
        "Choose the correct sentence.",
        [
          "Where have you born?",
          "Where are you born?",
          "Where were you born?",
          "Where did you born?"
        ],
        2,
        "জন্মগ্রহণ করা একটি অতীত ঘটনা এবং passive sense-এ ব্যবহৃত হয়, তাই Past Indefinite Tense-এ 'Where were you born?' সঠিক।"
      ],
      [
        "Parallelism",
        "I love reading books and ____ football.",
        [
          "to play",
          "play",
          "playing",
          "to have played"
        ],
        2,
        "Parallelism অনুযায়ী conjunction 'and'-এর আগে 'reading' (gerund) থাকায় পরেও একই রূপ 'playing' বসবে।"
      ],
      [
        "Infinitive",
        "____ others is a great deed.",
        [
          "To help",
          "Help",
          "To helping",
          "To have helped"
        ],
        0,
        "বাক্যের শুরুতে Subject হিসেবে কাজ করতে verb-এর আগে 'to' বসে Infinitive (To help) গঠিত হয়।"
      ],
      [
        "Tense",
        "These books ____ me.",
        [
          "belongs to",
          "belong to",
          "are belonged by",
          "belongs by"
        ],
        1,
        "'Belong' একটি stative verb (continuous হয় না) এবং subject 'These books' plural হওয়ায় verb-এ s/es ছাড়া 'belong to' বসবে।"
      ],
      [
        "Agreement",
        "He as well as his parents ____ spending vacation abroad.",
        [
          "are",
          "is",
          "will",
          "can"
        ],
        1,
        "'as well as' দ্বারা দুটি subject যুক্ত হলে প্রথম subject ('He' - singular) অনুযায়ী singular verb 'is' বসে।"
      ],
      [
        "Sentence",
        "What type of sentence is “Do or die.”?",
        [
          "Complex",
          "Simple",
          "Compound",
          "Exclamatory"
        ],
        2,
        "Coordinating conjunction ('or') দ্বারা দুটি স্বাধীন clause (You do / You die) যুক্ত হওয়ায় এটি Compound sentence।"
      ],
      [
        "Voice",
        "The passive form of the sentence, “Who did the work?” is–",
        [
          "By whom the work was done?",
          "Whom had the work done by",
          "By whom was the work done?",
          "Who was the work done?"
        ],
        2,
        "'Who' যুক্ত Past Indefinite প্রশ্নবোধক বাক্যকে passive করতে শুরুতে 'By whom + was + subject + V3 + ?' বসে।"
      ],
      [
        "Spelling",
        "Choose the correct spelling.",
        [
          "Repeatition",
          "Repeatation",
          "Repetition",
          "Ripitetion"
        ],
        2,
        "সঠিক বানান Repetition (re-pe-ti-tion), যার অর্থ পুনরাবৃত্তি।"
      ],
      [
        "Synonym",
        "The synonym of the word ‘spectacular’ is:",
        [
          "ugly",
          "spacious",
          "spatial",
          "breathtaking"
        ],
        3,
        "'Spectacular' অর্থ চমকপ্রদ বা জমকালো; এর সমার্থক শব্দ 'breathtaking' (চোখ ধাঁধানো বা অসাধারণ)।"
      ]
    ]
  },
  {
    "exam": "47th BCS",
    "items": [
      [
        "Number",
        "Which one has the identical singular and plural form?",
        [
          "Memorandum",
          "Stimulus",
          "Dice",
          "Oasis"
        ],
        2,
        "আধুনিক ইংরেজিতে 'Dice' শব্দটির singular এবং plural রূপ একই (বাকিগুলোর plural যথাক্রমে Memoranda, Stimuli, Oases)।"
      ],
      [
        "Parts of speech",
        "Select the sentence in which ‘fast’ is an adverb:",
        [
          "Don’t drive so fast!",
          "Technology is expanding at a fast pace",
          "Muslims fast during Ramadan.",
          "Ushashi went on a 24-hour fast to detox."
        ],
        0,
        "এখানে 'fast' শব্দটি 'drive' (verb)-কে modify করছে অর্থাৎ কীভাবে চালাবে তা বোঝাচ্ছে, তাই এটি Adverb।"
      ],
      [
        "Parts of speech",
        "‘It was a cowardly attack on a defenceless man.’ Here ‘cowardly’ is/an–",
        [
          "adverb",
          "adjective",
          "conjunction",
          "noun"
        ],
        1,
        "Noun (coward)-এর সাথে 'ly' যুক্ত হয়ে 'cowardly' গঠিত হয়েছে এবং এটি 'attack' (noun)-কে modify করায় এটি Adjective।"
      ],
      [
        "Preposition",
        "‘The river flows past the village.’ Here ‘past’ is a/an–",
        [
          "noun",
          "verb",
          "adverb",
          "preposition"
        ],
        3,
        "'past' শব্দটি noun ('the village')-এর আগে বসে বাক্যের অন্য অংশের সাথে দিক বা অবস্থানগত সম্পর্ক তৈরি করায় এটি Preposition।"
      ],
      [
        "Verb",
        "‘Ihana sleeps only for four hours a night.’ In this sentence the verb ‘sleeps’ is–",
        [
          "causative",
          "intransitive",
          "transitive",
          "factitive"
        ],
        1,
        "'sleeps' verb-টির কোনো Object নেই ('কী' বা 'কাকে' প্রশ্নের উত্তর মেলে না), তাই এটি Intransitive verb।"
      ],
      [
        "Preposition",
        "Fill in the blank with the appropriate preposition: ‘She was married ____ a rich man.’",
        [
          "with",
          "to",
          "of",
          "off"
        ],
        1,
        "কারো সাথে বিবাহিত সম্পর্ক বোঝাতে 'married'-এর পর appropriate preposition হিসেবে 'to' বসে।"
      ],
      [
        "Gender",
        "Which gender is the word ‘sibling’?",
        [
          "Masculine",
          "Feminine",
          "Neuter",
          "Common"
        ],
        3,
        "'Sibling' অর্থ ভাই বা বোন—যা পুরুষ ও নারী উভয়কেই বোঝায়, তাই এটি Common gender।"
      ],
      [
        "Gerund",
        "He started teaching Hamlet. Here ‘teaching’ is a/an–",
        [
          "participle",
          "infinitive",
          "verbal noun",
          "gerund"
        ],
        3,
        "Verb ('started')-এর Object হিসেবে বসে Noun-এর কাজ করায় verb + ing যুক্ত 'teaching' একটি Gerund।"
      ],
      [
        "Participle",
        "‘We met Medha carrying a bouquet of red roses.’ Here ‘carrying’ is a/an–",
        [
          "gerund",
          "infinitive",
          "verbal noun",
          "participle"
        ],
        3,
        "'carrying' শব্দটি 'Medha' (noun)-এর চলমান অবস্থা বর্ণনা করছে বা modify করছে, তাই এটি Present Participle।"
      ],
      [
        "Idiom",
        "The idiom ‘smell a rat’ means to–",
        [
          "detect bad smell",
          "be in a bad mood",
          "suspect something wrong",
          "see hidden meaning"
        ],
        2,
        "'Smell a rat' idiom-টির অর্থ কোনো অসৎ উদ্দেশ্য বা ষড়যন্ত্রের আভাস পেয়ে সন্দেহ করা (suspect something wrong)।"
      ],
      [
        "Clause",
        "Tell me frankly [[why you did this]]. The underlined part is a/an–",
        [
          "adjective clause",
          "noun clause",
          "adverbial clause",
          "adverbial phrase"
        ],
        1,
        "'why you did this' অংশটি মূল verb 'tell'-এর Object হিসেবে ('কী' প্রশ্নের উত্তর দেয়) বসেছে, তাই এটি Noun clause।"
      ],
      [
        "Sentence",
        "‘Five years have passed since his father died’. Identify the correct simple form of the sentence from the following options–",
        [
          "His father has died five years ago.",
          "His father died five years ago.",
          "His father has died for five years.",
          "His father died since five years."
        ],
        1,
        "Simple sentence-এ একটিমাত্র finite verb থাকে এবং 'ago' থাকলে Past Indefinite Tense হয়—তাই 'His father died five years ago.' সঠিক।"
      ],
      [
        "Spelling",
        "Find out the correctly spelt word:",
        [
          "reminiscence",
          "reminescense",
          "reminicence",
          "remininecne"
        ],
        0,
        "সঠিক বানান reminiscence (re-mi-nis-cence), যার অর্থ স্মৃতিচারণ বা অতীতস্মরণ।"
      ],
      [
        "Synonym",
        "Select the synonym for ‘inclement’:",
        [
          "affable",
          "mild",
          "rough",
          "genial"
        ],
        2,
        "'Inclement' অর্থ প্রতিকূল বা রুক্ষ আবহাওয়া; এর সমার্থক শব্দ 'rough' (বাকিগুলো বিপরীত বা ভিন্ন অর্থবোধক)।"
      ],
      [
        "Antonym",
        "Choose the antonym of ‘controversy’:",
        [
          "contention",
          "bickering",
          "unanimity",
          "dispute"
        ],
        2,
        "'Controversy' অর্থ বিতর্ক বা মতবিরোধ; এর বিপরীত শব্দ 'unanimity' (ঐকমত্য বা সর্বসম্মতি)।"
      ]
    ]
  },
  {
    "exam": "46th BCS",
    "items": [
      [
        "Spelling",
        "Identify the correctly spelt word.",
        [
          "Horroscope",
          "Pneumonia",
          "Occassion",
          "Embarass"
        ],
        1,
        "সঠিক বানান Pneumonia (শুরুতে অনুচ্চারিত 'P' থাকে)। অন্যগুলোর শুদ্ধ রূপ Horoscope, Occasion, Embarrass।"
      ],
      [
        "Sentence correction",
        "Identify the correct sentence:",
        [
          "She speaks English like English",
          "She speaks the English like English",
          "She speaks the English like the English",
          "She speaks English like the English"
        ],
        3,
        "ভাষার নামের আগে article বসে না (English), কিন্তু জাতি বোঝাতে নামের আগে 'the' বসে (the English = ইংরেজ জাতি)।"
      ],
      [
        "Sentence correction",
        "Choose the correct sentence:",
        [
          "He discussed the matter.",
          "He discussed about the mater.",
          "He discussed on the matter.",
          "None of the above."
        ],
        0,
        "'Discuss' একটি transitive verb যার অর্থই কোনো বিষয় নিয়ে আলোচনা করা; তাই এর পর সরাসরি object বসে (about বা on বসে না)।"
      ],
      [
        "Gerund",
        "The submarine dipped to avoid ___ by the enemy plane.",
        [
          "see",
          "seeing",
          "being seen",
          "seen"
        ],
        2,
        "'Avoid'-এর পর gerund (verb + ing) বসে এবং বাক্যটি passive sense ('অন্যের দ্বারা দেখা হওয়া') বোঝানোয় 'being seen' সঠিক।"
      ],
      [
        "Gerund",
        "In fear of ___ he escaped elsewhere.",
        [
          "arresting",
          "arrested",
          "being arrested",
          "having arrested"
        ],
        2,
        "Preposition ('of')-এর পর gerund বসে এবং অন্যের দ্বারা গ্রেপ্তার হওয়ার ভয় (passive sense) বোঝানোয় 'being arrested' সঠিক।"
      ],
      [
        "Modal",
        "I didn't follow who passed by me. It ___ Shajib.",
        [
          "were",
          "must be",
          "might be",
          "was"
        ],
        2,
        "অতীতের কোনো ঘটনা সম্পর্কে নিশ্চিত না হয়ে দুর্বল অনুমান বা সম্ভাবনা প্রকাশ করতে 'might be' ব্যবহৃত হয়।"
      ],
      [
        "Sentence",
        "Identify the imperative sentence:",
        [
          "Shut up!",
          "Shahin is playing football.",
          "I shall cook dinner now.",
          "What is your name?"
        ],
        0,
        "আদেশ, উপদেশ বা নিষেধ বোঝাতে মূল verb দিয়ে শুরু হওয়া বাক্যটি Imperative sentence ('Shut up!')।"
      ],
      [
        "Sentence",
        "‘Walk fast lest you should miss the train’. This is a–",
        [
          "Simple sentence",
          "compound sentence",
          "Complex sentence",
          "Interrogative sentence"
        ],
        2,
        "Subordinating conjunction ('lest') দ্বারা দুটি clause যুক্ত হওয়ায় এটি একটি Complex sentence।"
      ],
      [
        "Voice",
        "She played on the flute. Passive form is–",
        [
          "The flute was played by her.",
          "The flute was played on by her.",
          "The flute was played to her.",
          "The flute was being played by her."
        ],
        1,
        "Group verb ('play on') যুক্ত Past Indefinite বাক্যকে passive করতে verb-এর V3-এর সাথে preposition ('on') অপরিবর্তিত থাকে।"
      ],
      [
        "Voice",
        "Identify the passive form of the following sentence: “Who has broken this jug?”",
        [
          "By whom has this jug been broken?",
          "By whom has this jug broken?",
          "By whom this jug has been broken?",
          "Whom has this jug been broken?"
        ],
        0,
        "'Who' যুক্ত Present Perfect প্রশ্নবোধক বাক্যকে passive করতে 'By whom + has + subject + been + V3 + ?' বসে।"
      ],
      [
        "Antonym",
        "Antonym for Adieu–",
        [
          "Farewell",
          "Good bye",
          "Hello",
          "Valediction"
        ],
        2,
        "'Adieu' অর্থ বিদায় (farewell/good bye); এর বিপরীত শব্দ 'Hello' (স্বাগত সম্ভাষণ)।"
      ],
      [
        "Synonym",
        "The synonym of ‘altitude’ is–",
        [
          "height",
          "width",
          "length",
          "depth"
        ],
        0,
        "'Altitude' অর্থ উচ্চতা; এর সমার্থক শব্দ 'height'।"
      ],
      [
        "One word",
        "A number of singers in a church is called–",
        [
          "Choir",
          "Cast",
          "Claque",
          "Clump"
        ],
        0,
        "গির্জায় সমবেত সংগীতশিল্পীদের দলকে 'Choir' বলা হয়।"
      ],
      [
        "Tense",
        "Samin is my colleague. I ____ him for ten years.",
        [
          "know",
          "knew",
          "have known",
          "have been known"
        ],
        2,
        "'Know' একটি stative verb (continuous হয় না), তাই নির্দিষ্ট সময়কাল ('for ten years') উল্লেখ থাকলেও Present Perfect Tense ('have known') হয়।"
      ],
      [
        "Preposition",
        "The snow swirls ____ the valley.",
        [
          "up",
          "in",
          "down",
          "through"
        ],
        2,
        "উপত্যকার ওপর থেকে নিচের দিকে ঘূর্ণি আকারে তুষার নেমে আসার গতি বোঝাতে 'swirl down' ব্যবহৃত হয়।"
      ],
      [
        "Preposition",
        "There is a coffee shop ____ the street.",
        [
          "at",
          "on",
          "before",
          "across"
        ],
        3,
        "রাস্তার ঠিক বিপরীত পাশে বা ওপারে অবস্থান বোঝাতে 'across the street' ব্যবহৃত হয়।"
      ],
      [
        "Narration",
        "Identify the correct sentences:",
        [
          "He has said to me that I will go but you will stay there in Dhaka.",
          "He has told me that he will go but I will stay here in Dhaka.",
          "He has told me that I would go but you would stay there in Dhaka.",
          "He has told me that he would go but I would stay here in Dhaka."
        ],
        1,
        "Reporting verb ('has told') Present Perfect-এ থাকায় indirect speech-এ tense অপরিবর্তিত থাকবে ('will') এবং শুধু person ('he', 'I') পরিবর্তিত হবে।"
      ],
      [
        "Voice",
        "Identify the correct sentences:",
        [
          "The room was darkened by switching off all the lights.",
          "The room was darkened switching off all the lights.",
          "The room was darkened to switch off all the lights.",
          "Switching off all the lights the room was darkened."
        ],
        0,
        "কাজটি কোন মাধ্যমে বা উপায়ে সম্পন্ন হয়েছে তা বোঝাতে Past Indefinite Passive-এ 'by + gerund' ('by switching off') ব্যবহৃত হয়।"
      ],
      [
        "Conditional",
        "Identify the correct sentences:",
        [
          "Had you been there on time, you could have had the information.",
          "If you had been there on time, you could have the information.",
          "If you had been there on time, you might get the information.",
          "Had been you there, you could have got the informaiton."
        ],
        0,
        "3rd Conditional-এর inversion রূপ 'Had + Subject + V3' হলে পরবর্তী অংশে 'could have + V3' ('could have had') বসে।"
      ],
      [
        "Determiner",
        "Identify the correct sentences:",
        [
          "There are trees on the both sides of the road.",
          "There are trees on both the sides of the road.",
          "There are trees, on both side of the road.",
          "There are trees on either sides of the road."
        ],
        1,
        "'Both'-এর পর article 'the' এবং plural noun বসে; তাই সঠিক গঠন 'both the sides'।"
      ],
      [
        "Antonym",
        "The antonym of ‘boisterous’ is–",
        [
          "noisy",
          "quit",
          "unruly",
          "cheerful"
        ],
        1,
        "'Boisterous' অর্থ কোলাহলপূর্ণ বা হইচইপূর্ণ; এর বিপরীত শব্দ 'quiet' (বইয়ে মুদ্রণজনিত কারণে 'quit' ছাপা হয়েছে—যাচাইযোগ্য)।"
      ],
      [
        "One word",
        "‘Plagiarism’ means–",
        [
          "the act of using someones else's idea as one's own.",
          "the act of planning everything beforehand.",
          "the act of playing a musical instrument.",
          "the act of dealing with forgery."
        ],
        0,
        "'Plagiarism' (কুম্ভীলকবৃত্তি) অর্থ অন্যের লেখা বা চিন্তা নিজের নামে চালিয়ে দেওয়া।"
      ]
    ]
  },
  {
    "exam": "45th BCS",
    "items": [
      [
        "Idiom",
        "The phrase “Achilles heel” means–",
        [
          "a strong point",
          "a strong solution",
          "a weak point",
          "a permanent solution"
        ],
        2,
        "'Achilles heel' একটি idiom, যার অর্থ কারো দুর্বল দিক বা স্পর্শকাতর দুর্বল জায়গা (a weak point)।"
      ],
      [
        "GK",
        "‘Black Death’ is the name of a–",
        [
          "fever",
          "black fever",
          "plague pandemic",
          "death of black people"
        ],
        2,
        "'Black Death' হলো চতুর্দশ শতাব্দীতে ইউরোপে ছড়িয়ে পড়া ভয়াবহ প্লেগ মহামারির (plague pandemic) নাম।"
      ],
      [
        "Preposition",
        "He does not adhere ____ any principle.",
        [
          "by",
          "in",
          "at",
          "to"
        ],
        3,
        "কোনো নীতি বা আদর্শ মেনে চলা বোঝাতে 'adhere'-এর পর appropriate preposition হিসেবে 'to' বসে।"
      ],
      [
        "Preposition",
        "The train is running ____ forty miles an hour.",
        [
          "on",
          "to",
          "at",
          "for"
        ],
        2,
        "গতির হার (speed) বা দর বোঝাতে সংখ্যাবাচক পরিমাপের আগে 'at' বসে (running at forty miles an hour)।"
      ],
      [
        "Preposition",
        "He divided the money ____ the two children.",
        [
          "between",
          "over",
          "among",
          "in between"
        ],
        0,
        "দুইজন ব্যক্তি বা দুটি বস্তুর মধ্যে কোনো কিছু ভাগ করা বোঝাতে 'between' ব্যবহৃত হয় (দুইয়ের অধিক হলে 'among' বসে)।"
      ],
      [
        "Preposition",
        "Anger may be compared ____ fire.",
        [
          "to",
          "within",
          "against",
          "into"
        ],
        0,
        "ভিন্নধর্মী দুটি জিনিসের (যেমন রাগ ও আগুন) মধ্যে তুলনা বোঝাতে 'compare to' ব্যবহৃত হয় (সমজাতীয় হলে 'compare with' বসে)।"
      ],
      [
        "Pronoun",
        "She insisted on ____ leaving the house.",
        [
          "be",
          "him",
          "himself",
          "his"
        ],
        3,
        "Gerund ('leaving')-এর ঠিক আগে pronoun বসলে তার possessive form ('his') ব্যবহৃত হয়।"
      ],
      [
        "Phrasal verb",
        "When one makes a promise, one must not go ____ on it.",
        [
          "forward",
          "back",
          "by",
          "around"
        ],
        1,
        "'Go back on' একটি phrasal verb, যার অর্থ প্রতিশ্রুতি ভঙ্গ করা বা কথা দিয়ে কথা না রাখা।"
      ],
      [
        "Vocabulary",
        "No one can ____ that he is clever.",
        [
          "defy",
          "deny",
          "admire",
          "denounce"
        ],
        1,
        "'Deny' অর্থ কোনো সত্য অস্বীকার করা; বাক্যটির অর্থ—কেউ অস্বীকার করতে পারে না যে সে চতুর।"
      ],
      [
        "Vocabulary",
        "Put the right word in the blank. “He reached the ____ of his literary career.”",
        [
          "abattoir",
          "acme",
          "admonish",
          "abdicate"
        ],
        1,
        "'Acme' অর্থ সর্বোচ্চ চূড়া বা শিখর (zenith/pinnacle), যা সাহিত্যিক জীবনের সর্বোচ্চ সাফল্যের সাথে সামঞ্জস্যপূর্ণ।"
      ],
      [
        "Vocabulary",
        "Meteorology is related to–",
        [
          "concrete slabs",
          "motor vehicles",
          "weather forecasting",
          "motor neurone disease"
        ],
        2,
        "'Meteorology' (আবহাওয়াবিদ্যা) হলো বায়ুমণ্ডল, আবহাওয়া ও জলবায়ু পূর্বাভাস (weather forecasting) সম্পর্কিত বিজ্ঞান।"
      ],
      [
        "One word",
        "Millennium is a period of –",
        [
          "100 year",
          "1000 year",
          "1 million year",
          "1 billion year"
        ],
        1,
        "'Millennium' অর্থ সহস্রাব্দ, অর্থাৎ ১০০০ বছরের সময়কাল (১০০ বছর হলো Century)।"
      ]
    ]
  },
  {
    "exam": "44th BCS",
    "items": [
      [
        "Noun",
        "What kind of noun is 'river'?",
        [
          "Material",
          "Collective",
          "Proper",
          "Common"
        ],
        3,
        "'River' দ্বারা পৃথিবীর যেকোনো নদীকে সাধারণভাবে বোঝানো হয় (নির্দিষ্ট নাম যেমন Padma হলে Proper noun হতো), তাই এটি Common noun।"
      ],
      [
        "Parts of speech",
        "The word 'vital' is a/an–",
        [
          "noun",
          "adverb",
          "adjective",
          "verb"
        ],
        2,
        "'Vital' অর্থ অপরিহার্য বা অত্যাবশ্যক, যা কোনো noun বা pronoun-এর গুণ বা অবস্থা প্রকাশ করে; তাই এটি Adjective।"
      ],
      [
        "Word form",
        "What is the verb form of the word 'ability'?",
        [
          "capable",
          "inability",
          "enable",
          "unable"
        ],
        2,
        "'Ability' (noun)-এর সাথে 'en-' prefix যুক্ত হয়ে গঠিত 'enable' (সক্ষম করা) হলো এর Verb রূপ।"
      ],
      [
        "Parts of speech",
        "'He could not win but learnt a lot.' Which part of speech is the word 'but'?",
        [
          "an adverb",
          "a verb",
          "in adjective",
          "a conjunction"
        ],
        3,
        "এখানে 'but' শব্দটি দুটি বিপরীতধর্মী ভাব বা clause-কে যুক্ত করেছে, তাই এটি Coordinating Conjunction।"
      ],
      [
        "Number",
        "What is the plural form of 'sheep'?",
        [
          "sheeps",
          "sheep",
          "sheepes",
          "sheepses"
        ],
        1,
        "'Sheep' (ভেড়া) শব্দটির Singular ও Plural রূপ একই থাকে; এর শেষে 's' বা 'es' যোগ হয় না।"
      ],
      [
        "Preposition",
        "Identify the appropriate preposition: Your opinion is identical ____ mine.",
        [
          "for",
          "in",
          "with",
          "by"
        ],
        2,
        "কোনো কিছুর সাথে হুবহু মিল বা অভিন্নতা বোঝাতে 'identical'-এর পর appropriate preposition হিসেবে 'with' বসে (কখনো 'to'-ও বসে, অপশনে 'with' সঠিক)।"
      ],
      [
        "Preposition",
        "Select the appropriate preposition: Are you doing anything special ____ the weekend?",
        [
          "at",
          "with",
          "on",
          "for"
        ],
        0,
        "ব্রিটিশ ইংরেজিতে সাপ্তাহিক ছুটির দিন বোঝাতে 'weekend'-এর আগে 'at' ব্যবহৃত হয় ('at the weekend')।"
      ],
      [
        "Idiom",
        "'By and large' means–",
        [
          "everywhere",
          "very large",
          "mostly",
          "far away"
        ],
        2,
        "'By and large' একটি idiom, যার অর্থ সামগ্রিকভাবে বা মোটের ওপর (mostly / on the whole)।"
      ],
      [
        "Phrasal verb",
        "'To get along with' means–",
        [
          "to adjust",
          "to interest",
          "to accompany",
          "to walk"
        ],
        0,
        "'Get along with' একটি phrasal verb, যার অর্থ কারো সাথে বা কোনো পরিস্থিতির সাথে মানিয়ে চলা বা সুসম্পর্ক বজায় রাখা (to adjust)।"
      ],
      [
        "Clause",
        "[[Sitting happily]], the chicken laid eggs. The underlined part is a/an–",
        [
          "noun clause",
          "subordinate clause",
          "independent clause",
          "coordinate clause"
        ],
        1,
        "'Sitting happily' মূলত 'While it was sitting happily'-এর সংক্ষিপ্ত রূপ (reduced clause), যা মূল বাক্যের ওপর নির্ভরশীল; তাই এটি Subordinate clause।"
      ],
      [
        "Spelling",
        "Which of the following words is spelt incorrectly?",
        [
          "reminescence",
          "glycerin",
          "idiosyncrasy",
          "lexicography"
        ],
        0,
        "প্রথম শব্দটির সঠিক বানান 'reminiscence' ('ne'-এর বদলে 'ni' হবে); বাকি তিনটি বানান সঠিক।"
      ],
      [
        "Sentence correction",
        "Identify the correct sentence:",
        [
          "The girl burst out tears.",
          "The girl burst into tears.",
          "The girl burst with tears.",
          "The girl bursted out tears."
        ],
        1,
        "হঠাৎ কান্নায় ভেঙে পড়া অর্থে appropriate group verb হলো 'burst into tears' (হাসিতে ফেটে পড়া হলে 'burst out laughing' হয়)।"
      ],
      [
        "Tense",
        "Choose the right form of verb: It is high time we (act) on the matter.",
        [
          "are acting",
          "acted",
          "have acted",
          "could act"
        ],
        1,
        "'It is time' বা 'It is high time'-এর পর subject থাকলে পরবর্তী verb-টির Past Indefinite রূপ ('acted') ব্যবহৃত হয়।"
      ],
      [
        "Voice",
        "Change the voice: 'Nobody trusts a traitor.'",
        [
          "A traitor is trusted.",
          "A traitor should not be trusted.",
          "Everybody hates a traitor.",
          "A traitor is not trusted by anybody."
        ],
        3,
        "Active voice-এর subject 'Nobody' থাকলে passive করার সময় বাক্যের নেতিবাচক অর্থ ঠিক রাখতে 'not + V3 + by anybody' বসে।"
      ],
      [
        "One word",
        "A speech full of too many words is–",
        [
          "a big speech",
          "maiden speech",
          "a verbose speech",
          "an unimportant speech"
        ],
        2,
        "প্রয়োজনের তুলনায় অতিরিক্ত শব্দবহুল বা বাগাড়ম্বরপূর্ণ বক্তৃতাকে 'Verbose speech' বলা হয়।"
      ],
      [
        "Phrase",
        "Fill in the gap: Birds fly ____ in the sky.",
        [
          "random",
          "at large",
          "at a stitch",
          "are long"
        ],
        1,
        "মুক্ত বা স্বাধীনভাবে বিচরণ করা অর্থে 'at large' phrase-টি ব্যবহৃত হয় ('Birds fly at large')।"
      ],
      [
        "Synonym",
        "Identify the correct synonym for the word 'magnanimous'.",
        [
          "unkind",
          "generous",
          "revengeful",
          "friendly"
        ],
        1,
        "'Magnanimous' অর্থ মহৎ বা উদার; এর সমার্থক শব্দ 'generous' (বদান্য বা উদার)।"
      ],
      [
        "Antonym",
        "What is the antonym for the word 'deformation'?",
        [
          "distortion",
          "contortion",
          "wholeness",
          "disfigurement"
        ],
        2,
        "'Deformation' অর্থ বিকৃতি বা আকার নষ্ট হওয়া; এর বিপরীত শব্দ 'wholeness' (পূর্ণতা বা অখণ্ডতা)।"
      ]
    ]
  },
  {
    "exam": "43rd BCS",
    "items": [
      [
        "Literature",
        "Where is the setting of the play 'Hamlet'?",
        [
          "France",
          "Italy",
          "England",
          "Denmark"
        ],
        3,
        "William Shakespeare-এর কালজয়ী ট্র্যাজেডি 'Hamlet'-এর কাহিনী ডেনমার্কের রাজপরিবার ও এলসিনোর (Elsinore) দুর্গকে কেন্দ্র করে আবর্তিত। মূল চরিত্র: Prince Hamlet, Ophelia, Claudius, Gertrude। শেক্সপিয়রের অন্য নাটকের পটভূমি: Macbeth (Scotland), Othello (Venice & Cyprus), King Lear (Ancient Britain), Julius Caesar (Ancient Rome), Romeo and Juliet (Verona, Italy)।"
      ],
      [
        "Literature",
        "What kind of play is 'Julius Caesar'?",
        [
          "romantic",
          "anti-romantic",
          "comedy",
          "historical"
        ],
        3,
        "'Julius Caesar' রোমান ইতিহাসের সত্য ঘটনার ওপর ভিত্তি করে রচিত একটি Historical Play (ঐতিহাসিক নাটক), যা একইসাথে একটি রাজনৈতিক ট্র্যাজেডিও বটে। শেক্সপিয়রের অন্যান্য ঐতিহাসিক নাটক: Richard II, Henry IV, Henry V।"
      ],
      [
        "Literature",
        "\"Better to reign in Hell, than serve in Heaven.\" — Who wrote this?",
        [
          "Geoffrey Chaucer",
          "Christopher Marlowe",
          "John Milton",
          "P. B. Shelley"
        ],
        2,
        "উক্তিটি Epic Poet John Milton (1608–1674)-এর মহাকাব্য 'Paradise Lost' (১২ খণ্ডে রচিত, Blank Verse)-এ Satan চরিত্রের সংলাপ। মিল্টনের উদ্দেশ্য ছিল 'To justify the ways of God to men'। তাঁর অন্যান্য সৃষ্টি: Paradise Regained, Lycidas (Elegy), Areopagitica, Samson Agonistes।"
      ],
      [
        "Literature",
        "Who wrote the play 'The Way of the World'?",
        [
          "William Shakespeare",
          "William Congreve",
          "Ben Jonson",
          "Oscar Wilde"
        ],
        1,
        "Restoration যুগের বিখ্যাত নাট্যকার William Congreve (Comedy of Manners-এর জন্য খ্যাত)-এর শ্রেষ্ঠ নাটক 'The Way of the World'। তাঁর অন্য নাটক: Love for Love, The Double Dealer, The Mourning Bride। অন্যদিকে Ben Jonson হলেন 'Comedy of Humours'-এর জনক।"
      ],
      [
        "Literature",
        "____ was both a poet and a painter.",
        [
          "John Keats",
          "Edmund Spenser",
          "William Blake",
          "John Donne"
        ],
        2,
        "William Blake (1757–1827) একাধারে কবি ও চিত্রশিল্পী ছিলেন। তাঁকে 'Precursor of Romanticism' বলা হয়। বিখ্যাত কাব্যগ্রন্থ: Songs of Innocence, Songs of Experience। অন্য অপশন: John Keats (Poet of Beauty), Edmund Spenser (Poet of Poets), John Donne (Father of Metaphysical Poetry)।"
      ],
      [
        "Literature",
        "Who is the poet of the poem 'Ozymandias'?",
        [
          "P. B. Shelley",
          "William Wordsworth",
          "S. T. Coleridge",
          "John Keats"
        ],
        0,
        "Revolutionary Poet P. B. Shelley রচিত 'Ozymandias' একটি বিখ্যাত Sonnet, যেখানে মিশরের প্রতাপশালী রাজা দ্বিতীয় রামসেসের ভগ্নমূর্তির মাধ্যমে ক্ষমতার ক্ষণস্থায়িত্ব ফুটিয়ে তোলা হয়েছে। শেলির অন্যান্য সৃষ্টি: Ode to the West Wind, To a Skylark, Adonais (Elegy), Prometheus Unbound (Lyrical Drama)।"
      ],
      [
        "Literature",
        "\"If Winter comes, can Spring be far behind?\" Who wrote this?",
        [
          "William Blake",
          "S. T. Coleridge",
          "Lord Byron",
          "P. B. Shelley"
        ],
        3,
        "পঙ্‌ক্তিটি P. B. Shelley-এর 'Ode to the West Wind' কবিতার শেষ চরণ। এখানে Winter দুঃখ-জরার প্রতীক এবং Spring নতুন আশা ও পুনর্জন্মের প্রতীক হিসেবে ব্যবহৃত হয়েছে।"
      ],
      [
        "Literature",
        "The most famous romantic poet of English literature is—",
        [
          "John Dryden",
          "Alexander Pope",
          "William Wordsworth",
          "T. S. Eliot"
        ],
        2,
        "১৭৯৮ সালে William Wordsworth ও S. T. Coleridge-এর যৌথ কাব্যগ্রন্থ 'Lyrical Ballads' প্রকাশের মাধ্যমে Romantic যুগের সূচনা হয়। Wordsworth-কে Poet of Nature, Lake Poet এবং Poet of Childhood বলা হয়। তিনি ১৮৪৩ সালে Poet Laureate নিযুক্ত হন।"
      ],
      [
        "Literature",
        "Who is the author of 'Jane Eyre'?",
        [
          "Charlotte Brontë",
          "Emily Brontë",
          "Jane Austen",
          "Mary Shelley"
        ],
        0,
        "'Jane Eyre' ভিক্টোরিয়ান যুগের লেখিকা Charlotte Brontë-এর একটি আত্মজীবনীমূলক গথিক উপন্যাস। তিনি 'Currer Bell' ছদ্মনামে লিখতেন। তাঁর বোন Emily Brontë ('Ellis Bell' ছদ্মনামে) লিখেছেন 'Wuthering Heights', আর Mary Shelley লিখেছেন প্রথম সায়েন্স ফিকশন 'Frankenstein'।"
      ],
      [
        "Literature",
        "'No Second Troy' is a—",
        [
          "short story",
          "novel",
          "poem",
          "drama"
        ],
        2,
        "'No Second Troy' আয়ারল্যান্ডের জাতীয় কবি W. B. Yeats (১৯২৩ সালে সাহিত্যে নোবেলজয়ী)-এর একটি বিখ্যাত কবিতা (Poem)। তিনি রবীন্দ্রনাথ ঠাকুরের 'Gitanjali'-এর ইংরেজি অনুবাদের ভূমিকা লিখেছিলেন। তাঁর আরও বিখ্যাত কবিতা: The Second Coming, Easter 1916, The Lake Isle of Innisfree, Sailing to Byzantium।"
      ],
      [
        "Literature",
        "O' Henry was from—",
        [
          "Canada",
          "America",
          "England",
          "Ireland"
        ],
        1,
        "বিখ্যাত ছোটগল্পকার O' Henry-এর প্রকৃত নাম William Sydney Porter। তিনি একজন আমেরিকান লেখক। তাঁর বিখ্যাত ছোটগল্প: The Gift of the Magi, Cabbages and Kings, Roads of Destiny।"
      ],
      [
        "Literature",
        "Who is not an Irish writer?",
        [
          "Oscar Wilde",
          "James Joyce",
          "Jonathan Swift",
          "D. H. Lawrence"
        ],
        3,
        "D. H. Lawrence একজন ব্রিটিশ (ইংরেজ) লেখক (বিখ্যাত উপন্যাস: Sons and Lovers, Lady Chatterley's Lover, The Rainbow)। অন্যদিকে Oscar Wilde, James Joyce, Jonathan Swift, G. B. Shaw এবং W. B. Yeats প্রত্যেকেই আইরিশ সাহিত্যিক।"
      ],
      [
        "Literature",
        "'Moby Dick', a novel, was written by—",
        [
          "Herman Melville",
          "Nathaniel Hawthorne",
          "Mark Twain",
          "William Faulkner"
        ],
        0,
        "আমেরিকান ঔপন্যাসিক Herman Melville-এর কালজয়ী উপন্যাস 'Moby Dick', যেখানে ক্যাপ্টেন আহাব (Captain Ahab) একটি বিশাল সাদা তিমির (Sperm Whale) বিরুদ্ধে প্রতিশোধ নিতে সমুদ্রযাত্রা করেন। উপন্যাসটির প্রথম লাইন: 'Call me Ishmael'।"
      ],
      [
        "Literature",
        "Which of the following novels is not written by an English writer?",
        [
          "A Passage to India",
          "Sons and Lovers",
          "One Hundred Years of Solitude",
          "Pride and Prejudice"
        ],
        2,
        "'One Hundred Years of Solitude' (স্প্যানিশ: Cien años de soledad) কলোম্বিয়ান নোবেলজয়ী লেখক Gabriel García Márquez-এর রচিত একটি বিশ্বখ্যাত উপন্যাস। বাকি তিনটিই ইংরেজ লেখকদের সৃষ্টি (E. M. Forster, D. H. Lawrence এবং Jane Austen)।"
      ],
      [
        "Literature",
        "Who is not a modern poet?",
        [
          "W. B. Yeats",
          "W. H. Auden",
          "John Keats",
          "T. S. Eliot"
        ],
        2,
        "John Keats (1795–1821) ছিলেন Romantic যুগের (1798–1832) কবি; তাঁকে Poet of Beauty বলা হয়। অপরদিকে W. B. Yeats, W. H. Auden এবং T. S. Eliot হলেন Modern যুগের কবি।"
      ],
      [
        "Literature",
        "Who is the author of the novel 'The God of Small Things'?",
        [
          "Thomas Hardy",
          "Jhumpa Lahiri",
          "R. K. Narayan",
          "Arundhati Roy"
        ],
        3,
        "ভারতীয় লেখিকা Arundhati Roy ১৯৯৭ সালে 'The God of Small Things' উপন্যাসের জন্য প্রথম ভারতীয় হিসেবে ম্যান বুকার পুরস্কার লাভ করেন। কেরালার আয়মেনেম গ্রামের যমজ ভাই-বোন Estha ও Rahel-এর শৈশব ও সামাজিক বাস্তবতা এর মূল উপজীব্য। তাঁর দ্বিতীয় উপন্যাস 'The Ministry of Utmost Happiness'।"
      ]
    ]
  },
  {
    "exam": "42nd BCS Special",
    "items": [
      [
        "Parts of speech",
        "Go and catch the falling star. Here the “falling” is–",
        [
          "an adverb",
          "a preposition",
          "an adjective",
          "a verb"
        ],
        2,
        "'falling' শব্দটি 'star' (noun)-এর পূর্বে বসে তার চলমান অবস্থা বর্ণনা করছে বা modify করছে, তাই এটি Participle/Adjective।"
      ],
      [
        "Preposition",
        "Would you please find out Bangladesh ____ the map.",
        [
          "in",
          "on",
          "over",
          "at"
        ],
        1,
        "মানচিত্র, পর্দা বা কোনো পৃষ্ঠতলের ওপর অবস্থান নির্দেশ করতে preposition হিসেবে 'on' বসে ('on the map')।"
      ],
      [
        "Number",
        "Identify the word that remains same in plural form:",
        [
          "deer",
          "horse",
          "elephant",
          "tiger"
        ],
        0,
        "'Deer' (হরিণ) শব্দটির Singular এবং Plural রূপ একই থাকে (বাকিগুলোর plural যথাক্রমে horses, elephants, tigers)।"
      ],
      [
        "Number",
        "Which word is correct?",
        [
          "Furnitures",
          "Informations",
          "Sceneries",
          "Proceeds"
        ],
        3,
        "Furniture, Information, Scenery হলো Uncountable noun (এদের শেষে 's' বসে না), কিন্তু 'Proceeds' (অর্জিত মুনাফা/আয়) সর্বদা 's' যুক্ত হয়েই সঠিক শব্দ হিসেবে ব্যবহৃত হয়।"
      ],
      [
        "Participle",
        "The word “flying” in the sentence “Look at the flying bird” is a :",
        [
          "gerund",
          "participle",
          "Verbal noun",
          "gerundial infinitive"
        ],
        1,
        "'flying' শব্দটি 'bird' (noun)-এর আগে বসে চলমান অবস্থা বোঝাচ্ছে (verb + adjective-এর কাজ করছে), তাই এটি Present Participle।"
      ],
      [
        "Determiner",
        "Identify the determiner in the sentence “Bring me that book”",
        [
          "bring",
          "me",
          "that",
          "book"
        ],
        2,
        "Noun ('book')-এর আগে বসে সেটিকে নির্দিষ্ট করে নির্দেশ করায় demonstrative 'that' এখানে একটি Determiner।"
      ],
      [
        "Noun",
        "Hasan has read most of the ____ of Shakespeare.",
        [
          "poem",
          "play",
          "drama",
          "works"
        ],
        3,
        "কোনো লেখক বা শিল্পীর সাহিত্যকর্ম বা সৃষ্টিকর্ম বোঝাতে 'works' (plural countable noun) ব্যবহৃত হয়।"
      ],
      [
        "Number",
        "Liza had given me two :",
        [
          "pair of jean",
          "pairs of jean",
          "pair of jeans",
          "pairs of jeans"
        ],
        3,
        "'Jeans' সর্বদা plural noun এবং এর আগে 'two' থাকায় 'pair'-ও plural হয়ে 'two pairs of jeans' বসবে।"
      ],
      [
        "Agreement",
        "Fill in the gap with the correct form of verb : The police ____ informed yesterday :",
        [
          "is",
          "are",
          "was",
          "were"
        ],
        3,
        "'Police' একটি plural collective noun এবং বাক্যে 'yesterday' থাকায় Past Tense-এর plural verb 'were' বসবে।"
      ],
      [
        "Idiom",
        "“Giving someone the cold shoulder” means–",
        [
          "to torture somebody",
          "to harm someone",
          "to appreciate someone",
          "to ignore somebody"
        ],
        3,
        "'Give someone the cold shoulder' idiom-টির অর্থ কাউকে ইচ্ছাকৃতভাবে এড়িয়ে চলা বা অবহেলা করা (to ignore somebody)।"
      ],
      [
        "Vocabulary",
        "‘To doctor an animal’ means :",
        [
          "to treat it",
          "to sterilize it",
          "to poison it",
          "to cure it"
        ],
        1,
        "প্রাণীর ক্ষেত্রে 'doctor' verb হিসেবে ব্যবহৃত হলে এর অর্থ প্রজনন ক্ষমতা নষ্ট করা বা নির্বীজিত করা (to sterilize it)।"
      ],
      [
        "Vocabulary",
        "What is the meaning of musk?",
        [
          "a form of drama",
          "a face cover",
          "a substance used in making perfume",
          "a disguise"
        ],
        2,
        "'Musk' (কস্তুরী/মৃগনাভি) হলো সুগন্ধি বা পারফিউম তৈরিতে ব্যবহৃত একটি প্রাকৃতিক সুগন্ধি দ্রব্য।"
      ],
      [
        "Spelling",
        "Identify the correctly spelt one:",
        [
          "caesarean",
          "cesarean",
          "ciserian",
          "scissorion"
        ],
        0,
        "'caesarean' (British English) এবং 'cesarean' (American English) উভয় বানানই সঠিক (অপশন A ও B উভয়ই গ্রহণযোগ্য)।"
      ],
      [
        "Conditional",
        "Complete the sentence: If I were you, I ____ take the money.",
        [
          "shall",
          "will",
          "would",
          "may"
        ],
        2,
        "2nd Conditional বা অবাস্তব কল্পনায় 'If + subject + were' থাকলে পরবর্তী clause-এ 'would + V1' ('would take') বসে।"
      ],
      [
        "Narration",
        "What is the correct indirect form of : He said, “You had better see a doctor”",
        [
          "He advised him to see a doctor",
          "He advised that he should see a doctor",
          "He suggested that he had seen a doctor",
          "He proposed to see a doctor"
        ],
        0,
        "Direct speech-এ 'had better' দ্বারা উপদেশ বা পরামর্শ বোঝানোয় indirect-এ reporting verb 'advised' এবং মূল verb-এর আগে 'to' বসবে ('He advised him to see a doctor')।"
      ],
      [
        "Paragraph",
        "What is the function of a topic sentence?",
        [
          "to introduce the topic",
          "to analyse the topic",
          "to present the main idea",
          "to expand the idea"
        ],
        2,
        "একটি অনুচ্ছেদের (paragraph) মূলভাব বা কেন্দ্রীয় ধারণা (main idea) তুলে ধরাই হলো Topic Sentence-এর প্রধান কাজ।"
      ],
      [
        "Literature",
        "\"For God's sake, hold your tongue and let me love\" occurs in a novel by:",
        [
          "Jane Austen",
          "Syed Waliullah",
          "Somerset Maugham",
          "Rabindranath Tagore"
        ],
        3,
        "মূল ইংরেজি চরণটি Metaphysical কবি John Donne-এর 'The Canonization' কবিতার প্রথম লাইন। রবীন্দ্রনাথ ঠাকুর তাঁর 'শেষের কবিতা' উপন্যাসে নায়ক অমিতের মুখে এটি উদ্ধৃত করেন এবং অনুবাদ করেন— 'দোহাই তোরে, একটু চুপ কর / ভালোবাসিবারে দে মোরে অবসর'।"
      ],
      [
        "Literature",
        "'A Passage to India' is written by:",
        [
          "E. M. Forster",
          "Nirad C. Chaudhuri",
          "Rudyard Kipling",
          "Walt Whitman"
        ],
        0,
        "ব্রিটিশ ঔপন্যাসিক E. M. Forster ১৯২৪ সালে ব্রিটিশ-ভারতের পটভূমিতে 'A Passage to India' উপন্যাসটি রচনা করেন। প্রধান চরিত্র: Dr. Aziz, Adela Quested, Mrs. Moore, Cyril Fielding। (উল্লেখ্য, আমেরিকান কবি Walt Whitman একই নামে একটি কবিতা লিখেছিলেন)।"
      ],
      [
        "Literature",
        "Who wrote 'Dr. Zhivago'?",
        [
          "Maxim Gorky",
          "Boris Pasternak",
          "Fyodor Dostoevsky",
          "Leo Tolstoy"
        ],
        1,
        "রুশ বিপ্লবের পটভূমিতে রচিত 'Doctor Zhivago' উপন্যাসের লেখক Boris Pasternak। এই উপন্যাসের জন্য তিনি ১৯৫৮ সালে সাহিত্যে নোবেল পুরস্কার পান কিন্তু সোভিয়েত সরকারের চাপে তা প্রত্যাখ্যান করেন। অন্য রুশ লেখক: Maxim Gorky (The Mother), Dostoevsky (Crime and Punishment), Leo Tolstoy (War and Peace, Anna Karenina)।"
      ]
    ]
  },
  {
    "exam": "41st BCS",
    "items": [
      [
        "Parts of speech",
        "‘Come on, it's time to go home. Here ‘home’ is a/an–",
        [
          "noun",
          "verb",
          "adjective",
          "adverb"
        ],
        3,
        "সরাসরি কোনো verb ('go')-এর পরে বসে কোথায় যাওয়া হচ্ছে তা নির্দেশ করায় 'home' এখানে Adverb of place (আগে article বা possessive থাকলে noun হতো)।"
      ],
      [
        "Pronoun",
        "‘Who's that?’ In this sentence ‘that’ is /an–",
        [
          "pronoun",
          "conjunction",
          "adjective",
          "adverb"
        ],
        0,
        "কোনো noun-এর পূর্বে না বসে সরাসরি অজ্ঞাত কোনো ব্যক্তির পরিবর্তে বসায় 'that' এখানে Demonstrative Pronoun।"
      ],
      [
        "Preposition",
        "‘Call me if you have any problems regarding your work.’ Here ‘regarding’ is a/an–",
        [
          "gerund",
          "apposition",
          "preposition",
          "conjunction"
        ],
        2,
        "'Regarding' শব্দটি 'your work' (noun phrase)-এর পূর্বে বসে 'সম্পর্কে/বিষয়ে' (about/concerning) অর্থে সম্পর্ক স্থাপন করায় এটি Participial Preposition।"
      ],
      [
        "Word form",
        "What is the noun form of the word ‘know’?",
        [
          "knowing",
          "knowledge",
          "knowledgeable",
          "known"
        ],
        1,
        "'Know' (verb)-এর প্রচলিত ও স্বীকৃত Noun রূপ হলো 'knowledge' (জ্ঞান); 'knowledgeable' হলো adjective।"
      ],
      [
        "Conjunction",
        "‘I shall help you [[provided]] you obey me.’ Here the underlined word is a/an–",
        [
          "adverb",
          "adjective",
          "conjunction",
          "verb"
        ],
        2,
        "'Provided' শব্দটি 'শর্ত থাকে যে' (if / on condition that) অর্থে দুটি clause-কে যুক্ত করায় এটি Conditional Conjunction।"
      ],
      [
        "Verb",
        "‘Huffing and puffing, we arrived at the classroom door with only seven seconds to spare.’ In this sentence the verb ‘arrived’ is–",
        [
          "intransitive",
          "transitive",
          "causative",
          "defective"
        ],
        0,
        "'arrived' verb-টির কোনো Object নেই ('কী' বা 'কাকে' প্রশ্নের উত্তর মেলে না; বরং 'at the classroom door' একটি adverbial phrase), তাই এটি Intransitive verb।"
      ],
      [
        "Gender",
        "Which one of the following is a common gender?",
        [
          "king",
          "sovereign",
          "emperor",
          "queen"
        ],
        1,
        "'Sovereign' (সার্বভৌম শাসক/রাজা বা রানী) পুরুষ ও নারী উভয়কেই বোঝায়, তাই এটি Common gender (বাকিগুলো masculine বা feminine)।"
      ],
      [
        "Number",
        "Identify the word that can be used as both singular and plural :",
        [
          "wood",
          "issue",
          "fish",
          "light"
        ],
        2,
        "'Fish' শব্দটির Singular এবং Plural রূপ একই থাকে (বাকিগুলোর plural যথাক্রমে woods, issues, lights)।"
      ],
      [
        "Preposition",
        "When Ushashi entered ____ the room everybody stopped talking.",
        [
          "into",
          "in",
          "to",
          "- no preposition required"
        ],
        3,
        "কোনো স্থান বা ঘরে প্রবেশ করা বোঝালে transitive verb 'enter'-এর পর সরাসরি object বসে; কোনো preposition ('into') বসে না।"
      ],
      [
        "Preposition",
        "Which ‘but’ is a preposition?",
        [
          "It is but right to admit our faults.",
          "What can we do but sit and wait?",
          "We tried hard, but did not succeed.",
          "There is no one but likes him."
        ],
        1,
        "এখানে 'but' শব্দটি 'ছাড়া বা ব্যতীত' (except) অর্থে ব্যবহৃত হওয়ায় এটি Preposition।"
      ],
      [
        "Gerund",
        "‘The old man was tired of walking.’ Here ‘walking’ is a/an–",
        [
          "present participle",
          "adjective",
          "common noun",
          "gerund"
        ],
        3,
        "Preposition ('of')-এর Object হিসেবে বসে Noun-এর কাজ করায় verb + ing যুক্ত 'walking' একটি Gerund।"
      ],
      [
        "Infinitive",
        "‘I will not let you go.’ In this sentence ‘go’ is a/an–",
        [
          "infinitive",
          "gerund",
          "participle",
          "verbal noun"
        ],
        0,
        "'Let' verb-এর পর 'to' উহ্য থেকে মূল verb-এর base form ('go') বসলে তাকে Bare Infinitive বা Infinitive বলে।"
      ],
      [
        "Idiom",
        "‘Give somebody a piece of your mind’ means to–",
        [
          "tell someone that you are very angry with them.",
          "say exactly what you feel or think.",
          "return or to help somebody to a normal situation.",
          "give somebody mental peace."
        ],
        0,
        "'Give somebody a piece of your mind' idiom-টির অর্থ কারো আচরণের ওপর ভীষণ রেগে গিয়ে কড়া কথা শোনানো বা তিরস্কার করা।"
      ],
      [
        "Phrase",
        "‘[[To win a prize]] is my ambition.’ The underlined part of the sentence is a/an–",
        [
          "adjective phrase",
          "noun phrase",
          "adverb phrase",
          "conjunctional phrase"
        ],
        1,
        "'To win a prize' শব্দগুচ্ছটি মূল verb ('is')-এর Subject হিসেবে বসে Noun-এর কাজ করায় এটি Noun Phrase।"
      ],
      [
        "Antonym",
        "Choose the word opposite in meaning to ‘terse.’",
        [
          "concise",
          "detailed",
          "expressive",
          "descriptive"
        ],
        1,
        "'Terse' অর্থ বাহুল্যবর্জিত বা অতি সংক্ষিপ্ত; এর বিপরীত শব্দ 'detailed' (বিস্তারিত)।"
      ],
      [
        "Spelling",
        "Identify the correct spelling :",
        [
          "questionaire",
          "questionoir",
          "questionnaire",
          "questionair"
        ],
        2,
        "সঠিক বানান questionnaire (question + naire — ডাবল 'n' হবে), যার অর্থ প্রশ্নাবলি।"
      ],
      [
        "Vocabulary",
        "Which one is a correct sentence?",
        [
          "The doctor found my pulse.",
          "The doctor took my pulse.",
          "The doctor examined my pulse.",
          "The doctor saw my pulse."
        ],
        1,
        "চিকিৎসা পরিভাষায় নাড়ির স্পন্দন পরীক্ষা করা বা মাপা অর্থে 'take pulse' ব্যবহৃত হয় ('The doctor took my pulse.')।"
      ],
      [
        "Voice",
        "Find out the correct passive form of the sentence ‘Who taught you French?’",
        [
          "By whom you were taught French?",
          "By whom French was taught you?",
          "French was taught you by whom?",
          "By whom were you taught French?"
        ],
        3,
        "'Who' যুক্ত Past Indefinite প্রশ্নবোধক বাক্যকে passive করতে 'By whom + were + subject + V3 + object + ?' বসে।"
      ],
      [
        "Degree",
        "Select the correct comparative form of the sentence ‘A string of pearls was not so bright as her teeth.’",
        [
          "Her teeth was more brighter than a string of pearls.",
          "Her teeth were brighter than a string of pearls.",
          "A string of pearls was brighter than her teeth.",
          "A string of pearls were very bright than her teeth."
        ],
        1,
        "Negative Positive Degree ('not so... as')-কে Comparative করতে শেষের subject ('Her teeth' - plural) সামনে আসে এবং এর সাথে plural verb 'were' + comparative ('brighter than') বসে।"
      ],
      [
        "One word",
        "One whose attitude is ‘eat, drink and be merry’ is–",
        [
          "materialistic",
          "epicurean",
          "cynic",
          "stoic"
        ],
        1,
        "পার্থিব সুখ ও আনন্দভোগকেই জীবনের একমাত্র লক্ষ্য মনে করে এমন ব্যক্তিকে 'Epicurean' (ভোগবাদী) বলা হয়।"
      ],
      [
        "Literature",
        "\"Was this the face that launched a thousand ships, And burnt the topless towers of Ilium?\" Who speaks the famous lines?",
        [
          "Caesar",
          "Antony",
          "Faustus",
          "Romeo"
        ],
        2,
        "উক্তিটি এলিজাবেথান যুগের নাট্যকার Christopher Marlowe-এর ট্র্যাজেডি 'Doctor Faustus' থেকে নেওয়া। যাদুবিদ্যার সাহায্যে ট্রয়ের সুন্দরী হেলেনকে (Helen of Troy) দেখে মুগ্ধ হয়ে Faustus এই উক্তিটি করেন।"
      ],
      [
        "Literature",
        "In Shakespeare's play Hamlet, Hamlet was prince of—",
        [
          "Britain",
          "France",
          "Denmark",
          "Norway"
        ],
        2,
        "শেক্সপিয়রের সর্ববৃহৎ ট্র্যাজেডি 'Hamlet'-এ প্রিন্স হ্যামলেট ডেনমার্কের রাজপুত্র ছিলেন। তাঁর বাবা King Hamlet-কে হত্যা করে চাচা Claudius সিংহাসন দখল করেন ও মা Gertrude-কে বিয়ে করেন। এই হত্যার প্রতিশোধই নাটকের মূল বিষয়।"
      ],
      [
        "Literature",
        "'Shylock' is a character in the play—",
        [
          "Twelfth Night",
          "The Merchant of Venice",
          "Romeo and Juliet",
          "Measure for Measure"
        ],
        1,
        "Shylock হলেন শেক্সপিয়রের Tragi-comedy 'The Merchant of Venice'-এর সুদখোর ইহুদি মহাজন। তিনি অ্যান্টোনিওকে (Antonio) দেওয়া ঋণের শর্ত হিসেবে শরীরের এক পাউন্ড মাংস দাবি করেছিলেন, যা থেকে আইনজীবী বেশধারী Portia অ্যান্টোনিওকে রক্ষা করেন।"
      ],
      [
        "Literature",
        "\"Why, then, 'tis none to you, for there is nothing either good or bad, but thinking makes it so.\" This extract is taken from the drama—",
        [
          "King Lear",
          "Macbeth",
          "As You Like It",
          "Hamlet"
        ],
        3,
        "উক্তিটি Shakespeare-এর 'Hamlet' নাটকের দ্বিতীয় অঙ্কে প্রিন্স হ্যামলেট বলেছেন। এর অর্থ: ভালো বা মন্দ বলে আলাদা কিছু নেই, মানুষের চিন্তাভাবনাই কোনো কিছুকে ভালো বা মন্দ করে তোলে।"
      ],
      [
        "Literature",
        "Who is not a romantic poet?",
        [
          "P. B. Shelley",
          "S. T. Coleridge",
          "John Keats",
          "T. S. Eliot"
        ],
        3,
        "T. S. Eliot বিংশ শতাব্দীর Modern Period-এর অন্যতম শ্রেষ্ঠ কবি (১৯৪৮ সালে নোবেল বিজয়ী)। বাকি তিনজন (Shelley, Coleridge, Keats) Romantic Period (1798–1832)-এর কবি।"
      ],
      [
        "Literature",
        "The character 'Alfred Doolittle' is taken from Shaw's play titled—",
        [
          "Pygmalion",
          "Man and Superman",
          "The Doctor's Dilemma",
          "Mrs. Warren's Profession"
        ],
        0,
        "George Bernard Shaw রচিত রোমান্টিক কমেডি 'Pygmalion'-এর একটি বিখ্যাত চরিত্র Alfred Doolittle (নায়িকা Eliza Doolittle-এর বাবা), যার মাধ্যমে শ' তৎকালীন মধ্যবিত্ত নৈতিকতাকে (Middle-class morality) ব্যঙ্গ করেছেন। অন্য চরিত্র: Professor Henry Higgins।"
      ],
      [
        "Literature",
        "The poem 'The Love Song of J. Alfred Prufrock' is written by—",
        [
          "Walter Scott",
          "T. S. Eliot",
          "W. B. Yeats",
          "Robert Browning"
        ],
        1,
        "আধুনিক কবি T. S. Eliot-এর অন্যতম শ্রেষ্ঠ Dramatic Monologue হলো 'The Love Song of J. Alfred Prufrock' (১৯১৫)। বিখ্যাত পঙ্‌ক্তি: 'I have measured out my life with coffee spoons' এবং 'Do I dare disturb the universe?'"
      ],
      [
        "Literature",
        "Who is the author of the first scientific romance 'The Time Machine'?",
        [
          "H. G. Wells",
          "Samuel Butler",
          "Henry James",
          "George Moore"
        ],
        0,
        "বিজ্ঞান কল্পকাহিনীর অন্যতম জনক H. G. Wells ১৮৯৫ সালে 'The Time Machine' রচনা করেন। তাঁর অন্যান্য বিখ্যাত সায়েন্স ফিকশন: The Invisible Man, The War of the Worlds, The First Men in the Moon।"
      ],
      [
        "Literature",
        "\"Made weak by time and fate, but strong in will / To strive, to seek, to find, and not to yield\" is taken from the poem written by—",
        [
          "Robert Browning",
          "Matthew Arnold",
          "Alfred Tennyson",
          "Lord Byron"
        ],
        2,
        "অদম্য ইচ্ছাশক্তির এই অমর পঙ্‌ক্তিটি ভিক্টোরিয়ান যুগের প্রতিনিধি কবি Alfred Lord Tennyson-এর 'Ulysses' কবিতার শেষ চরণ।"
      ],
      [
        "Literature",
        "Adela Quested and Mrs. Moore are characters from the novel—",
        [
          "David Copperfield",
          "The Return of the Native",
          "A Passage to India",
          "Adam Bede"
        ],
        2,
        "E. M. Forster-এর 'A Passage to India' উপন্যাসে ভারতবর্ষকে কাছ থেকে দেখার জন্য আসা দুই ব্রিটিশ নারী হলেন Adela Quested এবং Mrs. Moore। মারাবার গুহার (Marabar Caves) ঘটনাকে কেন্দ্র করেই উপন্যাসটির মূল সংকট তৈরি হয়।"
      ],
      [
        "Literature",
        "'Vanity Fair' is a novel written by—",
        [
          "D. H. Lawrence",
          "William Makepeace Thackeray",
          "Joseph Conrad",
          "Virginia Woolf"
        ],
        1,
        "ভিক্টোরিয়ান যুগের ঔপন্যাসিক William Makepeace Thackeray রচিত 'Vanity Fair'-এর উপশিরোনাম 'A Novel without a Hero'। এর কেন্দ্রীয় চরিত্র উচ্চাকাঙ্ক্ষী নারী Becky Sharp।"
      ],
      [
        "Literature",
        "'Pip' is the protagonist in Charles Dickens' novel—",
        [
          "A Christmas Carol",
          "A Tale of Two Cities",
          "Oliver Twist",
          "Great Expectations"
        ],
        3,
        "Charles Dickens-এর আত্মজীবনীমূলক ধাঁচের উপন্যাস 'Great Expectations'-এর কেন্দ্রীয় চরিত্র ও বর্ণনাকারী (Narrator) হলো অনাথ বালক Pip। অন্যান্য চরিত্র: Estella, Miss Havisham, Mr. Jaggers।"
      ],
      [
        "Literature",
        "'Lady Chatterley's Lover' was written by the author of—",
        [
          "Lord Jim",
          "The Rainbow",
          "Ulysses",
          "A Passage to India"
        ],
        1,
        "'Lady Chatterley's Lover' উপন্যাসটির লেখক D. H. Lawrence, যিনি 'The Rainbow' এবং 'Sons and Lovers' উপন্যাসও লিখেছেন। অন্যদিকে Lord Jim (Joseph Conrad), Ulysses (James Joyce), A Passage to India (E. M. Forster)।"
      ],
      [
        "Literature",
        "The play 'The Birthday Party' is written by—",
        [
          "Samuel Beckett",
          "Henry Livings",
          "Harold Pinter",
          "Arthur Miller"
        ],
        2,
        "২০০৫ সালে নোবেলজয়ী ব্রিটিশ নাট্যকার Harold Pinter-এর বিখ্যাত নাটক 'The Birthday Party'। তাঁর অন্য নাটক: The Caretaker, The Homecoming, Betrayal।"
      ],
      [
        "Literature",
        "\"Time held me green and dying / Though I sang in my chains like the sea.\" These lines have been quoted from Dylan Thomas' poem—",
        [
          "The Flower",
          "Fern Hill",
          "By Fire",
          "After the Funeral"
        ],
        1,
        "পোস্ট-মডার্ন যুগের ওয়েলশ কবি Dylan Thomas-এর বিখ্যাত কবিতা 'Fern Hill'-এ শৈশবের স্মৃতি ও সময়ের অমোঘ বন্ধনকে ফুটিয়ে তোলা হয়েছে। তাঁর আরেকটি অমর কবিতা: 'Do not go gentle into that good night'।"
      ]
    ]
  },
  {
    "exam": "40th BCS",
    "items": [
      [
        "Parts of speech",
        "‘Please write to me at the above address.’ The word ‘above’ in this sentence is a/an–",
        [
          "noun",
          "adjective",
          "pronoun",
          "adverb"
        ],
        1,
        "'above' শব্দটি 'address' (noun)-এর ঠিক আগে বসে তাকে বিশেষায়িত করায় এটি Adjective।"
      ],
      [
        "Preposition",
        "In which sentence is the word ‘past’ used as a preposition?",
        [
          "Writing letters is a thing of the past.",
          "I look back on the past without regret.",
          "I called out to him as he ran past.",
          "Tania was a wonderful singer, but she's past her prime."
        ],
        3,
        "এখানে 'past' শব্দটি noun phrase ('her prime')-এর আগে বসে 'অতিক্রম করে যাওয়া বা পেরিয়ে যাওয়া' (beyond) অর্থে সম্পর্ক স্থাপন করায় এটি Preposition।"
      ],
      [
        "Phrasal verb",
        "Fill in the blank: As she was talking, he suddenly broke ____, saying, ‘That's a lie!’",
        [
          "off",
          "in",
          "down",
          "into"
        ],
        1,
        "কারো কথার মাঝখানে হঠাৎ বাধা দিয়ে কথা বলে ওঠা অর্থে phrasal verb 'break in' ব্যবহৃত হয়।"
      ],
      [
        "Gender",
        "Which one of the following words is masculine?",
        [
          "mare",
          "lad",
          "pillow",
          "pony"
        ],
        1,
        "'Lad' অর্থ বালক বা কিশোর, যা Masculine gender (এর feminine হলো lass); 'mare' হলো feminine এবং 'pillow' neuter।"
      ],
      [
        "Number",
        "Identify the word which remains the same in its plural form:",
        [
          "aircraft",
          "intention",
          "mouse",
          "thesis"
        ],
        0,
        "'Aircraft' (উড়োজাহাজ) শব্দটির Singular এবং Plural রূপ একই থাকে (বাকিগুলোর plural যথাক্রমে intentions, mice, theses)।"
      ],
      [
        "Participle",
        "‘A lost opportunity never returns.’ Here ‘lost’ is a–",
        [
          "gerund",
          "verbal noun",
          "gerundial infinitive",
          "participle"
        ],
        3,
        "Verb-এর Past Participle ('lost') noun ('opportunity')-এর পূর্বে বসে তার অবস্থা বর্ণনা করায় এটি Participle (Adjective হিসেবে ব্যবহৃত)।"
      ],
      [
        "Phrase",
        "Fill in the blank: You may go for a walk if you feel ____ it.",
        [
          "about",
          "on",
          "like",
          "for"
        ],
        2,
        "কোনো কিছু করার ইচ্ছা বা আকাঙ্ক্ষা প্রকাশ করতে 'feel like' ব্যবহৃত হয় ('if you feel like it')।"
      ],
      [
        "Determiner",
        "Identify the determiner in the following sentence: ‘I have no news for you.’",
        [
          "have",
          "news",
          "no",
          "for"
        ],
        2,
        "'news' (noun)-এর ঠিক পূর্বে বসে এর পরিমাণ বা অনুপস্থিতি নির্দেশ করায় 'no' এখানে একটি Determiner।"
      ],
      [
        "Phrase",
        "‘He ran [[with great speed]].’ The underlined part of the sentence is a–",
        [
          "noun phrase",
          "adverb phrase",
          "adjective phrase",
          "participle phrase"
        ],
        1,
        "'with great speed' শব্দগুচ্ছটি 'ran' (verb)-কে modify করে কীভাবে দৌড়েছিল তা বোঝাচ্ছে, তাই এটি Adverb Phrase।"
      ],
      [
        "Spelling",
        "Identify the word which is spelt incorrectly:",
        [
          "consciencious",
          "perseverance",
          "convalescence",
          "maintenance"
        ],
        0,
        "প্রথম শব্দটির সঠিক বানান 'conscientious' ('c'-এর বদলে 't' হবে); বাকি তিনটি বানান সঠিক।"
      ],
      [
        "Sentence",
        "‘We must not be late, else we will miss the train’. This is a–",
        [
          "compound sentence",
          "complex sentence",
          "simple sentence",
          "interrogative sentence"
        ],
        0,
        "দুটি স্বাধীন clause ‘else’ (নতুবা) দিয়ে যুক্ত, তাই Compound sentence।"
      ],
      [
        "Voice",
        "Change the voice: ‘Who is calling me?’",
        [
          "By whom am I called?",
          "By whom I am called?",
          "By whom am I being called?",
          "Whom am I called by?"
        ],
        2,
        "গঠন: By whom + am/is/are + subject + being + V3? Continuous tense-এ being বসে।"
      ],
      [
        "Vocabulary",
        "The word ‘sibling’ means—",
        [
          "a brother",
          "a sister",
          "a brother or sister",
          "an infant"
        ],
        2,
        "Sibling মানে ভাই বা বোন, দুটোই।"
      ],
      [
        "Vocabulary",
        "‘You look terrific in that dress!’ The word ‘terrific’ in the above sentence means–",
        [
          "excellent",
          "funny",
          "very ugly",
          "horrible"
        ],
        0,
        "প্রশংসা করতে terrific মানে চমৎকার (excellent)।"
      ],
      [
        "Antonym",
        "Which word means the opposite of ‘dearth’?",
        [
          "lack",
          "abundance",
          "poverty",
          "shortage"
        ],
        1,
        "'Dearth' অর্থ অভাব বা দুষ্প্রাপ্যতা; এর বিপরীত শব্দ 'abundance' (প্রাচুর্য বা আধিক্য)।"
      ],
      [
        "Synonym",
        "Which word is similar to ‘appal’?",
        [
          "deceive",
          "confuse",
          "dismay",
          "solicit"
        ],
        2,
        "'Appal' অর্থ অত্যন্ত আতঙ্কিত বা স্তম্ভিত করা; এর সমার্থক শব্দ 'dismay' (আতঙ্কিত বা হতবুদ্ধি করা)।"
      ],
      [
        "One word",
        "Someone who is capricious is–",
        [
          "easily irritated",
          "wise and willing to cooperate",
          "exceedingly conceited and arrogant",
          "known for sudden changes in attitude or behaviour"
        ],
        3,
        "'Capricious' অর্থ খামখেয়ালি বা যার আচরণ ও মনোভাব হঠাৎ করেই পরিবর্তিত হয়।"
      ],
      [
        "One word",
        "A man whose wife has died is called a–",
        [
          "widow",
          "widower",
          "spinster",
          "bachelor"
        ],
        1,
        "যে পুরুষের স্ত্রী মারা গেছেন তাকে 'Widower' (বিপত্নীক) বলা হয় (আর যে নারীর স্বামী মারা গেছেন তিনি Widow)।"
      ],
      [
        "Idiom",
        "The saying ‘enough is enough’ is used when you want–",
        [
          "something to continue",
          "something to stop",
          "something to continue until it’s enough",
          "to tell instructions are clear"
        ],
        1,
        "সহ্যের সীমা পার হলে কোনো কিছু থামাতে ‘enough is enough’ বলা হয়।"
      ],
      [
        "One word",
        "An extra message added at the end of a letter after it is signed is called–",
        [
          "corrigendum",
          "postscript",
          "NB",
          "RSVP"
        ],
        1,
        "চিঠিতে স্বাক্ষরের পরে যোগ করা বাড়তি কথা হলো postscript (P.S.)। Corrigendum মানে ভুল সংশোধনী।"
      ],
      [
        "Literature",
        "\"Sweet Helen, make me immortal with a kiss.\" The sentence has been taken from the play—",
        [
          "Romeo and Juliet",
          "Caesar and Cleopatra",
          "Doctor Faustus",
          "Antony and Cleopatra"
        ],
        2,
        "Christopher Marlowe রচিত 'Doctor Faustus' নাটকে নায়ক ফস্টাস হেলেন অব ট্রয়ের সৌন্দর্যে মুগ্ধ হয়ে এই উক্তিটি করেন। মার্লোকে 'Father of English Tragedy' বলা হয়।"
      ],
      [
        "Literature",
        "William Shakespeare was born in—",
        [
          "1616",
          "1664",
          "1564",
          "1493"
        ],
        2,
        "William Shakespeare ১৫৬৪ সালের ২৩ এপ্রিল ইংল্যান্ডের স্ট্র্যাটফোর্ড-আপন-অ্যাভনে জন্মগ্রহণ করেন এবং ১৬১৬ সালের ২৩ এপ্রিল মৃত্যুবরণ করেন। তাঁকে ইংল্যান্ডের জাতীয় কবি ও 'Bard of Avon' বলা হয়।"
      ],
      [
        "Literature",
        "\"All the perfumes of Arabia will not sweeten this little hand.\" — Who said this?",
        [
          "Macbeth",
          "Lady Macbeth",
          "Lady Macduff",
          "Macduff"
        ],
        1,
        "শেক্সপিয়রের ক্ষুদ্রতম ট্র্যাজেডি 'Macbeth'-এ রাজা ডানকানকে হত্যার পর অনুশোচনা ও মানসিক বিকারগ্রস্ত অবস্থায় Lady Macbeth (যাকে 'Fourth Witch' বলা হয়) ঘুমের মধ্যে হাঁটতে গিয়ে এই উক্তিটি করেন।"
      ],
      [
        "Literature",
        "\"What's in a name? That which we call a rose / By any other name would smell as sweet\" — Who said this?",
        [
          "Juliet",
          "Romeo",
          "Portia",
          "Rosalind"
        ],
        0,
        "William Shakespeare-এর অমর ট্র্যাজিক প্রেমকাহিনী 'Romeo and Juliet'-এ নায়িকা Juliet পারিবারিক শত্রুতা ভুলে রোমিওর প্রতি ভালোবাসা প্রকাশ করতে গিয়ে এই বিখ্যাত সংলাপটি বলেন।"
      ],
      [
        "Literature",
        "Who wrote the poem 'The Good-Morrow'?",
        [
          "George Herbert",
          "Andrew Marvell",
          "John Donne",
          "Henry Vaughan"
        ],
        2,
        "'Poet of Love' এবং Metaphysical কবিতার জনক John Donne রচিত একটি বিখ্যাত প্রেমের কবিতা 'The Good-Morrow'। তাঁর আরও বিখ্যাত কবিতা: The Sun Rising, The Flea, Death Be Not Proud, A Valediction: Forbidding Mourning।"
      ],
      [
        "Literature",
        "'The Rape of the Lock' by Alexander Pope is a/an—",
        [
          "epic",
          "ballad",
          "mock-heroic poem",
          "elegy"
        ],
        2,
        "অগাস্টান যুগের শ্রেষ্ঠ কবি Alexander Pope রচিত 'The Rape of the Lock' একটি ব্যঙ্গাত্মক মহাকাব্য বা Mock-heroic poem। এতে নায়িকা Belinda-র এক গোছা চুল কাটার তুচ্ছ ঘটনাকে মহাকাব্যিক ঢঙে উপস্থাপন করা হয়েছে। প্রধান চরিত্র: Belinda, Baron, Ariel।"
      ],
      [
        "Literature",
        "\"Where are the songs of Spring? Aye, where are they? Think not of them, thou hast thy music too.\" — Who wrote this?",
        [
          "William Wordsworth",
          "Robert Browning",
          "John Keats",
          "Samuel Coleridge"
        ],
        2,
        "ইন্দ্রিয়গ্রাহ্য সৌন্দর্যের কবি (Poet of Beauty / Sensuous Poet) John Keats-এর 'To Autumn' কবিতা থেকে পঙ্‌ক্তিটি নেওয়া হয়েছে। তাঁর বিখ্যাত উক্তি: 'Beauty is truth, truth beauty' (Ode on a Grecian Urn) এবং 'A thing of beauty is a joy for ever' (Endymion)।"
      ],
      [
        "Literature",
        "\"The old order changeth, yielding place to new.\" — This line is extracted from Tennyson's poem—",
        [
          "The Lotos-Eaters",
          "Tithonus",
          "Locksley Hall",
          "Morte d'Arthur"
        ],
        3,
        "ভিক্টোরিয়ান কবি Alfred Tennyson-এর 'Morte d'Arthur' (রাজা আর্থারের মৃত্যু নিয়ে রচিত) কবিতা থেকে এই বিখ্যাত উক্তিটি নেওয়া হয়েছে।"
      ],
      [
        "Literature",
        "The short story 'The Diamond Necklace' was written by—",
        [
          "Guy de Maupassant",
          "O Henry",
          "Somerset Maugham",
          "George Orwell"
        ],
        0,
        "বিশ্বখ্যাত ফরাসি ছোটগল্পকার Guy de Maupassant রচিত 'The Diamond Necklace' গল্পে মাতিলদা (Mathilde) নামক এক নারীর বিলাসিতার মোহ ও নকল হীরার হার হারিয়ে দশ বছর ধরে ঋণ শোধ করার করুণ ট্র্যাজেডি ফুটে উঠেছে।"
      ],
      [
        "Literature",
        "\"Man's love is of man's life a thing apart, 'Tis woman's whole existence.\" — This is taken from the poem of—",
        [
          "P. B. Shelley",
          "Lord Byron",
          "John Keats",
          "Edmund Spenser"
        ],
        1,
        "রোমান্টিক যুগের বিদ্রোহী কবি Lord Byron-এর মহাকাব্যিক ব্যঙ্গাত্মক কবিতা 'Don Juan' থেকে পঙ্‌ক্তিটি নেওয়া হয়েছে। বায়রনকে 'Rebel Poet' এবং Byronic Hero-এর স্রষ্টা বলা হয়।"
      ],
      [
        "Literature",
        "'Ulysses' is a novel written by—",
        [
          "Joseph Conrad",
          "Thomas Hardy",
          "Charles Dickens",
          "James Joyce"
        ],
        3,
        "আইরিশ লেখক James Joyce ১৯২২ সালে 'Ulysses' উপন্যাসটি প্রকাশ করেন, যা 'Stream of Consciousness' (চেতনা প্রবাহ) কৌশলের শ্রেষ্ঠ উদাহরণ। (সতর্কতা: 'Ulysses' নামে বিখ্যাত কবিতা লিখেছেন Alfred Tennyson)।"
      ],
      [
        "Literature",
        "Tennyson's 'In Memoriam' is an elegy on the death of—",
        [
          "John Milton",
          "Sydney Smith",
          "Arthur Henry Hallam",
          "John Keats"
        ],
        2,
        "Alfred Tennyson তাঁর ঘনিষ্ঠ বন্ধু Arthur Henry Hallam-এর অকাল মৃত্যুতে শোকাহত হয়ে 'In Memoriam' শোকগাথা (Elegy) রচনা করেন। অন্যান্য বিখ্যাত Elegy: Lycidas (John Milton), Adonais (P. B. Shelley), Thyrsis (Matthew Arnold)।"
      ],
      [
        "Literature",
        "Who translated the 'Rubaiyat of Omar Khayyam' into English?",
        [
          "Thomas Carlyle",
          "Edward Fitzgerald",
          "D. G. Rossetti",
          "William Thackeray"
        ],
        1,
        "পারস্যের জ্যোতির্বিজ্ঞানী ও কবি ওমর খৈয়ামের চার লাইনের কবিতাগুলো (রুবাই) ১৮৫৯ সালে ইংরেজিতে অনুবাদ করেন Edward Fitzgerald।"
      ],
      [
        "Literature",
        "Which of the following is not an American poet?",
        [
          "Robert Frost",
          "W. B. Yeats",
          "Emily Dickinson",
          "Langston Hughes"
        ],
        1,
        "W. B. Yeats একজন আইরিশ (Irish) কবি। অন্যদিকে Robert Frost, Emily Dickinson এবং Langston Hughes (Harlem Renaissance-এর কবি) আমেরিকান কবি।"
      ],
      [
        "Literature",
        "Who is the central character of 'Wuthering Heights' by Emily Brontë?",
        [
          "Mr. Earnshaw",
          "Catherine",
          "Heathcliff",
          "Hindley Earnshaw"
        ],
        2,
        "Emily Brontë রচিত একমাত্র গথিক উপন্যাস 'Wuthering Heights'-এর কেন্দ্রীয় প্রতিহিংসাপরায়ণ নায়ক হলো Heathcliff এবং প্রধান নারী চরিত্র Catherine Earnshaw।"
      ]
    ]
  },
  {
    "exam": "39th BCS Special",
    "items": [
      [
        "Parts of speech",
        "‘There was a small reception following the wedding’. The word ‘following’ in the sentence above is a/an–",
        [
          "noun",
          "preposition",
          "adjective",
          "adverb"
        ],
        1,
        "এখানে following = after (পরে), যা ‘the wedding’-এর আগে বসেছে। তাই preposition।"
      ],
      [
        "Parts of speech",
        "The warning of the authority falls on deaf ears. Here warning does the function of—",
        [
          "noun",
          "adverb",
          "adjective",
          "verb"
        ],
        0,
        "The + ___ + of গঠনের মাঝের শব্দটি noun-এর কাজ করে।"
      ],
      [
        "Article",
        "He went to ____ hospital because he had ____ heart attack",
        [
          "no article, a",
          "no article, an",
          "a, an",
          "the, no article"
        ],
        0,
        "চিকিৎসার জন্য গেলে hospital-এর আগে article বসে না। Heart attack-এর আগে ‘a’ বসে।"
      ],
      [
        "Number",
        "What is the plural number of ‘ovum’?",
        [
          "ova",
          "ovams",
          "ovumes",
          "ovums"
        ],
        0,
        "শেষের um বাদ দিয়ে a হয়: ovum → ova, datum → data।"
      ],
      [
        "Voice",
        "Identify the correct passive form of the sentence below: ‘Do you know them?’",
        [
          "Are they known to you?",
          "Are they known by you?",
          "Would they be known by you?",
          "Are they known with you?"
        ],
        0,
        "Know-এর passive-এ by নয়, ‘known to’ বসে।"
      ],
      [
        "Spelling",
        "Select the word with right spelling–",
        [
          "Schizophrania",
          "Schizophrenia",
          "Seizophrania",
          "Scizophrenia"
        ],
        1,
        "সঠিক বানান Schizophrenia (Schizo + phrenia), একটি মানসিক রোগ।"
      ],
      [
        "Vocabulary",
        "The word ‘florid’ indicates",
        [
          "flower",
          "flour",
          "foliage",
          "floor"
        ],
        0,
        "Florid শব্দটি ল্যাটিন flos/floris (ফুল) থেকে এসেছে। অর্থ: ফুলেল, অলংকারবহুল বা লালচে।"
      ],
      [
        "Vocabulary",
        "The word ‘culinary’ is related to",
        [
          "musical instruments",
          "printing",
          "cooking",
          "dress"
        ],
        2,
        "Culinary মানে রান্না-সংক্রান্ত।"
      ],
      [
        "One word",
        "‘Geriatrics’ is the branch of medicine concerned with the diseases and care of–",
        [
          "old people",
          "newly-weds",
          "old women",
          "newborn babies"
        ],
        0,
        "Geriatrics হলো বয়স্কদের চিকিৎসা। শিশুদের চিকিৎসা Pediatrics।"
      ],
      [
        "Vocabulary",
        "‘Panacea’ means–",
        [
          "gland",
          "cure-all",
          "pancreatic",
          "widespread disease"
        ],
        1,
        "Panacea মানে সর্বরোগের ওষুধ বা সব সমস্যার সমাধান।"
      ],
      [
        "Vocabulary",
        "Hospitals ____ the sick.",
        [
          "nurse",
          "operate",
          "treat",
          "admit"
        ],
        2,
        "Treat মানে চিকিৎসা করা। হাসপাতাল অসুস্থদের চিকিৎসা করে।"
      ],
      [
        "One word",
        "A person who believes that laws and governments are not necessary is known as–",
        [
          "an extremist",
          "a militant",
          "an anarchist",
          "a terrorist"
        ],
        2,
        "Anarchist (নৈরাজ্যবাদী) আইন ও সরকারের প্রয়োজন মানেন না।"
      ],
      [
        "One word",
        "Love for the whole world is called–",
        [
          "misanthropy",
          "philanthropy",
          "misogyny",
          "benevolence"
        ],
        1,
        "Philanthropy = মানবপ্রেম। Misanthropy = মানববিদ্বেষ, Misogyny = নারীবিদ্বেষ।"
      ],
      [
        "Vocabulary",
        "Cricket is a kind of play. It is also a kind of–",
        [
          "flower",
          "insect",
          "food",
          "bird"
        ],
        1,
        "Cricket-এর আরেক অর্থ ঝিঁঝি পোকা।"
      ],
      [
        "One word",
        "When we want to mean a government by the richest class we use the term–",
        [
          "Oligarchy",
          "Plutocracy",
          "Cryptocracy",
          "Aristocracy"
        ],
        1,
        "Plutocracy = ধনীদের শাসন। Oligarchy = অল্প কয়েকজনের, Aristocracy = অভিজাতদের শাসন।"
      ],
      [
        "Word form",
        "Which of the following words has been formed with a prefix?",
        [
          "aspersions",
          "amoral",
          "authentic",
          "amnesia"
        ],
        1,
        "a (prefix = না) + moral = amoral (নীতিবোধহীন)।"
      ],
      [
        "Vocabulary",
        "A soporific speech is likely to–",
        [
          "stimulate action",
          "be incomprehensible",
          "appeal primarily to emotions",
          "put one to sleep"
        ],
        3,
        "Soporific মানে ঘুম পাড়ানি।"
      ],
      [
        "Spelling",
        "লেফটেন্যান্ট জেনারেল শব্দের সঠিক ইংরেজি বানান কোনটি?",
        [
          "Lieutenant",
          "Lieaftenant",
          "Leaftenant",
          "Leiftenant"
        ],
        0,
        "মনে রাখুন: Lie + u + ten + ant = Lieutenant।"
      ],
      [
        "Conditional",
        "Complete the following sentence: Had I known you were waiting outside, I ____",
        [
          "would have invited you to come in",
          "had invited you to come in",
          "would invite you to come in",
          "would be inviting you to come in"
        ],
        0,
        "Had I known = If I had known (3rd conditional)। পরের অংশে would have + V3 বসে।"
      ],
      [
        "Analogy",
        "নিচের উপমাটি পূর্ণকারী শব্দ কোনটি? Finger : Hand :: Leaf:",
        [
          "Branch",
          "Flower",
          "Twig",
          "Tree"
        ],
        2,
        "আঙুল যেমন সরাসরি হাতের অংশ, পাতা তেমনি সরাসরি twig (ছোট ডাল)-এর অংশ।"
      ],
      [
        "Analogy",
        "কোন শব্দযুগলটি ভিন্ন?",
        [
          "Abundance, Scarcity",
          "False, True",
          "Sharp, Blunt",
          "Love, Affection"
        ],
        3,
        "Love ও Affection সমার্থক। বাকি তিনটি জোড়া বিপরীতার্থক।"
      ],
      [
        "Literature",
        "\"To be, or not to be, that is the question,\" is a famous soliloquy from—",
        [
          "Hamlet",
          "Othello",
          "Macbeth",
          "King Lear"
        ],
        0,
        "William Shakespeare-এর 'Hamlet' নাটকের তৃতীয় অঙ্কের প্রথম দৃশ্যে (Act III, Scene I) প্রিন্স হ্যামলেট জীবন ও মৃত্যুর দোটানা নিয়ে এই বিশ্ববিখ্যাত স্বগতোক্তি (Soliloquy) করেন।"
      ],
      [
        "Literature",
        "'A Christmas Carol' is a ____ by Charles Dickens.",
        [
          "ballad",
          "sketch story",
          "historical novel",
          "short novel"
        ],
        3,
        "১৮৪৩ সালে প্রকাশিত Charles Dickens-এর 'A Christmas Carol' একটি বিখ্যাত Novella বা Short Novel। এতে কৃপণ বৃদ্ধ Ebenezer Scrooge-এর বড়দিনের রাতে হৃদয় পরিবর্তনের গল্প বর্ণিত হয়েছে।"
      ]
    ]
  },
  {
    "exam": "38th BCS",
    "items": [
      [
        "Noun",
        "‘Mutton’ is a/an–",
        [
          "Common noun",
          "Abstract noun",
          "Material noun",
          "Proper noun"
        ],
        2,
        "Mutton (ভেড়ার মাংস) ওজন করা যায়, গোনা যায় না। তাই Material noun।"
      ],
      [
        "Pronoun",
        "Which one of the following words is an example of a distributive pronoun?",
        [
          "such",
          "either",
          "that",
          "any"
        ],
        1,
        "Each, Either, Neither হলো Distributive pronoun; এরা আলাদা করে বোঝায়।"
      ],
      [
        "Parts of speech",
        "The sun went [[down]]. The underlined word is used here as a/an:",
        [
          "preposition",
          "adverb",
          "noun",
          "conjunction"
        ],
        1,
        "down-এর পরে কোনো object নেই, এটি went-কে modify করছে। তাই adverb।"
      ],
      [
        "Preposition",
        "‘Among’ is a preposition that is used when ____ people are involved.",
        [
          "two",
          "more than two",
          "two or more than two",
          "four only"
        ],
        1,
        "দুইয়ের মধ্যে between, দুইয়ের বেশি হলে among।"
      ],
      [
        "Preposition",
        "Eight men were concerned ____ the plot.",
        [
          "at",
          "with",
          "in",
          "for"
        ],
        2,
        "Concerned in = জড়িত। Concerned with = সম্পর্কিত, concerned for = উদ্বিগ্ন।"
      ],
      [
        "Number",
        "What is the plural form of the word ‘louse’?",
        [
          "louses",
          "lice",
          "lices",
          "licess"
        ],
        1,
        "Louse (উকুন)-এর বহুবচন lice। Mouse → mice-এর মতো ভেতরের স্বর বদলায়, শেষে s যোগ হয় না।"
      ],
      [
        "Number",
        "Which one of the following words is in singular form?",
        [
          "agenda",
          "oases",
          "radius",
          "formulae"
        ],
        2,
        "Radius একবচন (বহুবচন radii)। Agenda, oases, formulae বহুবচন।"
      ],
      [
        "Gerund",
        "[[Reading]] is an excellent habit. Here, the underlined word is a–",
        [
          "Verbal noun",
          "Participle",
          "Verb",
          "Gerund"
        ],
        3,
        "Reading (verb + ing) এখানে subject, অর্থাৎ noun-এর কাজ করছে। তাই Gerund।"
      ],
      [
        "Participle",
        "A [[retired]] officer lives next door. Here, the underlined word is used as a a/an:",
        [
          "Gerund",
          "adverb",
          "preposition",
          "participle"
        ],
        3,
        "Retired (V3) noun-এর আগে বসে adjective-এর কাজ করছে। তাই participle।"
      ],
      [
        "Determiner",
        "Fill in the blank with the correct quantifier. I still have ____ money.",
        [
          "a few",
          "quite a few",
          "many",
          "a little"
        ],
        3,
        "Money uncountable, তাই a little বসে।"
      ],
      [
        "Idiom",
        "‘Once in a blue moon’ means–",
        [
          "always",
          "very rarely",
          "nearly",
          "hourly"
        ],
        1,
        "অর্থ: কালেভদ্রে, খুব কম।"
      ],
      [
        "Idiom",
        "Choose the meaning of the idiom– ‘Take the bull by the horns’.",
        [
          "To challenge the enemy with courage",
          "Force the enemy to submit",
          "Out of one’s wit",
          "Surrender before the enemy"
        ],
        0,
        "অর্থ: সাহস করে সরাসরি সমস্যা বা প্রতিপক্ষের মোকাবিলা করা।"
      ],
      [
        "One word",
        "A speech of too many word is called–",
        [
          "A big speech",
          "Maiden speech",
          "An unimportant speech",
          "A verbose speech"
        ],
        3,
        "Verbose = অতিরিক্ত শব্দে ভরা। Maiden speech = প্রথম বক্তৃতা।"
      ],
      [
        "Vocabulary",
        "The literary term ‘euphemism’ means–",
        [
          "vague idea",
          "in offensive expression",
          "a sonnet",
          "wise saying"
        ],
        1,
        "কটু কথা ভদ্রভাবে বলাই euphemism। যেমন: died → passed away।"
      ],
      [
        "Vocabulary",
        "The word ‘Panegyric’ means–",
        [
          "Criticism",
          "elaborate praise",
          "curse",
          "high sound"
        ],
        1,
        "Panegyric মানে বিস্তারিত প্রশংসা বা স্তুতি।"
      ],
      [
        "Clause",
        "‘Strike while the iron is hot’ is an example of–",
        [
          "Noun clause",
          "Adjective clause",
          "Adverbial clause",
          "Subordinate clause"
        ],
        2,
        "‘while the iron is hot’ কখন আঘাত করতে হবে তা বলছে। তাই Adverbial clause।"
      ],
      [
        "Synonym",
        "Which word is closest in meaning to ‘Franchise’?",
        [
          "utility",
          "frankness",
          "privilege",
          "superficial"
        ],
        2,
        "Franchise মানে বিশেষ অধিকার (privilege) বা ভোটাধিকার।"
      ],
      [
        "Preposition",
        "Choose the correct sentence:",
        [
          "He refrained to take any drastic action",
          "He refrained on taking any drastic action",
          "He refrained in taking any drastic action",
          "He refrained from taking any drastic action"
        ],
        3,
        "Refrain-এর পর from বসে।"
      ],
      [
        "Sentence",
        "Select the right compound structure of the sentence: “Though he is poor, he is honest”.",
        [
          "He is poor and honest",
          "As he is poor, he is honest",
          "He is poor but honest",
          "Since he is poor, he is honest"
        ],
        2,
        "Though যুক্ত বাক্যকে compound করতে but বসে।"
      ],
      [
        "Voice",
        "Identify the right passive voice of ‘It is impossible to do this’.",
        [
          "Doing this is impossible",
          "This is impossible to be done",
          "This is must be done",
          "This can’t be done"
        ],
        1,
        "বইয়ের নিয়ম: Object + is + adjective + to be + V3।"
      ],
      [
        "Spelling",
        "Select the correctly spelt word:",
        [
          "heterogeneous",
          "hetarogeneous",
          "hetrogeneous",
          "hetroganeous"
        ],
        0,
        "Hetero (ভিন্ন) + geneous = heterogeneous।"
      ],
      [
        "Narration",
        "Which one is the correct indirect narration? “Why have you beaten my dog”? he said to me.",
        [
          "He demanded me why had I beaten his dog.",
          "He asked me why I have had beaten his dog.",
          "He enquired me why had I had beaten his dog.",
          "He demanded of me why I had beaten his dog."
        ],
        3,
        "প্রশ্নটি সাধারণ বাক্য হয়ে যায় (why + subject + verb) এবং have beaten → had beaten।"
      ],
      [
        "Modal",
        "Fill in the blank: Tourists ____ their reservations well in advance if they want to fly to Cox’s Bazar.",
        [
          "Better to had get",
          "had better to get",
          "had better got",
          "had better get"
        ],
        3,
        "Had better-এর পর verb-এর মূল রূপ বসে, to বসে না।"
      ],
      [
        "Tense",
        "Fill in the gap with the right tense: When water ____ it turns into ice.",
        [
          "will freeze",
          "freezes",
          "would freeze",
          "froze"
        ],
        1,
        "চিরন্তন সত্যে দুই অংশেই Present Indefinite হয়।"
      ],
      [
        "Antonym",
        "Which one is the correct antonym of ‘frugal’?",
        [
          "Extraordinary",
          "Spendthrift",
          "economical",
          "authentic"
        ],
        1,
        "Frugal = মিতব্যয়ী, Spendthrift = অপব্যয়ী।"
      ],
      [
        "Literature",
        "'Jacobean Period' of English Literature refers to—",
        [
          "1558-1603",
          "1625-1649",
          "1603-1625",
          "1649-1660"
        ],
        2,
        "Renaissance যুগের উপ-বিভাগগুলো হলো: Elizabethan Period (1558–1603), Jacobean Period (1603–1625 — রাজা প্রথম জেমস বা Jacobus-এর শাসনামল), Caroline Period (1625–1649) এবং Commonwealth Period (1649–1660)।"
      ],
      [
        "Literature",
        "Which period is known as \"The golden age of English literature\"?",
        [
          "The Victorian age",
          "The Elizabethan age",
          "The Restoration age",
          "The Eighteenth Century"
        ],
        1,
        "রানী প্রথম এলিজাবেথের শাসনামল বা Elizabethan Age (1558–1603)-কে ইংরেজি সাহিত্যের স্বর্ণযুগ (Golden Age) বলা হয়। এই যুগেই শেক্সপিয়র, মার্লো ও ইউনিভার্সিটি উইটসদের (University Wits) আবির্ভাব ঘটে।"
      ],
      [
        "Literature",
        "Of the following authors, who wrote an epic?",
        [
          "John Milton",
          "Jane Mansfield",
          "William Cowper",
          "William Shakespeare"
        ],
        0,
        "John Milton ইংরেজি সাহিত্যের শ্রেষ্ঠ মহাকবি (Epic Poet)। তাঁর অমর মহাকাব্য 'Paradise Lost' এবং 'Paradise Regained'।"
      ],
      [
        "Literature",
        "The play 'The Spanish Tragedy' is written by—",
        [
          "Thomas Kyd",
          "Christopher Marlowe",
          "Shakespeare",
          "Ben Jonson"
        ],
        0,
        "University Wits-এর অন্যতম নাট্যকার Thomas Kyd রচিত 'The Spanish Tragedy' ইংরেজি সাহিত্যের প্রথম পূর্ণাঙ্গ প্রতিশোধমূলক ট্র্যাজেডি (Revenge Tragedy)। এজন্য তাঁকে 'Father of Revenge Tragedy' বলা হয়।"
      ],
      [
        "Literature",
        "\"For God's sake hold your tongue, and let me love.\" — Who wrote this?",
        [
          "Emily Dickinson",
          "T. S. Eliot",
          "Mathew Arnold",
          "John Donne"
        ],
        3,
        "Metaphysical কবি John Donne-এর বিখ্যাত কবিতা 'The Canonization'-এর প্রথম পঙ্‌ক্তি এটি, যা রবীন্দ্রনাথ ঠাকুর তাঁর 'শেষের কবিতা' উপন্যাসে ব্যবহার করেছিলেন।"
      ],
      [
        "Literature",
        "Who is not a Victorian poet?",
        [
          "Mathew Arnold",
          "Alexander Pope",
          "Robert Browning",
          "Alfred Tennyson"
        ],
        1,
        "Alexander Pope ছিলেন Neo-classical (Augustan) যুগের (1700–1745) কবি। অন্যদিকে Alfred Tennyson, Robert Browning এবং Matthew Arnold হলেন Victorian Period (1832–1901)-এর প্রধান তিন কবি।"
      ],
      [
        "Literature",
        "Where do the following lines occur in? \"Alone, alone, all, all alone, / Alone on a wide, wide sea...\"",
        [
          "The Rime of the Ancient Mariner",
          "Kubla Khan",
          "The Nightingle",
          "The Dungeon"
        ],
        0,
        "S. T. Coleridge-এর বিখ্যাত কবিতা 'The Rime of the Ancient Mariner' থেকে নেওয়া হয়েছে। অ্যালবাট্রস পাখি হত্যার অভিশাপে নিঃসঙ্গ নাবিকের সমুদ্রযাত্রার হাহাকার এখানে ফুটে উঠেছে। এই কবিতার আরেকটি বিখ্যাত লাইন: 'Water, water, everywhere, nor any drop to drink'।"
      ],
      [
        "Literature",
        "The most famous satirist in English literature is—",
        [
          "Jonathan Swift",
          "Alexander Pope",
          "Joseph Addison",
          "Richard Steel"
        ],
        0,
        "ইংরেজি সাহিত্যের সর্বশ্রেষ্ঠ ব্যঙ্গসাহিত্যিক (Master of Satire) হলেন Jonathan Swift। তাঁর বিখ্যাত ব্যঙ্গাত্মক গ্রন্থ: Gulliver's Travels, A Tale of a Tub, A Modest Proposal।"
      ],
      [
        "Literature",
        "Who is the author of 'Man and Superman'?",
        [
          "G. B. Shaw",
          "Thomas Hardy",
          "Ernest Hemingway",
          "Charles Dickens"
        ],
        0,
        "আধুনিক ইংরেজি নাটকের জনক George Bernard Shaw রচিত 'Man and Superman' একটি বিখ্যাত 'Comedy of Idea'।"
      ],
      [
        "Literature",
        "Who among the following Indian English writers is a famous novelist?",
        [
          "Gayatri Chakravorty Spivak",
          "R. K. Narayan",
          "Nissim Ezekiel",
          "Kamala Das"
        ],
        1,
        "R. K. Narayan ভারতীয় ইংরেজি সাহিত্যের অন্যতম শ্রেষ্ঠ ঔপন্যাসিক। তাঁর কাল্পনিক শহরের নাম 'মালগুডি' (Malgudi)। বিখ্যাত উপন্যাস: Swami and Friends, The Guide (সাহিত্য অকাদেমি পুরস্কারপ্রাপ্ত), The Financial Expert।"
      ]
    ]
  },
  {
    "exam": "37th BCS",
    "items": [
      [
        "Noun",
        "Fraility the name is women. Here ‘Fraility’ is:",
        [
          "A noun",
          "An adjective",
          "An adverb",
          "A verb"
        ],
        0,
        "Frailty (দুর্বলতা) একটি abstract noun; এর adjective হলো frail।"
      ],
      [
        "Parts of speech",
        "The mother sat [[vigilantly]] beside the sick baby. Here ‘vigilantly’ is-",
        [
          "a noun",
          "an adverb",
          "an adjective",
          "none of the three"
        ],
        1,
        "কীভাবে বসেছিলেন তা বলছে, তাই adverb।"
      ],
      [
        "Number",
        "Which of the following words is in singular form?",
        [
          "formulae",
          "agenda",
          "oases",
          "radius"
        ],
        3,
        "Radius একবচন। বাকিগুলোর একবচন formula, agendum, oasis।"
      ],
      [
        "Participle",
        "Education is [[enlightening]]. Here ‘enlightening’ is:",
        [
          "A gerund",
          "A participle",
          "An infinitive",
          "A finite verb"
        ],
        1,
        "Education কেমন তা বোঝাচ্ছে (adjective-এর কাজ), তাই participle।"
      ],
      [
        "Phrase",
        "Choose the appropriate prepositions in the blank of the following sentence: The Family doesn’t feel ____ going outing this season.",
        [
          "in",
          "on",
          "like",
          "of"
        ],
        2,
        "Feel like + verb-ing = ইচ্ছা করা।"
      ],
      [
        "Article",
        "Use the appropriate article— I saw ____ one-eyed man when I was walking on the road.",
        [
          "a",
          "an",
          "the",
          "no article is needed"
        ],
        0,
        "One-এর উচ্চারণ ‘ওয়া’ দিয়ে শুরু, তাই a বসে।"
      ],
      [
        "Idiom",
        "The phrase ‘Achilles’ heel’ means:",
        [
          "A strong point",
          "A weak point",
          "A permanent solution",
          "A serious idea"
        ],
        1,
        "Achilles’ heel মানে দুর্বল জায়গা।"
      ],
      [
        "Phrase",
        "He worked [[with all sincerity]]. The underlined phrase is–",
        [
          "A noun phrase",
          "An adjective phrase.",
          "An infinitive phrase",
          "An adverbial phrase"
        ],
        3,
        "কীভাবে কাজ করেছে তা বলছে, তাই adverbial phrase।"
      ],
      [
        "Clause",
        "This is the book I lost. Here ‘I lost’ is–",
        [
          "A noun clause",
          "An adverbial clause",
          "An adjective clause",
          "None of the three"
        ],
        2,
        "এটি book-কে বর্ণনা করছে (that উহ্য), তাই adjective clause।"
      ],
      [
        "Agreement",
        "Choose the correct sentence:",
        [
          "All of it depend on you",
          "All of it are depending on you",
          "All of it depends on you",
          "All of it are depended on you"
        ],
        2,
        "All of-এর পর it (একবচন) থাকায় verb হবে depends।"
      ],
      [
        "Sentence",
        "“A rolling stone gathers no moss” The complex form of the sentence is–",
        [
          "Since a stone is rolling, it gathers no moss.",
          "Though a stone rolls, it gathers no moss.",
          "A stone what rolls gathers no moss.",
          "A stone that rolls gathers no moss."
        ],
        3,
        "জটিল বাক্যে একটি প্রধান ও একটি অধীন বাক্য থাকে। 'Rolling stone' মানে যে পাথর গড়ায়। তাই relative pronoun that দিয়ে লিখলে হয় A stone that rolls gathers no moss। Since বা Though দিলে বাক্যের অর্থ বদলে যায়।"
      ],
      [
        "Vocabulary",
        "The new offer of job was [[alluring]]. Here ‘alluring’ means–",
        [
          "unexpected",
          "tempting",
          "disappointing",
          "ordinary"
        ],
        1,
        "Alluring = লোভনীয়, আকর্ষণীয় (tempting)।"
      ],
      [
        "One word",
        "The word ‘omnivorous’ means :",
        [
          "eating all types of food",
          "eating only fruits",
          "eating only meat",
          "eating grass and plants only"
        ],
        0,
        "Omnivorous = সর্বভুক। Carnivorous = মাংসাশী, Herbivorous = তৃণভোজী।"
      ],
      [
        "Tense",
        "Fill in the blank with appropriate use of tense: I couln’t mend the computer myself, so I ____ at a shop.",
        [
          "had it mended",
          "had it mend",
          "did it mend",
          "had mended"
        ],
        0,
        "অন্যকে দিয়ে কাজ করালে: have + বস্তু + V3।"
      ],
      [
        "Sentence",
        "Complete the following sentence choosing the appropriate option: It’s raining cats and dogs, so–",
        [
          "Watch out for falling animals.",
          "Make sure you take an umbrella.",
          "Keep your pets inside.",
          "Keep the windows open."
        ],
        1,
        "Raining cats and dogs মানে মুষলধারে বৃষ্টি, তাই ছাতা নিতে হবে।"
      ],
      [
        "Synonym",
        "Which do you think is the nearest in meaning to ‘proviso’ :",
        [
          "Sanction",
          "Substitute",
          "Stipulation",
          "Directive"
        ],
        2,
        "Proviso ও Stipulation মানে শর্ত।"
      ],
      [
        "Antonym",
        "Select the word that is the most closely opposite in meaning to the capitalized word : DELETERIOUS",
        [
          "toxic",
          "spurious",
          "harmless",
          "lethal"
        ],
        2,
        "Deleterious = ক্ষতিকর, বিপরীত harmless।"
      ],
      [
        "Vocabulary",
        "A chart was appended to the report. Here ‘appended’ means–",
        [
          "changed",
          "removed",
          "joined",
          "shortened"
        ],
        2,
        "Append মানে যুক্ত করা।"
      ],
      [
        "Literature",
        "The repetition of beginning consonant sound is know as–",
        [
          "personification",
          "onomatopoeia",
          "alliteration",
          "rhyme"
        ],
        2,
        "শব্দের শুরুর একই ব্যঞ্জনধ্বনি বারবার আসা = alliteration (অনুপ্রাস)।"
      ],
      [
        "Idiom",
        "Cassandra is a night owl, so she doesn’t usually get up until about :",
        [
          "11 A.M",
          "11 P.m",
          "7 a.m",
          "7 p.m"
        ],
        0,
        "Night owl রাত জাগে, তাই দেরিতে (বেলা ১১টায়) ওঠে।"
      ],
      [
        "Literature",
        "'Restoration period' in English literature refers to—",
        [
          "1560",
          "1660",
          "1760",
          "1866"
        ],
        1,
        "১৬৬০ সালে রাজা দ্বিতীয় চার্লসের (Charles II) সিংহাসন আরোহণের মাধ্যমে ইংল্যান্ডে রাজতন্ত্র পুনঃপ্রতিষ্ঠিত হয় এবং ১৬৬০–১৭০০ সাল পর্যন্ত সময়কালকে Restoration Period বলা হয়। এই যুগের প্রধান লেখক John Dryden।"
      ],
      [
        "Literature",
        "Who has written the play 'Volpone'?",
        [
          "John Webster",
          "Ben Jonson",
          "Christopher Marlowe",
          "William Shakespeare"
        ],
        1,
        "'Comedy of Humours'-এর জনক Ben Jonson রচিত বিখ্যাত ব্যঙ্গাত্মক কমেডি 'Volpone' (বা The Fox)। তাঁর আরও বিখ্যাত নাটক: The Alchemist, Every Man in His Humour, Silent Woman।"
      ],
      [
        "Literature",
        "Shakespeare composed much of his plays in what sort of verse?",
        [
          "Alliterative verse",
          "Sonnet form",
          "Iambic pentameter",
          "Dactylic Hexameter"
        ],
        2,
        "William Shakespeare তাঁর অধিকাংশ নাটক Iambic pentameter বা Blank verse (অমিত্রাক্ষর ছন্দ, যেখানে প্রতি চরণে ১০টি সিলেবল বা ৫টি মাত্রা থাকে)-এ রচনা করেছেন।"
      ],
      [
        "Literature",
        "Fill in the blank. '____' is Shakespeare's last play.",
        [
          "As you like it",
          "Macbeth",
          "Tempest",
          "Othello"
        ],
        2,
        "'The Tempest' (১৬১০–১১ সালে রচিত রোমান্টিক কমেডি) হলো William Shakespeare-এর শেষ নাটক বা Swan Song। উল্লেখযোগ্য চরিত্র: Prospero, Miranda, Ariel, Caliban।"
      ],
      [
        "Literature",
        "Othello gave Desdemona ____ as a token of love.",
        [
          "Ring",
          "Handkerchief",
          "Pendant",
          "Bangles"
        ],
        1,
        "'Othello' ট্র্যাজেডিতে ওথেলো তাঁর স্ত্রী ডেসডিমোনাকে ভালোবাসার নিদর্শন হিসেবে স্ট্রবেরি নকশা করা একটি রুমাল (Handkerchief) দিয়েছিলেন। খলনায়ক ইয়াগো (Iago) এই রুমালটি চুরি করে ওথেলোর মনে সন্দেহ ঢুকিয়ে দেন।"
      ],
      [
        "Literature",
        "Which of the following is not a poetic tradition?",
        [
          "The Epic",
          "The Comic",
          "The Occult",
          "The Tragic"
        ],
        2,
        "অ্যারিস্টটল তাঁর 'Poetics' গ্রন্থে সাহিত্যের তিনটি প্রধান ধারা বা Poetic Tradition-এর কথা বলেছেন: Epic (মহাকাব্য), Comic (মিলনান্তক) এবং Tragic (বিয়োগান্তক)। 'The Occult' (অতিপ্রাকৃত) কোনো সাহিত্যিক ঐতিহ্য নয়।"
      ],
      [
        "Literature",
        "What is a funny poem of five lines called?",
        [
          "Quartet",
          "Limerick",
          "Sextet",
          "Haiku"
        ],
        1,
        "৫ লাইনের হাস্যরসাত্মক কবিতাকে Limerick বলে (ছন্দবিন্যাস: AABBA), যা Edward Lear জনপ্রিয় করেন। অন্যদিকে Haiku হলো ৩ লাইনের (৫-৭-৫ সিলেবল) জাপানি কবিতা।"
      ],
      [
        "Literature",
        "The comparison of unlike things using the words 'like' or 'as' is known to be—",
        [
          "metaphor",
          "simile",
          "alliteration",
          "personification"
        ],
        1,
        "দুটি ভিন্নধর্মী জিনিসের মধ্যে 'like' বা 'as' শব্দ ব্যবহার করে প্রত্যক্ষ তুলনা করাকে Simile বলে (যেমন: I wandered lonely as a cloud)। আর like/as ছাড়া পরোক্ষ তুলনা হলো Metaphor।"
      ],
      [
        "Literature",
        "Who has written the poem \"Elegy Written in a Country Churchyard\"?",
        [
          "Thomas Gray",
          "P. B. Shelley",
          "Robert Frost",
          "W. B. Yeats"
        ],
        0,
        "Graveyard Poet খ্যাত Thomas Gray-এর বিশ্ববিখ্যাত শোকগাথা 'Elegy Written in a Country Churchyard', যেখানে সাধারণ গ্রামবাসীর সমাধির কথা বলা হয়েছে।"
      ],
      [
        "Literature",
        "Who wrote 'Biographia Literaria'?",
        [
          "Lord Byron",
          "P. B. Shelley",
          "S. T. Coleridge",
          "Charles Lamb"
        ],
        2,
        "S. T. Coleridge ১৮১৭ সালে তাঁর বিখ্যাত সাহিত্য সমালোচনা ও দার্শনিক গ্রন্থ 'Biographia Literaria' প্রকাশ করেন, যেখানে তিনি Fancy ও Imagination-এর পার্থক্য ব্যাখ্যা করেছেন।"
      ],
      [
        "Literature",
        "Robert Browning was a ____ poet.",
        [
          "Romantic",
          "Victorian",
          "Modern",
          "Elizabethan"
        ],
        1,
        "Robert Browning (1812–1889) ভিক্টোরিয়ান যুগের অন্যতম শ্রেষ্ঠ কবি, যিনি 'Dramatic Monologue'-এর জন্য বিখ্যাত। উল্লেখযোগ্য কবিতা: My Last Duchess, Fra Lippo Lippi, Andrea Del Sarto।"
      ],
      [
        "Literature",
        "P. B. Shelley's 'Adonais' is an elegy on the death of—",
        [
          "John Milton",
          "S. T. Coleridge",
          "John Keats",
          "Lord Byron"
        ],
        2,
        "মাত্র ২৫ বছর বয়সে যক্ষ্মায় আক্রান্ত হয়ে কবি John Keats-এর অকাল মৃত্যুতে শোকাহত হয়ে বন্ধু P. B. Shelley ১৮২১ সালে 'Adonais' নামক বিখ্যাত Elegy রচনা করেন।"
      ],
      [
        "Literature",
        "'The Sun Also Rises' is a novel written by—",
        [
          "Charles Dickens",
          "Herman Melville",
          "Ernest Hemingway",
          "Thomas Hardy"
        ],
        2,
        "নোবেল ও পুলিৎজার বিজয়ী আমেরিকান লেখক Ernest Hemingway রচিত প্রথম সফল উপন্যাস 'The Sun Also Rises' (১৯২৬)। তাঁর অন্যান্য অমর সৃষ্টি: A Farewell to Arms, For Whom the Bell Tolls, The Old Man and the Sea।"
      ],
      [
        "Literature",
        "\"Gerontion\" is a poem by—",
        [
          "T. S. Eliot",
          "W. B. Yeats",
          "Mathew Arnold",
          "Robert Browning"
        ],
        0,
        "'Gerontion' (অর্থ: ক্ষুদ্র বৃদ্ধ) আধুনিক কবি T. S. Eliot-এর ১৯২০ সালে প্রকাশিত একটি বিখ্যাত কবিতা, যাতে প্রথম বিশ্বযুদ্ধ পরবর্তী ইউরোপের আধ্যাত্মিক শূন্যতা ফুটে উঠেছে।"
      ]
    ]
  },
  {
    "exam": "36th BCS",
    "items": [
      [
        "Word form",
        "Verb of ‘Number’ is–",
        [
          "number",
          "enumerate",
          "numbering",
          "numerical"
        ],
        1,
        "Enumerate মানে একে একে গোনা।"
      ],
      [
        "Preposition",
        "Professor Razzak was a scholar ____ repute.",
        [
          "In",
          "of",
          "after",
          "by"
        ],
        1,
        "Of repute = খ্যাতিসম্পন্ন।"
      ],
      [
        "Preposition",
        "John Smith is good ____ Mathematics. (Fill in the gap)",
        [
          "at",
          "in",
          "of",
          "after"
        ],
        0,
        "কোনো বিষয়ে দক্ষ = good at।"
      ],
      [
        "Narration",
        "Teacher said, “The earth ____ round the sun.”",
        [
          "moves",
          "moved",
          "has moved",
          "will be moving"
        ],
        0,
        "চিরন্তন সত্যের tense বদলায় না।"
      ],
      [
        "Preposition",
        "Credit tk 5000 ____ my account.",
        [
          "in",
          "with",
          "against",
          "to"
        ],
        3,
        "Account-এ টাকা জমা বোঝাতে credit-এর পর to বসে: Credit Tk 5000 to my account। এর বিপরীত শব্দ debit from।"
      ],
      [
        "Preposition",
        "I have been living in Dhaka ____ 2000.",
        [
          "since",
          "from",
          "after",
          "till"
        ],
        0,
        "নির্দিষ্ট শুরুর সময়ের আগে since, মোট সময়ের আগে for।"
      ],
      [
        "Preposition",
        "He insisted ____ there. (Fill in the gap)",
        [
          "on my going",
          "is to go",
          "over going",
          "to go"
        ],
        0,
        "Insist-এর পর on বসে, আর on-এর পর verb-ing আসে। কে করবে তা বোঝাতে verb-ing-এর আগে my বসে: He insisted on my going there (সে জোর দিল আমি যেন সেখানে যাই)।"
      ],
      [
        "Agreement",
        "Slow and steady ____ the race. (Fill in the gap)",
        [
          "win",
          "wins",
          "has won",
          "won"
        ],
        1,
        "Slow and steady একটি ধারণা বোঝায়, তাই singular verb।"
      ],
      [
        "Phrasal verb",
        "‘To do away with’ means–",
        [
          "to repeat",
          "to start",
          "to get rid of",
          "to drive off"
        ],
        2,
        "Do away with = দূর করা, বাতিল করা।"
      ],
      [
        "Idiom",
        "The idiom ‘A stitch in time saves nine’-refers to the importance of—",
        [
          "saving lives",
          "timely action",
          "saving time",
          "time tailoring"
        ],
        1,
        "সময়ের কাজ সময়ে করার গুরুত্ব।"
      ],
      [
        "Synonym",
        "‘Venerate’ Means–",
        [
          "defame",
          "abuse",
          "respect",
          "accuse"
        ],
        2,
        "Venerate মানে গভীর শ্রদ্ধা করা।"
      ],
      [
        "Tense",
        "Identify the correct sentence?",
        [
          "Yesterday, he has gone home",
          "Yesterday, he did gone home",
          "Yesterday, he had gone home",
          "Yesterday, he went home"
        ],
        3,
        "Yesterday থাকলে Past Indefinite হয়।"
      ],
      [
        "Preposition",
        "Which one is a correct sentence?",
        [
          "paper is made of wood",
          "paper is made from wood",
          "paper is made by wood",
          "paper is made on wood"
        ],
        1,
        "উপাদান পুরো বদলে গেলে made from, না বদলালে made of।"
      ],
      [
        "Vocabulary",
        "In English grammar, ____ deals with formation of sentence.",
        [
          "Morphology",
          "Etymology",
          "Syntax",
          "Semantics"
        ],
        2,
        "Syntax = বাক্যগঠন, Morphology = শব্দগঠন, Semantics = অর্থ।"
      ],
      [
        "Conditional",
        "This could have worked if I ____ been more cautious.",
        [
          "had",
          "have",
          "might",
          "would"
        ],
        0,
        "Could have থাকলে if অংশে had + V3 বসে।"
      ],
      [
        "Antonym",
        "What would be the right antonym for ‘initiative’?",
        [
          "apathy",
          "indolence",
          "enterprise",
          "activity"
        ],
        1,
        "Initiative = উদ্যোগ, বিপরীত indolence (আলস্য)।"
      ],
      [
        "Antonym",
        "Give the antonym of the word “transitory”",
        [
          "temporary",
          "permanent",
          "transparent",
          "short-lived"
        ],
        1,
        "Transitory = ক্ষণস্থায়ী, বিপরীত permanent।"
      ],
      [
        "Literature",
        "\"Man is a political animal\" — who said this?",
        [
          "Dante",
          "Plato",
          "Aristotle",
          "Socrates"
        ],
        2,
        "প্রাচীন গ্রিক দার্শনিক Aristotle তাঁর 'Politics' গ্রন্থে বলেন, মানুষ স্বভাবগতভাবেই সমাজবদ্ধ ও রাজনৈতিক জীব (Man is a political animal)।"
      ],
      [
        "Literature",
        "Shakespeare's 'Measure for Measure' is a successful—",
        [
          "tragedy",
          "comedy",
          "tragi-comedy",
          "melo drama"
        ],
        2,
        "William Shakespeare-এর 'Measure for Measure' একটি সার্থক Tragi-comedy (বা Problem Play), যেখানে কাহিনী গম্ভীর ও সংকটময় হলেও শেষ পর্যন্ত মিলনাত্মক সমাপ্তি ঘটে।"
      ],
      [
        "Literature",
        "\"Frailty, thy name is woman\" — is a famous dialogue from:",
        [
          "Christopher Marlowe",
          "John Webster",
          "W. Shakespeare",
          "T. S. Eliot"
        ],
        2,
        "পিতার মৃত্যুর পরপরই মা Gertrude চাচা ক্লডিয়াসকে বিয়ে করায় মর্মাহত হয়ে William Shakespeare-এর 'Hamlet' নাটকের নায়ক হ্যামলেট এই সংলাপটি বলেন।"
      ],
      [
        "Literature",
        "'The Merchant of Venice' is a Shakespearean play about—",
        [
          "a Jew",
          "a Moor",
          "a Roman",
          "a Turk"
        ],
        0,
        "'The Merchant of Venice' নাটকটি ভেনিসের একজন ইহুদি (Jew) মহাজন Shylock এবং খ্রিস্টান ব্যবসায়ী Antonio-এর দ্বন্দ্ব নিয়ে রচিত। অন্যদিকে 'Othello' নাটকটি একজন মুর (Moor) সেনাপতিকে নিয়ে রচিত।"
      ],
      [
        "Literature",
        "The romantic age in English literature began with the publication of—",
        [
          "Preface to Shakespeare",
          "Preface to Lyrical Ballads",
          "Preface to Ancient Mariners",
          "Preface to Dr. Johnson"
        ],
        1,
        "১৭৯৮ সালে William Wordsworth ও S. T. Coleridge-এর যৌথ কাব্যগ্রন্থ 'Lyrical Ballads' (এবং এর Preface) প্রকাশের মাধ্যমে ইংরেজি সাহিত্যে Romantic Age-এর সূচনা হয়।"
      ],
      [
        "Literature",
        "The poem \"The Solitary Reaper\" is written by—",
        [
          "W. H. Auden",
          "W. Wordsworth",
          "W. B. Yeats",
          "Ezra Pound"
        ],
        1,
        "স্কটল্যান্ডের পার্বত্য অঞ্চলে একাকী শস্য কাটা এক তরুণীর বিষণ্ণ মধুর গান শুনে মুগ্ধ হয়ে প্রকৃতির কবি William Wordsworth 'The Solitary Reaper' কবিতাটি রচনা করেন।"
      ],
      [
        "Literature",
        "Which of the following writers belongs to the romantic period in English Literature?",
        [
          "A. Tennyson",
          "Alexander Pope",
          "John Dryden",
          "S. T. Coleridge"
        ],
        3,
        "S. T. Coleridge (1772–1834) রোমান্টিক যুগের অন্যতম প্রধান কবি (Lake Poet)। তাঁর বিখ্যাত কবিতা: The Rime of the Ancient Mariner, Kubla Khan, Christabel।"
      ],
      [
        "Literature",
        "\"Child is the father of man\" is taken from the poem of—",
        [
          "W. Wordsworth",
          "S. T. Coleridge",
          "P. B. Shelley",
          "A. C. Swinburne"
        ],
        0,
        "পঙ্‌ক্তিটি William Wordsworth-এর 'My Heart Leaps Up' (১৮০২) কবিতার একটি বিখ্যাত চরণ, যার অর্থ— আজকের শিশুই ভবিষ্যতের পূর্ণাঙ্গ মানুষের রূপকার।"
      ],
      [
        "Literature",
        "Who is known as \"the poet of nature\" in English literature?",
        [
          "Lord Tennyson",
          "John Milton",
          "William Wordsworth",
          "John Keats"
        ],
        2,
        "প্রকৃতিকে জীবন্ত সত্তা ও নৈতিক শিক্ষক হিসেবে উপস্থাপন করার জন্য William Wordsworth-কে 'The Poet of Nature' বলা হয়।"
      ],
      [
        "Literature",
        "'David Copperfield' is a/an ____ novel.",
        [
          "Victorian",
          "Elizabethan",
          "Romantic",
          "Modern"
        ],
        0,
        "ভিক্টোরিয়ান যুগের শ্রেষ্ঠ ঔপন্যাসিক Charles Dickens-এর আত্মজীবনীমূলক উপন্যাস 'David Copperfield' (১৮৫০ সালে প্রকাশিত) একটি Victorian novel।"
      ],
      [
        "Literature",
        "Which of the following books is written by Thomas Hardy?",
        [
          "Vanity Fair",
          "The Return of the Native",
          "Pride and Prejudice",
          "Oliver Twist"
        ],
        1,
        "ভিক্টোরিয়ান যুগের হতাশাবাদী (Pessimistic) ঔপন্যাসিক Thomas Hardy-এর বিখ্যাত উপন্যাস 'The Return of the Native'। তাঁর অন্যান্য সৃষ্টি: Tess of the d'Urbervilles, Far from the Madding Crowd, The Mayor of Casterbridge।"
      ],
      [
        "Literature",
        "The play 'Candida' is by—",
        [
          "James Joyce",
          "Shakespeare",
          "G. B. Shaw",
          "Arthur Miller"
        ],
        2,
        "আধুনিক ইংরেজি নাটকের জনক George Bernard Shaw রচিত একটি বিখ্যাত নাটক 'Candida' (১৮৯৪)।"
      ],
      [
        "Literature",
        "London town is found a living being in the works of—",
        [
          "Thomas Hardy",
          "Charles Dickens",
          "W. Congreve",
          "D. H. Lawrence"
        ],
        1,
        "Charles Dickens তাঁর প্রায় প্রতিটি উপন্যাসে (যেমন: Oliver Twist, David Copperfield, A Tale of Two Cities) লন্ডন শহরকে একটি জীবন্ত চরিত্রের মতো ফুটিয়ে তুলেছেন।"
      ],
      [
        "Literature",
        "The Climax of a plot is what happens—",
        [
          "in the beginning",
          "at the height",
          "at the end",
          "in the confrontation"
        ],
        1,
        "কোনো নাটক বা গল্পের কাহিনীর (Plot) সর্বোচ্চ উত্তেজনাকর মুহূর্ত বা মোড় পরিবর্তনের বিন্দুকে (Turning point / Highest point) Climax বলে।"
      ],
      [
        "Literature",
        "Who of the following writers was not a novelist?",
        [
          "Charles Dickens",
          "W. B. Yeats",
          "James Joyce",
          "Jane Austen"
        ],
        1,
        "W. B. Yeats ছিলেন একজন বিশ্বখ্যাত কবি ও নাট্যকার; তিনি কোনো উপন্যাস লেখেননি। বাকি তিনজনই বিখ্যাত ঔপন্যাসিক।"
      ],
      [
        "Literature",
        "'Gitanjali' of Rabindranath Tagore was translated by—",
        [
          "W. B. Yeats",
          "Robert Frost",
          "John Keats",
          "Rudyard Kipling"
        ],
        0,
        "রবীন্দ্রনাথ ঠাকুর নিজেই 'গীতাঞ্জলি'-র ইংরেজি অনুবাদ ('Song Offerings', ১৯১২) করেছিলেন, তবে বিসিএস পরীক্ষায় অনুবাদক/সংশোধনকারী হিসেবে আইরিশ কবি W. B. Yeats-কে সঠিক উত্তর ধরা হয় (তিনি এর ভূমিকাও লেখেন)।"
      ]
    ]
  },
  {
    "exam": "35th BCS",
    "items": [
      [
        "Parts of speech",
        "I am in the process of collecting [[material]] for my story. The underlined word is a/an–",
        [
          "Verb",
          "Adjective",
          "Adverb",
          "Noun"
        ],
        3,
        "Material এখানে collecting-এর object, তাই noun।"
      ],
      [
        "Parts of speech",
        "Depression is often [[hereditary]]. The underlined word is a/an–",
        [
          "Adverb",
          "Adjective",
          "Noun",
          "Verb"
        ],
        1,
        "Linking verb-এর পরে subject-কে বর্ণনা করছে, তাই adjective।"
      ],
      [
        "Parts of speech",
        "“He was a rather [[disagreeable]] man.” Here the underline word is a/an–",
        [
          "Noun",
          "Adjective",
          "Adverb",
          "Preposition"
        ],
        1,
        "Man (noun)-কে বর্ণনা করছে, তাই adjective।"
      ],
      [
        "Verb",
        "Which of the following words can be used as a verb?",
        [
          "Mister",
          "Master",
          "Mistress",
          "Mastery"
        ],
        1,
        "Master noun ও verb দুটোই (master English = আয়ত্ত করা)।"
      ],
      [
        "Determiner",
        "Which word is the determiner in the sentence “Will it take much time?”",
        [
          "will",
          "take",
          "much",
          "time"
        ],
        2,
        "Much, time-এর পরিমাণ বোঝাচ্ছে।"
      ],
      [
        "Idiom",
        "The idiom “A stitch in time saves nine”— refers the importance of–",
        [
          "saving lives",
          "timely action",
          "saving time",
          "time tailoring"
        ],
        1,
        "সময়ের কাজ সময়ে করার গুরুত্ব।"
      ],
      [
        "Phrase",
        "The phrase “nouveau riche” means–",
        [
          "Riche rich",
          "Well off",
          "New high class",
          "New rich"
        ],
        3,
        "ফরাসি nouveau = নতুন, riche = ধনী।"
      ],
      [
        "Vocabulary",
        "“It is time to review the [[protocol]] on testing nuclear weapons”. Here the underlined word means–",
        [
          "Record of rules",
          "Summary of rules",
          "Procedures",
          "Problems"
        ],
        2,
        "এখানে protocol মানে নির্ধারিত কার্যপ্রণালি।"
      ],
      [
        "Vocabulary",
        "Let us begin by looking at the [[minutes]] of the meeting. Here the underlined word means–",
        [
          "time record",
          "time frame",
          "written records",
          "written analysis"
        ],
        2,
        "Minutes of the meeting = সভার লিখিত কার্যবিবরণী।"
      ],
      [
        "Vocabulary",
        "The noise level in Dhaka city has increased [[exponentially]]. Here the underlined word means–",
        [
          "amazingly",
          "shockingly",
          "steadily",
          "rapidly"
        ],
        3,
        "Exponentially = খুব দ্রুত হারে।"
      ],
      [
        "Vocabulary",
        "Societies living in the [[periphery]] are always ignored. Here the underlined word means—",
        [
          "offshore areas",
          "marginal areas",
          "remote places",
          "backward regions"
        ],
        1,
        "Periphery = প্রান্তিক এলাকা।"
      ],
      [
        "Preposition",
        "Which is the correct sentence?",
        [
          "He insisted on seeing her",
          "He insisted for seeing her",
          "He insisted in seeing her",
          "He insisted to be seeing her"
        ],
        0,
        "Insist-এর পর on + verb-ing বসে।"
      ],
      [
        "Vocabulary",
        "Cricket enjoys a huge ____ in Bangladesh.",
        [
          "follow on",
          "fall out",
          "follow",
          "following"
        ],
        3,
        "Following (noun) = অনুসারী বা ভক্তগোষ্ঠী।"
      ],
      [
        "Vocabulary",
        "The film was directed in the director’s usual ____ style.",
        [
          "confusion",
          "idiosyncratic",
          "personifying",
          "purifying"
        ],
        1,
        "Idiosyncratic = নিজস্ব, স্বতন্ত্র।"
      ],
      [
        "Conditional",
        "This could have worked if I ____ been more far-sighted.",
        [
          "had",
          "have",
          "might",
          "would"
        ],
        0,
        "অতীতে ঘটেনি এমন কাজের শর্ত বোঝাতে if-অংশে had + V3 বসে: if I had been। মূল অংশে could have worked আছে, তাই এটি Third conditional।"
      ],
      [
        "Vocabulary",
        "In the 18th Century the Mughal Empire begun to–",
        [
          "discriminate",
          "disintegrate",
          "differentiate",
          "dislocate"
        ],
        1,
        "Disintegrate = ভেঙে টুকরো হওয়া।"
      ],
      [
        "Determiner",
        "____ amazing song haunted me for a long time.",
        [
          "These",
          "Those",
          "Thus",
          "That"
        ],
        3,
        "Song একবচন ও ঘটনা অতীতের, তাই That।"
      ],
      [
        "Vocabulary",
        "Women are too often ____ by family commitments.",
        [
          "confused",
          "controlled",
          "contaminated",
          "constrained"
        ],
        3,
        "Constrained = বাধাগ্রস্ত, সীমাবদ্ধ।"
      ],
      [
        "Literature",
        "Class relations and societal conflict is the key understanding of–",
        [
          "Feminism",
          "Formalism",
          "Structuralism",
          "Marxism"
        ],
        3,
        "শ্রেণি-সম্পর্ক ও দ্বন্দ্ব Marxism-এর মূল বিষয়।"
      ],
      [
        "Vocabulary",
        "Being fat does not neccessarily kill you, but it ____ the risk that you will suffer from nasty diseases.",
        [
          "increases",
          "emphasizes",
          "encourages",
          "involves"
        ],
        0,
        "Risk বাড়ানো = increase the risk।"
      ],
      [
        "Voice",
        "The correct passive form of “You must shut these doors” is–",
        [
          "These must be shut doors",
          "Shut the doors you must",
          "Shut must be the doors",
          "These doors must be shut"
        ],
        3,
        "Active বাক্যে must থাকলে passive-এ must be + V3 হয়। You must shut these doors → These doors must be shut। বাকি অপশনের শব্দের ক্রম ভুল।"
      ],
      [
        "Synonym",
        "What would be the right synonym for “initiative”?",
        [
          "apathy",
          "indolence",
          "enterprise",
          "activity"
        ],
        2,
        "Initiative ও enterprise = উদ্যোগ।"
      ],
      [
        "Antonym",
        "What would be the best antonym of “hibernate”?",
        [
          "dormancy",
          "liveliness",
          "sluggishness",
          "democracy"
        ],
        1,
        "Hibernate = নিষ্ক্রিয় ঘুমে থাকা, বিপরীত liveliness (প্রাণচাঞ্চল্য)।"
      ],
      [
        "Analogy",
        "Choose the pair of words that expresses a relationship similar to that of “Harm : Damage” –",
        [
          "Sweet : Sour",
          "Injure : Incapacitate",
          "Stout : Weak",
          "Hook : Crook"
        ],
        1,
        "Harm করলে damage হয়, তেমনি injure করলে অক্ষম হতে পারে।"
      ],
      [
        "Literature",
        "Which of the following writers belongs to the Elizabethan period?",
        [
          "Christopher Marlowe",
          "John Dryden",
          "Alexander Pope",
          "Samuel Beckett"
        ],
        0,
        "Christopher Marlowe (1564–1593) এলিজাবেথান যুগের শ্রেষ্ঠ নাট্যকারদের একজন। অন্যদিকে John Dryden (Restoration), Alexander Pope (Neo-classical) এবং Samuel Beckett (Post-modern) যুগের লেখক।"
      ],
      [
        "Literature",
        "Othello is a Shakespeare's play about—",
        [
          "A Roman",
          "A Jew",
          "A Turk",
          "A Moor"
        ],
        3,
        "শেক্সপিয়রের 'Othello' নাটকের নায়ক ওথেলো ছিলেন উত্তর আফ্রিকান বংশোদ্ভূত ভেনিসের একজন বীর সেনাপতি বা 'A Moor' (The Moor of Venice)।"
      ],
      [
        "Literature",
        "Who wrote the following lines: \"all at once I saw a crowd, a host of golden daffodils\"?",
        [
          "Wordsworth",
          "Herrick",
          "Shelley",
          "Keats"
        ],
        0,
        "পঙ্‌ক্তিটি William Wordsworth-এর 'I Wandered Lonely as a Cloud' (যা 'Daffodils' নামে পরিচিত) কবিতা থেকে নেওয়া। (উল্লেখ্য, 'To Daffodils' কবিতাটির লেখক Robert Herrick)।"
      ],
      [
        "Literature",
        "The play \"Arms and the Man\" is by—",
        [
          "James Joyce",
          "Arthur Miller",
          "Samuel Beckett",
          "George Bernard Shaw"
        ],
        3,
        "George Bernard Shaw রচিত 'Arms and the Man' একটি বিখ্যাত Anti-romantic comedy, যেখানে যুদ্ধের কৃত্রিম বীরত্ব ও রোমান্টিক প্রেমকে ব্যঙ্গ করা হয়েছে।"
      ],
      [
        "Literature",
        "The poem \"Isle of Innisfree\" is written by—",
        [
          "Dylan Thomas",
          "Ezra Pound",
          "W. H. Auden",
          "W. B. Yeats"
        ],
        3,
        "'The Lake Isle of Innisfree' আয়ারল্যান্ডের জাতীয় কবি W. B. Yeats-এর একটি বিখ্যাত প্রকৃতিবিষয়ক গীতিকবিতা (Lyric poem)।"
      ],
      [
        "Literature",
        "'Riders to the Sea' is—",
        [
          "an epic poem",
          "a novella",
          "a one-act play",
          "a theatrical adaptation of a poem"
        ],
        2,
        "আইরিশ নাট্যকার John Millington Synge রচিত 'Riders to the Sea' একটি কালজয়ী একাঙ্কিকা নাটক বা One-act play, যাতে আয়ারল্যান্ডের আরান দ্বীপের মৎস্যজীবী পরিবারের ট্র্যাজেডি চিত্রিত হয়েছে।"
      ],
      [
        "Literature",
        "Who among the following writers is not a Nobel Laureate?",
        [
          "T. S. Eliot",
          "Toni Morrison",
          "Grahame Greene",
          "William Faulkner"
        ],
        2,
        "ব্রিটিশ ঔপন্যাসিক Grahame Greene (The Power and the Glory-এর লেখক) সাহিত্যে নোবেল পুরস্কার পাননি। অন্যদিকে T. S. Eliot (১৯৪৮), William Faulkner (১৯৪৯) এবং Toni Morrison (১৯৯৩) নোবেলজয়ী সাহিত্যিক।"
      ],
      [
        "Literature",
        "Find the odd-man-out—",
        [
          "George Eliot",
          "Thomas Hardy",
          "Joseph Conrad",
          "James Joyce"
        ],
        0,
        "George Eliot-এর প্রকৃত নাম Mary Ann Evans; তিনি ছিলেন ভিক্টোরিয়ান যুগের একজন নারী ঔপন্যাসিক (বিখ্যাত উপন্যাস: Silas Marner, Adam Bede, The Mill on the Floss)। বাকি তিনজন পুরুষ লেখক।"
      ]
    ]
  },
  {
    "exam": "34th BCS",
    "items": [
      [
        "Conditional",
        "Fill in the blank of the following sentence with the right form of verb. If I ____ a king!",
        [
          "am",
          "was",
          "were",
          "shall be"
        ],
        2,
        "অবাস্তব ইচ্ছায় were বসে।"
      ],
      [
        "Analogy",
        "Tiger : Zoology : Mars : –",
        [
          "Astrology",
          "Cryptology",
          "Astronomy",
          "Telescopy"
        ],
        2,
        "বাঘ Zoology-র বিষয়, মঙ্গল গ্রহ Astronomy-র বিষয়।"
      ],
      [
        "Phrase",
        "Maiden Speech means–",
        [
          "First speech",
          "Middle speech",
          "Maid servant’s speech",
          "Final speech"
        ],
        0,
        "Maiden speech = প্রথম বক্তৃতা।"
      ],
      [
        "Vocabulary",
        "N. B. stand for–",
        [
          "Note before",
          "No bar",
          "Non bar",
          "Nota bene"
        ],
        3,
        "Nota bene = বিশেষ দ্রষ্টব্য।"
      ],
      [
        "Gender",
        "What is the masculine gender of “mare”?",
        [
          "Mermaid",
          "Bear",
          "Stallion",
          "Dog"
        ],
        2,
        "Mare (ঘোটকী)-এর পুরুষ রূপ stallion।"
      ],
      [
        "Analogy",
        "Botany is to plants as Zoology is to–",
        [
          "Flowers",
          "Rivers",
          "Mountains",
          "Animals"
        ],
        3,
        "Zoology প্রাণী নিয়ে আলোচনা করে।"
      ]
    ]
  },
  {
    "exam": "33rd BCS",
    "items": [
      [
        "Preposition",
        "Pick appropriate preposition for the following sentence : – Noureen will discuss the issue with Nasir ____ phone.",
        [
          "in",
          "over",
          "by",
          "on"
        ],
        2,
        "by phone, কিন্তু over the phone।"
      ],
      [
        "Preposition",
        "Put appropriate preposition for the sentence below : – Some writers sink ____ oblivion in course of time.",
        [
          "on",
          "from",
          "under",
          "into"
        ],
        3,
        "Sink into oblivion = বিস্মৃতিতে হারিয়ে যাওয়া।"
      ],
      [
        "Phrasal verb",
        "‘Call to mind’ means–",
        [
          "fantasize",
          "attend",
          "remember",
          "request"
        ],
        2,
        "Call to mind = মনে করা।"
      ],
      [
        "Phrasal verb",
        "‘Pass away’ means–",
        [
          "disappear",
          "die",
          "erase",
          "fall"
        ],
        1,
        "Pass away = মারা যাওয়া।"
      ],
      [
        "Synonym",
        "Pick the word that is synonymous with ‘authoritarian’.",
        [
          "autocratic",
          "senior",
          "elderly",
          "potential"
        ],
        0,
        "দুটিরই অর্থ স্বৈরাচারী বা কর্তৃত্বপরায়ণ।"
      ],
      [
        "Vocabulary",
        "The word ‘permissive’ implies–",
        [
          "humble",
          "law abiding",
          "liberal",
          "submissive"
        ],
        2,
        "Permissive = উদার, সহজে অনুমতি দেয় এমন।"
      ],
      [
        "Pronoun",
        "Pick the correct part to fill in the gap of the following sentence– Each of the sons followed ____ father’s trade.",
        [
          "their",
          "her",
          "whose",
          "his"
        ],
        3,
        "Each of একবচন, sons পুরুষ, তাই his।"
      ],
      [
        "Agreement",
        "‘Subject-Verb Agreement’ refers to–",
        [
          "person only",
          "number, person and gender",
          "number and person",
          "number only"
        ],
        2,
        "Verb বসে subject-এর number ও person অনুযায়ী।"
      ],
      [
        "Number",
        "The only error in the sentence “One of the recommendation made by the committee was accepted by the authorities” is–",
        [
          "recommendation",
          "was",
          "accepted by",
          "committee"
        ],
        0,
        "One of-এর পর বহুবচন noun বসে। তাই recommendation ভুল, সঠিক recommendations (সুপারিশগুলোর মধ্যে একটি)।"
      ],
      [
        "Vocabulary",
        "‘The French’ refers to–",
        [
          "the French people",
          "the French language",
          "the French manners",
          "the French society"
        ],
        0,
        "The French = ফরাসি জাতি।"
      ],
      [
        "Preposition",
        "If a person cannot stop taking drugs, he or she is–",
        [
          "attached to them",
          "committed to them",
          "addicted to them",
          "devoted to them"
        ],
        2,
        "Addicted to = আসক্ত।"
      ],
      [
        "Vocabulary",
        "The word ‘officialese’ means–",
        [
          "plural number of official",
          "language used in offices",
          "plural number of office",
          "vague expression"
        ],
        1,
        "Officialese = দাপ্তরিক ভাষা।"
      ],
      [
        "Synonym",
        "The verb ‘succumb’ means–",
        [
          "achieve",
          "submit",
          "win",
          "conquer"
        ],
        1,
        "Succumb = হার মানা।"
      ],
      [
        "Preposition",
        "Fill in the blank with the appropriate part : – We look forward ____ a response from you.",
        [
          "to receiving",
          "to receive",
          "in receiving",
          "for receiving"
        ],
        0,
        "Look forward-এর শেষের to একটি preposition, আর preposition-এর পর verb-ing বসে। তাই to receiving।"
      ],
      [
        "Vocabulary",
        "If a part of a speech or writing breaks the theme, it is called–",
        [
          "pomposity",
          "digression",
          "exaggeration",
          "anti-climax"
        ],
        1,
        "Digression = প্রসঙ্গ থেকে সরে যাওয়া।"
      ],
      [
        "Phrase",
        "The expression ‘take into account’ means–",
        [
          "count numbers",
          "consider",
          "think seriously",
          "assess"
        ],
        1,
        "Take into account = বিবেচনা করা।"
      ],
      [
        "Translation",
        "Choose the best translation of ‘কর্তৃপক্ষ তাকে তিরস্কার করলো’ from the alternative below–",
        [
          "The authorities criticised him",
          "The autorities took him to book",
          "The authorities gave reins to him",
          "The authorities took him to task"
        ],
        3,
        "Take to task = তিরস্কার করা।"
      ],
      [
        "Vocabulary",
        "“Such claim needs to be tested empirically” suggests that–",
        [
          "The test should be based on assumption",
          "The test should be based on idea",
          "The test should be based on experience",
          "The test should be based on calculation"
        ],
        2,
        "Empirically = অভিজ্ঞতার ভিত্তিতে।"
      ],
      [
        "Idiom",
        "The idiom “put up with” means–",
        [
          "stay together",
          "tolerate",
          "keep trust",
          "protect"
        ],
        1,
        "Put up with = সহ্য করা।"
      ],
      [
        "Parallelism",
        "In many ways, riding a bicycle is similar to–",
        [
          "driving a car",
          "when one drives a car",
          "the driving of a car",
          "when we drive a car"
        ],
        0,
        "Riding-এর সাথে মিল রেখে driving।"
      ]
    ]
  },
  {
    "exam": "32nd BCS Special",
    "items": [
      [
        "Synonym",
        "Choose the correct synonym for– “Extempore”",
        [
          "Planned",
          "Improvise",
          "Impromptu",
          "Immediate"
        ],
        2,
        "দুটির অর্থই পূর্বপ্রস্তুতি ছাড়া।"
      ],
      [
        "Synonym",
        "Choose the correct synonym for– “Menacing”",
        [
          "Encouraging",
          "Alarming",
          "Promising",
          "Auspicious"
        ],
        1,
        "Menacing = ভীতিকর।"
      ],
      [
        "Antonym",
        "Choose the correct antonym for– “Oblige”",
        [
          "Bind",
          "Require",
          "Bother",
          "Censure"
        ],
        2,
        "Oblige = উপকার করা, bother = বিরক্ত করা।"
      ],
      [
        "Antonym",
        "Choose the correct antonym for– “Cynical”",
        [
          "Pessimistic",
          "Gullible",
          "Equivocal",
          "Liberal"
        ],
        1,
        "Cynical = সন্দেহপ্রবণ, gullible = সহজে বিশ্বাসী।"
      ],
      [
        "Meaning",
        "Select the alternative which best expresses the meaning of the given sentence: “We were no more surprised than Rahman.”",
        [
          "We were less surprised than Rahman",
          "We were all surprised",
          "Rahman was less surprised than us",
          "We were as surprised as Rahman"
        ],
        3,
        "অর্থ: আমরা রহমানের মতোই বিস্মিত।"
      ],
      [
        "Meaning",
        "Select the alternative which best expresses the meaning of the given sentence: “Not once has our neighbour invited us into his house.",
        [
          "Our neighbour has invited us into his house not once but many times",
          "Our neighbour has never invited us into his house",
          "Occasionally our neighbour has invited us into his house",
          "Our neighbour has not always invited us into his house"
        ],
        1,
        "Not once = একবারও না।"
      ],
      [
        "Modal",
        "Choose a suitable word/phrase to fill in the blanks of the given sentences: Travellers ____ their reservation well in advance if they want to visit the St. Martins island.",
        [
          "had better to get",
          "had to better get",
          "had better get",
          "had better got"
        ],
        2,
        "Had better-এর পর মূল verb।"
      ],
      [
        "Sentence",
        "After food has been dried or canned ____ for later consumption.",
        [
          "it should be stored",
          "that it should be stored",
          "should be stored",
          "which should be stored"
        ],
        0,
        "মূল clause-এ subject (it) দরকার।"
      ],
      [
        "Phrasal verb",
        "Choose the word/phrase that best retains the meaning of the underlined word/phrase in the given sentence : Despite being a brilliant scientist, he does not seem to [[get his ideas across]].",
        [
          "make his ideas understand",
          "get his ideas down pat",
          "summaries his ideas",
          "put together his ideas"
        ],
        0,
        "Get across = বোঝাতে পারা।"
      ],
      [
        "Synonym",
        "Choose the word/phrase that best retains the meaning of the underlined word/phrase in the given sentence : What may be considered [[courteous]] in one culture may be arrogant in another.",
        [
          "flimsy",
          "coarse",
          "gracious",
          "friendly"
        ],
        2,
        "Courteous মানে ভদ্র, বিনয়ী। সবচেয়ে কাছের অর্থ gracious (মার্জিত, সৌজন্যপূর্ণ)। Flimsy মানে পলকা, coarse মানে রুক্ষ।"
      ],
      [
        "Error",
        "Identify the incorrect word/phrase indicated by A, B, C or D in the following sentences : [[Every]] (A) man or woman [[should vote]] (B) [[for]] (C) the candidate of [[their]] (D) choice.",
        [
          "Every",
          "should vote",
          "for",
          "their"
        ],
        3,
        "Every থাকলে his/her বসে।"
      ],
      [
        "Error",
        "Identify the incorrect word/phrase indicated by A, B, C or D in the following sentences : A doctor may be able [[to diagnose]] (A) a problem [[perfect]] (B) but he may not be able to find a drug [[to which]] (C) the patient [[will respond]] (D).",
        [
          "to diagnose",
          "perfect",
          "to which",
          "will respond"
        ],
        1,
        "Adverb দরকার: perfectly।"
      ],
      [
        "Error",
        "Identify the incorrect word/phrase indicated by A, B, C or D in the following sentences : According to experts a good way [[to]] (A) [[improve]] (B) listening skills is [[by]] (C) [[watch]] (D) television specially news and documentaries.",
        [
          "to",
          "improve",
          "by",
          "watch"
        ],
        2,
        "বাক্যে 'to improve ... is to ...' এই কাঠামো চলছে, দুই অংশ একই রূপে সমান্তরাল হওয়া দরকার। তাই by ভুল, সেখানে to বসবে: is to watch television।"
      ],
      [
        "Analogy",
        "Choose the pair of words that expresses a relationship similar to that of the given pair : Words : writer",
        [
          "Laws : policeman",
          "Butter : baker",
          "Chalk : black board",
          "Joy : emotion"
        ],
        1,
        "Writer শব্দ দিয়ে লেখেন, baker butter দিয়ে খাবার বানান।"
      ],
      [
        "Analogy",
        "Choose the pair of words that expresses a relationship similar to that of the given pair : Patron : support",
        [
          "Spouse : divorce",
          "Artist : imitation",
          "Counselor : advice",
          "Restaurant : customer"
        ],
        2,
        "Patron support দেন, counselor advice দেন।"
      ],
      [
        "Analogy",
        "Choose the pair of words that expresses a relationship similar to that of the given pair : Heart : human",
        [
          "Wall : brick",
          "Hand : child",
          "Kitchen : house",
          "Engine : car"
        ],
        3,
        "দুটিই অপরিহার্য অংশ।"
      ],
      [
        "Meaning",
        "Choose the meaning of the given expression : “No news is good news”",
        [
          "It is likely that we expect bad news",
          "It is likely to have bad news",
          "It is likely that nothing bad has happened",
          "It is unlikely that another bad has happened"
        ],
        2,
        "খবর নেই মানে সম্ভবত খারাপ কিছু হয়নি।"
      ],
      [
        "Meaning",
        "Choose the meaning of the given expression : A bird in hand is worth two in the bush.",
        [
          "Take what you have got readily available rather than expecting better in the future",
          "The seen is better than the unseen",
          "Promises are better than actuals",
          "It is no good beating about the bush"
        ],
        0,
        "হাতে যা আছে তা-ই বেশি মূল্যবান।"
      ],
      [
        "Sentence",
        "The sentence “Who would have thought Shylock was so unkind?” expresses-",
        [
          "hyperbole",
          "interrogation",
          "command",
          "wonder"
        ],
        3,
        "এটি বিস্ময় প্রকাশ করছে।"
      ],
      [
        "Idiom",
        "“To raise one’s brows” indicates–",
        [
          "annoyance",
          "disapproval",
          "indifference",
          "surprise"
        ],
        3,
        "ভ্রু তোলা = বিস্ময়।"
      ]
    ]
  },
  {
    "exam": "31st BCS",
    "items": [
      [
        "Synonym",
        "In each of the following questions, out of the given alternatives, choose the one that best expresses the meaning of the given word : Sporadic–",
        [
          "Consistent",
          "Uniform",
          "Frequent",
          "Scattered"
        ],
        3,
        "Sporadic = বিক্ষিপ্ত।"
      ],
      [
        "Synonym",
        "In each of the following questions, out of the given alternatives, choose the one that best expresses the meaning of the given word : Omnipotent–",
        [
          "Feeble",
          "Supreme",
          "Impotent",
          "Vulnerable"
        ],
        1,
        "Omnipotent = সর্বশক্তিমান।"
      ],
      [
        "Antonym",
        "In each of the following questions choose the word opposite in meaning to the given word: Repeal–",
        [
          "Abolish",
          "Enact",
          "Annul",
          "Nullify"
        ],
        1,
        "Repeal = বাতিল, enact = আইন করা।"
      ],
      [
        "Antonym",
        "In each of the following questions choose the word opposite in meaning to the given word: Equity–",
        [
          "Uprightness",
          "Justice",
          "Integrity",
          "Bias"
        ],
        3,
        "Equity = ন্যায্যতা, bias = পক্ষপাত।"
      ],
      [
        "One word",
        "In each of the following questions, out of the four alternatives, choose the one which can be substituted for the given words/sentence : A formal composition or speech expressing high praise of somebody–",
        [
          "elegy",
          "eulogy",
          "caricature",
          "exaggeration"
        ],
        1,
        "Eulogy = প্রশংসাবাণী, elegy = শোকগাথা।"
      ],
      [
        "Vocabulary",
        "In each of the following questions, out of the four alternatives, choose the one which can be substituted for the given words/sentence : The word ‘Shrug’ indicating doubt or indifference is associated with–",
        [
          "Shoulders",
          "Head",
          "Forehead",
          "Eyebrows"
        ],
        0,
        "Shrug = কাঁধ ঝাঁকানো।"
      ],
      [
        "Vocabulary",
        "Fill in the blanks in the following sentences by selecting the most appropriate alterative– He is quite ____ in dealing with people.",
        [
          "unsubtle",
          "imprudent",
          "diplomatic",
          "impolite"
        ],
        2,
        "Diplomatic = কৌশলী।"
      ],
      [
        "Conjunction",
        "Fill in the blanks in the following sentences by selecting the most appropriate alterative– They suffered much ____ tornado had hit their village.",
        [
          "until",
          "since",
          "as if",
          "let alone"
        ],
        1,
        "Since এখানে \"কারণ/তখন থেকে\"।"
      ],
      [
        "Error",
        "One of the four sentences, given below is grammatically wrong. Choose the wrong sentence : ",
        [
          "The land is belonged to an old lady",
          "They parted from one another suddenly",
          "The leader expressed himself forcibly",
          "Mother bought me an ice-cream"
        ],
        0,
        "Belong-এর passive হয় না।"
      ],
      [
        "Error",
        "One of the four sentences, given below is grammatically wrong. Choose the wrong sentence : ",
        [
          "He was always arguing with his brother",
          "His failure resulted for lack of attention",
          "When will you write to him about your plan?",
          "Who was the boy you were all laughing at"
        ],
        1,
        "Result-এর সাথে কারণ বোঝাতে from বসে: result from (কোনো কারণ থেকে ফল হওয়া)। তাই resulted for ভুল, সঠিক resulted from lack of attention।"
      ],
      [
        "Spelling",
        "Choose the correctly spelt word: ",
        [
          "Volantory",
          "Volantary",
          "Voluntary",
          "Voluntory"
        ],
        2,
        "Voluntary = স্বেচ্ছামূলক।"
      ],
      [
        "Spelling",
        "Choose the correctly spelt word: ",
        [
          "Accilerate",
          "Accelerate",
          "Accelerrate",
          "Accilarate"
        ],
        1,
        "Accelerate = গতি বাড়ানো।"
      ],
      [
        "Spelling",
        "Choose the correctly spelt word: ",
        [
          "Tsunami",
          "Sunami",
          "Suname",
          "Sunamee"
        ],
        0,
        "Tsunami-তে শুরুতে T থাকে।"
      ],
      [
        "Phrasal verb",
        "Of the four alternatives, find the one that best fits into the blank space: While living in poverty, the poet had to ____ a great deal of sufferings.",
        [
          "see through",
          "put up with",
          "pass by",
          "fall back"
        ],
        1,
        "Put up with = সহ্য করা।"
      ],
      [
        "Preposition",
        "Wordsworth introduced the readers ____ a new kind of poetry.",
        [
          "with",
          "at",
          "to",
          "by"
        ],
        2,
        "Introduce-এর পর to বসে: introduce somebody to something (কাউকে কিছুর সাথে পরিচয় করানো)। তাই with, at বা by নয়।"
      ],
      [
        "Preposition",
        "____ his earlier study, the Professor’s new study indicates a general warming trend in global weather.",
        [
          "In contrast of",
          "In contrast to",
          "In contrast by",
          "In contrast as"
        ],
        1,
        "In contrast to = বিপরীতে।"
      ],
      [
        "Idiom",
        "Only those who are not serious to their success work by ____ and starts.",
        [
          "long odds",
          "against time",
          "every inch",
          "fits"
        ],
        3,
        "By fits and starts = অনিয়মিতভাবে।"
      ],
      [
        "Vocabulary",
        "Of the four alternatives given below, choose the word/words that best fits into the underlined word given in the sentence: “One day women will have what has so long been denied them— leisure, money and [[room]] to themselves.”",
        [
          "Space",
          "Liberty",
          "Office",
          "Capacity"
        ],
        0,
        "Room = space (পরিসর)।"
      ],
      [
        "Synonym",
        "Of the four alternatives given below, choose the word/words that best fits into the underlined word given in the sentence: Crafty men [[condemn]] studies, simple men admire them and wise men use them.",
        [
          "Denounce",
          "Laud",
          "Compliment",
          "Acclaim"
        ],
        0,
        "Condemn = denounce (নিন্দা)।"
      ],
      [
        "Idiom",
        "To end in smoke-",
        [
          "To create fire",
          "To go through suffering",
          "To come to nothing",
          "To see fire"
        ],
        2,
        "অর্থ: ব্যর্থ হওয়া।"
      ]
    ]
  },
  {
    "exam": "30th BCS",
    "items": [
      [
        "Synonym",
        "In each of the following questions, out of the given alternatives, choose the one that best expresses the meaning of the given word: IMPROVEMENT",
        [
          "Promotion",
          "Advancement",
          "Betterment",
          "Preference"
        ],
        2,
        "Improvement অর্থ উন্নতি বা উৎকর্ষ সাধন এবং betterment অর্থও উন্নতি।"
      ],
      [
        "Synonym",
        "In each of the following questions, out of the given alternatives, choose the one that best expresses the meaning of the given word: AMICABLE",
        [
          "Interesting",
          "Loving",
          "Affectionate",
          "Friendly"
        ],
        3,
        "Amicable এবং friendly উভয় শব্দের অর্থ বন্ধুত্বপূর্ণ বা বন্ধুভাবাপন্ন।"
      ],
      [
        "Antonym",
        "In each of the following questions, choose the word opposite in meaning to the given word: LIABILITY",
        [
          "Treasure",
          "Debt",
          "Assets",
          "Property"
        ],
        2,
        "Liability (দায়) এর বিপরীত শব্দ হলো assets (সম্পদ)।"
      ],
      [
        "Antonym",
        "In each of the following questions, choose the word opposite in meaning to the given word: HATE",
        [
          "Admire",
          "Abhor",
          "Concern",
          "Loathe"
        ],
        0,
        "Hate (ঘৃণা করা) এর বিপরীত শব্দ হচ্ছে admire (প্রশংসা করা)।"
      ],
      [
        "One word",
        "In each of the following questions, out of the four alternatives, choose the one which can be substituted for the given words/sentence: Time after twilight and before night–",
        [
          "Evening",
          "Dawn",
          "Dusk",
          "Eclipse"
        ],
        2,
        "গোধূলির পরে এবং রাতের পূর্বের সময়কে dusk (সন্ধ্যা/গোধূলি) বলে।"
      ],
      [
        "Parallelism",
        "Fill in the blanks in the following sentences by selecting the most appropriate alternative from among the four choices given: Parliamentary democracy demands discipline and ____ to the rules.",
        [
          "adherence",
          "respectful",
          "knowledge",
          "awareness"
        ],
        0,
        "Discipline শব্দটি noun হওয়ায় parallelism অনুযায়ী and-এর পরে noun 'adherence' (দৃঢ়ভাবে মেনে চলা) বসবে।"
      ],
      [
        "Preposition",
        "Fill in the blanks in the following sentences by selecting the most appropriate alternative from among the four choices given: Reason is the highest faculty ____ on human by their creator.",
        [
          "entrusted",
          "endowed",
          "bestowed",
          "conferred"
        ],
        2,
        "Bestow-এর সাথে সর্বদা 'on' preposition বসে (bestowed on = দান করা)।"
      ],
      [
        "Grammar",
        "Fill in the blanks in the following sentences by selecting the most appropriate alternative from among the four choices given: Rishan walks as if he ____ lame.",
        [
          "is",
          "had been",
          "has",
          "were"
        ],
        3,
        "বাক্যমধ্যে as if/as though থাকলে এবং এর পূর্বে present indefinite tense থাকলে পরে past indefinite হয়; be verb থাকলে 'were' বসে।"
      ],
      [
        "Error",
        "One of the four sentences given in each question is grammatically wrong. That alternative is your answer:",
        [
          "Neither you nor I am in a sound position.",
          "Laziness is detrimental for success",
          "He begged the favour of my granting him leave",
          "Your action is not in conformity with the law"
        ],
        1,
        "Detrimental শব্দের পর preposition 'to' বসে, 'for' নয় (সঠিক: detrimental to success)।"
      ],
      [
        "Error",
        "One of the four sentences given in each question is grammatically wrong. That alternative is your answer:",
        [
          "He has no desire for fame",
          "I intend going to Rajshahi",
          "He is too miserly to part with his money",
          "He has invited me for dinner"
        ],
        1,
        "Intend verb-এর পর সাধারণত infinitive (to + verb) বসে (সঠিক: I intend to go to Rajshahi)।"
      ],
      [
        "Idiom",
        "Each of the following idioms is followed by some alternatives. Choose the one which best expresses its meaning: To keep one's head–",
        [
          "to save oneself",
          "to be self respectful",
          "to keep calm",
          "None of these"
        ],
        2,
        "To keep one's head অর্থ মাথা ঠান্ডা রাখা (to keep calm)।"
      ],
      [
        "Idiom",
        "Each of the following idioms is followed by some alternatives. Choose the one which best expresses its meaning: To put the cart before the horse–",
        [
          "to offer a person what he cannot eat",
          "to force a person to do something",
          "to raise obstacle",
          "to reverse the natural order of things"
        ],
        3,
        "To put the cart before the horse অর্থ স্বাভাবিক নিয়মকে বদলিয়ে বিপরীত কিছু করা।"
      ],
      [
        "Idiom",
        "Each of the following idioms is followed by some alternatives. Choose the one which best expresses its meaning: To read between the lines–",
        [
          "to concentrate",
          "to suspect",
          "to read carefully",
          "to grasp the hidden meaning"
        ],
        3,
        "To read between the lines অর্থ কোনো কিছুর গূঢ়ার্থ বা অন্তর্নিহিত অর্থ অনুধাবন করা।"
      ],
      [
        "Voice",
        "In each of the following questions, a sentence has been given in active (or passive) voice. Out of the four alternatives suggested, select the one which best expresses the same sentence in passive (or Active) voice: I know him",
        [
          "He is known by me",
          "He was known to me",
          "He has been known by me",
          "He is known to me"
        ],
        3,
        "Known-এর পরে passive voice-এ preposition হিসেবে 'by'-এর পরিবর্তে 'to' বসে।"
      ],
      [
        "Voice",
        "In each of the following questions, a sentence has been given in active (or passive) voice. Out of the four alternatives suggested, select the one which best expresses the same sentence in passive (or Active) voice: A lion may be helped even by a little mouse.",
        [
          "A little mouse may even help a lion",
          "Even a little mouse may help a lion",
          "A little mouse can even help a lion",
          "Even a little mouse ought to help a lion"
        ],
        1,
        "Passive voice-এর 'even' শব্দটি Active voice-এ subject-এর পূর্বে বসবে।"
      ],
      [
        "Spelling",
        "Choose the correctly spelt word:",
        [
          "Liesure",
          "Leisure",
          "Leasure",
          "Lesiure"
        ],
        1,
        "সঠিক বানান Leisure (L-e-i-s-u-r-e), যার অর্থ বিশ্রাম বা অবসর।"
      ],
      [
        "Spelling",
        "Choose the correctly spelt word:",
        [
          "Superceed",
          "Superseed",
          "Supercede",
          "Supersede"
        ],
        3,
        "সঠিক বানান Supersede (S-u-p-e-r-s-e-d-e), যার অর্থ অন্য কারো স্থান অধিকার করা।"
      ],
      [
        "Idiom",
        "Of the four alternatives given under each sentence, find the one that best fits into the blank space: The horror movie scared them out of their–",
        [
          "wits",
          "seats",
          "lives",
          "funds"
        ],
        0,
        "Out of one's wits একটি idiom যার অর্থ ভয়ে বিচলিত বা হতবুদ্ধি হওয়া।"
      ],
      [
        "One word",
        "Of the four alternatives given under each sentence, find the one that best fits into the blank space: The people who carry a coffin at a funeral are called–",
        [
          "undertakers",
          "supporters",
          "pallbearers",
          "mourners"
        ],
        2,
        "Pallbearer অর্থ শবাধার বা লাশ বহনকারী।"
      ],
      [
        "Literature",
        "A song embodying religious and sacred emotions—",
        [
          "Lyric",
          "Ode",
          "Hymn",
          "Ballad"
        ],
        2,
        "ঈশ্বরের বন্দনা বা ধর্মীয় ও পবিত্র অনুভূতি প্রকাশক গানকে Hymn বলে। অন্যদিকে Lyric (গীতিকবিতা), Ode (গাথা কবিতা), Ballad (লোকগাথা বা কাহিনীকবিতা)।"
      ]
    ]
  },
  {
    "exam": "29th BCS",
    "items": [
      [
        "Grammar",
        "I have not heard from him–",
        [
          "long since",
          "for a long time",
          "since long",
          "for long"
        ],
        1,
        "এখানে দীর্ঘ সময় বোঝাতে 'for a long time' ব্যবহৃত হয়েছে।"
      ],
      [
        "Grammar",
        "Honey is ____ sweet.",
        [
          "very",
          "too much",
          "much too",
          "excessive"
        ],
        0,
        "Adjective 'sweet'-এর পূর্বে adverb হিসেবে 'very' বসে।"
      ],
      [
        "Preposition",
        "Your conduct admits ____ no excuse.",
        [
          "to",
          "for",
          "of",
          "at"
        ],
        2,
        "Admit of অর্থ অবকাশ থাকা (admits of no excuse = অজুহাতের কোনো অবকাশ নেই)।"
      ],
      [
        "Vocabulary",
        "He had a ____ headache.",
        [
          "strong",
          "acute",
          "serious",
          "bad"
        ],
        3,
        "প্রচণ্ড বা তীব্র মাথাব্যথা বোঝাতে 'bad headache' বা 'splitting headache' বসে।"
      ],
      [
        "Phrasal verb",
        "I shall not ____ the examination this year.",
        [
          "give",
          "appear at",
          "sit",
          "go for"
        ],
        1,
        "পরীক্ষায় অবতীর্ণ হওয়া অর্থে 'appear at' বা 'sit for' ব্যবহৃত হয়।"
      ],
      [
        "Phrase",
        "They travelled to Savar–",
        [
          "on foot",
          "by walking",
          "on their feet",
          "by foof"
        ],
        0,
        "পায়ে হেঁটে বোঝাতে 'on foot' ব্যবহৃত হয়।"
      ],
      [
        "Narration",
        "He said that he ____ be unable to come.",
        [
          "will",
          "shall",
          "should",
          "would"
        ],
        3,
        "Indirect speech-এ reporting verb past tense (said) থাকলে reported speech-এ will পরিবর্তিত হয়ে would হয়।"
      ],
      [
        "Subject-Verb Agreement",
        "Neither Rini nor Simi ____ qualified for the job.",
        [
          "are",
          "is",
          "were",
          "had"
        ],
        1,
        "Neither...nor দ্বারা যুক্ত দুটি singular subject থাকলে verb-টি singular (is) হয়।"
      ],
      [
        "Narration",
        "He said that he ____ the previous day.",
        [
          "has come",
          "had come",
          "came",
          "arrived"
        ],
        1,
        "Indirect speech-এ reporting verb past tense থাকলে reported speech-এর past indefinite থেকে past perfect (had come) হয়।"
      ],
      [
        "Grammar",
        "He watched the boat ____ down the river.",
        [
          "to float",
          "floating",
          "was floating",
          "had floated"
        ],
        1,
        "Watch-এর পর চলমান অবস্থা বোঝাতে present participle (floating) বসে।"
      ],
      [
        "Analogy",
        "‘Sky’ is to ‘bird’ as ‘water’ is to–",
        [
          "feather",
          "fish",
          "boat",
          "lotus"
        ],
        1,
        "Bird বিচরণ করে sky-এ, আর fish বিচরণ করে water-এ।"
      ],
      [
        "Analogy",
        "‘Good’ is to ‘bad’ as ‘white’ is to–",
        [
          "dark",
          "black",
          "grey",
          "ebony"
        ],
        1,
        "Good-এর বিপরীত শব্দ bad, আর white-এর বিপরীত শব্দ black।"
      ],
      [
        "Analogy",
        "‘Botany’ is to ‘plants’ as ‘Zoology’ is to–",
        [
          "flowers",
          "trees",
          "dear",
          "animals"
        ],
        3,
        "Plants সম্পর্কিত বিদ্যা Botany, আর animals সম্পর্কিত বিদ্যা Zoology।"
      ],
      [
        "Idiom",
        "The bad news struck him like a bolt from the–",
        [
          "sky",
          "heavens",
          "firmament",
          "blue"
        ],
        3,
        "A bolt from the blue একটি idiom যার অর্থ বিনা মেঘে বজ্রপাত।"
      ],
      [
        "Synonym",
        "When one is ‘pragmatic’ he is being–",
        [
          "wasteful",
          "productive",
          "practical",
          "fussy"
        ],
        2,
        "Pragmatic-এর সমার্থক শব্দ হলো practical (বাস্তববাদী)।"
      ],
      [
        "Literature",
        "\"Into the ____ of death rode the six hundred.\"",
        [
          "city",
          "tunnel",
          "road",
          "valley"
        ],
        3,
        "ক্রিমিয়ার যুদ্ধের প্রেক্ষাপটে Alfred Lord Tennyson রচিত 'The Charge of the Light Brigade' কবিতার বিখ্যাত পঙ্‌ক্তি এটি (সঠিক শব্দ: valley)।"
      ],
      [
        "Literature",
        "\"I have a ____ that one day this nation will live out the true meaning of its creed that all men are created equal.\"",
        [
          "desire",
          "hope",
          "dream",
          "wish"
        ],
        2,
        "মার্কিন বর্ণবাদবিরোধী নেতা Martin Luther King Jr.-এর ১৯৬৩ সালের ঐতিহাসিক ভাষণ 'I Have a Dream' থেকে উক্তিটি নেওয়া হয়েছে।"
      ],
      [
        "Literature",
        "Who wrote the two famous novels, 'David Copperfield' and 'The Tale of Two Cities'?",
        [
          "Jane Austen",
          "George Eliot",
          "Thomas Hardy",
          "Charles Dickens"
        ],
        3,
        "ভিক্টোরিয়ান যুগের শ্রেষ্ঠ ঔপন্যাসিক Charles Dickens রচিত দুটি কালজয়ী উপন্যাস হলো 'David Copperfield' এবং ফরাসি বিপ্লবের পটভূমিতে লেখা 'A Tale of Two Cities'।"
      ],
      [
        "Literature",
        "Who wrote the plays 'The Tempest' and 'The Mid Summer Night's Dream'?",
        [
          "Ben Johnson",
          "Christopher Marlowe",
          "John Dryden",
          "William Shakespeare"
        ],
        3,
        "'The Tempest' (Swan Song) এবং 'A Midsummer Night's Dream' দুটিই William Shakespeare রচিত বিখ্যাত কমেডি নাটক।"
      ]
    ]
  },
  {
    "exam": "28th BCS",
    "items": [
      [
        "General Knowledge",
        "A rocket flying to the moon does not need wings because–",
        [
          "it has no engine",
          "space has too much dust",
          "it has no fuel",
          "space is airless"
        ],
        3,
        "চন্দ্রগামী রকেটের কোনো ডানার প্রয়োজন নেই, কারণ মহাকাশ বায়ুশূন্য (space is airless)।"
      ],
      [
        "Vocabulary",
        "Rubber is notable for its–",
        [
          "lightness",
          "heaviness",
          "elasticity",
          "viscosity"
        ],
        2,
        "রাবার তার স্থিতিস্থাপকতা বা নমনীয়তার (elasticity) জন্য উল্লেখযোগ্য।"
      ],
      [
        "Analogy",
        "Tiger : Zoology :: Mars :",
        [
          "Astrology",
          "Cryptology",
          "Astronomy",
          "Telescopy"
        ],
        2,
        "মঙ্গল গ্রহ Astronomy-র বিষয়।"
      ],
      [
        "Analogy",
        "Break : Repair :: Wound :",
        [
          "Heal",
          "Hurt",
          "Fix",
          "Plaster"
        ],
        0,
        "ভাঙলে মেরামত, ক্ষত হলে আরোগ্য।"
      ],
      [
        "Analogy",
        "Frightened : Scream : : Angry :",
        [
          "Cry",
          "Shiver",
          "Shout",
          "Sneer"
        ],
        2,
        "ভয়ে scream, রাগে shout।"
      ],
      [
        "Vocabulary",
        "He ____ consciousness as a result of his head hitting the car’s dashboard.",
        [
          "failed",
          "broke",
          "lost",
          "passed"
        ],
        2,
        "Lose consciousness = জ্ঞান হারানো।"
      ],
      [
        "Tense",
        "Only after I ____ home, did I remember my doctor’s appointment.",
        [
          "going",
          "go",
          "went",
          "gone"
        ],
        2,
        "অতীতের ঘটনা, তাই went।"
      ],
      [
        "Phrasal verb",
        "When they had their first child, they put ____ a large sum for his education.",
        [
          "aside",
          "beside",
          "outside",
          "under"
        ],
        0,
        "Put aside = সঞ্চয় করা।"
      ],
      [
        "Degree",
        "Dhaka is becoming one of the ____ cities in Asia.",
        [
          "more busy",
          "busy",
          "busiest",
          "most busiest"
        ],
        2,
        "One of the-এর পর superlative ও বহুবচন noun বসে। Busy-এর superlative busiest। Most busiest ভুল, কারণ most আর -est একসাথে বসে না।"
      ],
      [
        "Tense",
        "He had written the book before he–",
        [
          "retired",
          "had retired",
          "has retired",
          "will be retired"
        ],
        0,
        "দুটি অতীত কাজের মধ্যে আগেরটি Past Perfect (had written), পরেরটি Past Indefinite। Before-এর পরের কাজটি পরে ঘটেছে, তাই retired।"
      ],
      [
        "Preposition",
        "Rizvi requested Rini ____ telephone to attend the meeting.",
        [
          "over",
          "through",
          "with",
          "by"
        ],
        3,
        "মাধ্যম বোঝাতে by telephone।"
      ],
      [
        "Vocabulary",
        "The word “precedence” means–",
        [
          "example",
          "priority",
          "elderly",
          "case"
        ],
        1,
        "Precedence = অগ্রাধিকার।"
      ],
      [
        "Tense",
        "The prices of rice are–",
        [
          "raising",
          "risen",
          "rising",
          "raised"
        ],
        2,
        "Rise = নিজে বাড়া, raise = বাড়ানো।"
      ],
      [
        "Phrasal verb",
        "‘To get along with’ means–",
        [
          "to adjust",
          "to accompany",
          "to interest",
          "to walk"
        ],
        0,
        "অর্থ: খাপ খাওয়ানো।"
      ],
      [
        "Word form",
        "The verb of the word “short” is–",
        [
          "enshort",
          "shorten",
          "shorted",
          "shorting"
        ],
        1,
        "Short (বিশেষণ) থেকে verb বানাতে শেষে -en যোগ হয়: short → shorten (ছোট করা)। একইভাবে wide → widen, deep → deepen।"
      ],
      [
        "Analogy",
        "“Light” is to “Dark” as “cold” is to–",
        [
          "hot",
          "heat",
          "cool",
          "winter"
        ],
        0,
        "বিপরীত শব্দের জোড়া।"
      ],
      [
        "Preposition",
        "Many prefer donating money ____ distributing clothes.",
        [
          "than",
          "but",
          "to",
          "without"
        ],
        2,
        "Prefer-এর পর তুলনায় than নয়, to বসে: prefer A to B (B-এর চেয়ে A বেশি পছন্দ করা)।"
      ],
      [
        "Preposition",
        "Julia has been ill ____ three months.",
        [
          "since",
          "about",
          "in",
          "for"
        ],
        3,
        "মোট সময় বোঝাতে for।"
      ],
      [
        "Phrase",
        "We were waiting [[for the bus]]. The underlined part is–",
        [
          "a noun phrase",
          "an infinitive phrase",
          "a prepositional phrase",
          "a verb phrase"
        ],
        2,
        "Preposition দিয়ে শুরু, তাই prepositional phrase।"
      ],
      [
        "Vocabulary",
        "The word “disinterested” means–",
        [
          "lack of interest",
          "indifferent",
          "callous",
          "neutral"
        ],
        3,
        "Disinterested = নিরপেক্ষ।"
      ],
      [
        "Vocabulary",
        "New programs will be ____ next week in Bangladesh Television.",
        [
          "telecast",
          "published",
          "telecasted",
          "broadcasted"
        ],
        0,
        "টিভিতে অনুষ্ঠান সম্প্রচারের শব্দ telecast। এর past participle-ও telecast, তাই will be telecast সঠিক।"
      ],
      [
        "Vocabulary",
        "The word “electorate” means–",
        [
          "election office",
          "a body of voters",
          "many elections",
          "candidates"
        ],
        1,
        "Electorate = ভোটারমণ্ডলী।"
      ],
      [
        "Preposition",
        "There is no alternative ____ training.",
        [
          "to",
          "for",
          "than",
          "of"
        ],
        0,
        "Alternative to = বিকল্প।"
      ],
      [
        "Sentence correction",
        "Which sentence is correct?",
        [
          "This is an unique case",
          "This is a unique case",
          "This is a very unique case",
          "This is the most unique case"
        ],
        1,
        "Unique-এর আগে a; degree হয় না।"
      ],
      [
        "Vocabulary",
        "I cannot ____ to pay such high prices.",
        [
          "able",
          "but",
          "try",
          "afford"
        ],
        3,
        "Cannot afford = সামর্থ্য নেই।"
      ],
      [
        "Literature",
        "Who did write the first English dictionary?",
        [
          "Ben Jonson",
          "Milton",
          "Samuel Johnson",
          "Boswell"
        ],
        2,
        "Dr. Samuel Johnson দীর্ঘ ৯ বছরের সাধনায় ১৭৫৫ সালে প্রথম ইংরেজি অভিধান (A Dictionary of the English Language) প্রণয়ন করেন।"
      ],
      [
        "Literature",
        "Julius Caesar was the ruler of Rome about—",
        [
          "1000 years ago",
          "1500 years ago",
          "2000 years ago",
          "3000 years ago"
        ],
        2,
        "রোমান সম্রাট ও সেনাপতি Julius Caesar (খ্রিস্টপূর্ব ১০০–৪৪ অব্দ) আজ থেকে প্রায় ২০০০ বছর পূর্বে রোম শাসন করেছিলেন।"
      ],
      [
        "Literature",
        "'Animal Farm' was written by—",
        [
          "George Orwell",
          "Mark Twain",
          "Swift",
          "Stevenson"
        ],
        0,
        "George Orwell (প্রকৃত নাম: Eric Arthur Blair) রচিত বিখ্যাত রূপকধর্মী রাজনৈতিক উপন্যাস 'Animal Farm' এবং 'Nineteen Eighty-Four (1984)'।"
      ]
    ]
  },
  {
    "exam": "27th BCS",
    "items": [
      [
        "Sentence",
        "Identify the imperative sentence.",
        [
          "I shall go to college",
          "Matin is singing a song",
          "Stand up",
          "It has been raining since mornin g"
        ],
        2,
        "আদেশ বোঝায়, তাই imperative।"
      ],
      [
        "Vocabulary",
        "Fill in the gap with the suitable word: To stay healthy, we must plan to have a balanced ____",
        [
          "diet",
          "Food",
          "drink",
          "Environment"
        ],
        0,
        "Balanced diet = সুষম খাদ্য।"
      ],
      [
        "Preposition",
        "Choose the correct alternative and mark its letter on your answer sheet: The rich should not look down ____ the poor.",
        [
          "at",
          "for",
          "towards",
          "upon"
        ],
        3,
        "Look down upon = অবজ্ঞা করা।"
      ],
      [
        "Vocabulary",
        "I took a map with me, as I didn’t want to ____ my way on the journey.",
        [
          "loose",
          "lose",
          "lost",
          "loss"
        ],
        1,
        "Lose = হারানো, loose = ঢিলা।"
      ],
      [
        "Preposition",
        "Every driver must be held ____ his own actions.",
        [
          "responsible for",
          "responsible to",
          "liable to",
          "blamed for"
        ],
        0,
        "কাজের জন্য responsible for।"
      ],
      [
        "Idiom",
        "‘Through thick and thin’ means–",
        [
          "under all conditions",
          "to make thick and thin",
          "not clear in understanding",
          "of great density"
        ],
        0,
        "অর্থ: সব অবস্থায়।"
      ],
      [
        "Phrase",
        "‘Prior to’ means–",
        [
          "after",
          "before",
          "immediately",
          "during the period of"
        ],
        1,
        "Prior to = পূর্বে।"
      ],
      [
        "Vocabulary",
        "Nobody knocked him down; it was an–",
        [
          "incident",
          "occurrence",
          "accident",
          "event"
        ],
        2,
        "অনিচ্ছাকৃত ঘটনা = accident।"
      ],
      [
        "Conditional",
        "What would have happened if ____?",
        [
          "The bridge is broken",
          "The bridge would break",
          "The bridge had broken",
          "The bridge had been broken"
        ],
        2,
        "Would have থাকলে if অংশে had + V3।"
      ],
      [
        "Phrasal verb",
        "Explain the meaning of ‘Bring to pass’.",
        [
          "Cause to destroy",
          "Cause to happen",
          "Cause to carry out",
          "Cause to convince"
        ],
        1,
        "Bring to pass = ঘটানো।"
      ],
      [
        "Preposition",
        "Which of the following sentences is the correct one?",
        [
          "Paper is made of wood",
          "Paper is made from wood",
          "Paper is made by wood",
          "Paper is made on wood"
        ],
        1,
        "উপাদান বদলে গেলে made from।"
      ],
      [
        "Synonym",
        "The word [[bounty]] is closest in meaning to–",
        [
          "generosity",
          "familiar",
          "dividing line",
          "sympathy"
        ],
        0,
        "Bounty = উদারতা।"
      ],
      [
        "Voice",
        "Give the correct passive form of— ‘My teacher embodies all the good qualities.’",
        [
          "All the good qualities are embodied by my teacher",
          "All the good qualities are embodied in my teacher",
          "All the good qualities are embodied to my teacher",
          "All the good qualities are embodied on my teacher"
        ],
        1,
        "Embodied-এর পর in বসে।"
      ],
      [
        "Narration",
        "Choose the correct indirect speech— She asked me, ‘Are you happy in your new job?’",
        [
          "She asked me if I was happy in my new job",
          "She asked me if I have been happy in my new job",
          "She asked me whether I am happy in my new job",
          "She asked me if I had been happy in my new job"
        ],
        0,
        "are → was, প্রশ্নে if বসে।"
      ],
      [
        "Vocabulary",
        "The meaning of the word ‘obese’ is–",
        [
          "very fat",
          "ugly",
          "tardy",
          "obnoxious"
        ],
        0,
        "Obese = অতি স্থূল।"
      ],
      [
        "One word",
        "A person who writes about his own life writes–",
        [
          "a diary",
          "a biography",
          "an autobiography",
          "a chronicle"
        ],
        2,
        "নিজের জীবনী = autobiography।"
      ],
      [
        "Sentence correction",
        "Which of the following sentences is correct?",
        [
          "Why have you done this?",
          "Why you had done this?",
          "Why you have done this?",
          "Why did you done this?"
        ],
        0,
        "প্রশ্নবোধক বাক্যের গঠন: Wh-word + helping verb + subject + main verb। তাই Why have you done this? সঠিক। অন্যগুলোতে helping verb-এর জায়গা বা রূপ ভুল।"
      ],
      [
        "Preposition",
        "What will be the correct preposition to complete the sentence? ‘I am not good ____ translation.’",
        [
          "in",
          "about",
          "with",
          "at"
        ],
        3,
        "কোনো কাজে দক্ষতা বোঝাতে good-এর পর at বসে: good at translation (অনুবাদে ভালো)।"
      ],
      [
        "Word form",
        "Which is the noun of the word ‘beautiful’?",
        [
          "Beauty",
          "Beautify",
          "Beauteous",
          "beautifully"
        ],
        0,
        "Beautiful (বিশেষণ)-এর noun হলো beauty (সৌন্দর্য)। Beautify হলো verb, আর beautifully হলো adverb।"
      ],
      [
        "Preposition",
        "Fill in the blank with appropriate preposition: ‘Hurry up! we have to go ____ five minutes.’",
        [
          "in",
          "on",
          "by",
          "for"
        ],
        0,
        "সময়ের মধ্যে বোঝাতে in।"
      ]
    ]
  },
  {
    "exam": "26th BCS Special",
    "items": [
      [
        "Preposition",
        "He has been ill ____ Friday last.",
        [
          "from",
          "on",
          "in",
          "since"
        ],
        3,
        "শুরুর সময় (point of time) থাকলে since।"
      ],
      [
        "Gerund",
        "He gave up ____ football when he got married.",
        [
          "of playing",
          "to play",
          "playing",
          "play"
        ],
        2,
        "Give up (ছেড়ে দেওয়া)-এর পর verb-ing বসে: gave up playing football।"
      ],
      [
        "Tense",
        "Do not make a noise while your father–",
        [
          "is sleeping",
          "has slept",
          "asleep",
          "is being asleep"
        ],
        0,
        "While দিয়ে চলমান কাজ বোঝালে Continuous tense বসে। বাবা এখন ঘুমাচ্ছেন, তাই is sleeping।"
      ],
      [
        "Vocabulary",
        "No one can ____ that he is clever.",
        [
          "deny",
          "defy",
          "denounce",
          "discard"
        ],
        0,
        "Deny = অস্বীকার করা।"
      ],
      [
        "Preposition",
        "He divided the money ____ the two children.",
        [
          "over",
          "in between",
          "among",
          "between"
        ],
        3,
        "দুইজনের মধ্যে between।"
      ],
      [
        "Idiom",
        "‘Out and out’ means–",
        [
          "Not at all",
          "Brave",
          "Thoroughly",
          "Whole heartedly"
        ],
        2,
        "অর্থ: পুরোপুরি।"
      ],
      [
        "Phrase",
        "‘Maiden speech’ means–",
        [
          "Late speech",
          "Early speech",
          "Final speech",
          "First speech"
        ],
        3,
        "প্রথম বক্তৃতা।"
      ],
      [
        "Tense",
        "As the sun ____, I decided to go out.",
        [
          "has shone",
          "shine",
          "shines",
          "was shining"
        ],
        3,
        "মূল clause অতীত, তাই was shining।"
      ],
      [
        "Phrasal verb",
        "The lights have been blown ____ by the strong wind.",
        [
          "out",
          "away",
          "up",
          "off"
        ],
        0,
        "Blow out = নিভে যাওয়া।"
      ],
      [
        "Phrase",
        "If we want concrete proof, we are looking for–",
        [
          "building material",
          "something to cover a path",
          "clear evidence",
          "a cement mixer"
        ],
        2,
        "Concrete proof = স্পষ্ট প্রমাণ।"
      ],
      [
        "Idiom",
        "What is the meaning of ‘White Elephant’?",
        [
          "An elephant of white colour",
          "A hoarder",
          "A black marketer",
          "A very costly or troublesome possession"
        ],
        3,
        "ব্যয়বহুল ও ঝামেলার সম্পদ।"
      ],
      [
        "One word",
        "A person who writes about his own life writes–",
        [
          "a biography",
          "a diary",
          "a chronicle",
          "an autobiography"
        ],
        3,
        "আত্মজীবনী = autobiography।"
      ],
      [
        "One word",
        "A ‘pilgrim’ is a person who undertakes a journey to a–",
        [
          "mosque",
          "new country",
          "holy place",
          "bazar"
        ],
        2,
        "Pilgrim = তীর্থযাত্রী।"
      ],
      [
        "Spelling",
        "The correct spelling is–",
        [
          "Humorious",
          "Humorous",
          "Humourius",
          "Humurious"
        ],
        1,
        "Humorous = রসাত্মক।"
      ],
      [
        "Vocabulary",
        "The word ‘ecological’ is related to–",
        [
          "Demography",
          "Pollution",
          "Atmosphere",
          "Environment"
        ],
        3,
        "Ecology পরিবেশ-সংক্রান্ত।"
      ],
      [
        "Vocabulary",
        "‘Paediatric’ relates to the treatment of–",
        [
          "adults",
          "children",
          "women",
          "old people"
        ],
        1,
        "Paediatrics = শিশুচিকিৎসা।"
      ],
      [
        "Vocabulary",
        "Choose the right word to fill the blank: It will be your task to make sure the ____ of traffic is maintained without interruption.",
        [
          "circulation",
          "current",
          "procession",
          "flow"
        ],
        3,
        "Flow of traffic = যান চলাচল।"
      ],
      [
        "Preposition",
        "Choose the right word to fill in the blank: I should appreciate it if you could complete this work ____ Thursday.",
        [
          "till",
          "until",
          "upto",
          "by"
        ],
        3,
        "নির্দিষ্ট সময়ের মধ্যে by।"
      ],
      [
        "Vocabulary",
        "Choose the right word to fill in the blank: Since his retirement, Mr. Chowdhury, who was ____ a teacher, has written four novels.",
        [
          "usually",
          "presently",
          "already",
          "formerly"
        ],
        3,
        "Formerly = আগে, সাবেক।"
      ],
      [
        "Vocabulary",
        "The proper function of the press is surely to ____ the man in the street with facts.",
        [
          "equip",
          "deliver",
          "proffer",
          "provide"
        ],
        3,
        "Provide with = সরবরাহ করা।"
      ],
      [
        "Vocabulary",
        "Choose the right word to fill in the blank: The Democratic party’s candidate ____ defeat in the small hour of the morning.",
        [
          "consented",
          "agreed",
          "accepted",
          "granted"
        ],
        2,
        "Accept defeat = পরাজয় মানা।"
      ],
      [
        "Vocabulary",
        "Choose the right word to fill in the blank: Two of the children have to sleep in one bed, but the other three have ____ ones.",
        [
          "different",
          "separate",
          "complete",
          "lonely"
        ],
        1,
        "Separate = আলাদা।"
      ],
      [
        "Conditional",
        "Fill in the blank with the correct phrase: He ____ arrested if he had tried to leave the country.",
        [
          "would",
          "could be",
          "would have been",
          "must be"
        ],
        2,
        "Had tried থাকলে would have been।"
      ],
      [
        "Phrasal verb",
        "Fill in the blank with the correct phrase: ____ your shoes before entering the mosque.",
        [
          "put out",
          "put off",
          "put away",
          "put on"
        ],
        1,
        "Put off = খুলে ফেলা।"
      ],
      [
        "Synonym",
        "Identify the correct synonym for the word ‘Magnanimous’",
        [
          "generous",
          "unkind",
          "revengeful",
          "friendly"
        ],
        0,
        "Magnanimous = মহানুভব।"
      ],
      [
        "Voice",
        "Identify the correct passive form of- ‘He is going to open a shop.’",
        [
          "He is being gone to open a shop.",
          "A shop is being gone opened by him.",
          "A shop will be opened by him.",
          "A shop is going to be opened by him."
        ],
        3,
        "Going to-র passive হয় going to be + V3। He is going to open a shop → A shop is going to be opened by him। অন্য অপশনে verb-এর গঠন ভুল।"
      ],
      [
        "Phrasal verb",
        "Choose the correct preposition. The tree has been blown ____ by the storm.",
        [
          "away",
          "up",
          "off",
          "out"
        ],
        0,
        "Blow away = উড়িয়ে নেওয়া।"
      ],
      [
        "Tense",
        "Complete the sentence with the correct verb from. ‘Neela ____ her hand when she was cooking dinner.’",
        [
          "is burring",
          "burnt",
          "will burn",
          "was burning"
        ],
        1,
        "চলমান কাজের মাঝে ঘটনা: past indefinite।"
      ],
      [
        "Sentence correction",
        "Select the correct sentence.",
        [
          "The man was tall who stole my bag",
          "The man stole my bag who was tall",
          "The man who stole my bag was tall",
          "The man was tall who is stealing tall my bag"
        ],
        2,
        "Who যাকে বোঝায় তার ঠিক পরে বসে।"
      ],
      [
        "Spelling",
        "Choose the correct spelling.",
        [
          "ascertain",
          "assertain",
          "aseratin",
          "asartain"
        ],
        0,
        "Ascertain = নিশ্চিত করা।"
      ],
      [
        "Preposition",
        "Choose the correct preposition. The police is looking ____ the case.",
        [
          "after",
          "on",
          "up",
          "into"
        ],
        3,
        "Look into = তদন্ত করা।"
      ],
      [
        "Agreement",
        "The Arabian Nights ____ still a great favourite.",
        [
          "has",
          "are",
          "is",
          "were"
        ],
        2,
        "বইয়ের নাম একবচন।"
      ],
      [
        "Grammar",
        "He ran fast lest he ____ miss the train.",
        [
          "can",
          "should",
          "could",
          "has"
        ],
        1,
        "Lest যুক্ত বাক্যে subject-এর পর auxiliary verb হিসেবে should বসে।"
      ],
      [
        "Preposition",
        "He is devoid ____ common sense.",
        [
          "of",
          "from",
          "introduction",
          "at"
        ],
        0,
        "Devoid of অর্থ বর্জিত বা শূন্য।"
      ],
      [
        "Tense",
        "Choose the correct sentence.",
        [
          "I have looked for a good doctor before I met you",
          "I had looked for a good doctor before I met you",
          "I looked for a good doctor before I had met you",
          "I am looking for a good doctor before meeting you"
        ],
        1,
        "Before-এর আগে past perfect tense এবং পরে past indefinite tense বসে।"
      ],
      [
        "Voice",
        "Choose the correct passive form of– “Who will do the work?”",
        [
          "Who will be done the work?",
          "Who will done the work?",
          "By whom will the work be done?",
          "Whom will the work be done?"
        ],
        2,
        "Who যুক্ত active বাক্যের passive রূপ: By whom + auxiliary + subject + be + V3?"
      ],
      [
        "Gerund",
        "I am looking forward ____ you.",
        [
          "to seeing",
          "seeing",
          "to see",
          "to have seen"
        ],
        0,
        "Look forward to-এর পর verb-এর সাথে ing যুক্ত হয়।"
      ],
      [
        "Preposition",
        "My brother has no interest ____ music.",
        [
          "for",
          "in",
          "with",
          "at"
        ],
        1,
        "কোনো বিষয়ে আগ্রহ বা অনুরাগ বোঝাতে interest-এর পর 'in' বসে।"
      ],
      [
        "Preposition",
        "Choose the correct sentence.",
        [
          "The train is running in time",
          "The train is running on time",
          "The train is running with time",
          "The train is running to time"
        ],
        1,
        "নির্ধারিত সময়সূচি বা ঠিক সময়ে বোঝাতে on time ব্যবহৃত হয়।"
      ],
      [
        "Agreement",
        "Choose the correct sentence.",
        [
          "Everybody have gone there",
          "Everybody are gone there",
          "Everybody has gone there",
          "Everybody has went there"
        ],
        2,
        "Everybody, anybody, somebody-এর পর singular verb (has gone) বসে।"
      ]
    ]
  },
  {
    "exam": "25th BCS",
    "items": [
      [
        "Vocabulary",
        "Stockings are ____ socks.",
        [
          "long",
          "small",
          "big",
          "short"
        ],
        0,
        "Stockings অর্থ হাঁটু পর্যন্ত লম্বা মোজা।"
      ],
      [
        "Vocabulary",
        "Many students will now be starting to ____ about their exams result",
        [
          "worry",
          "reflect",
          "inquire",
          "comment"
        ],
        2,
        "পরীক্ষার ফলাফল সম্পর্কে খোঁজখবর নেওয়া বা অনুসন্ধান করা অর্থে inquire বসে।"
      ],
      [
        "Tense",
        "She told me his name after he–",
        [
          "left",
          "had left",
          "has left",
          "has been leaving"
        ],
        1,
        "After-এর পূর্বে past indefinite এবং পরে past perfect tense হয়।"
      ],
      [
        "Vocabulary",
        "Climate is a ____ of the environment.",
        [
          "state",
          "situation",
          "rank",
          "size"
        ],
        0,
        "পরিবেশ বা প্রকৃতির সামগ্রিক অবস্থা বোঝাতে state ব্যবহৃত হয়।"
      ],
      [
        "Preposition",
        "I finally killed the fly ____ a rolled up newspaper.",
        [
          "by",
          "with",
          "through",
          "from"
        ],
        1,
        "কোনো বস্তু বা যন্ত্র দিয়ে আঘাত করা বোঝাতে with বসে।"
      ],
      [
        "Grammar",
        "We must look pleased or else he'll be–",
        [
          "dissatisfied",
          "cross",
          "happy",
          "delighted"
        ],
        0,
        "Or else দ্বারা বিপরীত ভাব বোঝানোয় pleased-এর বিপরীত dissatisfied বসে।"
      ],
      [
        "Preposition",
        "The man died ____ over eating.",
        [
          "by",
          "of",
          "from",
          "for"
        ],
        2,
        "অতিরিক্ত খাওয়া বা কোনো বিশেষ কারণে মৃত্যু বোঝাতে die from বসে।"
      ],
      [
        "Grammar",
        "He advised me ____ smoking.",
        [
          "giving up",
          "to give up",
          "in giving up",
          "from giving up"
        ],
        1,
        "Advise-এর পর that না থাকলে infinitive (to + V1) বসে।"
      ],
      [
        "Idiom",
        "The expression ‘after one's own heart’ means–",
        [
          "To be in low spirit",
          "with complete devotion",
          "To one's own liking",
          "to be in high spirit"
        ],
        2,
        "After one's own heart অর্থ কারো পছন্দমতো বা মনের মতো।"
      ],
      [
        "Parts of speech",
        "‘The day of my sister's marriage is drawing near’. The underlined word is a/an",
        [
          "adjective",
          "verb",
          "preposition",
          "adverb"
        ],
        3,
        "এখানে near, verb 'draw'-কে modify করছে, তাই adverb।"
      ],
      [
        "Grammar",
        "Which of the following sentences is the correct one?",
        [
          "My father was in hospital during six weeks in summer",
          "In summer during six weeks my father was in hospital",
          "My father was in a hospital during six weeks in summer",
          "My father was in hospital for six weeks during the summer"
        ],
        3,
        "নির্দিষ্ট সময়কাল বোঝাতে during এবং সময়কালের দৈর্ঘ্য বোঝাতে for বসে।"
      ],
      [
        "Vocabulary",
        "He intends to ____ in the country for two months.",
        [
          "live",
          "stay",
          "stop",
          "halt"
        ],
        1,
        "স্বল্প সময়ের জন্য অবস্থান করা অর্থে stay বসে।"
      ],
      [
        "Preposition",
        "What are you so angry ____ ?",
        [
          "about",
          "at",
          "with",
          "for"
        ],
        0,
        "কোনো কিছুর জন্য বা বিষয় নিয়ে রাগান্বিত হলে angry about বসে।"
      ],
      [
        "Vocabulary",
        "The parents became extremely ____ when their son had not returned by eleven O'clock.",
        [
          "angry",
          "annoyed",
          "disturbed",
          "anxious"
        ],
        3,
        "সন্তান সময়মতো না ফেরায় উদ্বিগ্ন হওয়া বোঝাতে anxious বসে।"
      ],
      [
        "Grammar",
        "‘I ____ remember the holiday I spent in your home,’ she said.",
        [
          "ever",
          "hardly",
          "usually",
          "always"
        ],
        3,
        "বাক্যটির অর্থ ও গঠন অনুযায়ী always বসানোই স্বাভাবিক।"
      ],
      [
        "Vocabulary",
        "He knew it was a very ____ operation, but he was determined to carry it out.",
        [
          "difficult",
          "dangerous",
          "risky",
          "troublesome"
        ],
        2,
        "অস্ত্রোপচারের ঝুঁকি বোঝাতে risky শব্দটি বেশি মানানসই।"
      ],
      [
        "One word",
        "Misanthropist means–",
        [
          "One who flirt with ladies",
          "A person of narrow views",
          "A hater of mankind",
          "One who believe that God is in everything"
        ],
        2,
        "Misanthropist অর্থ মানববিদ্বেষী বা যিনি মানবজাতিকে ঘৃণা করেন।"
      ],
      [
        "Vocabulary",
        "First language means the ____ language.",
        [
          "important",
          "main",
          "natural",
          "official"
        ],
        2,
        "স্বাভাবিক পরিবেশে মানুষ যে প্রথম ভাষা শেখে তা natural language।"
      ],
      [
        "Conditional",
        "Shaheen would never have taken the job if ____ what great demand it would make on his time.",
        [
          "he knew",
          "He had been knowing",
          "he had known",
          "he was knowing"
        ],
        2,
        "Third conditional-এর নিয়ম অনুযায়ী if অংশে past perfect (he had known) বসে।"
      ],
      [
        "Vocabulary",
        "She has ____ her hair a beautiful shade of brown.",
        [
          "coloured",
          "given",
          "dried",
          "dyed"
        ],
        3,
        "চুলে কৃত্রিমভাবে রঙ করা অর্থে dyed ব্যবহৃত হয়।"
      ]
    ]
  },
  {
    "exam": "24th BCS",
    "items": [
      [
        "Synonym",
        "The synonym for ‘Obdurate’–",
        [
          "Deceitful",
          "Stubborn",
          "Sly",
          "Swindler"
        ],
        1,
        "Obdurate এবং stubborn উভয়ের অর্থ একগুঁয়ে বা অনমনীয়।"
      ],
      [
        "Antonym",
        "The antonym for ‘Recalcitrant’–",
        [
          "Compliant",
          "Passive",
          "Indifferent",
          "Careful"
        ],
        0,
        "Recalcitrant অর্থ শৃঙ্খলা ভঙ্গকারী বা অবাধ্য; এর বিপরীত শব্দ compliant (বাধ্য বা অনুগত)।"
      ],
      [
        "Vocabulary",
        "‘Razzmatazz’ means–",
        [
          "A musical instrument",
          "A well-planned programme",
          "A noisy activity",
          "A musical activity"
        ],
        2,
        "Razzmatazz অর্থ শোরগোলপূর্ণ বা কোলাহলপূর্ণ কার্যকলাপ (noisy activity)।"
      ],
      [
        "Idiom",
        "Choose the correct meaning : He raised his eyebrow at my exploration",
        [
          "Show surprise or disapproval",
          "Show agreement",
          "Show happiness",
          "Show indifference"
        ],
        0,
        "To raise one's eyebrow অর্থ বিস্মিত হওয়া বা অসম্মতি জানানো।"
      ],
      [
        "Vocabulary",
        "The expression ‘Lingua Franca’ means–",
        [
          "The Common Language",
          "The First Language",
          "International Language",
          "The French Language"
        ],
        0,
        "Lingua Franca অর্থ বহু ভাষাভাষী অঞ্চলের সাধারণ বা প্রচলিত ভাষা।"
      ],
      [
        "Narration",
        "“I'll have a cup of tea” my father said, “because I'm not hungry.” — Which of the following sentences is the correct indirect speech?",
        [
          "My father said that he will have a cup of tea because he wasn't hungry.",
          "My father said that he would have had a cup of tea because he wasn't hungry.",
          "My father said that he would have a cup of tea because he wasn't hungry.",
          "My father said that he had a cup of tea because he wasn't hungry."
        ],
        2,
        "Reporting verb past tense-এ থাকায় will পরিবর্তিত হয়ে would হবে।"
      ],
      [
        "Preposition",
        "He parted ____ his friends in tears.",
        [
          "with",
          "from",
          "against",
          "beside"
        ],
        1,
        "কারো কাছ থেকে বিচ্ছিন্ন হওয়া অর্থে part from এবং কোনো বস্তু দান বা বিলি করা অর্থে part with বসে।"
      ],
      [
        "Preposition",
        "The children were entrusted ____ the care of their uncle.",
        [
          "with",
          "for",
          "to",
          "at"
        ],
        2,
        "কোনো কিছু কারো দায়িত্বে দেওয়া অর্থে entrust to ব্যবহৃত হয়।"
      ],
      [
        "Tense",
        "Just now he ____ his dinner but he says he'll see you when he's finished.",
        [
          "is having",
          "has had",
          "was having",
          "had"
        ],
        1,
        "Just now থাকলে বাক্যটি Present Perfect Tense-এ হয় (has had)।"
      ],
      [
        "Noun",
        "____ is not the only thing that tourists want to see.",
        [
          "A scenery",
          "Sceneries",
          "The sceneries",
          "Scenery"
        ],
        3,
        "Scenery শব্দটি uncountable noun, তাই এর আগে a/an বসে না বা plural হয় না।"
      ],
      [
        "Grammar",
        "I have ____ interest in the matter.",
        [
          "not",
          "any",
          "none",
          "no"
        ],
        3,
        "Have মূল verb হিসেবে ব্যবহৃত হলে এবং অর্থ নেতিবাচক করতে চাইলে 'no' বসে।"
      ],
      [
        "Gerund",
        "He gave up ____ football when he got married.",
        [
          "to play",
          "playing",
          "play",
          "of playing"
        ],
        1,
        "Give up-এর পর verb + ing (gerund) বসে।"
      ],
      [
        "Tense",
        "As the sun ____, I decided to go out.",
        [
          "shines",
          "shine",
          "was shining",
          "has shone"
        ],
        2,
        "Principal clause (I decided) past tense-এ থাকায় subordinate clause-টিও past tense-এ (was shining) হবে।"
      ],
      [
        "Tense",
        "Don't make a noise while your father ____:",
        [
          "is being asleep",
          "is sleeping",
          "shine",
          "has slept"
        ],
        1,
        "While-এর পর চলমান অবস্থা বোঝাতে present continuous বা past continuous tense বসে।"
      ],
      [
        "Modal",
        "I am looking for some one who ____ play the piano.",
        [
          "able",
          "is able",
          "can be able to",
          "can"
        ],
        3,
        "Can-এর পর সরাসরি মূল verb।"
      ],
      [
        "Tense",
        "I opened the door as soon as I ____ the bell.",
        [
          "have heard",
          "was hearing",
          "am heard",
          "heard"
        ],
        3,
        "দুই অংশই past indefinite।"
      ],
      [
        "Pronoun",
        "Tell me ____ that.",
        [
          "whom told you",
          "that told you",
          "who told you",
          "told you"
        ],
        2,
        "told-এর subject হিসেবে who।"
      ],
      [
        "Conditional",
        "Water boils ____ you heat it to 100° Centigrade.",
        [
          "unless",
          "until",
          "if",
          "although"
        ],
        2,
        "বৈজ্ঞানিক সত্যে if বসে।"
      ],
      [
        "Pronoun",
        "I have read the book ____ you lent me.",
        [
          "that",
          "whom",
          "whose",
          "what"
        ],
        0,
        "বস্তুর জন্য that।"
      ],
      [
        "Vocabulary",
        "There are ____ dangerous drivers.",
        [
          "a very lot of",
          "very many of",
          "very much of",
          "a lot of"
        ],
        3,
        "Drivers গণনাযোগ্য বহুবচন। A lot of গণনাযোগ্য ও অগণনাযোগ্য দুই ধরনের noun-এর সাথেই বসে। A very lot of ও very many of ভুল গঠন।"
      ]
    ]
  },
  {
    "exam": "24th BCS (বাতিল)",
    "items": [
      [
        "Gerund",
        "I don’t mind ____ with the cooking but I am not going to wash the dishes.",
        [
          "to help",
          "help",
          "helping",
          "for helping"
        ],
        2,
        "Mind-এর পর verb-ing বসে: I don't mind helping (সাহায্য করতে আমার আপত্তি নেই)।"
      ],
      [
        "Phrase",
        "I decided to go ____ with my friend as I needed some exercise.",
        [
          "to a walk",
          "for a walk",
          "for a walking",
          "walk"
        ],
        1,
        "Go for a walk = হাঁটতে যাওয়া।"
      ],
      [
        "Tense",
        "My uncle arrived while I ____ the dinner.",
        [
          "would cook",
          "had cooked",
          "cook",
          "was cooking"
        ],
        3,
        "যখন একটি কাজ চলছিল, তখন আরেকটি ঘটেছে। চলমান কাজ Past Continuous (was cooking), আর ঘটে যাওয়া কাজ Past Indefinite (arrived)।"
      ],
      [
        "Noun",
        "In order to improve farming methods, we need–",
        [
          "machine",
          "machinery",
          "a machinery",
          "machineries"
        ],
        1,
        "Machinery (যন্ত্রপাতি) অগণনাযোগ্য noun, তাই এর আগে a বসে না এবং শেষে s হয় না। সঠিক রূপ machinery।"
      ],
      [
        "Preposition",
        "My friend always goes home ____ foot.",
        [
          "by",
          "with",
          "on a",
          "on"
        ],
        3,
        "On foot = পায়ে হেঁটে।"
      ],
      [
        "Preposition",
        "We need two hundred dollars ____ this to pay for everything.",
        [
          "as well",
          "also",
          "beside",
          "besides"
        ],
        3,
        "Besides = ছাড়াও, beside = পাশে।"
      ],
      [
        "Phrase",
        "The team is ____ eleven players.",
        [
          "made of",
          "made up of",
          "made up",
          "made"
        ],
        1,
        "Made up of মানে গঠিত বা সমন্বয়ে তৈরি, দল বা সংগঠনের ক্ষেত্রে ব্যবহার হয়। The team is made up of eleven players।"
      ],
      [
        "Preposition",
        "My wife reminded me ____ .",
        [
          "of my appointment",
          "to go my appointment",
          "to my appointment",
          "my appointment"
        ],
        0,
        "Remind-এর গঠন: remind + কাউকে + of + বিষয় (কাউকে কিছু মনে করিয়ে দেওয়া)। তাই reminded me of my appointment।"
      ],
      [
        "Agreement",
        "At least one of the students ____ full marks every time.",
        [
          "get",
          "are getting",
          "gets",
          "have got"
        ],
        2,
        "One of-এর verb একবচন।"
      ],
      [
        "Verb",
        "Please ____ the necessity of arriving early.",
        [
          "emphasise about",
          "emphasise to",
          "emphasise on",
          "emphasise"
        ],
        3,
        "Emphasise-এর পর preposition বসে না।"
      ],
      [
        "Preposition",
        "I don’t think you will have any difficulty ____ a driving license.",
        [
          "to get",
          "in getting",
          "for getting",
          "get"
        ],
        1,
        "Difficulty-র পর in + verb-ing বসে: difficulty in getting (পেতে অসুবিধা)।"
      ],
      [
        "Degree",
        "I thought that ____ was the last one.",
        [
          "the most prettiest of all",
          "prettiest one of all",
          "the prettiest one from all",
          "the prettiest one of all"
        ],
        3,
        "Superlative-এর আগে the, পরে of all।"
      ],
      [
        "Preposition",
        "The ministers arrived ____ a decision last night.",
        [
          "to",
          "at",
          "on",
          "by"
        ],
        1,
        "Decision-এর সাথে arrive at বসে: arrive at a decision (সিদ্ধান্তে পৌঁছানো)। ছোট জায়গায় arrive at, শহর বা দেশে arrive in।"
      ],
      [
        "Degree",
        "She is beautiful but she is ____ her mother.",
        [
          "most beautiful",
          "less beautiful",
          "as beautiful",
          "not so beautiful as"
        ],
        3,
        "অসমতা: not so ... as।"
      ],
      [
        "Phrasal verb",
        "The government gave ____ the demands of the people.",
        [
          "in to",
          "in",
          "to",
          "over to"
        ],
        1,
        "Give in = মেনে নেওয়া (এরপর to)।"
      ],
      [
        "Phrasal verb",
        "The Second World War broke ____ in September, 1939.",
        [
          "through",
          "away",
          "out",
          "in"
        ],
        2,
        "Break out = শুরু হওয়া।"
      ],
      [
        "Vocabulary",
        "Choose the correct meaning of the following words. Gullible",
        [
          "foolish",
          "willing to believe anything or anyone",
          "simple",
          "easily deceived"
        ],
        3,
        "Gullible = সহজে প্রতারিত হয় এমন।"
      ],
      [
        "Vocabulary",
        "Choose the correct meaning of the following words. Viable",
        [
          "possible",
          "that can be done",
          "capable",
          "that will work"
        ],
        2,
        "Viable = টিকে থাকতে সক্ষম।"
      ],
      [
        "Vocabulary",
        "Choose the correct meaning of the following words. Handy",
        [
          "comfortable",
          "useful",
          "convenient to handle or use",
          "necessary"
        ],
        1,
        "Handy = কাজে লাগে এমন।"
      ],
      [
        "Analogy",
        "Select the pair that best expresses a relationship similar to that expressed in the original pair. Conscious : careless",
        [
          "Careful : Indifferent",
          "Graceful : Ugly",
          "Generous : Unkind",
          "Well-informed : Knowing litter"
        ],
        0,
        "মূল ও উত্তর জোড়া বিপরীতার্থক।"
      ]
    ]
  },
  {
    "exam": "23rd BCS Special",
    "items": [
      [
        "Conditional",
        "Complete the following sentence : If I had known you were coming—.",
        [
          "I would go to the station",
          "I had gone to the station",
          "I would have gone to the station",
          "I would be going to the station"
        ],
        2,
        "Had known থাকলে would have + V3।"
      ],
      [
        "Tense",
        "Choose the correct option: Even as harvesting was going on–",
        [
          "the rainy season began",
          "the rainy season was began",
          "the rainy season had began",
          "the rainy season begins"
        ],
        0,
        "দুই অংশই অতীত।"
      ],
      [
        "Antonym",
        "Which phrase contains words opposed to each other in meaning?",
        [
          "Hope and aspiration",
          "Heat and dust",
          "Reproduction and death",
          "Emerged and advanced"
        ],
        2,
        "জন্ম (reproduction) ও মৃত্যু বিপরীত।"
      ],
      [
        "Translation",
        "Find out the correct translation: “সকাল থেকে গুঁড়ি গুঁড়ি বৃষ্টি হচ্ছে”",
        [
          "It is raining from morning",
          "It has been raining from morning",
          "It has been drizzling since morning",
          "It is drizzling since morning"
        ],
        2,
        "Drizzle = গুঁড়ি গুঁড়ি বৃষ্টি, সাথে since।"
      ],
      [
        "Phrase",
        "‘Maiden speech’ means–",
        [
          "First speech",
          "Last speech",
          "Late speech",
          "Early speech"
        ],
        0,
        "প্রথম বক্তৃতা।"
      ],
      [
        "Idiom",
        "A person whose ‘head’ is in the ‘clouds’ is–",
        [
          "proud",
          "a day dreamer",
          "an aviator",
          "useless"
        ],
        1,
        "অর্থ: দিবাস্বপ্ন দেখা মানুষ।"
      ],
      [
        "Sentence correction",
        "Identify the correct sentences–",
        [
          "She had faith in and hopes for the future",
          "She had faith and hopes for the future",
          "She had faith and hopes in the future",
          "She had faith and hopes in future"
        ],
        0,
        "Faith-এর পর in, আর hope-এর পর for বসে। দুটি আলাদা preposition লাগলে দুটিই লিখতে হয়: faith in and hopes for the future।"
      ],
      [
        "Tense",
        "Choose the correct tense–",
        [
          "Javed was so exhausted that he lain down for a sleep",
          "Javed was so exhausted that he had laid down for a sleep",
          "Javed was so exhausted that he was lying down for a sleep",
          "Javed was so exhausted that he will lay down for a sleep."
        ],
        2,
        "শোয়া অর্থে lie; lay মানে কিছু রাখা।"
      ],
      [
        "Synonym",
        "A synonym for ‘resentment’ is–",
        [
          "fear",
          "anger",
          "indignation",
          "panic"
        ],
        2,
        "Indignation = ক্ষোভ।"
      ],
      [
        "Phrasal verb",
        "The captain left the boat, because it–",
        [
          "turned down",
          "turned up",
          "turned bottom",
          "turned over"
        ],
        3,
        "Turn over = উল্টে যাওয়া।"
      ],
      [
        "Pronoun",
        "One should be careful about ____ duty.",
        [
          "his",
          "her",
          "one’s",
          "the"
        ],
        2,
        "One-এর possessive হলো one’s।"
      ],
      [
        "Agreement",
        "Three fourths of the work ____ finished.",
        [
          "have been",
          "had",
          "has been",
          "were"
        ],
        2,
        "Three fourths of the work-এ মূল শব্দ work, যা অগণনাযোগ্য ও একবচন। তাই verb-ও একবচন: has been finished।"
      ],
      [
        "Tense",
        "We waited until the plane–",
        [
          "did not takes off",
          "took off",
          "had not taken off",
          "had taken off"
        ],
        1,
        "Until-এর অর্থেই না-বোধক আছে।"
      ],
      [
        "Vocabulary",
        "I spent ____ with the patient.",
        [
          "sometimes",
          "sometime",
          "some time",
          "some times"
        ],
        2,
        "Some time = কিছুটা সময়।"
      ],
      [
        "Sentence correction",
        "Choose the correct sentences–",
        [
          "Rahim ate almost the whole fish",
          "Rahim almost ate the whole fish",
          "Almost Rahim ate whole fish",
          "Rahim ate the whole almost"
        ],
        0,
        "Almost বসে the whole-এর আগে।"
      ],
      [
        "Preposition",
        "Choose the right preposition for the sentence : She argued ____ me about the marriage.",
        [
          "with",
          "for",
          "to",
          "from"
        ],
        0,
        "Argue with (ব্যক্তি)।"
      ],
      [
        "Preposition",
        "Choose the right preposition for the sentence: I count ____ your help.",
        [
          "after",
          "upon",
          "for",
          "with"
        ],
        1,
        "Count upon = ভরসা করা।"
      ],
      [
        "Voice",
        "Identify the correct passive form: ‘Open the window’.",
        [
          "The window should be opened",
          "Let the window be opened",
          "Let the window be opened by you",
          "The window must be opened"
        ],
        1,
        "Open the window আদেশসূচক বাক্য। এর passive হয় Let + object + be + V3: Let the window be opened।"
      ],
      [
        "Idiom",
        "Choose the appropriate meaning of the idiom ‘Swan-song’:",
        [
          "First work",
          "Last work",
          "Middle work",
          "Early work"
        ],
        1,
        "শেষ সৃষ্টিকর্ম।"
      ],
      [
        "Phrasal verb",
        "Complete the sentence- Trees have ____ off their leaves.",
        [
          "thrown",
          "fallen",
          "cast",
          "put"
        ],
        2,
        "Cast off = ঝরিয়ে ফেলা।"
      ]
    ]
  },
  {
    "exam": "22nd BCS",
    "items": [
      [
        "Analogy",
        "Each question below consists of a pair of words. Select the pair that best expresses a relationship similar to that expressed in the orginal pair. Submission — Yielding",
        [
          "Subjection — Liberation",
          "Restrain — Indulge",
          "Compliant — Acquiescent",
          "Restriction — Relaxation"
        ],
        2,
        "দুটি জোড়াই সমার্থক।"
      ],
      [
        "Analogy",
        "Each question below consists of a pair of words. Select the pair that best expresses a relationship similar to that expressed in the orginal pair. Vacillate — Hesitate",
        [
          "Persevere — Waiver",
          "Impulsive — Deliberate",
          "Obstinate — Accommodating",
          "Irresolute — Indecisive"
        ],
        3,
        "দুটি জোড়াই সমার্থক (দ্বিধা)।"
      ],
      [
        "Analogy",
        "Each question below consists of a pair of words. Select the pair that best expresses a relationship similar to that expressed in the orginal pair. Assert — Dissent",
        [
          "Affirm — Object",
          "Reject — Disapprove",
          "Acknowledge — Recognize",
          "Endorse — Ratify"
        ],
        0,
        "দুটি জোড়াই বিপরীতার্থক।"
      ],
      [
        "Analogy",
        "Each question below consists of a pair of words. Select the pair that best expresses a relationship similar to that expressed in the orginal pair. Distort — Twist",
        [
          "Straighten — Bend",
          "Deform — Reform",
          "Harmonize — Balance",
          "Observe — Blur"
        ],
        2,
        "দুটি জোড়াই সমার্থক।"
      ],
      [
        "Preposition",
        "Choose the word or phrase that best completes the sentence. Government has been entrusted ____ elected politicians.",
        [
          "with",
          "for",
          "to",
          "at"
        ],
        2,
        "Entrusted to (ব্যক্তি)।"
      ],
      [
        "Preposition",
        "Choose the word or phrase that best completes the sentence. He has paid the penalty ____ his crimes ____ five years in prison.",
        [
          "for, with",
          "at, by",
          "about, at",
          "after, in"
        ],
        0,
        "Penalty for; with দিয়ে শাস্তির ধরন।"
      ],
      [
        "Tense",
        "Choose the word or phrase that best completes the sentence. The path ____ paved, so we were able to walk through the path.",
        [
          "was",
          "had been",
          "has been",
          "being"
        ],
        1,
        "আগে ঘটা কাজ: past perfect।"
      ],
      [
        "Phrasal verb",
        "Choose the word or phrase that best completes the sentence. In spite of my requests, he did not ____",
        [
          "give in",
          "fall in",
          "get off",
          "give forth"
        ],
        0,
        "Give in = রাজি হওয়া।"
      ],
      [
        "Pronoun",
        "Choose the word or phrase that best completes the sentence. The children studied in a class room ____ windows were never opened.",
        [
          "that",
          "which",
          "where",
          "whose"
        ],
        3,
        "সম্পর্ক/মালিকানা বোঝাতে whose।"
      ],
      [
        "Vocabulary",
        "To stay healthy, we must plan to have a balanced–",
        [
          "food",
          "diet",
          "outlook",
          "figure"
        ],
        1,
        "Balanced diet = সুষম খাদ্য।"
      ],
      [
        "Idiom",
        "We must keep our fingers ____ that the weather will stay fine for the picnic tomorrow.",
        [
          "raised",
          "pointed",
          "lifted",
          "cressed (crossed)"
        ],
        3,
        "Keep fingers crossed = ভালো কিছুর আশা করা।"
      ],
      [
        "Vocabulary",
        "They have ____ their support for our case.",
        [
          "pledged",
          "disavowed",
          "provided",
          "deferred"
        ],
        0,
        "Pledge = অঙ্গীকার করা।"
      ],
      [
        "Vocabulary",
        "Choose the correct meaning of the following words: Cul-de-sac",
        [
          "Selection",
          "dead end",
          "error",
          "bubble"
        ],
        1,
        "Cul-de-sac = কানাগলি।"
      ],
      [
        "Vocabulary",
        "Choose the correct meaning of the following words: Parcel",
        [
          "Quarrel",
          "Piece of land",
          "Postage",
          "Unobstructed view"
        ],
        1,
        "Parcel-এর এক অর্থ জমির খণ্ড।"
      ],
      [
        "Vocabulary",
        "Choose the correct meaning of the following words: Ruminant",
        [
          "Cud-chewing animal",
          "Soup",
          "Gossip",
          "Noise maker"
        ],
        0,
        "Ruminant = জাবর কাটা প্রাণী।"
      ],
      [
        "Reading Comprehension",
        "Read the passage and answer: \"On the face of it, telescopes and data bases sound like very different things. Telescopes sit on the top of mountains, and are pointed at the skies; data bases sit on computer hard disks, humming away, and going nowhere. Yet they have something in common; both allow astronomers to explore the universe. Modern telescopes are highly automated pieces of machinery equipped with digital sensors that produce reams of observational data. Such data can be stored, processed and distributed just like other digital information. This means is no longer necessary for astronomers actually to visit a telescope to make observation.\"\n\nWhich one may be the conclusion of the passage?",
        [
          "Telescopes and data bases complement each other for the astronomer",
          "Telescopes and data bases are both becoming relevant for the astronomer",
          "Telescopes and data bases have nothing in common for the astronomer",
          "Telescopes and data bases can be confusing to the astronomer."
        ],
        0,
        "আধুনিক জ্যোতির্বিজ্ঞানে টেলিস্কোপ ও ডেটাবেজ একে অপরের পরিপূরক হিসেবে কাজ করে—একটি ছাড়া অন্যটি অসম্পূর্ণ।"
      ],
      [
        "Reading Comprehension",
        "Read the passage and answer: \"On the face of it, telescopes and data bases sound like very different things. Telescopes sit on the top of mountains, and are pointed at the skies; data bases sit on computer hard disks, humming away, and going nowhere. Yet they have something in common; both allow astronomers to explore the universe. Modern telescopes are highly automated pieces of machinery equipped with digital sensors that produce reams of observational data. Such data can be stored, processed and distributed just like other digital information. This means is no longer necessary for astronomers actually to visit a telescope to make observation.\"\n\n'Data bases sit on computer disks, humming away' implies.",
        [
          "Data bases are singing instrument",
          "Data bases are useless and static",
          "Data bases make soft sound but are working away",
          "Data bases are things of the past"
        ],
        2,
        "এখানে 'Humming away' রূপক অর্থে ব্যবহৃত হয়েছে—অর্থাৎ ডেটাবেজগুলো অলসভাবে বসে নেই, বরং কম্পিউটারের ভেতরে নিরন্তর তথ্য প্রসেসিংয়ের কাজ করে যাচ্ছে।"
      ],
      [
        "Reading Comprehension",
        "Read the passage and answer: \"On the face of it, telescopes and data bases sound like very different things. Telescopes sit on the top of mountains, and are pointed at the skies; data bases sit on computer hard disks, humming away, and going nowhere. Yet they have something in common; both allow astronomers to explore the universe. Modern telescopes are highly automated pieces of machinery equipped with digital sensors that produce reams of observational data. Such data can be stored, processed and distributed just like other digital information. This means is no longer necessary for astronomers actually to visit a telescope to make observation.\"\n\nModern data base 'produce reams of observational data'.",
        [
          "Data bases produce lots of information",
          "Data bases are packed with paper",
          "Data bases create information instantly",
          "Data bases are or limited use in storing information."
        ],
        0,
        "'Reams' শব্দটি এখানে 'বিপুল পরিমাণ' বা 'প্রচুর' (lots of information) অর্থে ব্যবহৃত হয়েছে।"
      ],
      [
        "Reading Comprehension",
        "Read the passage and answer: \"On the face of it, telescopes and data bases sound like very different things. Telescopes sit on the top of mountains, and are pointed at the skies; data bases sit on computer hard disks, humming away, and going nowhere. Yet they have something in common; both allow astronomers to explore the universe. Modern telescopes are highly automated pieces of machinery equipped with digital sensors that produce reams of observational data. Such data can be stored, processed and distributed just like other digital information. This means is no longer necessary for astronomers actually to visit a telescope to make observation.\"\n\nWhich one is correct according to the passage?",
        [
          "The contemporary astronomer needs to look at the sky from a mountain top",
          "The contemporary astronomer needs a telescope of explore the universe",
          "The contemporary astronomer needs have machinery to explore the universe",
          "The contemporary astronomer needs a telescope equipped with digital sensors to explore the universe"
        ],
        3,
        "প্যাসেজ অনুযায়ী আধুনিক যুগের জ্যোতির্বিজ্ঞানীদের মহাবিশ্ব অন্বেষণের জন্য ডিজিটাল সেন্সরযুক্ত টেলিস্কোপ প্রয়োজন।"
      ],
      [
        "Reading Comprehension",
        "Read the passage and answer: \"On the face of it, telescopes and data bases sound like very different things. Telescopes sit on the top of mountains, and are pointed at the skies; data bases sit on computer hard disks, humming away, and going nowhere. Yet they have something in common; both allow astronomers to explore the universe. Modern telescopes are highly automated pieces of machinery equipped with digital sensors that produce reams of observational data. Such data can be stored, processed and distributed just like other digital information. This means is no longer necessary for astronomers actually to visit a telescope to make observation.\"\n\nA good title for the passage will be—",
        [
          "Telescope and exploration of the universe",
          "Digital Telescope and exploration of the universe",
          "Astronomers and exploration of the universe",
          "Space exploration in the new millennium."
        ],
        2,
        "পুরো অনুচ্ছেদটিতে জ্যোতির্বিজ্ঞানীদের মহাবিশ্ব অন্বেষণের পরিবর্তন ও উপায় নিয়ে আলোচনা করা হয়েছে।"
      ]
    ]
  },
  {
    "exam": "21st BCS",
    "items": [
      [
        "Analogy",
        "Eager :: Indifferent",
        [
          "concerned :: careful",
          "anxious :: nervous",
          "enthusiastic :: halfhearted",
          "devoted :: dedicated"
        ],
        2,
        "যিনি Eager (উৎসাহী) নন, তিনি indifferent (উদাসীন)। অনুরূপ, যিনি enthusiastic নন তিনি halfhearted (নিরুদ্যম)।"
      ],
      [
        "Analogy",
        "Lengthen :: Prolong",
        [
          "stretch :: extend",
          "distance :: reduce",
          "draw out :: shorten",
          "reach out :: cut short"
        ],
        0,
        "Lengthen (প্রলম্বিত করা) এবং prolong (দীর্ঘায়িত করা) সমার্থক; stretch ও extend একই সম্পর্ক প্রকাশ করে।"
      ],
      [
        "Analogy",
        "Delay :: Retard",
        [
          "postpone :: promote",
          "adjourn :: start",
          "slow down :: hold up",
          "defer :: accelerate"
        ],
        2,
        "Delay (দেরি করা) এবং retard (বাধাপ্রাপ্ত করা) সমার্থক; slow down ও hold up একই অর্থ বহন করে।"
      ],
      [
        "Analogy",
        "Submissive :: Disobedient",
        [
          "comply :: conform",
          "heed :: acquiesce",
          "observe :: defy",
          "obey :: hearten to"
        ],
        2,
        "Submissive (বাধ্য) এর বিপরীত disobedient (অবাধ্য); observe (মেনে চলা) এর বিপরীত defy (অমান্য করা)।"
      ],
      [
        "Preposition",
        "He fantasized ____ winning the lottery.",
        [
          "with",
          "from",
          "after",
          "about"
        ],
        3,
        "Fantasize about অর্থ অলীক কল্পনা করা।"
      ],
      [
        "Infinitive",
        "The Parthenon is said ____ erected in the Age of Pericles.",
        [
          "to have become",
          "to have begun",
          "to have been",
          "to have had"
        ],
        2,
        "অতীতে কোনো কাজ সম্পন্ন হয়েছে বোঝাতে passive perfect infinitive (to have been + V3) বসে।"
      ],
      [
        "Preposition",
        "He divided the mango ____ the two children.",
        [
          "among",
          "in between",
          "between",
          "over"
        ],
        2,
        "দুজনের মধ্যে ভাগ বোঝাতে between বসে।"
      ],
      [
        "Tense",
        "As they waited, Rahim argued against war—",
        [
          "while his brother discusses the effects of pollution",
          "while his brother was discussing the effects of pollution",
          "while his brother had discusses the effects of pollution",
          "while his brother discussed the effects of pollution"
        ],
        1,
        "অতীতের দুটি চলমান কাজ while দ্বারা যুক্ত হলে while-যুক্ত clause-টি past continuous tense হয়।"
      ],
      [
        "Vocabulary",
        "If we want concrete proof, we are looking for—",
        [
          "clear evidence",
          "a cement mixer",
          "building material",
          "something to cover a path"
        ],
        0,
        "Concrete proof বলতে সুস্পষ্ট প্রমাণ (clear evidence) বোঝায়।"
      ],
      [
        "Vocabulary",
        "The Olympic games were watched by ____ billions of people all over the world.",
        [
          "exactly",
          "usually",
          "truly",
          "literally"
        ],
        3,
        "বাক্যে জোর দিতে literally ব্যবহৃত হয়েছে।"
      ],
      [
        "Reading Comprehension",
        "Read the passage and answer: \"The gypsies are a tribe of strange people. They do not have any fixed home, but wander about from place to place and live in tents. They were originally natives of India. But as they reached England from Egypt, the English took them for Egyptians. This is why they came to be called gypsies. They were believed to possess strange powers. They could tell your fortune by reading the palm of your hand. It was thought they stole little children to train them in their way of life. Whenever a child got lost, it was thought that it had been carried away by gypsies. So they were arrested and sent for trial. But this attitude towards the gypsies has gradually changed.\"\n\nThe author thinks that true learning will lead to–",
        [
          "personal understanding of the ideas of writers",
          "discovery of unknown worlds",
          "revelation of the mysteries of the world",
          "better expressive power"
        ],
        1,
        "প্রকৃত শিক্ষা (true learning) একজন শিক্ষার্থীর চিন্তাশক্তিকে প্রসারিত করে অজানা জগতের (discovery of unknown worlds) সন্ধান দেয়।"
      ],
      [
        "Reading Comprehension",
        "Read the passage and answer: \"The gypsies are a tribe of strange people. They do not have any fixed home, but wander about from place to place and live in tents. They were originally natives of India. But as they reached England from Egypt, the English took them for Egyptians. This is why they came to be called gypsies. They were believed to possess strange powers. They could tell your fortune by reading the palm of your hand. It was thought they stole little children to train them in their way of life. Whenever a child got lost, it was thought that it had been carried away by gypsies. So they were arrested and sent for trial. But this attitude towards the gypsies has gradually changed.\"\n\nWhich of the following best describes the author's attitude towards learning?",
        [
          "learning is not a matter of reading extensively",
          "learning is not something to be demonstrated in examinations",
          "learning is a matter of promoting creativity in students",
          "earning is matter of memorization"
        ],
        2,
        "শিক্ষা কেবল মুখস্থ বা পরীক্ষার বিষয় নয়, বরং এটি শিক্ষার্থীদের সৃজনশীলতা (creativity) বিকাশের মাধ্যম।"
      ],
      [
        "Reading Comprehension",
        "Read the passage and answer: \"The gypsies are a tribe of strange people. They do not have any fixed home, but wander about from place to place and live in tents. They were originally natives of India. But as they reached England from Egypt, the English took them for Egyptians. This is why they came to be called gypsies. They were believed to possess strange powers. They could tell your fortune by reading the palm of your hand. It was thought they stole little children to train them in their way of life. Whenever a child got lost, it was thought that it had been carried away by gypsies. So they were arrested and sent for trial. But this attitude towards the gypsies has gradually changed.\"\n\nThe gypsies are people who–",
        [
          "have a settled way of life",
          "came originally from Egypt to England",
          "are always on the move",
          "steal children the train them in their way of life."
        ],
        2,
        "প্যাসেজে বলা হয়েছে জিপসিদের কোনো স্থায়ী ঠিকানা নেই, তারা এক স্থান থেকে অন্য স্থানে ঘুরে বেড়ায় (always on the move)।"
      ],
      [
        "Reading Comprehension",
        "Read the passage and answer: \"The gypsies are a tribe of strange people. They do not have any fixed home, but wander about from place to place and live in tents. They were originally natives of India. But as they reached England from Egypt, the English took them for Egyptians. This is why they came to be called gypsies. They were believed to possess strange powers. They could tell your fortune by reading the palm of your hand. It was thought they stole little children to train them in their way of life. Whenever a child got lost, it was thought that it had been carried away by gypsies. So they were arrested and sent for trial. But this attitude towards the gypsies has gradually changed.\"\n\nThe gypsies like to live in tents because–",
        [
          "it is easy to hide stolen children in a tent",
          "it is easy to read one's palm inside a tent",
          "it is easy to bring them from Egypt",
          "it is easy to pitch them"
        ],
        3,
        "যাযাবর জীবনের জন্য তাঁবু (tents) সুবিধাজনক কারণ তা সহজেই যেকোনো জায়গায় খাটানো (pitch) ও গুটিয়ে নেওয়া যায়।"
      ],
      [
        "Reading Comprehension",
        "Read the passage and answer: \"The gypsies are a tribe of strange people. They do not have any fixed home, but wander about from place to place and live in tents. They were originally natives of India. But as they reached England from Egypt, the English took them for Egyptians. This is why they came to be called gypsies. They were believed to possess strange powers. They could tell your fortune by reading the palm of your hand. It was thought they stole little children to train them in their way of life. Whenever a child got lost, it was thought that it had been carried away by gypsies. So they were arrested and sent for trial. But this attitude towards the gypsies has gradually changed.\"\n\nThe English took them for 'Egyptians' means–",
        [
          "The English took them to the Egyptians",
          "The English considered them to be Egyptians",
          "The English were taken in by the Egyptians",
          "The English brought them as far as to Egypt."
        ],
        1,
        "'Took someone for' একটি idiom যার অর্থ কাউকে ভুল করে অন্য কিছু মনে করা; ইংরেজরা জিপসিদের মিশরীয় বলে বিবেচনা করেছিল।"
      ],
      [
        "Reading Comprehension",
        "Read the passage and answer: \"The gypsies are a tribe of strange people. They do not have any fixed home, but wander about from place to place and live in tents. They were originally natives of India. But as they reached England from Egypt, the English took them for Egyptians. This is why they came to be called gypsies. They were believed to possess strange powers. They could tell your fortune by reading the palm of your hand. It was thought they stole little children to train them in their way of life. Whenever a child got lost, it was thought that it had been carried away by gypsies. So they were arrested and sent for trial. But this attitude towards the gypsies has gradually changed.\"\n\nAttitude towards the gypsies–",
        [
          "are still the same as before",
          "have not much changed over the years",
          "can change once they stop stealing children",
          "have shown signs of change"
        ],
        3,
        "প্যাসেজের শেষ বাক্যে বলা হয়েছে জিপসিদের প্রতি মানুষের দৃষ্টিভঙ্গি ধীরে ধীরে পরিবর্তিত হয়েছে (have shown signs of change)।"
      ],
      [
        "Phrasal verb",
        "The tree has been blown ____ by the strong wind.",
        [
          "away",
          "up",
          "off",
          "out"
        ],
        0,
        "Blow away অর্থ উড়িয়ে নিয়ে যাওয়া।"
      ],
      [
        "Vocabulary",
        "No one can ____ that he is clever.",
        [
          "admire",
          "deny",
          "denounce",
          "defy"
        ],
        1,
        "Deny অর্থ অস্বীকার করা।"
      ],
      [
        "Tense",
        "A reward has been announced for the employees who ____ hard.",
        [
          "have worked",
          "has worked",
          "will be work",
          "have had worked"
        ],
        0,
        "Antecedent 'employees' plural হওয়ায় plural verb 'have worked' বসবে।"
      ],
      [
        "Vocabulary",
        "To ____ the arrival of spring, Bangladesh Television ____ a special function.",
        [
          "commemorate : launched",
          "celebrate : organized",
          "announce : telecast",
          "welcome : sanctioned"
        ],
        2,
        "টেলিভিশনের ক্ষেত্রে অনুষ্ঠান প্রচার অর্থে telecast এবং ঘোষণা অর্থে announce ব্যবহৃত হয়।"
      ]
    ]
  },
  {
    "exam": "20th BCS",
    "items": [
      [
        "Analogy",
        "EXCITE : CALM",
        [
          "restrain : compose",
          "agitate : trouble",
          "upset : perturb",
          "stimulate : cool down"
        ],
        3,
        "Excite (উত্তেজিত করা) এর বিপরীত calm (শান্ত); stimulate এর বিপরীত cool down।"
      ],
      [
        "Analogy",
        "DELAY : EXPEDITE",
        [
          "related : halt",
          "black : obstruct",
          "drag : procrastinate",
          "detain : dispatch"
        ],
        3,
        "Delay ও expedite বিপরীতার্থক; detain (আটক রাখা) ও dispatch (প্রেরণ করা) বিপরীতার্থক।"
      ],
      [
        "Analogy",
        "ANARCHY : GOVERNMENT",
        [
          "penury : wealth",
          "chaos : disorder",
          "monarchy : republic",
          "verbosity : words"
        ],
        0,
        "Government-এর অভাবে anarchy (নৈরাজ্য) হয়; wealth-এর অভাবে penury (দারিদ্র্য) হয়।"
      ],
      [
        "Analogy",
        "VACCINE : PREVENT",
        [
          "wound : heal",
          "victim : attend",
          "antidote : counteract",
          "diagnosis : cure"
        ],
        2,
        "Vaccine রোগ prevent করে; antidote (প্রতিষেধক) বিষ/রোগ counteract করে।"
      ],
      [
        "Conjunction",
        "____ glass is, for all practical purposes, a solid, its molecular structure is that of a liquid.",
        [
          "Because",
          "Since",
          "Although",
          "If"
        ],
        2,
        "বৈপরীত্য বোঝাতে Although বসে।"
      ],
      [
        "Tense",
        "An intensive search was conducted by the detective to locate those criminals, who—",
        [
          "have had escaped",
          "had escaped",
          "are escaping",
          "have been escaping"
        ],
        1,
        "অতীতের দুটি ঘটনার মধ্যে আগের ঘটনাটি past perfect tense (had escaped) হয়।"
      ],
      [
        "Preposition",
        "The intellectual can no longer be said to live ____ the margins of society.",
        [
          "against",
          "beyond",
          "inside",
          "before"
        ],
        1,
        "Live beyond অর্থ কোনো গণ্ডির বাইরে থাকা।"
      ],
      [
        "Modifier",
        "According to the conditions of my scholarship, after finishing my degree—",
        [
          "my education will be employed by the University",
          "employment will be given to me by the University",
          "the University will employ me",
          "I will be employed of the University"
        ],
        2,
        "Dangling modifier এড়াতে যে ডিগ্রি শেষ করছে (I) বা যে নিয়োগ দেবে তার সাথে সঙ্গতিপূর্ণ clause হবে।"
      ],
      [
        "Vocabulary",
        "If a substance is cohesive, it tends to—",
        [
          "retain heat",
          "bend without much difficulty",
          "stick together",
          "break easily"
        ],
        2,
        "Cohesive অর্থ দৃঢ়ভাবে একত্রে লেগে থাকা (stick together)।"
      ],
      [
        "Vocabulary",
        "He stopped his car ____ when the light turned red.",
        [
          "abruptly",
          "equitably",
          "ambiguously",
          "incisively"
        ],
        0,
        "Abruptly অর্থ আকস্মিকভাবে বা হঠাৎ করে।"
      ],
      [
        "Vocabulary",
        "The influence of the technological revolution in ____ and ____ the concentrating of wealth and power in the hands of the few should worry us all.",
        [
          "proliferating — diminishing",
          "undermining — neutralizing",
          "accelerating — intensifying",
          "aggravating — demolishing"
        ],
        2,
        "Accelerate (দ্রুততর করা) ও intensify (তীব্রতর করা) সমধর্মী শব্দ।"
      ],
      [
        "Vocabulary",
        "Few people would care to take the negative side of the proposition that the women of the world are ____ and ____.",
        [
          "rebuked — regaled",
          "oppressed — scorned",
          "admired — provoked",
          "slighted — celebrated"
        ],
        1,
        "Oppressed (নির্যাতিত) ও scorned (অবহেলিত) সমধর্মী নেতিবাচক শব্দ।"
      ],
      [
        "Vocabulary",
        "Anger, even when it is ____, has one virtue, it overcomes ____.",
        [
          "sinful — sloth",
          "inevitable — desire",
          "intense — hate",
          "unnecessary — malice"
        ],
        0,
        "Sinful (পাপপূর্ণ) এবং sloth (আলস্য) অর্থগতভাবে সামঞ্জস্যপূর্ণ।"
      ],
      [
        "Idiom",
        "The word 'dilly dally' means—",
        [
          "to dilute",
          "wait impatiently",
          "repeat",
          "waste time"
        ],
        3,
        "Dilly dally অর্থ সময় অপচয় করা (waste time)।"
      ],
      [
        "Vocabulary",
        "The word 'Euphemism' means—",
        [
          "stating one thing like another",
          "description of a disagreeable thing by an agreeable name",
          "contrast of words is made in the same sentence",
          "a statement is made emphatic by overstatement"
        ],
        1,
        "Euphemism হলো অপ্রিয় বিষয়কে কোমল বা শোভন ভাষায় প্রকাশ করা।"
      ],
      [
        "Voice",
        "The passive form of the sentence 'Some children were helping the wounded man'—",
        [
          "The wounded man was helped by some children",
          "The wounded man was helping some children",
          "The wounded man was being helped by some children",
          "The wounded man was to helped by some children"
        ],
        2,
        "Past continuous tense-এর passive গঠন: sub + was/were being + V3 + by + obj।"
      ],
      [
        "Reading Comprehension",
        "Read the passage and answer: \"Rumour is the most primitive way of spreading stories— by passing them on from mouth to mouth. But civilized countries in normal times have better sources of news than rumour. They have radio, television and newspapers. In times of stress and confusion, however, rumour emerges and becomes rife. At such times different kinds of news are in competition : the press, television and radio versus the grape vine. Especially the rumours spread when war requires censorship on many important matters. The customary news sources no longer give out enough information. Since the people cannot learn through legitimate channels all that they are anxious to learn, they pick up news whenever they can and when this happens, rumour thrives. Rumours are often repeated even by those who do not believe the tales. There is a fascination about them. The reason is that the cleverly designed rumour gives expression to something deep in the hearts of the victims-the fears, suspicions, forbidden hopes, or daydreams which they hesitate to voice directly. Pessimistic rumours about defeat and disasters show that the people who repeat them are worried and anxious. Optimistic rumours about record production or peace soon coming paint to complacency or confidence and often to overconfidence.\"\n\nThe author is mainly concerned with–",
        [
          "the nature of rumour",
          "the fascination of rumours",
          "rumor as primitive man's newspaper",
          "the breeding places of rumours."
        ],
        0,
        "পুরো প্যাসেজটিতে লেখক মূলত গুজব কী এবং এর বৈশিষ্ট্য বা প্রকৃতি (the nature of rumour) কেমন তা আলোচনা করেছেন।"
      ],
      [
        "Reading Comprehension",
        "Read the passage and answer: \"Rumour is the most primitive way of spreading stories— by passing them on from mouth to mouth. But civilized countries in normal times have better sources of news than rumour. They have radio, television and newspapers. In times of stress and confusion, however, rumour emerges and becomes rife. At such times different kinds of news are in competition : the press, television and radio versus the grape vine. Especially the rumours spread when war requires censorship on many important matters. The customary news sources no longer give out enough information. Since the people cannot learn through legitimate channels all that they are anxious to learn, they pick up news whenever they can and when this happens, rumour thrives. Rumours are often repeated even by those who do not believe the tales. There is a fascination about them. The reason is that the cleverly designed rumour gives expression to something deep in the hearts of the victims-the fears, suspicions, forbidden hopes, or daydreams which they hesitate to voice directly. Pessimistic rumours about defeat and disasters show that the people who repeat them are worried and anxious. Optimistic rumours about record production or peace soon coming paint to complacency or confidence and often to overconfidence.\"\n\nThe author suggests that rumours usually–",
        [
          "alarm their hearers",
          "are hardy in their growth",
          "are disheartening",
          "can be suppressed by censorship"
        ],
        1,
        "প্যাসেজে বলা হয়েছে প্রতিকূল পরিবেশ বা সেন্সরশিপের মধ্যেও গুজব আরও দ্রুত ছড়িয়ে পড়ে বা টিকে থাকে (hardy in their growth)।"
      ],
      [
        "Reading Comprehension",
        "Read the passage and answer: \"Rumour is the most primitive way of spreading stories— by passing them on from mouth to mouth. But civilized countries in normal times have better sources of news than rumour. They have radio, television and newspapers. In times of stress and confusion, however, rumour emerges and becomes rife. At such times different kinds of news are in competition : the press, television and radio versus the grape vine. Especially the rumours spread when war requires censorship on many important matters. The customary news sources no longer give out enough information. Since the people cannot learn through legitimate channels all that they are anxious to learn, they pick up news whenever they can and when this happens, rumour thrives. Rumours are often repeated even by those who do not believe the tales. There is a fascination about them. The reason is that the cleverly designed rumour gives expression to something deep in the hearts of the victims-the fears, suspicions, forbidden hopes, or daydreams which they hesitate to voice directly. Pessimistic rumours about defeat and disasters show that the people who repeat them are worried and anxious. Optimistic rumours about record production or peace soon coming paint to complacency or confidence and often to overconfidence.\"\n\nThe author states that during war time the regular sources of news present only–",
        [
          "optimistic reports",
          "pessimistic reports",
          "limited information",
          "government propaganda"
        ],
        2,
        "যুদ্ধের সময় সেন্সরশিপ থাকার কারণে প্রচলিত সংবাদমাধ্যমগুলো কেবল সীমিত তথ্য (limited information) প্রকাশ করে।"
      ],
      [
        "Reading Comprehension",
        "Read the passage and answer: \"Rumour is the most primitive way of spreading stories— by passing them on from mouth to mouth. But civilized countries in normal times have better sources of news than rumour. They have radio, television and newspapers. In times of stress and confusion, however, rumour emerges and becomes rife. At such times different kinds of news are in competition : the press, television and radio versus the grape vine. Especially the rumours spread when war requires censorship on many important matters. The customary news sources no longer give out enough information. Since the people cannot learn through legitimate channels all that they are anxious to learn, they pick up news whenever they can and when this happens, rumour thrives. Rumours are often repeated even by those who do not believe the tales. There is a fascination about them. The reason is that the cleverly designed rumour gives expression to something deep in the hearts of the victims-the fears, suspicions, forbidden hopes, or daydreams which they hesitate to voice directly. Pessimistic rumours about defeat and disasters show that the people who repeat them are worried and anxious. Optimistic rumours about record production or peace soon coming paint to complacency or confidence and often to overconfidence.\"\n\nWhich of the following best describes the author's personal attitude toward rumour?",
        [
          "Excited enthusiasm",
          "Morbid curiosity",
          "Acute indignation",
          "Philosophical interest"
        ],
        3,
        "লেখক গুজবকে উত্তেজনা বা ক্ষোভের পরিবর্তে একটি দার্শনিক ও বিশ্লেষণাত্মক দৃষ্টিভঙ্গি (philosophical interest) থেকে ব্যাখ্যা করেছেন।"
      ]
    ]
  },
  {
    "exam": "18th BCS",
    "items": [
      [
        "Reading Comprehension",
        "Many companies now have employee assistance programs that enable employees, free of charge, to improve their physical fitness, reduce stress, and learn ways to stop smoking. These programs increase worker productivity, reduce absenteeism and lessen insurance costs for employee health care. Therefore, these program benefit the company as well as employee.\n\nWhich of the following, if true, most significantly strengthens the conclusion above?",
        [
          "Physical fitness programs are often the most popular services offered to employees.",
          "Studies have shown that training in stress management is not effective for many people",
          "Regular exercise reduces peoples risk of heart disease and provides them with increased energy",
          "Employee assistance programmes requires companies to hire people to supervise the various programmes offered."
        ],
        2,
        "নিয়মিত ব্যায়ামের মাধ্যমে হৃদরোগের ঝুঁকি কমে এবং কর্মীদের কর্মশক্তি বৃদ্ধি পায়—যা কর্মী ও কোম্পানি উভয়ের উপকারের যুক্তিকে আরও শক্তিশালী করে।"
      ],
      [
        "Sentence",
        "Choose the answer that is closest in meaning to: 'Despite the great difference in size, shape and function, all human cells have the same 46 chromosomes.'",
        [
          "All human cells are the same because the 46 chromosomes govern size, shape and function.",
          "Difference in size, shape and function are not very great because all human cells have the same 46 chromosomes.",
          "The size, shape and function of human cells are the same, but the 46 chromosomes are different.",
          "Although the 46 chromosomes are the same in all human cells, there are differences in the size, shape and function."
        ],
        3,
        "Despite-যুক্ত বাক্যে বৈপরীত্য বোঝাতে Although ব্যবহার করে একই অর্থ প্রকাশ করা হয়।"
      ],
      [
        "Synonym",
        "INFRINGE",
        [
          "Transgress",
          "Purloin",
          "Invade",
          "Intrude"
        ],
        0,
        "Infringe এবং Transgress উভয়ের অর্থ লঙ্ঘন করা।"
      ],
      [
        "Synonym",
        "BROCHURE",
        [
          "Opening",
          "Pamphlet",
          "Bureau",
          "Censor"
        ],
        1,
        "Brochure এবং Pamphlet অর্থ ছোট পুস্তিকা।"
      ],
      [
        "Antonym",
        "EQUIVOCAL",
        [
          "Universal",
          "Mistaken",
          "Quaint",
          "Clear"
        ],
        3,
        "Equivocal অর্থ দ্ব্যর্থবোধক বা অস্পষ্ট; এর বিপরীত Clear (স্পষ্ট)।"
      ],
      [
        "Antonym",
        "ILLUSIVE",
        [
          "Not deceptive",
          "Not certain",
          "Not obvious",
          "Not coherent"
        ],
        0,
        "Illusive অর্থ ভ্রান্তিমূলক/অলীক; এর বিপরীত Not deceptive।"
      ],
      [
        "Analogy",
        "CARPENTER : SAW",
        [
          "Stenographer : typewriter",
          "Painter : brush",
          "Lawyer : brief",
          "Seamstress : scissors"
        ],
        3,
        "Carpenter saw দিয়ে কাঠ কাটে; seamstress scissors দিয়ে কাপড় কাটে।"
      ],
      [
        "Analogy",
        "FIRE : ASHES",
        [
          "Wood : splinters",
          "Accident : delay",
          "Event : memories",
          "Water : waves"
        ],
        2,
        "Fire নিঃশেষ হলে ashes থাকে; event শেষ হলে memories থাকে।"
      ],
      [
        "Analogy",
        "STARE : GLANCE",
        [
          "gulp : sip",
          "confide : tell",
          "scorn : admire",
          "participate : observe"
        ],
        0,
        "Stare ও glance একই কাজের তীব্র ও মৃদু রূপ; gulp ও sip-ও তাই।"
      ],
      [
        "Vocabulary",
        "Although a few years ago the fundamental fact about the milky-way seemed fairly well ____, now even its mass and radius have come into ____.",
        [
          "determined — resolution",
          "established — question",
          "ignored — danger",
          "diminished — disrepute"
        ],
        1,
        "Although থাকায় বিপরীত ভাব: established — question।"
      ],
      [
        "Vocabulary",
        "Because she had a reputation for ____, we were surprised and pleased when she greeted us so ____.",
        [
          "insolence — irately",
          "arrogance — disdainfully",
          "insouciance — cordially",
          "querulousness — affably"
        ],
        3,
        "Querulousness (কলহপ্রিয়তা) ও affably (অমায়িকভাবে) বৈপরীত্য প্রকাশ করে।"
      ],
      [
        "Vocabulary",
        "A ____ statement is an ____ comparison; it does not compare things explicitly but suggests a likeness between them.",
        [
          "sarcastic — unfair",
          "metaphorical — implied",
          "sanguine — inherent",
          "blatant — overt"
        ],
        1,
        "Metaphor পরোক্ষ বা implied তুলনা করে।"
      ],
      [
        "Conditional",
        "If a ruby is heated it ____ temporarily lose its color.",
        [
          "would",
          "will",
          "does",
          "has"
        ],
        1,
        "If-এর পর Present Simple থাকলে মূল অংশে will + V1 বসে। তাপ দিলে রুবি রং হারাবে, তাই will।"
      ],
      [
        "Number",
        "All of the people at the AAME conference are—",
        [
          "Mathematic teachers",
          "Mathematics teachers",
          "Mathematics teacher",
          "Mathematic's teachers"
        ],
        1,
        "Plural subject-এর সাথে Mathematics teachers হবে।"
      ],
      [
        "Phrase",
        "Prices for bicycles can run ____ Tk. 2,00,000.",
        [
          "as high as",
          "so high as",
          "as high to",
          "as high for"
        ],
        0,
        "উচ্চসীমা নির্দেশ করতে as high as বসে।"
      ],
      [
        "Modal",
        "Travelers ____ their reservations well in advance if they want to fly during the Eid holidays.",
        [
          "had better to get",
          "had to get better",
          "had better get",
          "had better got"
        ],
        2,
        "Had better-এর পর মূল verb-এর base form বসে।"
      ],
      [
        "Modifier",
        "A seventeen year old is not ____ to vote in an election.",
        [
          "old enough",
          "as old enough",
          "enough old",
          "enough old as"
        ],
        0,
        "Enough শব্দটি adjective বা adverb-এর পরে বসে।"
      ],
      [
        "Infinitive",
        "Almost everyone fails ____ on the first try.",
        [
          "in passing his driver's test",
          "to his driver's test",
          "to pass his driver's test",
          "passing his driver's test"
        ],
        2,
        "Fail verb-এর পর infinitive (to + V1) বসে।"
      ],
      [
        "Reading Comprehension",
        "Read the passage and answer: \"Throughout history, the search for salt has played an important role in society. Where it was scarce, salt was traded ounce for ounce with gold. Rome's major highway was called the via salaria, that is the Salt Road. Along the road, Roman soldiers transported salt crystals from the salt flats at Ostia up the Tiber River. In return they received a salarium or salary, which was literally money paid to soldiers to buy salt. The old saying, 'worth their salt' which mean to be valuable derives from the custom of payment during the Empire.\"\n\nWhat does the passage mainly discuss?",
        [
          "Salt",
          "The Roman Empire",
          "The old saying, \"worth their salt\"",
          "Ancient Trade"
        ],
        0,
        "পুরো অনুচ্ছেদটিতে ইতিহাসে লবণের (Salt) গুরুত্ব ও ভূমিকা নিয়ে আলোচনা করা হয়েছে।"
      ],
      [
        "Reading Comprehension",
        "Read the passage and answer: \"Throughout history, the search for salt has played an important role in society. Where it was scarce, salt was traded ounce for ounce with gold. Rome's major highway was called the via salaria, that is the Salt Road. Along the road, Roman soldiers transported salt crystals from the salt flats at Ostia up the Tiber River. In return they received a salarium or salary, which was literally money paid to soldiers to buy salt. The old saying, 'worth their salt' which mean to be valuable derives from the custom of payment during the Empire.\"\n\nAccording to the passage salt flats were located in–",
        [
          "Rome",
          "Tiber",
          "Ostia",
          "Salaria"
        ],
        2,
        "প্যাসেজে স্পষ্টভাবে উল্লেখ আছে যে লবণের সমতল ভূমি (salt flats) অস্টিয়া (Ostia)-তে অবস্থিত ছিল।"
      ],
      [
        "Reading Comprehension",
        "Read the passage and answer: \"Throughout history, the search for salt has played an important role in society. Where it was scarce, salt was traded ounce for ounce with gold. Rome's major highway was called the via salaria, that is the Salt Road. Along the road, Roman soldiers transported salt crystals from the salt flats at Ostia up the Tiber River. In return they received a salarium or salary, which was literally money paid to soldiers to buy salt. The old saying, 'worth their salt' which mean to be valuable derives from the custom of payment during the Empire.\"\n\nSalarium is a Latin word that means–",
        [
          "Salt",
          "Salary",
          "Soldiers",
          "the Salt Road"
        ],
        1,
        "ল্যাটিন শব্দ 'Salarium' থেকেই বর্তমান ইংরেজি 'Salary' (বেতন) শব্দটি এসেছে।"
      ],
      [
        "Reading Comprehension",
        "Read the passage and answer: \"Throughout history, the search for salt has played an important role in society. Where it was scarce, salt was traded ounce for ounce with gold. Rome's major highway was called the via salaria, that is the Salt Road. Along the road, Roman soldiers transported salt crystals from the salt flats at Ostia up the Tiber River. In return they received a salarium or salary, which was literally money paid to soldiers to buy salt. The old saying, 'worth their salt' which mean to be valuable derives from the custom of payment during the Empire.\"\n\nIf a man is 'Worth his salt' he is–",
        [
          "a soldier",
          "a thirsty man",
          "available employee",
          "a highly paid worker"
        ],
        3,
        "'Worth one's salt' বাগধারাটির অর্থ মূল্যবান বা দক্ষ ও উচ্চ বেতনভুক্ত কর্মী (a highly paid worker)।"
      ]
    ]
  },
  {
    "exam": "17th BCS",
    "items": [
      [
        "Punctuation",
        "The sentence with correct punctuation—",
        [
          "Maria, my student, is on leave today.",
          "Maria my student, is on leave today.",
          "Maria, my student is on leave today.",
          "Maria my student is on leave today."
        ],
        0,
        "Appositive (my student)-এর উভয় পাশে কমা বসে।"
      ],
      [
        "Antonym",
        "The antonym of 'inimical'—",
        [
          "Hostile",
          "Friendly",
          "Indifferent",
          "Angry"
        ],
        1,
        "Inimical (শত্রুভাবাপন্ন) এর বিপরীত Friendly।"
      ],
      [
        "Synonym",
        "The synonym for 'efface'—",
        [
          "Improve",
          "Exhaust",
          "Rub out",
          "Cut out"
        ],
        2,
        "Efface এবং rub out উভয়ের অর্থ মুছে ফেলা।"
      ],
      [
        "Voice",
        "The best passive form of the sentence: 'We don't like idle people'—",
        [
          "We are not liked by idle people.",
          "Idle people are not like us.",
          "Idle people are not liked by us.",
          "Idle people are not of our liking."
        ],
        2,
        "Active: We don't like idle people। Passive-এ object কর্তা হয় আর don't বদলে are not + V3 হয়: Idle people are not liked by us।"
      ],
      [
        "Article",
        "The correct sentence of the following:",
        [
          "The Nile is longest the river in Africa.",
          "The Nile is longest river in the Africa.",
          "Nile is longest river in Africa.",
          "The Nile is the longest river in Africa."
        ],
        3,
        "নদীর নামের পূর্বে এবং superlative degree-এর পূর্বে the বসে।"
      ],
      [
        "Idiom",
        "When a person says 'he's all in', it means—",
        [
          "He is very tired",
          "He has finished packing",
          "He has arrived",
          "He has got everything"
        ],
        0,
        "All in অর্থ অত্যন্ত ক্লান্ত (very tired)।"
      ],
      [
        "Vocabulary",
        "Bill of fare is—",
        [
          "A chart of bus fare",
          "A valuable document",
          "A price list",
          "A list of dishes at a restaurant"
        ],
        3,
        "Bill of fare হলো রেস্তোরাঁর খাবারের তালিকা।"
      ],
      [
        "Vocabulary",
        "A bull market means that share prices are—",
        [
          "Falling",
          "Rising",
          "Moving",
          "Static"
        ],
        1,
        "Bull market বলতে শেয়ার বাজারের ঊর্ধ্বগতি বোঝায়।"
      ],
      [
        "Vocabulary",
        "'Blue chips' are—",
        [
          "Securities issued by the government",
          "Industrial shares considered to be a safe investment",
          "Industrial shares considered to be risky investment",
          "Flat plastic counters used as money tokens"
        ],
        1,
        "Blue chips হলো নির্ভরযোগ্য ও নিরাপদ শিল্প শেয়ার।"
      ],
      [
        "Vocabulary",
        "'Razzmatazz' means—",
        [
          "A musical instrument",
          "A well planned programme",
          "A noisy activity",
          "A musical drama"
        ],
        2,
        "Razzmatazz অর্থ হৈচৈপূর্ণ কাজ (a noisy activity)।"
      ],
      [
        "Vocabulary",
        "'Blockbuster' means—",
        [
          "A large solid of stone",
          "Something that makes movement difficult",
          "A device to cut off a person's head as a punishment",
          "A powerful explosive to demolish buildings"
        ],
        3,
        "Blockbuster অর্থ ভবন ধ্বংসকারী শক্তিশালী বিস্ফোরক।"
      ],
      [
        "Preposition",
        "The correct sentence of the following:",
        [
          "A new cabinet has been sworn in Dhaka",
          "A new cabinet has been sworn by Dhaka",
          "A new cabinet has been sworn at Dhaka",
          "A new cabinet has sworn in Dhaka"
        ],
        0,
        "Passive voice এবং বড় স্থানের পূর্বে in বসে।"
      ],
      [
        "Idiom",
        "'To read between the lines' means—",
        [
          "To read carefully",
          "To read quickly to save time",
          "To read only some lines",
          "To read carefully to find out any hidden meaning"
        ],
        3,
        "To read between the lines অর্থ অন্তর্নিহিত অর্থ খুঁজে বের করা।"
      ],
      [
        "Proverb",
        "The last word of the proverb 'Handsome is that handsome ____'—",
        [
          "word",
          "thinks",
          "says",
          "does"
        ],
        3,
        "প্রবাদটি হলো: Handsome is that handsome does."
      ],
      [
        "Conjunction",
        "Give her a telephone number to ring ____ she gets lost.",
        [
          "whether",
          "in case",
          "unless",
          "perhaps"
        ],
        1,
        "ভবিষ্যতের কোনো আশঙ্কায় আগাম ব্যবস্থা বোঝাতে in case বসে।"
      ],
      [
        "Synonym",
        "The synonym of 'Franchise'—",
        [
          "Privilege",
          "Utility",
          "French",
          "Frankness"
        ],
        0,
        "Franchise অর্থ বিশেষ সুবিধা (Privilege)।"
      ],
      [
        "Antonym",
        "The opposite word of 'sluggish'—",
        [
          "Animated",
          "Dull",
          "Heavy",
          "Slow"
        ],
        0,
        "Sluggish (মন্থর) এর বিপরীত Animated (প্রাণচঞ্চল)।"
      ],
      [
        "Spelling",
        "The correct spelling is—",
        [
          "Humouros",
          "Humourious",
          "Humorous",
          "Homorious"
        ],
        2,
        "সঠিক বানান Humorous।"
      ],
      [
        "Vocabulary",
        "'Equivocation' means—",
        [
          "A true statement",
          "Equal opportunity to get a job",
          "Free expression of opinion",
          "Two contrary things in the same statement"
        ],
        3,
        "Equivocation অর্থ একই বক্তব্যে দুটি বিপরীতধর্মী বা দ্ব্যর্থবোধক অর্থ প্রকাশ করা।"
      ],
      [
        "Literature",
        "Any one of the following pairs are literary collaborators—",
        [
          "Eliot and Pound",
          "Yeats and Eliot",
          "Pope and Dryden",
          "Shelley and Keats"
        ],
        0,
        "আধুনিক কবিতার দুই পুরোধা T. S. Eliot এবং Ezra Pound সাহিত্যিক সহযোগী ছিলেন। Ezra Pound এলিয়টের 'The Waste Land' কবিতাটি সম্পাদনা করেছিলেন।"
      ],
      [
        "Literature",
        "Browning was the composer of any of the following poems—",
        [
          "Two Voices",
          "The Scholar Gipsy",
          "Andrea Del Sarto",
          "Oenone"
        ],
        2,
        "'Andrea Del Sarto' ভিক্টোরিয়ান কবি Robert Browning রচিত একটি বিখ্যাত Dramatic Monologue। (Two Voices ও Oenone লিখেছেন Tennyson; The Scholar-Gipsy লিখেছেন Matthew Arnold)।"
      ]
    ]
  },
  {
    "exam": "16th BCS",
    "items": [
      [
        "Infinitive",
        "Which of the following sentences is correct?",
        [
          "I forbade him from going.",
          "I forbade him to go.",
          "I forbade him to going.",
          "I forbade him not to go."
        ],
        1,
        "Forbid + object-এর পর infinitive (to + V1) বসে এবং আলাদা not বসে না।"
      ],
      [
        "Proverb",
        "Which of the following sentences is a correct proverb?",
        [
          "Fools rush in where angels fear to tread.",
          "Fools rush in where an angel fears to tread.",
          "A fool rushes in where an angle fears in tread.",
          "Fools rush in where the angels fear to tread."
        ],
        0,
        "সঠিক প্রবাদ: Fools rush in where angels fear to tread."
      ],
      [
        "Sentence",
        "Which of the following sentences is correct?",
        [
          "Why you have done this?",
          "Why did you have done this?",
          "Why have you done this?",
          "Why you had done this?"
        ],
        2,
        "প্রশ্নবোধক বাক্যের গঠন: Wh-word + helping verb + subject + V3। তাই Why have you done this? সঠিক।"
      ],
      [
        "Pronoun",
        "Which of the following sentences is correct?",
        [
          "That shirt which he bought is blue at colour",
          "That shirt he bought is blue in colour",
          "The shirt that which he bought is blue in colour",
          "The shirt which he bought is blue in colour"
        ],
        3,
        "নির্দিষ্ট বস্তুর ক্ষেত্রে The + noun + which + subject + verb শুদ্ধ।"
      ],
      [
        "Voice",
        "The correct passive of 'Sheila was writing a letter' is—",
        [
          "A letter was writing by Sheila",
          "A letter was being writing by Sheila",
          "A letter was being written by Sheila",
          "A letter was written by Sheila"
        ],
        2,
        "Past Continuous (was writing)-এর passive হয় was/were being + V3। তাই A letter was being written by Sheila।"
      ],
      [
        "Subject-Verb Agreement",
        "Which of the following sentences is correct?",
        [
          "One of my friends are a lawyer",
          "One of my friends is a lawyer",
          "One of my friends were lawyer",
          "One of my friends are lawyer"
        ],
        1,
        "One of-এর পর plural noun কিন্তু singular verb বসে।"
      ],
      [
        "Vocabulary",
        "The word 'ecological' is related to—",
        [
          "atmosphere",
          "pollution",
          "environment",
          "demography"
        ],
        2,
        "Ecological অর্থ পরিবেশ সংক্রান্ত (related to environment)।"
      ],
      [
        "Synonym",
        "The synonym of 'genesis' is—",
        [
          "foreword",
          "introduction",
          "beginning",
          "preface"
        ],
        2,
        "Genesis অর্থ সূচনা বা আরম্ভ (beginning)।"
      ],
      [
        "Vocabulary",
        "The word 'homogeneous' means—",
        [
          "of the same kind",
          "of the same race",
          "of the same place",
          "of the same density"
        ],
        0,
        "Homogeneous অর্থ সমজাতীয় (of the same kind)।"
      ],
      [
        "Vocabulary",
        "The word 'imbibe' means—",
        [
          "to learn",
          "to tinge",
          "to drink",
          "to acquire"
        ],
        2,
        "Imbibe অর্থ পান করা বা শুষে নেওয়া (to drink)।"
      ],
      [
        "Vocabulary",
        "Something which is obnoxious means that it is—",
        [
          "very dangerous",
          "very pleasant",
          "very ugly",
          "very unpleasant"
        ],
        3,
        "Obnoxious অর্থ অত্যন্ত অপ্রীতিকর (very unpleasant)।"
      ],
      [
        "Vocabulary",
        "A pilgrim is a person who undertakes a journey to—",
        [
          "a holy place",
          "a mosque",
          "a bazar",
          "a new country"
        ],
        0,
        "Pilgrim অর্থ তীর্থযাত্রী যিনি পবিত্র স্থানে যাত্রা করেন।"
      ],
      [
        "Literature",
        "Shakespeare is known mostly for his—",
        [
          "poetry",
          "novels",
          "autobiography",
          "plays"
        ],
        3,
        "William Shakespeare মূলত তাঁর নাটকগুলোর (plays) জন্য বিখ্যাত।"
      ],
      [
        "Antonym",
        "The antonym of 'indifference' is—",
        [
          "ardour",
          "compassion",
          "anxiety",
          "concern"
        ],
        0,
        "Indifference (উদাসীনতা) এর বিপরীত ardour (উৎসাহ/আগ্রহ)।"
      ],
      [
        "Vocabulary",
        "Three score is—",
        [
          "thirty times",
          "three hundred times",
          "three times twenty",
          "more than three"
        ],
        2,
        "এক score = ২০; তাই three score = ৩ × ২০ = ৬০।"
      ],
      [
        "Vocabulary",
        "An ordinance is—",
        [
          "a book",
          "an arms factory",
          "a newspaper journal",
          "a law"
        ],
        3,
        "Ordinance অর্থ বিশেষ অধ্যাদেশ বা আইন (a law)।"
      ],
      [
        "Vocabulary",
        "Something that is 'fresh' is something—",
        [
          "recently printed or published",
          "in fairly good condition",
          "disrespectful",
          "pleasant"
        ],
        1,
        "Fresh বলতে বেশ ভালো বা সতেজ অবস্থাকে বোঝায়।"
      ],
      [
        "Literature",
        "A person who writes about his own life writes—",
        [
          "a chronicle",
          "an autobiography",
          "a diary",
          "a biography"
        ],
        1,
        "নিজের জীবনকাহিনী নিজে লিখলে তাকে Autobiography (আত্মজীবনী) বলে, আর অন্য কেউ লিখলে তাকে Biography (জীবনী) বলে।"
      ],
      [
        "Literature",
        "In which century was the Victorian period?",
        [
          "17th century",
          "18th century",
          "19th century",
          "20th century"
        ],
        2,
        "রানী ভিক্টোরিয়ার শাসনামল বা Victorian Period (1832–1901) ছিল উনবিংশ শতাব্দীতে (19th century)।"
      ]
    ]
  },
  {
    "exam": "15th BCS",
    "items": [
      [
        "Causative",
        "The speaker failed to make the audience ____ to him patiently.",
        [
          "to listen",
          "listening",
          "listened",
          "listen"
        ],
        3,
        "Causative verb 'make'-এর পর ব্যক্তি থাকলে verb-এর base form বসে।"
      ],
      [
        "Pronoun",
        "My uncle has three sons, ____ work in the same office.",
        [
          "all of them",
          "who all",
          "they all",
          "all of whom"
        ],
        3,
        "দুটি clause যুক্ত করতে relative pronoun 'all of whom' বসবে।"
      ],
      [
        "Vocabulary",
        "What is the meaning of the word 'intrepid'?",
        [
          "belligerent",
          "arrogant",
          "questioning",
          "fearless"
        ],
        3,
        "Intrepid অর্থ নির্ভীক (fearless)।"
      ],
      [
        "Idiom",
        "What is the meaning of the expression 'bottom line'?",
        [
          "the final step",
          "the end of a road",
          "the last line of a book",
          "the essential point"
        ],
        3,
        "Bottom line অর্থ মূল বা গুরুত্বপূর্ণ বিষয় (the essential point)।"
      ],
      [
        "Vocabulary",
        "The word 'plurality' means—",
        [
          "The 'S'",
          "Chaos and confusion",
          "Men and women",
          "The holding of more than one office at a time"
        ],
        3,
        "Plurality অর্থ একই সাথে একাধিক পদ বা অফিস ধারণ।"
      ],
      [
        "Vocabulary",
        "'Bootleg' means to—",
        [
          "distribute",
          "export",
          "import",
          "smuggle"
        ],
        3,
        "Bootleg অর্থ চোরাচালান করা (smuggle)।"
      ],
      [
        "Vocabulary",
        "'Pediatric' relates to the treatment of—",
        [
          "Adults",
          "Children",
          "Women",
          "Old people"
        ],
        1,
        "Pediatric অর্থ শিশু চিকিৎসা সংক্রান্ত।"
      ],
      [
        "Sentence",
        "Which of the following is a correct sentence?",
        [
          "He was too clever not to miss the point",
          "He was so clever to miss the point",
          "He was too clever to miss the point",
          "He was too clever to grasp the point"
        ],
        2,
        "Too...to গঠন নেতিবাচক অর্থ দেয়: সে এতই চালাক ছিল যে বিষয়টি এড়িয়ে যায়নি।"
      ],
      [
        "Preposition",
        "Are you doing anything special ____ the weekend?",
        [
          "in",
          "for",
          "on",
          "at"
        ],
        3,
        "British English-এ সাধারণত at the weekend ব্যবহৃত হয়।"
      ],
      [
        "Synonym",
        "What is the synonym of 'Incredible'?",
        [
          "Unbelievable",
          "Unthinkable",
          "Unlikely",
          "Unthinking"
        ],
        0,
        "Incredible অর্থ অবিশ্বাস্য (Unbelievable)।"
      ],
      [
        "Antonym",
        "What is the antonym of 'famous'?",
        [
          "Opaque",
          "Illiterate",
          "Obscure",
          "Immature"
        ],
        2,
        "Famous (বিখ্যাত) এর বিপরীত Obscure (অখ্যাত)।"
      ],
      [
        "Vocabulary",
        "'Plebiscite' is a term related to—",
        [
          "Medicine",
          "Technology",
          "Law",
          "Politics"
        ],
        3,
        "Plebiscite (গণভোট) রাজনীতির সাথে সম্পর্কিত।"
      ],
      [
        "Voice",
        "People always remember patriots. Which is the best passive form?",
        [
          "The patriots will always be remembered by people.",
          "The patriots are always being remembered.",
          "People are always remembered by the patriots.",
          "The patriots are always remembered."
        ],
        3,
        "Present Indefinite (remember)-এর passive: am/is/are + V3। People always remember patriots → The patriots are always remembered। People সাধারণ কর্তা, তাই by people বাদ যায়।"
      ],
      [
        "Vocabulary",
        "Many islands make up—",
        [
          "an isles",
          "an archipelago",
          "a peninsula",
          "a continent"
        ],
        1,
        "অনেকগুলো দ্বীপ মিলে archipelago (দ্বীপপুঞ্জ) গঠিত হয়।"
      ],
      [
        "Literature",
        "The 'Poet Laureate' is—",
        [
          "the best poet of the country",
          "a winner of the Nobel Prize in poetry",
          "the Court Poet of England",
          "a classical poet"
        ],
        2,
        "Poet Laureate অর্থ ইংল্যান্ডের রাজকবি (Court Poet of England)। প্রথম Poet Laureate ছিলেন John Dryden এবং রোমান্টিক কবিদের মধ্যে William Wordsworth ১৮৪৩ সালে এই মর্যাদা পান।"
      ],
      [
        "Literature",
        "Which of the following school of literary writings is connected with a medical theory?",
        [
          "Comedy of Manners",
          "Theater of the Absurd",
          "Heroic Tragedy",
          "Comedy of Humours"
        ],
        3,
        "Ben Jonson প্রবর্তিত 'Comedy of Humours' প্রাচীন চিকিৎসাশাস্ত্রের (Medical theory) চারটি দৈহিক রস (Blood, Phlegm, Choler, Melancholy)-এর ভারসাম্যহীনতার ধারণার সাথে সম্পর্কিত।"
      ],
      [
        "Literature",
        "Who wrote 'Beauty is truth, truth is beauty'?",
        [
          "Shakespeare",
          "Wordsworth",
          "Keats",
          "Eliot"
        ],
        2,
        "Poet of Beauty খ্যাত John Keats-এর 'Ode on a Grecian Urn' কবিতার শেষের দিকের অমর পঙ্‌ক্তি এটি।"
      ],
      [
        "Literature",
        "Which of the following ages in literary history is the latest?",
        [
          "The Augustan Age",
          "The Victorian Age",
          "The Georgian Age",
          "The Restoration Age"
        ],
        2,
        "অপশনগুলোর মধ্যে সবচেয়ে সাম্প্রতিক (Latest) যুগ হলো The Georgian Age (1910–1936)। অন্যগুলোর সময়কাল: Restoration (1660–1700), Augustan (1700–1745), Victorian (1832–1901)।"
      ]
    ]
  },
  {
    "exam": "14th BCS",
    "items": [
      [
        "Phrase",
        "You should show good manners in the company of young ladies. Which is the appropriate phrase for 'show good manners'?",
        [
          "behave gently",
          "practice manners",
          "behave yourself",
          "do not talk rudely"
        ],
        0,
        "Show good manners অর্থ ভদ্র আচরণ করা (behave gently)।"
      ],
      [
        "Idiom",
        "The invention of computer has turned over a new leaf in the history of modern technology. What does 'turned over a new leaf' mean?",
        [
          "created a new history",
          "began a new civilization",
          "opened a new chapter",
          "created a sensation"
        ],
        2,
        "Turn over a new leaf অর্থ নতুন অধ্যায়ের সূচনা করা।"
      ],
      [
        "Phrase",
        "Trying unitedly we were able to have our project approved against strong oppositions. Which says nearly the same as 'against'?",
        [
          "in the wake of",
          "in the guise of",
          "in the plea of",
          "in the teeth of"
        ],
        3,
        "In the teeth of অর্থ প্রবল বিরোধিতার বিরুদ্ধে (against)।"
      ],
      [
        "Idiom",
        "Not many people can commit such a heinous crime in cold blood. What does 'in cold blood' mean?",
        [
          "in cool brain and calculated thought",
          "so impatiently and thoughtlessly",
          "so patiently and thoughtfully",
          "stirred by sudden emotion"
        ],
        0,
        "In cold blood অর্থ ঠান্ডা মাথায় ও সুচিন্তিতভাবে।"
      ],
      [
        "Idiom",
        "'The condition of most slum dwellers is so miserable that it cannot be described in words.' Which is the best phrase for the second part?",
        [
          "beggars description",
          "cuts to the quick",
          "boils down to this",
          "keeps open house"
        ],
        0,
        "Beggars description অর্থ বর্ণনাতীত।"
      ],
      [
        "Vocabulary",
        "A speech full of too many words is—",
        [
          "A big speech",
          "Maiden speech",
          "an unimportant speech",
          "A verbose speech"
        ],
        3,
        "Verbose speech অর্থ বাগাড়ম্বরপূর্ণ বা শব্দবহুল বক্তৃতা।"
      ],
      [
        "Idiom",
        "To meet trouble 'half-way' means—",
        [
          "To be disappointed",
          "To be puzzled",
          "To bear up",
          "To get nervous"
        ],
        1,
        "To meet trouble half-way অর্থ বিপদের আগেই বিভ্রান্ত বা ঘাবড়ে যাওয়া।"
      ],
      [
        "Idiom",
        "What is the meaning of the idiom 'a round dozen'?",
        [
          "a little less than a dozen",
          "a little more than a dozen",
          "a full dozen",
          "round about a dozen"
        ],
        2,
        "A round dozen অর্থ পূর্ণ ডজন (a full dozen)।"
      ],
      [
        "Idiom",
        "What is the meaning of 'soft soap'?",
        [
          "Flattery for self motives",
          "To speak high of others",
          "To speak ill of others",
          "To recognize other's good deeds"
        ],
        0,
        "Soft soap অর্থ স্বার্থসিদ্ধির জন্য তোষামোদ।"
      ],
      [
        "Vocabulary",
        "People who assume that no evil can befall them are foolishly—",
        [
          "ardent",
          "complacent",
          "confident",
          "apprehensively"
        ],
        1,
        "Complacent অর্থ আত্মতুষ্ট বা নির্বিকার।"
      ],
      [
        "Vocabulary",
        "One who unduly forwards in rendering services for others is not generally liked in society. Which word describes this person?",
        [
          "benevolent",
          "official",
          "officious",
          "bureaucratic"
        ],
        2,
        "Officious অর্থ অযাচিতভাবে কর্তৃত্ব বা সেবা ফলাতে আসা ব্যক্তি।"
      ],
      [
        "Antonym",
        "What kind of man is quite the opposite type of 'supercilious'?",
        [
          "Affable",
          "Disdainful",
          "Haughty",
          "Wicked"
        ],
        0,
        "Supercilious (উদ্ধত/তাচ্ছিল্যপূর্ণ) এর বিপরীত Affable (অমায়িক)।"
      ],
      [
        "Verb",
        "How many eggs have your hens ____ this month?",
        [
          "lain",
          "laid",
          "lay",
          "lied"
        ],
        1,
        "ডিম পাড়া অর্থে lay-এর past participle হলো laid।"
      ],
      [
        "Preposition",
        "The walls of our house have been painted ____ green.",
        [
          "no preposition",
          "by",
          "in",
          "with"
        ],
        0,
        "Paint-এর পর রঙের নাম বসলে কোনো preposition লাগে না।"
      ],
      [
        "Sentence",
        "Can you tell me where ____?",
        [
          "does Mr. Ali live",
          "Mr. Ali does live",
          "Mr. Ali lives",
          "lives Mr. Ali"
        ],
        2,
        "Embedded question-এ wh-word-এর পর affirmative গঠন (subject + verb) বসে।"
      ],
      [
        "Idiom",
        "'Dog days' means—",
        [
          "a period of being carefree",
          "a period of misfortune",
          "a period of having youthful feelings",
          "hot weather"
        ],
        3,
        "Dog days অর্থ বছরের সবচেয়ে উষ্ণ সময় (hot weather)।"
      ],
      [
        "Preposition",
        "Nowadays many villages are lit ____ electricity.",
        [
          "by",
          "with",
          "on",
          "from"
        ],
        0,
        "Lit by electricity অর্থ বিদ্যুৎ দ্বারা আলোকিত।"
      ],
      [
        "Phrasal verb",
        "The second anniversary celebration of our college will be held on December 15. Which phrase replaces 'will be held'?",
        [
          "will bring about",
          "comes off",
          "takes off",
          "will come round"
        ],
        1,
        "Come off অর্থ অনুষ্ঠিত বা সংঘটিত হওয়া।"
      ],
      [
        "Literature",
        "'Paradise Lost' attempted to—",
        [
          "Justify the ways of man to God",
          "Justify the ways of God to man",
          "Show that the Satan and God have equal power",
          "Explain why good and evil are necessary"
        ],
        1,
        "John Milton তাঁর 'Paradise Lost' মহাকাব্যে মানুষের প্রতি ঈশ্বরের ন্যায়বিচার প্রতিষ্ঠা বা 'To justify the ways of God to men' করার প্রয়াস চালিয়েছেন।"
      ],
      [
        "Literature",
        "What is the full name of the great American short story writer O' Henry?",
        [
          "Walt Whitman",
          "William Sydney Porter",
          "Mark Twain",
          "Samuel L. Clemens"
        ],
        1,
        "আমেরিকান ছোটগল্পকার O' Henry-এর প্রকৃত নাম William Sydney Porter। (অন্যদিকে Mark Twain-এর প্রকৃত নাম Samuel Langhorne Clemens)।"
      ]
    ]
  },
  {
    "exam": "13th BCS",
    "items": [
      [
        "Vocabulary",
        "Select the answer of the word 'stagflation'—",
        [
          "Controlled prices",
          "Economic slow down",
          "A disintegrating",
          "Cultural dullness"
        ],
        1,
        "Stagflation হলো অর্থনৈতিক স্থবিরতা ও মুদ্রাস্ফীতি (economic slow down)।"
      ],
      [
        "Vocabulary",
        "What is the meaning of the word 'scuttle'?",
        [
          "to tease",
          "abandon",
          "pile up",
          "gossip"
        ],
        1,
        "Scuttle অর্থ পরিত্যাগ করা বা ডুবিয়ে দেওয়া (abandon)।"
      ],
      [
        "Vocabulary",
        "What is the meaning of the word 'stanch'?",
        [
          "to reinforce",
          "be weak",
          "smooth out",
          "put an end to"
        ],
        3,
        "Stanch অর্থ প্রবাহ বন্ধ করা বা শেষ করা (put an end to)।"
      ],
      [
        "Vocabulary",
        "What is the meaning of the word 'belated'?",
        [
          "complaining",
          "off hand",
          "weak",
          "tardy"
        ],
        3,
        "Belated এবং tardy উভয়ের অর্থ বিলম্বিত বা ধীরগতি।"
      ],
      [
        "Vocabulary",
        "What is the meaning of the word 'sequences'?",
        [
          "to follow",
          "round up",
          "withdraw",
          "question closely"
        ],
        0,
        "Sequence অর্থ অনুক্রম বা অনুসরণ করা (to follow)।"
      ],
      [
        "Vocabulary",
        "What is the meaning of the word 'euphemism'?",
        [
          "vague idea",
          "inoffensive expression",
          "verbal play",
          "wise saying"
        ],
        1,
        "Euphemism অর্থ শ্রুতিমধুর বা অনাক্রমণাত্মক প্রকাশভঙ্গি।"
      ],
      [
        "Vocabulary",
        "Anything 'pernicious' tends to injure or destroy. Something which has no such harmful effect is—",
        [
          "innocuous",
          "immaculate",
          "salutary",
          "innocent"
        ],
        0,
        "Innocuous অর্থ নির্বিষ বা অক্ষতিকর।"
      ],
      [
        "Grammar",
        "Do not worry, English grammar is not ____ to understand.",
        [
          "so difficult",
          "very difficult",
          "too difficult",
          "difficult enough"
        ],
        2,
        "Not too + adjective + to + verb গঠন এখানে প্রযোজ্য।"
      ],
      [
        "Tense",
        "We (not have) a holiday since the beginning of the year.",
        [
          "did not have",
          "have not had",
          "are not having",
          "had not had"
        ],
        1,
        "Since + point of time থাকলে present perfect tense (have not had) হয়।"
      ],
      [
        "Conditional",
        "If I were you, I (handle) the situation more carefully.",
        [
          "would handle",
          "will handle",
          "handled",
          "would have handled"
        ],
        0,
        "If I were you (আমি তোমার জায়গায় হলে) কাল্পনিক শর্ত। এতে মূল অংশে would + V1 বসে, তাই would handle।"
      ],
      [
        "Tense",
        "It's time (you realize) your mistakes.",
        [
          "you realized",
          "that you realized",
          "you would realize",
          "you have realized"
        ],
        0,
        "It is time / high time-এর পর subject থাকলে past indefinite tense হয়।"
      ],
      [
        "Preposition",
        "We have recently entered ____ an agreement with the Inland Co-operative Society.",
        [
          "no preposition",
          "upon",
          "in",
          "into"
        ],
        3,
        "Enter into an agreement অর্থ চুক্তিতে আবদ্ধ হওয়া।"
      ],
      [
        "Modal",
        "The boy from the village said, 'I ____ starve than beg.'",
        [
          "better",
          "rather",
          "would rather",
          "would better"
        ],
        2,
        "Would rather... than অর্থ বরং তবুও।"
      ],
      [
        "Phrasal verb",
        "It is too difficult to 'tolerate' bad temper for long. Which phrase replaces 'tolerate'?",
        [
          "cope with",
          "put up with",
          "stand up for",
          "pull on with"
        ],
        1,
        "Put up with অর্থ সহ্য করা (tolerate)।"
      ],
      [
        "Idiom",
        "I have never seen such a slow coach like you. What does 'a slow coach' mean?",
        [
          "an irresponsible person",
          "an unthoughtful person",
          "a careless person",
          "a very lazy person"
        ],
        3,
        "A slow coach অর্থ অত্যন্ত অলস বা ধীরগতির ব্যক্তি।"
      ],
      [
        "Literature",
        "'The Rainbow' is—",
        [
          "a poem by Wordsworth",
          "a short story by Somerset Maugham",
          "a novel by D. H. Lawrence",
          "a verse by Coleridge"
        ],
        2,
        "'The Rainbow' আধুনিক ব্রিটিশ লেখক D. H. Lawrence রচিত একটি বিখ্যাত উপন্যাস (Novel)।"
      ],
      [
        "Literature",
        "'Tom Jones' by Henry Fielding was first published in—",
        [
          "the 1st half of 19th century",
          "the 2nd half of 18th century",
          "the 1st half of 18th century",
          "the 2nd half of 19th century"
        ],
        2,
        "ইংরেজি উপন্যাসের অন্যতম জনক Henry Fielding-এর 'Tom Jones' উপন্যাসটি ১৭৪৯ সালে অর্থাৎ অষ্টাদশ শতাব্দীর প্রথমার্ধে (1st half of 18th century) প্রকাশিত হয়।"
      ],
      [
        "Literature",
        "The literary work 'Kubla Khan' is—",
        [
          "a history by Vincent Smith",
          "a verse by Coleridge",
          "a drama by Oscar Wilde",
          "a short story by Somerset Maugham"
        ],
        1,
        "'Kubla Khan' রোমান্টিক কবি S. T. Coleridge রচিত একটি অসম্পূর্ণ কিন্তু বিশ্ববিখ্যাত স্বপ্নাচ্ছন্ন কবিতা (Verse)।"
      ],
      [
        "Literature",
        "T. S. Eliot was born in—",
        [
          "England",
          "Ireland",
          "Wales",
          "USA"
        ],
        3,
        "T. S. Eliot আমেরিকার (USA) মিসৌরি অঙ্গরাজ্যে জন্মগ্রহণ করেন এবং পরবর্তীতে ব্রিটিশ নাগরিকত্ব গ্রহণ করেন।"
      ]
    ]
  },
  {
    "exam": "12th BCS",
    "items": [
      [
        "Word form",
        "What is the verb of the word 'Shortly'?",
        [
          "Short",
          "Shorter",
          "Shorten",
          "Shortness"
        ],
        2,
        "Short/Shortly-এর verb form হলো Shorten।"
      ],
      [
        "Pronoun",
        "Choose the correct sentence.",
        [
          "Let him and you be witnesses",
          "Let you and him be witnesses",
          "Let you and he be witnesses",
          "Let you and he be withnesses"
        ],
        1,
        "Let-এর পর objective pronoun বসে এবং সাধারণ ক্ষেত্রে ২৩১ ক্রম অনুসৃত হয়।"
      ],
      [
        "Sentence",
        "Choose the correct sentence.",
        [
          "The matter was informed to the police",
          "The matter has been informed to the police",
          "The police was informed of the matter",
          "The police were informed of the matter"
        ],
        3,
        "Police plural noun হওয়ায় plural verb 'were' এবং inform of বসে।"
      ],
      [
        "Pronoun",
        "Who, What, Which are—",
        [
          "Demonstrative pronoun",
          "Relative pronoun",
          "Reflexive pronoun",
          "Indefinite pronoun"
        ],
        1,
        "Who, what, which যখন আগের noun সম্পর্কে তথ্য দিয়ে বাক্য জোড়ে, তখন এরা Relative pronoun। যেমন: The boy who came is my friend।"
      ],
      [
        "Spelling",
        "Choose the correct one—",
        [
          "Mispell",
          "Misspell",
          "Mispel",
          "Misspel"
        ],
        1,
        "সঠিক বানান Misspell (mis + spell)।"
      ],
      [
        "Preposition",
        "Fill in the blank: 'What is the time ____ your watch?'",
        [
          "by",
          "with",
          "in",
          "at"
        ],
        0,
        "ঘড়িতে সময় দেখা বোঝাতে by watch বসে।"
      ],
      [
        "Vocabulary",
        "Fill in the blank: 'Give my ____ to him.'",
        [
          "Warm compliment",
          "Compliments",
          "Best compliment",
          "Heartiest compliments"
        ],
        1,
        "শুভেচ্ছা জানানোর ক্ষেত্রে plural 'compliments' ব্যবহৃত হয়।"
      ],
      [
        "Synonym",
        "What is the synonym of 'delude'?",
        [
          "Demand",
          "Permit",
          "Aggravate",
          "Deceive"
        ],
        3,
        "Delude এবং deceive উভয়ের অর্থ প্রতারণা বা বিভ্রান্ত করা।"
      ],
      [
        "Word form",
        "What is the noun of the word 'Waste'?",
        [
          "Waste",
          "Wasting",
          "Wastage",
          "Wasteful"
        ],
        2,
        "Waste-এর noun form হলো Wastage।"
      ],
      [
        "Antonym",
        "What is the antonym of 'Queer'?",
        [
          "Integrated",
          "Orderly",
          "Abnormal",
          "Old"
        ],
        1,
        "Queer (অদ্ভুত/অস্বাভাবিক) এর বিপরীত Orderly (সুশৃঙ্খল)।"
      ],
      [
        "Word form",
        "What is the adjective of the word 'Heart'?",
        [
          "Heart",
          "Hearten",
          "Heartening",
          "Heartful"
        ],
        2,
        "Heart-এর adjective হলো Heartening।"
      ],
      [
        "Literature",
        "'Caesar and Cleopatra' is—",
        [
          "a tragedy by Shakespeare",
          "a play by G. B. Shaw",
          "a poem by Lord Byron",
          "a novel by S. T. Coleridge"
        ],
        1,
        "'Caesar and Cleopatra' আইরিশ নাট্যকার G. B. Shaw রচিত একটি বিখ্যাত নাটক। (সতর্কতা: 'Julius Caesar' এবং 'Antony and Cleopatra' লিখেছেন Shakespeare)।"
      ],
      [
        "Literature",
        "Who is the greatest modern English dramatist?",
        [
          "Virginia Woolf",
          "George Bernard Shaw",
          "P. B. Shelley",
          "S. T. Coleridge"
        ],
        1,
        "George Bernard Shaw (G. B. Shaw)-কে আধুনিক ইংরেজি নাটকের জনক ও সর্বশ্রেষ্ঠ আধুনিক নাট্যকার বলা হয়। তিনি ১৯২৫ সালে নোবেল পুরস্কার পান।"
      ],
      [
        "Literature",
        "Who is the modern philosopher who was awarded Nobel Prize for literature?",
        [
          "James Baker",
          "Dr. Kissinger",
          "Bertrand Russell",
          "Lenin"
        ],
        2,
        "ব্রিটিশ দার্শনিক ও গণিতবিদ Bertrand Russell ১৯৫০ সালে সাহিত্যে নোবেল পুরস্কার লাভ করেন। বিখ্যাত গ্রন্থ: Marriage and Morals, A History of Western Philosophy।"
      ],
      [
        "Literature",
        "Who is the author of 'A Farewell to Arms'?",
        [
          "T. S. Eliot",
          "John Milton",
          "Plato",
          "Ernest Hemingway"
        ],
        3,
        "প্রথম বিশ্বযুদ্ধের পটভূমিতে রচিত 'A Farewell to Arms' এবং 'The Sun Also Rises'-এর লেখক আমেরিকান নোবেলজয়ী ঔপন্যাসিক Ernest Hemingway।"
      ]
    ]
  },
  {
    "exam": "11th BCS",
    "items": [
      [
        "Synonym",
        "What is the synonym of 'Incite'?",
        [
          "Instigate",
          "Permit",
          "Urge",
          "Deceive"
        ],
        0,
        "Incite এবং Instigate উভয়ের অর্থ প্ররোচিত বা উত্তেজিত করা।"
      ],
      [
        "Antonym",
        "What is the antonym of 'Honorary'?",
        [
          "Literary",
          "Honourable",
          "Salaried",
          "Official"
        ],
        2,
        "Honorary (অবৈতনিক) এর বিপরীত Salaried (বেতনভুক্ত)।"
      ],
      [
        "Word form",
        "What is the verb of the word 'Ability'?",
        [
          "Ableness",
          "Enable",
          "Ably",
          "Able"
        ],
        1,
        "Ability-এর verb form হলো Enable।"
      ],
      [
        "Preposition",
        "Fill in the blank: 'He has assured me ____ safety.'",
        [
          "with",
          "of",
          "for",
          "at"
        ],
        1,
        "Assure of অর্থ নিশ্চিত করা।"
      ],
      [
        "Sentence",
        "'May Allah help you'—what kind of sentence is this?",
        [
          "Optative",
          "Imperative",
          "Assertive",
          "Exclamatory"
        ],
        0,
        "ইচ্ছা বা প্রার্থনাসূচক বাক্যকে Optative sentence বলে।"
      ],
      [
        "Parts of speech",
        "A rolling stone gathers no moss. What is 'rolling'?",
        [
          "Gerund",
          "Participle",
          "Adjective",
          "Verbal Noun"
        ],
        2,
        "Noun-এর পূর্বে বসে noun-কে modify করায় এখানে rolling হলো Adjective (participle adjective)।"
      ],
      [
        "Preposition",
        "He has been ill ____ Friday last.",
        [
          "since",
          "in",
          "from",
          "on"
        ],
        0,
        "নির্দিষ্ট সময় (point of time) বোঝাতে since বসে।"
      ],
      [
        "Word form",
        "Which is the Noun of the word 'Beautiful'?",
        [
          "Beautiful",
          "Beauty",
          "Beautifully",
          "Beauteous"
        ],
        1,
        "Beautiful-এর noun হলো Beauty।"
      ],
      [
        "Idiom",
        "'Hold water' means—",
        [
          "Keep water",
          "Store water",
          "Bear examination",
          "Drink water"
        ],
        2,
        "Hold water অর্থ পরীক্ষায় বা যুক্তিতে টিকে থাকা (bear examination)।"
      ],
      [
        "Idiom",
        "'Out and out' means—",
        [
          "Not at all",
          "Thoroughly",
          "Man of outside",
          "To be last"
        ],
        1,
        "Out and out অর্থ সম্পূর্ণরূপে (Thoroughly)।"
      ],
      [
        "Subject-Verb Agreement",
        "Choose the correct sentence.",
        [
          "Rich is not always happy",
          "The rich is not happy always",
          "The rich is not always happy",
          "The rich are not always happy"
        ],
        3,
        "The + adjective দ্বারা শ্রেণি বোঝালে তা plural হয় এবং plural verb (are) বসে।"
      ],
      [
        "Verb",
        "Choose the correct sentence.",
        [
          "He had been hunged for murder",
          "He was been hunged for murder",
          "He was hanged for murder",
          "He was hunged of murder"
        ],
        2,
        "ফাঁসিতে ঝোলানো অর্থে hang-এর past/past participle হলো hanged।"
      ],
      [
        "Vocabulary",
        "Syntax means—",
        [
          "Supplementary tax",
          "Sentence building",
          "Manner of speech",
          "Synchronizing act"
        ],
        1,
        "Syntax অর্থ বাক্য গঠন রীতি (Sentence building)।"
      ],
      [
        "Literature",
        "'Justice delayed is justice denied' was stated by—",
        [
          "Disraeli",
          "Emerson",
          "Gladstone",
          "Shakespeare"
        ],
        2,
        "ব্রিটিশ প্রধানমন্ত্রী William Ewart Gladstone এই বিশ্ববিখ্যাত আইনি প্রবচনটির প্রবক্তা।"
      ],
      [
        "Literature",
        "Who is the author of 'For Whom the Bell Tolls'?",
        [
          "Charles Dickens",
          "Homer",
          "Lord Tennyson",
          "Ernest Hemingway"
        ],
        3,
        "স্প্যানিশ গৃহযুদ্ধের পটভূমিতে রচিত কালজয়ী উপন্যাস 'For Whom the Bell Tolls'-এর লেখক Ernest Hemingway।"
      ]
    ]
  },
  {
    "exam": "10th BCS",
    "items": [
      [
        "Conditional",
        "Choose the correct alternative: 'He ____ to see us if he had been able to do.'",
        [
          "would come",
          "would have come",
          "may have come",
          "may come"
        ],
        1,
        "If-অংশে had been able (Past Perfect) থাকলে মূল অংশে would have + V3 বসে। তাই would have come। এটি অতীতে না ঘটা কাজের শর্ত।"
      ],
      [
        "Vocabulary",
        "Choose the appropriate alternative: 'He had a ____ of fever.'",
        [
          "strong attack",
          "severe attack",
          "serious attack",
          "bad attack"
        ],
        1,
        "জ্বরের তীব্রতা প্রকাশে severe attack ব্যবহৃত হয়।"
      ],
      [
        "Narration",
        "Choose the correct sentence.",
        [
          "I asked Javed had he passed",
          "I asked Javed if he had passed",
          "I asked Javed if you passed",
          "I asked Javed that he passed"
        ],
        1,
        "Interrogative indirect narration-এ linker হিসেবে if বসে এবং past indefinite পরিবর্তিত হয়ে past perfect হয়।"
      ],
      [
        "Subject-Verb Agreement",
        "Choose the correct sentence.",
        [
          "A few of the three boys got a prize",
          "Each of the three boys got a prize",
          "Every of the three boys got a prize",
          "All of the three boys got a prize"
        ],
        1,
        "Each of-এর পর plural noun কিন্তু singular verb বসে।"
      ],
      [
        "Pronoun",
        "Choose the correct sentence.",
        [
          "The man that said that was a fool",
          "The man who said that was a fool",
          "The man, that said that was a fool",
          "The man which said that was a fool"
        ],
        1,
        "ব্যক্তির ক্ষেত্রে relative pronoun হিসেবে who বসে।"
      ],
      [
        "Conjunction",
        "Choose the correct answer. How long did you wait?",
        [
          "Till lunch time",
          "Till he came",
          "Until 6 O'clock",
          "Since this morning"
        ],
        1,
        "Till conjunction হিসেবে যুক্ত হয়ে সম্পূর্ণ clause (Till he came) গঠন করে।"
      ],
      [
        "Preposition",
        "What will be the correct preposition: 'I am not bad ____ tennis.'",
        [
          "in",
          "at",
          "about",
          "with"
        ],
        1,
        "কোনো বিষয়ে দক্ষ বা অদক্ষ বোঝাতে good at / bad at বসে।"
      ],
      [
        "Antonym",
        "What is the antonym of 'Gentle'?",
        [
          "Harsh",
          "Clever",
          "Modest",
          "Rude"
        ],
        3,
        "Gentle (ভদ্র/নম্র) এর বিপরীত Rude (অভদ্র/রূঢ়)।"
      ],
      [
        "Synonym",
        "What is the synonym of 'Jovial'?",
        [
          "Jolly",
          "Gay",
          "Jealous",
          "Happy"
        ],
        0,
        "Jovial এবং Jolly উভয়ের অর্থ আমুদে বা হাসিখুশি।"
      ],
      [
        "Synonym",
        "What is the synonym of 'Competent'?",
        [
          "Circumspect",
          "Discrete",
          "Capable",
          "Prudent"
        ],
        2,
        "Competent এবং Capable উভয়ের অর্থ দক্ষ বা যোগ্য।"
      ],
      [
        "Noun",
        "What kind of Noun is 'Cattle'?",
        [
          "Proper",
          "Common",
          "Collective",
          "Material"
        ],
        2,
        "Cattle (গবাদিপশু) একটি Collective noun।"
      ],
      [
        "Noun",
        "What kind of noun is 'Girl'?",
        [
          "Proper",
          "Common",
          "Collective",
          "Material"
        ],
        1,
        "Girl হলো জাতিবাচক বিশেষ্য বা Common noun।"
      ],
      [
        "Idiom",
        "What is the meaning of 'white elephant'?",
        [
          "An elephant of white colour",
          "A black marketer",
          "A very costly or troublesome possession",
          "A hoarder"
        ],
        2,
        "White elephant অর্থ অত্যন্ত ব্যয়বহুল অথচ অকেজো বা ঝামেলাপূর্ণ সম্পদ।"
      ],
      [
        "Literature",
        "Who is the author of 'India Wins Freedom'?",
        [
          "Mahatma Gandhi",
          "J. L. Nehru",
          "Moulana Akram Khan",
          "Abul Kalam Azad"
        ],
        3,
        "ভারতের প্রথম শিক্ষামন্ত্রী মৌলানা আবুল কালাম আজাদ (Abul Kalam Azad) রচিত বিখ্যাত ঐতিহাসিক গ্রন্থ 'India Wins Freedom'।"
      ]
    ]
  }
];
