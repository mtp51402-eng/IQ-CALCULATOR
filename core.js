let activeMode = 'child';

const vsmsGroups = [
    {
        group: "0 - 1 YEAR",
        monthsSpan: 12,
        items: [
            { id: 1, eng: '"Crows", Laughs', mal: 'ചെറിയ ശബ്ദങ്ങൾ ഉണ്ടാക്കുക, ചിരിക്കുക.' },
            { id: 2, eng: 'Balance head', mal: 'കഴുത്തുറക്കുക' },
            { id: 3, eng: 'Grasps objects within reach', mal: 'സാധനങ്ങൾ കയ്യിൽ പിടിക്കാൻ നോക്കുക' },
            { id: 4, eng: 'Reaches for familiar persons', mal: 'പരിചയമുള്ളവരുടെ അടുത്തേക്ക് പോവുക' },
            { id: 5, eng: 'Rolls over (unassisted)', mal: 'മറിഞ്ഞ് നീങ്ങുക' },
            { id: 6, eng: 'Reaches for nearby objects', mal: 'അടുത്തുള്ള വസ്തുക്കളിലേക്ക് എത്താൻ ശ്രമിക്കുക' },
            { id: 7, eng: 'Occupies self-upright', mal: 'സ്വയം പൊങ്ങാൻ ശ്രമിക്കുക' },
            { id: 8, eng: 'Sits unsupported', mal: 'തനിയെ ഇരിക്കുക' },
            { id: 9, eng: 'Pulls self-upright', mal: 'പിടിച്ചു നിൽക്കാൻ ശ്രമിക്കുക' },
            { id: 10, eng: '"Talks", imitates sounds', mal: 'സംസാരങ്ങളും ശബ്ദങ്ങളും അനുകരിക്കുക' },
            { id: 11, eng: 'Drinks from cup or glass assisted', mal: 'സഹായത്തോട് കൂടി കപ്പിൽ നിന്നും ഗ്ലാസിൽ നിന്നുമൊക്കെ കുടിക്കുക' },
            { id: 12, eng: 'Moves about on floor (creeping, crawling)', mal: 'തറയിൽ ഇഴഞ്ഞ് നീങ്ങുക' },
            { id: 13, eng: 'Grasps with thumb and finger', mal: 'തള്ളവിരലും വിരലുകളും ഉപയോഗിച്ച് വസ്തുക്കൾ പിടിക്കുമോ' },
            { id: 14, eng: 'Demands personal attention', mal: 'വ്യക്തിപരമായ ശ്രദ്ധ ആവശ്യപ്പെടുന്നു' },
            { id: 15, eng: 'Stands alone', mal: 'തനിയെ നിൽക്കുക' },
            { id: 16, eng: 'Does not drool', mal: 'വായിൽ നിന്ന് ഉമിനീർ ഒലിക്കാറില്ല' },
            { id: 17, eng: 'Follows simple instructions', mal: 'എളുപ്പത്തിലുള്ള നിർദ്ദേശങ്ങൾ പാലിക്കുക (ഉദാ: വിളിച്ചാൽ വരിക, ചിത്രങ്ങൾ കാണിക്കുക)' }
        ]
    },
    {
        group: "1 - 2 YEARS",
        monthsSpan: 12,
        items: [
            { id: 18, eng: 'Walks about room unattended', mal: 'തനിയെ നടക്കാൻ ശ്രമിക്കുന്നു' },
            { id: 19, eng: 'Marks with pencil or crayon or chalk', mal: 'പെൻസിൽ, ചോക്ക്, ക്രയോൺ മുതലായവ കൊണ്ട് കുത്തി വരക്കുന്നു' },
            { id: 20, eng: 'Masticates (chews) solid or semi-solid food', mal: 'ഭക്ഷണം ചവച്ചു കഴിക്കുക' },
            { id: 21, eng: 'Pulls off clothes', mal: 'ട്രൗസർ പോലെയുള്ള വസ്ത്രങ്ങൾ വലിച്ചു ഊരുക' },
            { id: 22, eng: 'Transfers objects', mal: 'വസ്തുക്കൾ മാറ്റി കളിക്കുന്നു (ഒരു കൈയിൽ നിന്ന് മറ്റേ കൈയിലേക്ക് മാറ്റുന്നത്)' },
            { id: 23, eng: 'Overcomes simple obstacles', mal: 'മുമ്പിലുള്ള തടസ്സങ്ങളെ ഒഴിവാക്കുക (സാധനങ്ങൾ കണ്ടാൽ സൈഡിലൂടെ പോവുന്നത്)' },
            { id: 24, eng: 'Fetches or carries familiar objects', mal: 'ഇഷ്ടപ്പെട്ട സാധനങ്ങൾ പിടിച്ചു നടക്കുക' },
            { id: 25, eng: 'Drinks from cup or glass', mal: 'ഗ്ലാസിൽ നിന്നും കപ്പിൽ നിന്നും ഒറ്റക്ക് കുടിക്കുക' },
            { id: 26, eng: 'Walks without support', mal: 'സഹായമില്ലാതെ നടക്കുന്നു' },
            { id: 27, eng: 'Plays with other children', mal: 'മറ്റു കുട്ടികളോടൊപ്പം കളിക്കുക' },
            { id: 28, eng: 'Eats with own hands (biscuits, bread, etc.)', mal: 'സ്വയം കൈ കൊണ്ട് ബിസ്ക്കറ്റ്, ബ്രഡ് മുതലായവ കഴിക്കുക' },
            { id: 29, eng: 'Goes about house or yard', mal: 'മുറ്റത്തു കുറെ സമയം തനിച്ച് കളിക്കുമോ' },
            { id: 30, eng: 'Discriminates edible substances from non-edibles', mal: 'ഭക്ഷ്യയോഗ്യമല്ലാത്തവയിൽ നിന്ന് ഭക്ഷ്യയോഗ്യമായ പദാർത്ഥങ്ങളെ വേർതിരിക്കുന്നു' },
            { id: 31, eng: 'Uses names of familiar objects', mal: 'പരിചിതമായ വസ്തുക്കളുടെ പേരുകൾ ഉപയോഗിക്കുന്നു' },
            { id: 32, eng: 'Walks upstairs unassisted', mal: 'തനിയെ കോണി കയറുക' },
            { id: 33, eng: 'Unwraps sweets, chocolates', mal: 'ചോക്ലേറ്റ്, സ്വീറ്റ്സ് മുതലായവയുടെ കവർ അഴിക്കുക' },
            { id: 34, eng: 'Talks in short sentences', mal: 'ചെറിയ വാചകങ്ങളിൽ സംസാരിക്കുക' }
        ]
    },
    {
        group: "2 - 3 YEARS",
        monthsSpan: 12,
        items: [
            { id: 35, eng: 'Signals to go to toilet', mal: 'ടോയ്‌ലറ്റിൽ പോകാനുള്ള സിഗ്നലുകൾ തരുന്നു' },
            { id: 36, eng: 'Initiates own play activities', mal: 'സ്വന്തമായി കളിക്കുമോ' },
            { id: 37, eng: 'Removes shirt or frock if unbuttoned', mal: 'ബട്ടൺ അഴിച്ചു കൊടുത്താൽ ഷർട്ട് / ഫ്രോക്ക് ഊരാൻ കഴിയുക' },
            { id: 38, eng: 'Eats with spoon/hands (food)', mal: 'കൈ കൊണ്ടോ സ്പൂൺ കൊണ്ടോ ഭക്ഷണം കഴിക്കുക' },
            { id: 39, eng: 'Gets drink (water) unassisted', mal: 'തനിയെ വെള്ളമെടുക്കുക' },
            { id: 40, eng: 'Dries own hands', mal: 'കൈ കഴുകിയാൽ സ്വന്തമായി തോർത്തുമോ' },
            { id: 41, eng: 'Avoids simple hazards', mal: 'ചെറിയ അപകടങ്ങളെ തരണം ചെയ്യുക' },
            { id: 42, eng: 'Puts on shirt or frock unassisted (need not button)', mal: 'തനിയെ വസ്ത്രം ധരിക്കുക' },
            { id: 43, eng: 'Can do paper folding', mal: 'പേപ്പർ മടക്കാൻ കഴിയുക' },
            { id: 44, eng: 'Relates experience', mal: 'അനുഭവങ്ങൾ പറയുക' }
        ]
    },
    {
        group: "3 - 4 YEARS",
        monthsSpan: 12,
        items: [
            { id: 45, eng: 'Walks downstairs, one step at a time', mal: 'ഓരോ കാൽ വെച്ച് സ്റ്റെപ്സ് ഇറങ്ങാൻ അറിയുമോ' },
            { id: 46, eng: 'Plays co-operatively at Kindergarten level', mal: 'ചെറിയ കുട്ടികളുമായി സഹകരിച്ചു കളിക്കുമോ' },
            { id: 47, eng: 'Buttons shirt or frock', mal: 'വസ്ത്രങ്ങളുടെ ബട്ടൺസ് ഇടുക' },
            { id: 48, eng: 'Helps at little household tasks', mal: 'ചെറിയ രീതിയിലുള്ള വീട്ടുജോലികളിൽ സഹായിക്കുക' },
            { id: 49, eng: '"Performs" for others', mal: 'മറ്റുള്ളവർക്ക് വേണ്ടി പെർഫോം ചെയ്ത് കാണിക്കുക' },
            { id: 50, eng: 'Washes hands unaided', mal: 'സഹായമില്ലാതെ കൈ കഴുകുന്നു' }
        ]
    },
    {
        group: "4 - 5 YEARS",
        monthsSpan: 12,
        items: [
            { id: 51, eng: 'Cares for self at toilet', mal: 'ടോയ്‌ലറ്റിൽ സ്വയം പരിപാലിക്കുന്നു' },
            { id: 52, eng: 'Washes face unassisted', mal: 'തനിയെ മുഖം വൃത്തിയാക്കുക' },
            { id: 53, eng: 'Goes about neighborhood unattended', mal: 'തനിയെ അടുത്തുള്ള വീടുകളിലേക്ക് പോവുക' },
            { id: 54, eng: 'Dresses self except for tying', mal: 'കെട്ടിടേണ്ടവ ഒഴിവാക്കിയിട്ടുള്ള വസ്ത്രങ്ങൾ ധരിക്കുക' },
            { id: 55, eng: 'Uses pencil or crayon or chalk for drawing', mal: 'പെൻസിൽ, ക്രയോൺ, ചോക്ക് ഇവയൊക്കെ ഉപയോഗിച്ചു വരക്കുക' },
            { id: 56, eng: 'Plays competitive exercise games', mal: 'മത്സര കളികൾ കളിക്കുക' }
        ]
    },
    {
        group: "5 - 6 YEARS",
        monthsSpan: 12,
        items: [
            { id: 57, eng: 'Uses hoops, flies kites, or uses knife', mal: 'വളയങ്ങൾ ഉപയോഗിക്കുന്നു, പട്ടം പറത്തുന്നു, അല്ലെങ്കിൽ കത്തി ഉപയോഗിക്കുന്നു' },
            { id: 58, eng: 'Prints (writes) simple words', mal: 'ലളിതമായ വാക്കുകൾ എഴുതുന്നു' },
            { id: 59, eng: 'Plays simple games which require taking turns', mal: 'ഊഴത്തിന് വേണ്ടി കാത്തിരിക്കുക' },
            { id: 60, eng: 'Is trusted with money', mal: 'പണം വിശ്വസിച്ച് ഏല്പിക്കാൻ കഴിയുക' },
            { id: 61, eng: 'Goes to school unattended', mal: 'ഒറ്റക്ക് സ്കൂളിൽ പോവുക' }
        ]
    },
    {
        group: "6 - 7 YEARS",
        monthsSpan: 12,
        items: [
            { id: 62, eng: 'Mixes rice "properly" unassisted', mal: 'തനിയെ ഭക്ഷണം മിക്സ് ചെയ്ത് കഴിക്കുമോ' },
            { id: 63, eng: 'Uses pencil or chalk for writing', mal: 'എഴുതാൻ പെൻസിൽ, ചോക്ക് ഇവയൊക്കെ ഉപയോഗിക്കുക' },
            { id: 64, eng: 'Bathes self-assisted', mal: 'തനിയെ കുളിക്കുക' },
            { id: 65, eng: 'Goes to bed unassisted', mal: 'തനിയെ ഉറങ്ങാൻ പോവുക' }
        ]
    },
    {
        group: "7 - 8 YEARS",
        monthsSpan: 12,
        items: [
            { id: 66, eng: 'Can differentiate between AM & PM', mal: 'AM & PM തിരിച്ചറിയാൻ കഴിയുക' },
            { id: 67, eng: 'Helps himself during meals', mal: 'ഭക്ഷണ സമയത്ത് ആവശ്യമനുസരിച്ച് എടുത്ത് കഴിക്കുക' },
            { id: 68, eng: 'Understands and keeps family secrets', mal: 'കുടുംബത്തിലെ രഹസ്യങ്ങൾ സൂക്ഷിക്കാനും മനസ്സിലാക്കാനും കഴിയുക' },
            { id: 69, eng: 'Participates in pre-adolescent activities', mal: 'ഈ ഒരു പ്രായത്തിലുള്ള കളികൾ ഒക്കെ കളിക്കാറുണ്ടോ' },
            { id: 70, eng: 'Combs or brushes hair', mal: 'മുടി ചീകാനും ബ്രഷ് ചെയ്യാനും കഴിയുക' }
        ]
    },
    {
        group: "8 - 9 YEARS",
        monthsSpan: 12,
        items: [
            { id: 71, eng: 'Uses tools or utensils', mal: 'പാത്രങ്ങളും മറ്റു ടൂൾസും എടുത്ത് ഉപയോഗിക്കുക' },
            { id: 72, eng: 'Does routine household tasks', mal: 'വീട്ടിലുള്ള പതിവ് ജോലികൾ ചെയ്യുക' },
            { id: 73, eng: 'Reads on own initiative', mal: 'വായിക്കുന്നതിൽ സന്തോഷം കണ്ടെത്തുക (കഥാപുസ്തകങ്ങൾ, കോമിക് ബുക്സ് മുതലായവ)' },
            { id: 74, eng: 'Bathes self-unaided', mal: 'സ്വയം കുളിക്കുന്നു' }
        ]
    },
    {
        group: "9 - 10 YEARS",
        monthsSpan: 12,
        items: [
            { id: 75, eng: 'Cares for self at meals', mal: 'സമയം ആവുമ്പോൾ സ്വയം വന്ന് ഭക്ഷണം എടുത്ത് കഴിക്കുക' },
            { id: 76, eng: 'Makes minor purchase', mal: 'ചെറിയ സാധനങ്ങൾ വാങ്ങാൻ (Purchasing) നടത്തുന്നു' },
            { id: 77, eng: 'Goes about hometown freely', mal: 'തനിയെ സ്വന്തം നാട്ടിൽ യാത്ര ചെയ്യുക' }
        ]
    },
    {
        group: "10 - 11 YEARS",
        monthsSpan: 12,
        items: [
            { id: 78, eng: 'Distinguishes between friends and playmates', mal: 'അടുത്ത കൂട്ടുകാരെയും അല്ലാത്തവരെയും തിരിച്ചറിയുക' },
            { id: 79, eng: 'Makes independent choice of shops', mal: 'ആവശ്യമനുസരിച്ച് സ്വന്തമായി ഷോപ്പിൽ പോയി സാധനങ്ങൾ വാങ്ങാൻ അറിയുക' },
            { id: 80, eng: 'Does small remunerative work; makes articles', mal: 'ഉപകാരമുള്ള ചെറിയ പ്രവർത്തികൾ ചെയ്യുക (ഉദാ: റിപ്പയറിംഗ്, ചായ ഉണ്ടാക്കൽ)' },
            { id: 81, eng: 'Follows local current events', mal: 'നിലവിലെ സംഭവങ്ങൾ അറിയുക (വാർത്തകൾ, ഇവന്റ്സ്)' }
        ]
    },
    {
        group: "11 - 12 YEARS",
        monthsSpan: 12,
        items: [
            { id: 82, eng: 'Does simple creative work', mal: 'ലളിതമായിട്ടുള്ള ക്രിയേറ്റീവ് വർക്കുകൾ ചെയ്യുക' },
            { id: 83, eng: 'Is left to care for self or others', mal: 'തനിയെ ഒരു സ്ഥലത്തു നിർത്തിയാൽ സ്വന്തം കാര്യങ്ങളും മറ്റുള്ളവരെ സഹായിക്കാനും അറിയുക' },
            { id: 84, eng: 'Enjoys reading books, newspapers, and magazines', mal: 'മാഗസിൻ, പത്രം, പുസ്തകങ്ങൾ മുതലായവ വായിച്ചു ആസ്വദിക്കുക' }
        ]
    },
    {
        group: "12 - 15 YEARS",
        monthsSpan: 36,
        items: [
            { id: 85, eng: 'Plays difficult games', mal: 'ബുദ്ധിമുട്ടുള്ള ഗെയിമുകൾ കളിക്കുക' },
            { id: 86, eng: 'Exercises complete care of dress', mal: 'വസ്ത്രധാരണയിൽ മുഴുവനായി ശ്രദ്ധിക്കുന്നു' },
            { id: 87, eng: 'Buys own clothing accessories', mal: 'സ്വന്തമായി വസ്ത്രങ്ങൾ വാങ്ങുന്നു' },
            { id: 88, eng: 'Engages in adolescent group activities', mal: 'കൗമാര ഗ്രൂപ്പിന്റെ പ്രവർത്തനങ്ങളിൽ ഏർപ്പെടുന്നു' },
            { id: 89, eng: 'Performs responsible routine chores', mal: 'ഉത്തരവാദിത്തമുള്ള പതിവ് ജോലികൾ ചെയ്യുന്നു' }
        ]
    }
];

const adultBank = [
    {
        id: "q_a1",
        tag: "Number Series • സംഖ്യാ ശ്രേണി",
        q: "2, 6, 12, 20, 30, ? — ശ്രേണിയിലെ അടുത്ത സംഖ്യ ഏതാണ്?",
        opts: ["36", "40", "42", "48"],
        ans: 2
    },
    {
        id: "q_a2",
        tag: "Logical Deduction • യുക്തിചിന്ത",
        q: "എല്ലാ പെൻസിലുകളും പേനകളാണ്. ചില പേനകൾ ബുക്കുകളാണ്. എങ്കിൽ തീർച്ചയായും ശരിയായ പ്രസ്താവന ഏത്?",
        opts: ["എല്ലാ ബുക്കുകളും പെൻസിലുകളാണ്", "ചില പെൻസിലുകൾ ബുക്കുകളായിരിക്കാം", "ഒരു പെൻസിലും ബുക്കല്ല", "എല്ലാ പേനകളും പെൻസിലുകളാണ്"],
        ans: 1
    },
    {
        id: "q_a3",
        tag: "Verbal Analogy • പദബന്ധം",
        q: "പുസ്തകം : വായന :: കത്തി : ?",
        opts: ["മുറിക്കൽ", "കുത്തൽ", "മൂർച്ച", "ലോഹം"],
        ans: 0
    },
    {
        id: "q_a4",
        tag: "Quantitative Logic • ഗണിത യുക്തി",
        q: "ഒരു ജോലി 6 പേർ ചേർന്ന് 10 ദിവസം കൊണ്ട് പൂർത്തിയാക്കും. അതേ ജോലി 12 പേർ ചേർന്ന് എത്ര ദിവസം കൊണ്ട് പൂർത്തിയാക്കും?",
        opts: ["20 ദിവസം", "15 ദിവസം", "5 ദിവസം", "8 ദിവസം"],
        ans: 2
    },
    {
        id: "q_a5",
        tag: "Classification • ഭിന്നമായത് കണ്ടെത്തുക",
        q: "താഴെ പറയുന്നവയിൽ വ്യത്യസ്തമായത് ഏത്?",
        opts: ["ചതുരം", "ത്രികോണം", "വൃത്തം", "ഗോളം (Sphere)"],
        ans: 3
    },
    {
        id: "q_a6",
        tag: "Coding & Pattern • കോഡിംഗ്",
        q: "CAT എന്നത് 3-1-20 ആയി കോഡ് ചെയ്താൽ DOG എന്നത് എങ്ങനെയായിരിക്കും?",
        opts: ["4-15-7", "4-14-7", "3-15-7", "5-15-8"],
        ans: 0
    },
    {
        id: "q_a7",
        tag: "Spatial Sense • ദിശാബോധം",
        q: "ഒരാൾ വടക്കോട്ട് 10 കി.മീ നടന്നു, ശേഷം കിഴക്കോട്ട് 10 കി.മീ നടന്നു, പിന്നെ തെക്കോട്ട് 10 കി.മീ നടന്നു. അയാൾ ഇപ്പോൾ ഏത് ദിശയിലേക്കാണ് തിരിഞ്ഞിരിക്കുന്നത്?",
        opts: ["വടക്ക്", "തെക്ക്", "കിഴക്ക്", "പടിഞ്ഞാറ്"],
        ans: 1
    },
    {
        id: "q_a8",
        tag: "Sequence Pattern • ശ്രേണി",
        q: "1, 4, 9, 16, 25, ? — അടുത്ത സംഖ്യ ഏതാണ്?",
        opts: ["30", "32", "35", "36"],
        ans: 3
    },
    {
        id: "q_a9",
        tag: "Conditional Logic • നിബന്ധന യുക്തി",
        q: "മഴ പെയ്താൽ റോഡ് നനയും. റോഡ് നനഞ്ഞിട്ടില്ലെങ്കിൽ എന്ത് നിഗമനത്തിലെത്താം?",
        opts: ["മഴ പെയ്തിട്ടില്ല", "വേനൽക്കാലമാണ്", "റോഡ് വീതിയുള്ളതാണ്", "കൃത്യമായി പറയാൻ കഴിയില്ല"],
        ans: 0
    },
    {
        id: "q_a10",
        tag: "Percentage Logic • ശതമാന യുക്തി",
        q: "ഒരു സാധനത്തിന്റെ വില 20% കൂട്ടി, തുടർന്ന് 20% കുറച്ചാൽ യഥാർത്ഥ വിലയിൽ എന്ത് മാറ്റമുണ്ടാകും?",
        opts: ["മാറ്റമില്ല", "4% കുറയും", "4% കൂടും", "2% കുറയും"],
        ans: 1
    },
    {
        id: "q_a11",
        tag: "Abstract Series • അക്ഷര ശ്രേണി",
        q: "AZ, BY, CX, DW, ? — അടുത്ത ജോഡി ഏതാണ്?",
        opts: ["EV", "EU", "FV", "EW"],
        ans: 0
    },
    {
        id: "q_a12",
        tag: "Ratio & Proportion • അംശബന്ധം",
        q: "രണ്ട് സംഖ്യകളുടെ തുക 48, അവയുടെ അനുപാതം 3 : 5 ആണെങ്കിൽ വലിയ സംഖ്യ ഏത്?",
        opts: ["18", "24", "30", "32"],
        ans: 2
    },
    {
        id: "q_a13",
        tag: "Deductive Reasoning • നിഗമന യുക്തി",
        q: "എല്ലാ ഡോക്ടർമാരും ബിരുദധാരികളാണ്. രാഹുൽ ഒരു ഡോക്ടറല്ല. എങ്കിൽ രാഹുലിനെക്കുറിച്ച് എന്ത് ഉറപ്പിച്ച് പറയാം?",
        opts: [
            "രാഹുൽ ബിരുദധാരിയല്ല",
            "രാഹുൽ ബിരുദധാരിയായിരിക്കാം അല്ലെങ്കിൽ അല്ലായിരിക്കാം",
            "രാഹുൽ തീർച്ചയായും ബിരുദധാരിയാണ്",
            "രാഹുൽ ഒരു എഞ്ചിനീയറാണ്"
        ],
        ans: 1
    },
    {
        id: "q_a14",
        tag: "Number Matrix • സംഖ്യാ ബന്ധം",
        q: "3 → 10, 5 → 26, 7 → 50 ആണെങ്കിൽ 4 → ? (ഓരോ സംഖ്യയുടെയും വർഗ്ഗത്തോട് 1 കൂട്ടുന്നു)",
        opts: ["15", "16", "17", "20"],
        ans: 2
    },
    {
        id: "q_a15",
        tag: "Calendar & Time • സമയ യുക്തി",
        q: "ഇന്ന് തിങ്കളാഴ്ച ആണെങ്കിൽ, 100 ദിവസങ്ങൾക്ക് ശേഷമുള്ള ദിവസം ഏതായിരിക്കും?",
        opts: ["ബുധനാഴ്ച", "വ്യാഴാഴ്ച", "വെള്ളിയാഴ്ച", "ശനിയാഴ്ച"],
        ans: 0
    },
    {
        id: "q_a16",
        tag: "Critical Inference • വിമർശനാത്മക യുക്തി",
        q: "ഒരു നഗരത്തിൽ മെട്രോ റെയിൽ വന്നതോടെ റോഡിലെ തിരക്ക് കുറഞ്ഞു. ഇതിൽ നിന്ന് ഏറ്റവും യുക്തിസഹമായ നിഗമനം ഏത്?",
        opts: [
            "നഗരത്തിലെ കാറുകളുടെ എണ്ണം പൂജ്യമായി",
            "ചില യാത്രക്കാർ സ്വകാര്യ വാഹനങ്ങൾക്ക് പകരം മെട്രോ തിരഞ്ഞെടുത്തു",
            "ബസുകൾ എല്ലാം നിർത്തിവെച്ചു",
            "റോഡുകൾ വീതികൂട്ടി"
        ],
        ans: 1
    }
];

function buildChildUI() {
    const wrap = document.getElementById('childQuestionsContainer');
    wrap.innerHTML = '';

    vsmsGroups.forEach((grp, gIdx) => {
        const banner = document.createElement('div');
        banner.className = 'group-banner';
        banner.innerHTML = `
            <span class="group-title">${grp.group}</span>
            <button type="button" class="tick-all-btn" onclick="markGroupPassed(${gIdx})">എല്ലാം ✓ അടയാളപ്പെടുത്തുക</button>
        `;
        wrap.appendChild(banner);

        grp.items.forEach(item => {
            const row = document.createElement('div');
            row.className = 'item-row';
            row.innerHTML = `
                <div class="item-badge">${item.id}</div>
                <div class="item-copy">
                    <span class="item-eng">${item.eng}</span>
                    <span class="item-mal">${item.mal}</span>
                </div>
                <div class="choice-pair">
                    <input type="radio" name="vsms_${item.id}" id="p_${item.id}" value="1" class="hidden-radio radio-pass" onchange="updateCompletionBar()">
                    <label for="p_${item.id}" class="pill-btn pill-pass" title="ശരി (Yes)">✓</label>

                    <input type="radio" name="vsms_${item.id}" id="f_${item.id}" value="0" class="hidden-radio radio-fail" onchange="updateCompletionBar()">
                    <label for="f_${item.id}" class="pill-btn pill-fail" title="തെറ്റ് (No)">✗</label>
                </div>
            `;
            wrap.appendChild(row);
        });
    });
}

function buildAdultUI() {
    const wrap = document.getElementById('adultQuestionsContainer');
    wrap.innerHTML = '';

    const banner = document.createElement('div');
    banner.className = 'group-banner';
    banner.innerHTML = `<span class="group-title">ADULT COGNITIVE & REASONING BATTERY (16+ YEARS • 16 ITEMS)</span>`;
    wrap.appendChild(banner);

    adultBank.forEach((item, idx) => {
        const card = document.createElement('div');
        card.className = 'adult-card';
        const optsHtml = item.opts.map((optText, oIdx) => `
            <label class="adult-opt">
                <input type="radio" name="${item.id}" value="${oIdx}" onchange="updateCompletionBar()">
                <span>${optText}</span>
            </label>
        `).join('');

        card.innerHTML = `
            <span class="adult-tag">${idx + 1}. ${item.tag}</span>
            <div class="adult-q">${item.q}</div>
            <div class="adult-opts">${optsHtml}</div>
        `;
        wrap.appendChild(card);
    });
}

function markGroupPassed(gIdx) {
    vsmsGroups[gIdx].items.forEach(item => {
        document.getElementById(`p_${item.id}`).checked = true;
    });
    updateCompletionBar();
}

function switchAssessmentMode(mode) {
    activeMode = mode;
    document.getElementById('tabChild').classList.toggle('active', mode === 'child');
    document.getElementById('tabAdult').classList.toggle('active', mode === 'adult');
    document.getElementById('childQuestionsContainer').style.display = mode === 'child' ? 'block' : 'none';
    document.getElementById('adultQuestionsContainer').style.display = mode === 'adult' ? 'block' : 'none';
    updateCompletionBar();
}

function updateCompletionBar() {
    let answered = 0;
    let total = 0;

    if (activeMode === 'child') {
        total = 89;
        vsmsGroups.forEach(g => {
            g.items.forEach(item => {
                if (document.querySelector(`input[name="vsms_${item.id}"]:checked`)) answered++;
            });
        });
    } else {
        total = adultBank.length;
        adultBank.forEach(item => {
            if (document.querySelector(`input[name="${item.id}"]:checked`)) answered++;
        });
    }

    const pct = Math.round((answered / total) * 100);
    document.getElementById('progressText').innerText = `പൂർത്തിയായ ചോദ്യങ്ങൾ: ${answered} / ${total}`;
    document.getElementById('progressFill').style.width = pct + '%';
}

function computeAgeMonths(dobStr) {
    const dob = new Date(dobStr);
    const now = new Date();
    let m = (now.getFullYear() - dob.getFullYear()) * 12 + (now.getMonth() - dob.getMonth());
    if (now.getDate() < dob.getDate()) m--;
    return m;
}

function handleDobChange() {
    const dobStr = document.getElementById('personDob').value;
    if (!dobStr) return;
    const m = computeAgeMonths(dobStr);
    if (m >= 192) switchAssessmentMode('adult');
    else if (m > 0) switchAssessmentMode('child');
}

function classifyScore(score) {
    if (score >= 130) return "Very Superior (അത്യുന്നത നിലവാരം)";
    if (score >= 120) return "Superior (ഉയർന്ന നിലവാരം)";
    if (score >= 110) return "High Average (ശരാശരിക്ക് മുകളിൽ)";
    if (score >= 90) return "Average (ശരാശരി നിലവാരം)";
    if (score >= 80) return "Low Average (ശരാശരിയിൽ താഴെ)";
    if (score >= 70) return "Borderline (ബോർഡർലൈൻ)";
    return "Needs Special Attention (പ്രത്യേക ശ്രദ്ധ ആവശ്യമാണ്)";
}

function inverseNormalCdf(p) {
    const a = [-3.969683028665376e+01, 2.209460984245205e+02, -2.759285104469687e+02,
                1.383577518672690e+02, -3.066479806614716e+01, 2.506628277459239e+00];
    const b = [-5.447609879822406e+01, 1.615858368580409e+02, -1.556989798598866e+02,
                6.680131188771972e+01, -1.328068155288572e+01];
    const c = [-7.784894002430293e-03, -3.223964580411365e-01, -2.400758277161838e+00,
               -2.549732539343734e+00, 4.374664141464968e+00, 2.938163982698783e+00];
    const d = [7.784695709041462e-03, 3.224671290700398e-01, 2.445134137142996e+00,
                3.754408661907416e+00];
    const plow = 0.02425;
    const phigh = 1 - plow;

    if (p < plow) {
        const q = Math.sqrt(-2 * Math.log(p));
        return (((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5]) /
               ((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1);
    }
    if (p > phigh) {
        const q = Math.sqrt(-2 * Math.log(1 - p));
        return -(((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5]) /
                ((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1);
    }
    const q = p - 0.5;
    const r = q * q;
    return (((((a[0]*r+a[1])*r+a[2])*r+a[3])*r+a[4])*r+a[5])*q /
           (((((b[0]*r+b[1])*r+b[2])*r+b[3])*r+b[4])*r+1);
}

function calculateDeviationIq(correctCount, totalItems) {
    const p = (correctCount + 0.375) / (totalItems + 0.75);
    const z = inverseNormalCdf(p);
    const iq = Math.round(100 + 15 * z);
    return Math.max(55, Math.min(145, iq));
}

function moveScalePin(score) {
    const minVal = 55, maxVal = 145;
    const bounded = Math.max(minVal, Math.min(maxVal, score));
    const percent = ((bounded - minVal) / (maxVal - minVal)) * 100;
    const pin = document.getElementById('scorePin');
    pin.style.left = percent + '%';
    pin.innerText = score;
}

async function runAssessment() {
    const name = document.getElementById('personName').value.trim();
    const dobStr = document.getElementById('personDob').value;

    if (!name || !dobStr) {
        alert("ദയവായി പേരും ജനനത്തീയതിയും കൃത്യമായി നൽകുക!");
        return;
    }

    const totalMonths = computeAgeMonths(dobStr);
    if (totalMonths <= 0) {
        alert("കൃത്യമായ ജനനത്തീയതി നൽകുക!");
        return;
    }

    const yrs = Math.floor(totalMonths / 12);
    const mos = totalMonths % 12;
    const ageLabel = `${yrs} വർഷം, ${mos} മാസം`;

    let score = 0;
    let labelText = "";
    let methodName = "";

    if (activeMode === 'child') {
        const denom = totalMonths > 180 ? 180 : totalMonths;
        let mentalMonths = 0;

        vsmsGroups.forEach(grp => {
            const perItem = grp.monthsSpan / grp.items.length;
            let passed = 0;
            grp.items.forEach(item => {
                const checkedPass = document.getElementById(`p_${item.id}`);
                if (checkedPass && checkedPass.checked) passed++;
            });
            mentalMonths += passed * perItem;
        });

        score = Math.round((mentalMonths / denom) * 100);
        labelText = "Social Quotient (SQ / Ratio Score)";
        methodName = "Vineland Social Maturity Scale (Age-Ratio Method)";
    } else {
        let rightAnswers = 0;
        adultBank.forEach(item => {
            const pick = document.querySelector(`input[name="${item.id}"]:checked`);
            if (pick && parseInt(pick.value, 10) === item.ans) rightAnswers++;
        });

        score = calculateDeviationIq(rightAnswers, adultBank.length);
        labelText = `Adult IQ Level (${rightAnswers}/${adultBank.length} ശരി • Deviation Score)`;
        methodName = "Adult Cognitive Assessment (Normal Quantile Deviation IQ, Mean 100, SD 15)";
    }

    const tier = classifyScore(score);

    document.getElementById('outName').innerText = name;
    document.getElementById('outAge').innerText = `യഥാർത്ഥ പ്രായം: ${ageLabel}`;
    document.getElementById('outScoreLabel').innerText = labelText;
    document.getElementById('outScore').innerText = score;
    document.getElementById('outCategory').innerText = tier;
    document.getElementById('outMethod').innerText = `Method: ${methodName}`;
    moveScalePin(score);

    const panel = document.getElementById('resultPanel');
    panel.style.display = 'block';
    panel.scrollIntoView({ behavior: 'smooth' });

    await persistSubmission({
        name,
        dob: dobStr,
        ageLabel,
        score,
        tier,
        methodName,
        submittedAt: new Date().toLocaleString('en-IN')
    });
}


buildChildUI();
buildAdultUI();
updateCompletionBar();
