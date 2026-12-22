/* =========================================================
   ASSALAM MEZZAGO - المسابقة السنوية 2026
   بنك الأسئلة الكامل: جميع الأقسام
   Banca domande completa: tutte le sezioni.

   كل سؤال: { id, sectionId, number, ar, it, options: [{ ar, it }], correctIndex }
   correctIndex: فهرس الإجابة الصحيحة (0 = أ, 1 = ب, 2 = ج)
   ========================================================= */

const SECTIONS = [
  {
    id: 1,
    heading: "القسم الأول: العقيدة والتوحيد",
    ar: "العقيدة والتوحيد",
    it: "Fede e Unicità di Allah (Tawhid)",
    count: 33
  },
  {
    id: 2,
    heading: "القسم الثاني: السيرة النبوية",
    ar: "السيرة النبوية",
    it: "Biografia del Profeta (Sira)",
    count: 41
  },
  {
    id: 3,
    heading: "القسم الثالث: الأنبياء والرسل",
    ar: "الأنبياء والرسل",
    it: "I Profeti e i Messaggeri",
    count: 42
  },
  {
    id: 4,
    heading: "القسم الرابع: الصحابة والسلف الصالح",
    ar: "الصحابة والسلف الصالح",
    it: "I Compagni e i pii predecessori",
    count: 26
  },
  {
    id: 5,
    heading: "القسم الخامس: القرآن الكريم وعلومه",
    ar: "القرآن الكريم وعلومه",
    it: "Il Nobile Corano e le sue scienze",
    count: 16
  },
  {
    id: 6,
    heading: "القسم السادس: الطهارة والوضوء",
    ar: "الطهارة والوضوء",
    it: "La purezza rituale e l'abluzione",
    count: 8
  },
  {
    id: 7,
    heading: "القسم السابع: الصلاة",
    ar: "الصلاة",
    it: "La Preghiera (Salat)",
    count: 10
  },
  {
    id: 8,
    heading: "القسم الثامن: الزكاة",
    ar: "الزكاة",
    it: "La Zakat",
    count: 3
  },
  {
    id: 9,
    heading: "القسم التاسع: الصيام",
    ar: "الصيام",
    it: "Il Digiuno (Siyam)",
    count: 4
  },
  {
    id: 10,
    heading: "القسم العاشر: الحج",
    ar: "الحج",
    it: "Il Pellegrinaggio (Hajj)",
    count: 3
  },
  {
    id: 11,
    heading: "القسم الحادي عشر: الآداب الإسلامية والأخلاق",
    ar: "الآداب الإسلامية والأخلاق",
    it: "Le buone maniere e la morale islamica",
    count: 3
  },
  {
    id: 12,
    heading: "القسم الثاني عشر: الملائكة",
    ar: "الملائكة",
    it: "Gli Angeli",
    count: 3
  },
  {
    id: 13,
    heading: "القسم الثالث عشر: اليوم الآخر والجنة والنار",
    ar: "اليوم الآخر والجنة والنار",
    it: "L'Ultimo Giorno, il Paradiso e l'Inferno",
    count: 3
  },
  {
    id: 14,
    heading: "القسم الرابع عشر: الحديث الشريف",
    ar: "الحديث الشريف",
    it: "Il Hadith nobile",
    count: 2
  }
];

const QUESTIONS = [
  {
    id: "category-1-question-1",
    sectionId: 1,
    number: 1,
    ar: "من ربك؟",
    it: "Chi è il tuo Signore?",
    options: [
      { ar: "ربي الله", it: "Il mio Signore è Allah" },
      { ar: "ربي جبريل", it: "Il mio Signore è Jibril (Gabriele)" },
      { ar: "ربي آدم", it: "Il mio Signore è Adamo" }
    ],
    correctIndex: 0
  },
  {
    id: "category-1-question-2",
    sectionId: 1,
    number: 2,
    ar: "من خلق السماوات والأرض؟",
    it: "Chi ha creato i cieli e la terra?",
    options: [
      { ar: "الملائكة", it: "Gli angeli" },
      { ar: "الله تعالى", it: "Allah l'Altissimo" },
      { ar: "الطبيعة", it: "La natura" }
    ],
    correctIndex: 1
  },
  {
    id: "category-1-question-3",
    sectionId: 1,
    number: 3,
    ar: "من خلقنا ويميتنا ويرزقنا؟",
    it: "Chi ci ha creati, ci fa morire e ci dà il sostentamento?",
    options: [
      { ar: "الله وحده لا شريك له", it: "Allah solo, che non ha associati" },
      { ar: "الأنبياء والرسل", it: "I profeti e i messaggeri" },
      { ar: "الملائكة الكرام", it: "I nobili angeli" }
    ],
    correctIndex: 0
  },
  {
    id: "category-1-question-4",
    sectionId: 1,
    number: 4,
    ar: "هل الله ينام؟",
    it: "Allah dorme?",
    options: [
      { ar: "نعم، ينام في الليل", it: "Sì, dorme di notte" },
      { ar: "لا، لا تأخذه سنة ولا نوم", it: "No, non Lo coglie né sonnolenza né sonno" },
      { ar: "ينام أحيانًا", it: "A volte dorme" }
    ],
    correctIndex: 1
  },
  {
    id: "category-1-question-5",
    sectionId: 1,
    number: 5,
    ar: "ما معنى «لا إله إلا الله»؟",
    it: "Qual è il significato di «Non c'è divinità all'infuori di Allah»?",
    options: [
      { ar: "لا خالق إلا الإنسان", it: "Non c'è creatore all'infuori dell'uomo" },
      { ar: "لا معبود بحق إلا الله", it: "Nessuno merita l'adorazione all'infuori di Allah" },
      { ar: "لا نبي إلا محمد", it: "Non c'è profeta all'infuori di Muhammad" }
    ],
    correctIndex: 1
  },
  {
    id: "category-1-question-6",
    sectionId: 1,
    number: 6,
    ar: "ما هو ديننا؟",
    it: "Qual è la nostra religione?",
    options: [
      { ar: "ديننا الإسلام", it: "La nostra religione è l'Islam" },
      { ar: "ديننا اليهودية", it: "La nostra religione è l'ebraismo" },
      { ar: "ديننا النصرانية", it: "La nostra religione è il cristianesimo" }
    ],
    correctIndex: 0
  },
  {
    id: "category-1-question-7",
    sectionId: 1,
    number: 7,
    ar: "من نبينا؟",
    it: "Chi è il nostro Profeta?",
    options: [
      { ar: "موسى عليه السلام", it: "Mosè, pace su di lui" },
      { ar: "عيسى عليه السلام", it: "Gesù, pace su di lui" },
      { ar: "محمد ﷺ", it: "Il Profeta Muhammad, pace e benedizioni su di lui" }
    ],
    correctIndex: 2
  },
  {
    id: "category-1-question-8",
    sectionId: 1,
    number: 8,
    ar: "أين الله؟",
    it: "Dov'è Allah?",
    options: [
      { ar: "فوق السماء", it: "Sopra il cielo" },
      { ar: "في الأرض فقط", it: "Solo sulla terra" },
      { ar: "في داخل القمر", it: "Dentro la luna" }
    ],
    correctIndex: 0
  },
  {
    id: "category-1-question-9",
    sectionId: 1,
    number: 9,
    ar: "كم عدد السماوات؟",
    it: "Quanti sono i cieli?",
    options: [
      { ar: "خمس سماوات", it: "5 cieli" },
      { ar: "سبع سماوات", it: "7 cieli" },
      { ar: "تسع سماوات", it: "9 cieli" }
    ],
    correctIndex: 1
  },
  {
    id: "category-1-question-10",
    sectionId: 1,
    number: 10,
    ar: "كم عدد الأرضين؟",
    it: "Quante sono le terre?",
    options: [
      { ar: "ثلاث", it: "3" },
      { ar: "خمس", it: "5" },
      { ar: "سبع", it: "7" }
    ],
    correctIndex: 2
  },
  {
    id: "category-1-question-11",
    sectionId: 1,
    number: 11,
    ar: "ما محل النية؟",
    it: "Dove risiede l'intenzione?",
    options: [
      { ar: "القلب", it: "Il cuore" },
      { ar: "اللسان", it: "La lingua" },
      { ar: "اليدان", it: "Le mani" }
    ],
    correctIndex: 0
  },
  {
    id: "category-1-question-12",
    sectionId: 1,
    number: 12,
    ar: "كم عدد أركان الإيمان؟",
    it: "Quanti sono i pilastri della fede?",
    options: [
      { ar: "خمسة", it: "5" },
      { ar: "ستة", it: "6" },
      { ar: "سبعة", it: "7" }
    ],
    correctIndex: 1
  },
  {
    id: "category-1-question-13",
    sectionId: 1,
    number: 13,
    ar: "ما هي أركان الإيمان؟",
    it: "Quali sono i pilastri della fede?",
    options: [
      { ar: "الشهادتان، والصلاة، والزكاة، والصوم، والحج", it: "Le due testimonianze, la preghiera (salat), la zakat, il digiuno e il pellegrinaggio (hajj)" },
      { ar: "الإيمان بالله، ملائكته، كتبه، رسله، اليوم الآخر، والقدر خيره وشره", it: "La fede in Allah, nei Suoi angeli, nei Suoi libri, nei Suoi messaggeri, nell'Ultimo Giorno e nel decreto divino, nel bene e nel male" },
      { ar: "الإسلام، والإيمان، والإحسان", it: "L'Islam, la fede e l'ihsan" }
    ],
    correctIndex: 1
  },
  {
    id: "category-1-question-14",
    sectionId: 1,
    number: 14,
    ar: "كم عدد أركان الإسلام؟",
    it: "Quanti sono i pilastri dell'Islam?",
    options: [
      { ar: "أربعة", it: "4" },
      { ar: "خمسة", it: "5" },
      { ar: "ستة", it: "6" }
    ],
    correctIndex: 1
  },
  {
    id: "category-1-question-15",
    sectionId: 1,
    number: 15,
    ar: "ما هي أركان الإسلام؟",
    it: "Quali sono i pilastri dell'Islam?",
    options: [
      { ar: "الشهادتان، إقام الصلاة، إيتاء الزكاة، صوم رمضان، وحج البيت", it: "Le due testimonianze, l'osservanza della preghiera (salat), il pagamento della zakat, il digiuno di Ramadan e il pellegrinaggio alla Casa" },
      { ar: "الإيمان بالله وملائكته وكتبه ورسله", it: "La fede in Allah, nei Suoi angeli, nei Suoi libri e nei Suoi messaggeri" },
      { ar: "التوحيد، والطهارة، والآداب", it: "Il monoteismo (tawhid), la purezza rituale e le buone maniere" }
    ],
    correctIndex: 0
  },
  {
    id: "category-1-question-16",
    sectionId: 1,
    number: 16,
    ar: "كم عدد الكتب السماوية المذكورة في الملف؟",
    it: "Quanti libri celesti sono menzionati nel file?",
    options: [
      { ar: "ثلاثة", it: "3" },
      { ar: "أربعة", it: "4" },
      { ar: "خمسة", it: "5" }
    ],
    correctIndex: 2
  },
  {
    id: "category-1-question-17",
    sectionId: 1,
    number: 17,
    ar: "ما أسماء الكتب السماوية؟",
    it: "Quali sono i nomi dei libri celesti?",
    options: [
      { ar: "التوراة، الإنجيل، الزبور، صحف إبراهيم، القرآن", it: "La Torà, il Vangelo, i Salmi, i fogli di Abramo, il Corano" },
      { ar: "القرآن، صحيح البخاري، صحيح مسلم", it: "Il Corano, Sahih al-Bukhari, Sahih Muslim" },
      { ar: "التوراة والإنجيل فقط", it: "Solo la Torà e il Vangelo" }
    ],
    correctIndex: 0
  },
  {
    id: "category-1-question-18",
    sectionId: 1,
    number: 18,
    ar: "في أي سماء يوجد البيت المعمور؟",
    it: "In quale cielo si trova la Casa Popolata?",
    options: [
      { ar: "السماء الأولى", it: "Il primo cielo" },
      { ar: "السماء الرابعة", it: "Il quarto cielo" },
      { ar: "السماء السابعة", it: "Il settimo cielo" }
    ],
    correctIndex: 2
  },
  {
    id: "category-1-question-19",
    sectionId: 1,
    number: 19,
    ar: "ما هي أنواع الشرك؟",
    it: "Quali sono i tipi di associazione a Allah?",
    options: [
      { ar: "أكبر وأصغر، وظاهر وخفي", it: "Maggiore e minore, palese e nascosta" },
      { ar: "كبير وصغير فقط", it: "Solo grande e piccola" },
      { ar: "قولي فقط", it: "Solo verbale" }
    ],
    correctIndex: 0
  },
  {
    id: "category-1-question-20",
    sectionId: 1,
    number: 20,
    ar: "ما هو التوحيد؟",
    it: "Che cos'è il monoteismo (tawhid)?",
    options: [
      { ar: "الإيمان بأن الله واحد لا شريك له في ذاته وصفاته وأفعاله وأنه المستحق وحده للعبادة", it: "La fede che Allah è uno, senza associati nella Sua essenza, nei Suoi attributi e nelle Sue azioni, e che Egli solo merita l'adorazione" },
      { ar: "الاكتفاء بالصلاة دون بقية الأركان", it: "Accontentarsi della preghiera (salat) senza gli altri pilastri" },
      { ar: "معرفة أسماء الأنبياء فقط", it: "Conoscere solo i nomi dei profeti" }
    ],
    correctIndex: 0
  },
  {
    id: "category-1-question-21",
    sectionId: 1,
    number: 21,
    ar: "كم أنواع التوحيد؟",
    it: "Quanti tipi di monoteismo (tawhid) ci sono?",
    options: [
      { ar: "نوعان", it: "2" },
      { ar: "ثلاثة", it: "3" },
      { ar: "أربعة", it: "4" }
    ],
    correctIndex: 1
  },
  {
    id: "category-1-question-22",
    sectionId: 1,
    number: 22,
    ar: "ما هو توحيد الربوبية؟",
    it: "Che cos'è il monoteismo della signoria?",
    options: [
      { ar: "إفراد الله بالعبادة", it: "Riservare ad Allah l'adorazione" },
      { ar: "الإيمان بأن الله هو الخالق والرازق والمدبر", it: "Credere che Allah è il Creatore, il Provveditore e Colui che governa" },
      { ar: "الإيمان باليوم الآخر", it: "Credere nell'Ultimo Giorno" }
    ],
    correctIndex: 1
  },
  {
    id: "category-1-question-23",
    sectionId: 1,
    number: 23,
    ar: "ما هو توحيد الألوهية؟",
    it: "Che cos'è il monoteismo della divinità?",
    options: [
      { ar: "إفراد الله بالعبادة", it: "Riservare ad Allah l'adorazione" },
      { ar: "الإيمان بالملائكة", it: "Credere negli angeli" },
      { ar: "الإيمان بالكتب السماوية", it: "Credere nei libri celesti" }
    ],
    correctIndex: 0
  },
  {
    id: "category-1-question-24",
    sectionId: 1,
    number: 24,
    ar: "ما هو توحيد الأسماء والصفات؟",
    it: "Che cos'è il monoteismo dei nomi e degli attributi?",
    options: [
      { ar: "الإيمان بما وصف الله به نفسه في كتابه وسنة نبيه من غير تشبيه", it: "Credere in ciò con cui Allah ha descritto Se stesso nel Suo Libro e nella Sunna del Suo Profeta, senza assimilazione" },
      { ar: "تشبيه صفات الله بصفات المخلوقين", it: "Assimilare gli attributi di Allah a quelli delle creature" },
      { ar: "إنكار الأسماء والصفات", it: "Negare i nomi e gli attributi" }
    ],
    correctIndex: 0
  },
  {
    id: "category-1-question-25",
    sectionId: 1,
    number: 25,
    ar: "هل يرى المؤمنون ربهم يوم القيامة؟",
    it: "I credenti vedranno il loro Signore nel Giorno della Resurrezione?",
    options: [
      { ar: "لا يرونه أبدًا", it: "Non Lo vedranno mai" },
      { ar: "نعم، يرونه رؤية حقيقية", it: "Sì, Lo vedranno con una visione reale" },
      { ar: "يرونه في المنام فقط", it: "Lo vedranno solo in sogno" }
    ],
    correctIndex: 1
  },
  {
    id: "category-1-question-26",
    sectionId: 1,
    number: 26,
    ar: "ما الذنب الذي لا يغفره الله؟",
    it: "Quale peccato Allah non perdona?",
    options: [
      { ar: "الكذب", it: "La menzogna" },
      { ar: "الغيبة", it: "La maldicenza" },
      { ar: "الشرك بالله", it: "L'associazione a Allah" }
    ],
    correctIndex: 2
  },
  {
    id: "category-1-question-27",
    sectionId: 1,
    number: 27,
    ar: "ما معنى الإيمان؟",
    it: "Che cosa significa la fede?",
    options: [
      { ar: "التصديق بالقلب والقول باللسان والعمل بالجوارح", it: "Il credere con il cuore, il dire con la lingua e l'agire con le membra" },
      { ar: "القول باللسان فقط", it: "Solo il dire con la lingua" },
      { ar: "العمل دون نية", it: "Agire senza intenzione" }
    ],
    correctIndex: 0
  },
  {
    id: "category-1-question-28",
    sectionId: 1,
    number: 28,
    ar: "ما الذي يزيد الإيمان؟",
    it: "Che cosa accresce la fede?",
    options: [
      { ar: "الغفلة واللهو", it: "La distrazione e lo svago" },
      { ar: "طاعة الله وذكره", it: "L'obbedienza ad Allah e il Suo ricordo" },
      { ar: "كثرة الجدال", it: "Le discussioni frequenti" }
    ],
    correctIndex: 1
  },
  {
    id: "category-1-question-29",
    sectionId: 1,
    number: 29,
    ar: "ما الذي ينقص الإيمان؟",
    it: "Che cosa diminuisce la fede?",
    options: [
      { ar: "الصدقة", it: "L'elemosina" },
      { ar: "الذكر والاستغفار", it: "Il ricordo di Allah e la richiesta di perdono" },
      { ar: "المعاصي والذنوب", it: "Le disobbedienze e i peccati" }
    ],
    correctIndex: 2
  },
  {
    id: "category-1-question-30",
    sectionId: 1,
    number: 30,
    ar: "كم عدد مراتب الدين؟",
    it: "Quanti sono i gradi della religione?",
    options: [
      { ar: "اثنتان", it: "2" },
      { ar: "ثلاث", it: "3" },
      { ar: "خمس", it: "5" }
    ],
    correctIndex: 1
  },
  {
    id: "category-1-question-31",
    sectionId: 1,
    number: 31,
    ar: "ما مراتب الدين؟",
    it: "Quali sono i gradi della religione?",
    options: [
      { ar: "الإسلام، الإيمان، الإحسان", it: "L'Islam, la fede e l'ihsan" },
      { ar: "الصلاة، الزكاة، الصوم", it: "La preghiera (salat), la zakat e il digiuno" },
      { ar: "الطهارة، الوضوء، الغسل", it: "La purezza rituale, l'abluzione (wudu) e il bagno rituale" }
    ],
    correctIndex: 0
  },
  {
    id: "category-1-question-32",
    sectionId: 1,
    number: 32,
    ar: "ما معنى الإحسان؟",
    it: "Che cosa significa l'ihsan?",
    options: [
      { ar: "أن تعبد الله كأنك تراه، فإن لم تكن تراه فإنه يراك", it: "Adorare Allah come se Lo vedessi, perché se tu non Lo vedi, Egli vede te" },
      { ar: "أن تصلي الفريضة فقط", it: "Eseguire solo la preghiera obbligatoria" },
      { ar: "أن تحفظ القرآن كاملًا", it: "Memorizzare tutto il Corano" }
    ],
    correctIndex: 0
  },
  {
    id: "category-1-question-33",
    sectionId: 1,
    number: 33,
    ar: "ما حكمة بعث الرسل؟",
    it: "Qual è la saggezza dell'invio dei messaggeri?",
    options: [
      { ar: "جمع الأموال من الناس", it: "Raccogliere ricchezze dalle persone" },
      { ar: "إرشاد الناس لعبادة الله وحده، وإقامة الحجة عليهم", it: "Guidare le persone ad adorare Allah solo e stabilire su di loro la prova" },
      { ar: "تعليم الناس التجارة فقط", it: "Insegnare alle persone solo il commercio" }
    ],
    correctIndex: 1
  },
  {
    id: "category-2-question-1",
    sectionId: 2,
    number: 1,
    ar: "من هو نبينا؟",
    it: "Chi è il nostro Profeta?",
    options: [
      { ar: "محمد بن عبد الله بن عبد المطلب", it: "Muhammad ibn Abdullah ibn Abd al-Muttalib" },
      { ar: "محمد بن عبد المطلب بن هاشم", it: "Muhammad ibn Abd al-Muttalib ibn Hashim" },
      { ar: "محمد بن أبي طالب", it: "Muhammad ibn Abi Talib" }
    ],
    correctIndex: 0
  },
  {
    id: "category-2-question-2",
    sectionId: 2,
    number: 2,
    ar: "أين ولد الرسول ﷺ؟",
    it: "Dove è nato il Messaggero, pace e benedizioni su di lui?",
    options: [
      { ar: "في المدينة المنورة", it: "A Medina" },
      { ar: "في مكة المكرمة", it: "Alla Mecca" },
      { ar: "في الطائف", it: "A Ta'if" }
    ],
    correctIndex: 1
  },
  {
    id: "category-2-question-3",
    sectionId: 2,
    number: 3,
    ar: "في أي عام ولد النبي ﷺ؟",
    it: "In quale anno è nato il Profeta, pace e benedizioni su di lui?",
    options: [
      { ar: "في عام الحزن", it: "Nell'anno del dolore" },
      { ar: "في عام الفيل", it: "Nell'anno dell'elefante" },
      { ar: "في عام الوفود", it: "Nell'anno delle delegazioni" }
    ],
    correctIndex: 1
  },
  {
    id: "category-2-question-4",
    sectionId: 2,
    number: 4,
    ar: "ما اليوم الذي ولد فيه النبي ﷺ؟",
    it: "In quale giorno è nato il Profeta, pace e benedizioni su di lui?",
    options: [
      { ar: "يوم الإثنين", it: "Lunedì" },
      { ar: "يوم الجمعة", it: "Venerdì" },
      { ar: "يوم الخميس", it: "Giovedì" }
    ],
    correctIndex: 0
  },
  {
    id: "category-2-question-5",
    sectionId: 2,
    number: 5,
    ar: "ما اسم أم النبي ﷺ؟",
    it: "Come si chiama la madre del Profeta, pace e benedizioni su di lui?",
    options: [
      { ar: "حليمة السعدية", it: "Halima al-Sa'diyya" },
      { ar: "آمنة بنت وهب", it: "Amina bint Wahb" },
      { ar: "فاطمة بنت أسد", it: "Fatima bint Asad" }
    ],
    correctIndex: 1
  },
  {
    id: "category-2-question-6",
    sectionId: 2,
    number: 6,
    ar: "ما اسم والد النبي ﷺ؟",
    it: "Come si chiama il padre del Profeta, pace e benedizioni su di lui?",
    options: [
      { ar: "عبد المطلب بن هاشم", it: "Abd al-Muttalib ibn Hashim" },
      { ar: "أبو طالب بن عبد المطلب", it: "Abu Talib ibn Abd al-Muttalib" },
      { ar: "عبد الله بن عبد المطلب", it: "Abdullah ibn Abd al-Muttalib" }
    ],
    correctIndex: 2
  },
  {
    id: "category-2-question-7",
    sectionId: 2,
    number: 7,
    ar: "من هو جد النبي ﷺ؟",
    it: "Chi è il nonno del Profeta, pace e benedizioni su di lui?",
    options: [
      { ar: "عبد المطلب", it: "Abd al-Muttalib" },
      { ar: "أبو لهب", it: "Abu Lahab" },
      { ar: "العباس", it: "Al-Abbas" }
    ],
    correctIndex: 0
  },
  {
    id: "category-2-question-8",
    sectionId: 2,
    number: 8,
    ar: "من الذي سمى الرسول ﷺ محمدًا؟",
    it: "Chi diede al Messaggero, pace e benedizioni su di lui, il nome Muhammad?",
    options: [
      { ar: "عمه أبو طالب", it: "Suo zio Abu Talib" },
      { ar: "جده عبد المطلب", it: "Suo nonno Abd al-Muttalib" },
      { ar: "أمه آمنة", it: "Sua madre Amina" }
    ],
    correctIndex: 1
  },
  {
    id: "category-2-question-9",
    sectionId: 2,
    number: 9,
    ar: "كم كان عمر النبي ﷺ عندما توفي أبوه؟",
    it: "Quanti anni aveva il Profeta, pace e benedizioni su di lui, quando morì suo padre?",
    options: [
      { ar: "كان في بطن أمه", it: "Era nel grembo di sua madre" },
      { ar: "كان عمره سنتين", it: "Aveva 2 anni" },
      { ar: "كان عمره ست سنين", it: "Aveva 6 anni" }
    ],
    correctIndex: 0
  },
  {
    id: "category-2-question-10",
    sectionId: 2,
    number: 10,
    ar: "كم كان عمره ﷺ عندما توفيت أمه؟",
    it: "Quanti anni aveva il Profeta, pace e benedizioni su di lui, quando morì sua madre?",
    options: [
      { ar: "أربع سنين", it: "4 anni" },
      { ar: "ست سنين", it: "6 anni" },
      { ar: "ثماني سنين", it: "8 anni" }
    ],
    correctIndex: 1
  },
  {
    id: "category-2-question-11",
    sectionId: 2,
    number: 11,
    ar: "من تكفل بالنبي ﷺ بعد وفاة أمه؟",
    it: "Chi si prese cura del Profeta, pace e benedizioni su di lui, dopo la morte di sua madre?",
    options: [
      { ar: "جده عبد المطلب", it: "Suo nonno Abd al-Muttalib" },
      { ar: "عمه أبو طالب", it: "Suo zio Abu Talib" },
      { ar: "عمه حمزة", it: "Suo zio Hamza" }
    ],
    correctIndex: 0
  },
  {
    id: "category-2-question-12",
    sectionId: 2,
    number: 12,
    ar: "من كفله بعد وفاة جده؟",
    it: "Chi si prese cura di lui dopo la morte di suo nonno?",
    options: [
      { ar: "عمه العباس", it: "Suo zio Al-Abbas" },
      { ar: "عمه أبو طالب", it: "Suo zio Abu Talib" },
      { ar: "أبو بكر الصديق", it: "Abu Bakr al-Siddiq" }
    ],
    correctIndex: 1
  },
  {
    id: "category-2-question-13",
    sectionId: 2,
    number: 13,
    ar: "من مرضعات النبي ﷺ؟",
    it: "Chi furono le balie del Profeta, pace e benedizioni su di lui?",
    options: [
      { ar: "حليمة السعدية وثويبة", it: "Halima al-Sa'diyya e Thuwayba" },
      { ar: "أسماء بنت أبي بكر", it: "Asma bint Abi Bakr" },
      { ar: "سمية بنت خياط", it: "Sumayya bint Khayyat" }
    ],
    correctIndex: 0
  },
  {
    id: "category-2-question-14",
    sectionId: 2,
    number: 14,
    ar: "ما العمل الذي كان يقوم به النبي ﷺ قبل البعثة؟",
    it: "Quale lavoro svolgeva il Profeta, pace e benedizioni su di lui, prima della missione profetica?",
    options: [
      { ar: "النجارة", it: "Faceva il falegname" },
      { ar: "كان يرعى الغنم", it: "Accudiva le pecore" },
      { ar: "الحدادة", it: "Faceva il fabbro" }
    ],
    correctIndex: 1
  },
  {
    id: "category-2-question-15",
    sectionId: 2,
    number: 15,
    ar: "ما لقب النبي ﷺ في قومه قبل البعثة؟",
    it: "Qual era l'appellativo del Profeta, pace e benedizioni su di lui, presso il suo popolo prima della missione profetica?",
    options: [
      { ar: "الصادق الأمين", it: "Il Veritiero e l'Affidabile" },
      { ar: "الفاروق", it: "Il Discriminatore" },
      { ar: "ذو النورين", it: "Quello dalle due luci" }
    ],
    correctIndex: 0
  },
  {
    id: "category-2-question-16",
    sectionId: 2,
    number: 16,
    ar: "من أول زوجات النبي ﷺ؟",
    it: "Chi è la prima moglie del Profeta, pace e benedizioni su di lui?",
    options: [
      { ar: "عائشة بنت أبي بكر", it: "Aisha bint Abi Bakr" },
      { ar: "خديجة بنت خويلد رضي الله عنها", it: "Khadija bint Khuwaylid, che Allah sia soddisfatto di lei" },
      { ar: "حفصة بنت عمر", it: "Hafsa bint Umar" }
    ],
    correctIndex: 1
  },
  {
    id: "category-2-question-17",
    sectionId: 2,
    number: 17,
    ar: "من هي آخر زوجة تزوج بها النبي ﷺ؟",
    it: "Chi è l'ultima moglie che il Profeta, pace e benedizioni su di lui, sposò?",
    options: [
      { ar: "ميمونة بنت الحارث", it: "Maymuna bint al-Harith" },
      { ar: "زينب بنت جحش", it: "Zaynab bint Jahsh" },
      { ar: "أم سلمة", it: "Umm Salama" }
    ],
    correctIndex: 0
  },
  {
    id: "category-2-question-18",
    sectionId: 2,
    number: 18,
    ar: "كم كان عمر النبي ﷺ عندما تزوج خديجة؟",
    it: "Quanti anni aveva il Profeta, pace e benedizioni su di lui, quando sposò Khadija?",
    options: [
      { ar: "عشرون سنة", it: "20 anni" },
      { ar: "خمس وعشرون سنة", it: "25 anni" },
      { ar: "أربعون سنة", it: "40 anni" }
    ],
    correctIndex: 1
  },
  {
    id: "category-2-question-19",
    sectionId: 2,
    number: 19,
    ar: "كم عدد أبناء النبي ﷺ من الذكور؟",
    it: "Quanti figli maschi ebbe il Profeta, pace e benedizioni su di lui?",
    options: [
      { ar: "اثنان", it: "2 figli" },
      { ar: "ثلاثة", it: "3 figli" },
      { ar: "أربعة", it: "4 figli" }
    ],
    correctIndex: 1
  },
  {
    id: "category-2-question-20",
    sectionId: 2,
    number: 20,
    ar: "كم عدد أبناء النبي ﷺ من الإناث؟",
    it: "Quante figlie ebbe il Profeta, pace e benedizioni su di lui?",
    options: [
      { ar: "ثلاث", it: "3 figlie" },
      { ar: "أربع", it: "4 figlie" },
      { ar: "خمس", it: "5 figlie" }
    ],
    correctIndex: 1
  },
  {
    id: "category-2-question-21",
    sectionId: 2,
    number: 21,
    ar: "من أول من صلى مع النبي ﷺ؟",
    it: "Chi fu il primo a pregare insieme al Profeta, pace e benedizioni su di lui?",
    options: [
      { ar: "خديجة بنت خويلد رضي الله عنها", it: "Khadija bint Khuwaylid, che Allah sia soddisfatto di lei" },
      { ar: "عمر بن الخطاب", it: "Umar ibn al-Khattab" },
      { ar: "عثمان بن عفان", it: "Uthman ibn Affan" }
    ],
    correctIndex: 0
  },
  {
    id: "category-2-question-22",
    sectionId: 2,
    number: 22,
    ar: "ما لقب زوجات النبي ﷺ؟",
    it: "Qual è l'appellativo delle mogli del Profeta, pace e benedizioni su di lui?",
    options: [
      { ar: "سيدات القوم", it: "Le signore del popolo" },
      { ar: "أمهات المؤمنين", it: "Le madri dei credenti" },
      { ar: "الصحابيات الأوليات", it: "Le prime Compagne" }
    ],
    correctIndex: 1
  },
  {
    id: "category-2-question-23",
    sectionId: 2,
    number: 23,
    ar: "من هو عم النبي ﷺ الذي كان يؤذيه؟",
    it: "Chi è lo zio del Profeta, pace e benedizioni su di lui, che lo molestava?",
    options: [
      { ar: "أبو طالب", it: "Abu Talib" },
      { ar: "حمزة", it: "Hamza" },
      { ar: "أبو لهب", it: "Abu Lahab" }
    ],
    correctIndex: 2
  },
  {
    id: "category-2-question-24",
    sectionId: 2,
    number: 24,
    ar: "من هو عم النبي ﷺ الذي كان يدافع عنه؟",
    it: "Chi è lo zio del Profeta, pace e benedizioni su di lui, che lo difendeva?",
    options: [
      { ar: "أبو طالب", it: "Abu Talib" },
      { ar: "أبو لهب", it: "Abu Lahab" },
      { ar: "أبو جهل", it: "Abu Jahl" }
    ],
    correctIndex: 0
  },
  {
    id: "category-2-question-25",
    sectionId: 2,
    number: 25,
    ar: "ما اسم البلاد التي هاجر إليها المسلمون أولًا؟",
    it: "Come si chiama il paese in cui i musulmani emigrarono la prima volta?",
    options: [
      { ar: "الشام", it: "La Siria" },
      { ar: "الحبشة", it: "L'Abissinia" },
      { ar: "مصر", it: "L'Egitto" }
    ],
    correctIndex: 1
  },
  {
    id: "category-2-question-26",
    sectionId: 2,
    number: 26,
    ar: "إلى أين هاجر النبي ﷺ؟",
    it: "Dove emigrò il Profeta, pace e benedizioni su di lui?",
    options: [
      { ar: "إلى المدينة المنورة", it: "A Medina" },
      { ar: "إلى الطائف", it: "A Ta'if" },
      { ar: "إلى اليمن", it: "In Yemen" }
    ],
    correctIndex: 0
  },
  {
    id: "category-2-question-27",
    sectionId: 2,
    number: 27,
    ar: "من كان صاحب النبي ﷺ في الهجرة؟",
    it: "Chi accompagnò il Profeta, pace e benedizioni su di lui, durante l'emigrazione?",
    options: [
      { ar: "عمر بن الخطاب", it: "Umar ibn al-Khattab" },
      { ar: "أبو بكر الصديق رضي الله عنه", it: "Abu Bakr al-Siddiq, che Allah sia soddisfatto di lui" },
      { ar: "عثمان بن عفان", it: "Uthman ibn Affan" }
    ],
    correctIndex: 1
  },
  {
    id: "category-2-question-28",
    sectionId: 2,
    number: 28,
    ar: "ما اسم الغار الذي اختبأ فيه النبي ﷺ أيام الهجرة؟",
    it: "Come si chiama la grotta in cui il Profeta, pace e benedizioni su di lui, si nascose nei giorni dell'emigrazione?",
    options: [
      { ar: "غار حراء", it: "La grotta di Hira" },
      { ar: "غار ثور", it: "La grotta di Thawr" },
      { ar: "جبل أحد", it: "Il monte Uhud" }
    ],
    correctIndex: 1
  },
  {
    id: "category-2-question-29",
    sectionId: 2,
    number: 29,
    ar: "ما اسم الغار الذي كان يتحنث فيه النبي ﷺ قبل البعثة؟",
    it: "Come si chiama la grotta in cui il Profeta, pace e benedizioni su di lui, si ritirava in devozione prima della missione profetica?",
    options: [
      { ar: "غار ثور", it: "La grotta di Thawr" },
      { ar: "غار حراء", it: "La grotta di Hira" },
      { ar: "غار الطور", it: "La grotta di al-Tur" }
    ],
    correctIndex: 1
  },
  {
    id: "category-2-question-30",
    sectionId: 2,
    number: 30,
    ar: "ما اسم الناقة التي كانت للنبي ﷺ؟",
    it: "Come si chiamava la cammella del Profeta, pace e benedizioni su di lui?",
    options: [
      { ar: "القصواء", it: "Al-Qaswa" },
      { ar: "البراق", it: "Al-Buraq" },
      { ar: "داحس", it: "Dahis" }
    ],
    correctIndex: 0
  },
  {
    id: "category-2-question-31",
    sectionId: 2,
    number: 31,
    ar: "ما أول مسجد بناه النبي ﷺ؟",
    it: "Qual è la prima moschea che il Profeta, pace e benedizioni su di lui, costruì?",
    options: [
      { ar: "المسجد الأقصى", it: "La moschea al-Aqsa" },
      { ar: "مسجد قباء", it: "La moschea di Quba" },
      { ar: "مسجد الخيف", it: "La moschea di al-Khayf" }
    ],
    correctIndex: 1
  },
  {
    id: "category-2-question-32",
    sectionId: 2,
    number: 32,
    ar: "كم دامت الدعوة في مكة؟",
    it: "Quanto durò la predicazione alla Mecca?",
    options: [
      { ar: "عشر سنين", it: "10 anni" },
      { ar: "ثلاث عشرة سنة", it: "13 anni" },
      { ar: "خمس عشرة سنة", it: "15 anni" }
    ],
    correctIndex: 1
  },
  {
    id: "category-2-question-33",
    sectionId: 2,
    number: 33,
    ar: "كم دامت الدعوة في المدينة؟",
    it: "Quanto durò la predicazione a Medina?",
    options: [
      { ar: "عشر سنين", it: "10 anni" },
      { ar: "سبع سنين", it: "7 anni" },
      { ar: "ثلاث عشرة سنة", it: "13 anni" }
    ],
    correctIndex: 0
  },
  {
    id: "category-2-question-34",
    sectionId: 2,
    number: 34,
    ar: "ما أول ما فعله النبي ﷺ بعد الهجرة؟",
    it: "Qual fu la prima cosa che il Profeta, pace e benedizioni su di lui, fece dopo l'emigrazione?",
    options: [
      { ar: "بنى المسجد", it: "Costruì la moschea" },
      { ar: "فتح مكة", it: "Conquistò la Mecca" },
      { ar: "حج البيت", it: "Compi il pellegrinaggio alla Casa" }
    ],
    correctIndex: 0
  },
  {
    id: "category-2-question-35",
    sectionId: 2,
    number: 35,
    ar: "في أي سنة فتحت مكة؟",
    it: "In quale anno fu conquistata la Mecca?",
    options: [
      { ar: "في السنة الثانية للهجرة", it: "Nel 2° anno dell'egira" },
      { ar: "في السنة السادسة للهجرة", it: "Nel 6° anno dell'egira" },
      { ar: "في السنة الثامنة للهجرة", it: "Nell'8° anno dell'egira" }
    ],
    correctIndex: 2
  },
  {
    id: "category-2-question-36",
    sectionId: 2,
    number: 36,
    ar: "في أي سنة توفي النبي ﷺ؟",
    it: "In quale anno morì il Profeta, pace e benedizioni su di lui?",
    options: [
      { ar: "في السنة العاشرة للهجرة", it: "Nel 10° anno dell'egira" },
      { ar: "في السنة الحادية عشرة للهجرة", it: "Nell'11° anno dell'egira" },
      { ar: "في السنة الثانية عشرة للهجرة", it: "Nel 12° anno dell'egira" }
    ],
    correctIndex: 1
  },
  {
    id: "category-2-question-37",
    sectionId: 2,
    number: 37,
    ar: "أين توفي النبي ﷺ؟",
    it: "Dove morì il Profeta, pace e benedizioni su di lui?",
    options: [
      { ar: "في المدينة المنورة", it: "A Medina" },
      { ar: "في مكة المكرمة", it: "Alla Mecca" },
      { ar: "في الطائف", it: "A Ta'if" }
    ],
    correctIndex: 0
  },
  {
    id: "category-2-question-38",
    sectionId: 2,
    number: 38,
    ar: "أين دفن النبي ﷺ؟",
    it: "Dove fu sepolto il Profeta, pace e benedizioni su di lui?",
    options: [
      { ar: "في مقبرة البقيع", it: "Nel cimitero di al-Baqi'" },
      { ar: "في حجرة عائشة رضي الله عنها في المسجد النبوي", it: "Nella stanza di Aisha, che Allah sia soddisfatto di lei, nella Moschea del Profeta" },
      { ar: "في جبل أحد", it: "Sul monte Uhud" }
    ],
    correctIndex: 1
  },
  {
    id: "category-2-question-39",
    sectionId: 2,
    number: 39,
    ar: "كم عدد أعياد المسلمين؟",
    it: "Quante sono le feste dei musulmani?",
    options: [
      { ar: "عيدان (الفطر والأضحى)", it: "2 feste (Id al-Fitr e Id al-Adha)" },
      { ar: "ثلاثة أعياد", it: "3 feste" },
      { ar: "أربعة أعياد", it: "4 feste" }
    ],
    correctIndex: 0
  },
  {
    id: "category-2-question-40",
    sectionId: 2,
    number: 40,
    ar: "من الرجل الذي وعده النبي ﷺ بسواري كسرى؟",
    it: "Chi è l'uomo a cui il Profeta, pace e benedizioni su di lui, promise i bracciali di Kisra?",
    options: [
      { ar: "سراقة بن مالك", it: "Suraqa ibn Malik" },
      { ar: "خالد بن الوليد", it: "Khalid ibn al-Walid" },
      { ar: "عمرو بن العاص", it: "Amr ibn al-As" }
    ],
    correctIndex: 0
  },
  {
    id: "category-2-question-41",
    sectionId: 2,
    number: 41,
    ar: "في أي عهد تحققت نبوءة النبي ﷺ في سراقة بن مالك؟",
    it: "Durante il califfato di chi si realizzò la profezia del Profeta, pace e benedizioni su di lui, riguardo a Suraqa ibn Malik?",
    options: [
      { ar: "في عهد أبي بكر الصديق", it: "Durante il califfato di Abu Bakr al-Siddiq" },
      { ar: "في عهد عمر بن الخطاب رضي الله عنه", it: "Durante il califfato di Umar ibn al-Khattab, che Allah sia soddisfatto di lui" },
      { ar: "في عهد عثمان بن عفان", it: "Durante il califfato di Uthman ibn Affan" }
    ],
    correctIndex: 1
  },
  {
    id: "category-3-question-1",
    sectionId: 3,
    number: 1,
    ar: "من هو أول الأنبياء؟",
    it: "Chi è il primo dei profeti?",
    options: [
      { ar: "نوح عليه السلام", it: "Noè (pace su di lui)" },
      { ar: "آدم عليه السلام", it: "Adamo (pace su di lui)" },
      { ar: "إدريس عليه السلام", it: "Idris (pace su di lui)" }
    ],
    correctIndex: 1
  },
  {
    id: "category-3-question-2",
    sectionId: 3,
    number: 2,
    ar: "من هو أبو البشر؟",
    it: "Chi è il padre dell'umanità?",
    options: [
      { ar: "آدم عليه السلام", it: "Adamo (pace su di lui)" },
      { ar: "إبراهيم عليه السلام", it: "Abramo (pace su di lui)" },
      { ar: "نوح عليه السلام", it: "Noè (pace su di lui)" }
    ],
    correctIndex: 0
  },
  {
    id: "category-3-question-3",
    sectionId: 3,
    number: 3,
    ar: "مِمَّ خُلق آدم عليه السلام؟",
    it: "Da cosa fu creato Adamo (pace su di lui)?",
    options: [
      { ar: "من نور", it: "Dalla luce" },
      { ar: "من نار", it: "Dal fuoco" },
      { ar: "من تراب", it: "Dalla terra" }
    ],
    correctIndex: 2
  },
  {
    id: "category-3-question-4",
    sectionId: 3,
    number: 4,
    ar: "كم عدد أولو العزم من الرسل؟",
    it: "Quanti sono i messaggeri dotati di fermezza (Ulul Azm)?",
    options: [
      { ar: "ثلاثة", it: "Tre" },
      { ar: "خمسة", it: "Cinque" },
      { ar: "سبعة", it: "Sette" }
    ],
    correctIndex: 1
  },
  {
    id: "category-3-question-5",
    sectionId: 3,
    number: 5,
    ar: "من هم أولو العزم من الرسل؟",
    it: "Chi sono i messaggeri dotati di fermezza (Ulul Azm)?",
    options: [
      { ar: "نوح، وإبراهيم، وموسى، وعيسى، ومحمد عليهم السلام", it: "Noè, Abramo, Mosè, Gesù e Muhammad (pace su di loro)" },
      { ar: "آدم، وإدريس، ويوسف، وداود، وسليمان", it: "Adamo, Idris, Giuseppe, Davide e Salomone" },
      { ar: "هود، وصالح، وشعيب، ولوط، وأيوب", it: "Hud, Salih, Shu'ayb, Lut e Ayyub" }
    ],
    correctIndex: 0
  },
  {
    id: "category-3-question-6",
    sectionId: 3,
    number: 6,
    ar: "من هم أبناء الخالة من الأنبياء؟",
    it: "Chi sono i profeti cugini per parte di madre?",
    options: [
      { ar: "عيسى ويحيى عليهما السلام", it: "Gesù e Giovanni (pace su entrambi)" },
      { ar: "موسى وهارون عليهما السلام", it: "Mosè e Aronne (pace su entrambi)" },
      { ar: "إسماعيل وإسحاق عليهما السلام", it: "Ismaele e Isacco (pace su entrambi)" }
    ],
    correctIndex: 0
  },
  {
    id: "category-3-question-7",
    sectionId: 3,
    number: 7,
    ar: "من يوجد من الأنبياء في السماء الأولى؟",
    it: "Quale profeta si trova nel primo cielo?",
    options: [
      { ar: "آدم عليه السلام", it: "Adamo (pace su di lui)" },
      { ar: "يوسف عليه السلام", it: "Giuseppe (pace su di lui)" },
      { ar: "موسى عليه السلام", it: "Mosè (pace su di lui)" }
    ],
    correctIndex: 0
  },
  {
    id: "category-3-question-8",
    sectionId: 3,
    number: 8,
    ar: "من يوجد في السماء الثانية؟",
    it: "Chi si trova nel secondo cielo?",
    options: [
      { ar: "هارون عليه السلام", it: "Aronne (pace su di lui)" },
      { ar: "يحيى وعيسى عليهما السلام", it: "Giovanni e Gesù (pace su entrambi)" },
      { ar: "إدريس عليه السلام", it: "Idris (pace su di lui)" }
    ],
    correctIndex: 1
  },
  {
    id: "category-3-question-9",
    sectionId: 3,
    number: 9,
    ar: "من يوجد في السماء الثالثة؟",
    it: "Chi si trova nel terzo cielo?",
    options: [
      { ar: "إبراهيم عليه السلام", it: "Abramo (pace su di lui)" },
      { ar: "يوسف عليه السلام", it: "Giuseppe (pace su di lui)" },
      { ar: "آدم عليه السلام", it: "Adamo (pace su di lui)" }
    ],
    correctIndex: 1
  },
  {
    id: "category-3-question-10",
    sectionId: 3,
    number: 10,
    ar: "من يوجد في السماء الرابعة؟",
    it: "Chi si trova nel quarto cielo?",
    options: [
      { ar: "إدريس عليه السلام", it: "Idris (pace su di lui)" },
      { ar: "موسى عليه السلام", it: "Mosè (pace su di lui)" },
      { ar: "يحيى عليه السلام", it: "Giovanni (pace su di lui)" }
    ],
    correctIndex: 0
  },
  {
    id: "category-3-question-11",
    sectionId: 3,
    number: 11,
    ar: "من يوجد في السماء الخامسة؟",
    it: "Chi si trova nel quinto cielo?",
    options: [
      { ar: "يوسف عليه السلام", it: "Giuseppe (pace su di lui)" },
      { ar: "هارون عليه السلام", it: "Aronne (pace su di lui)" },
      { ar: "آدم عليه السلام", it: "Adamo (pace su di lui)" }
    ],
    correctIndex: 1
  },
  {
    id: "category-3-question-12",
    sectionId: 3,
    number: 12,
    ar: "من يوجد في السماء السادسة؟",
    it: "Chi si trova nel sesto cielo?",
    options: [
      { ar: "موسى عليه السلام", it: "Mosè (pace su di lui)" },
      { ar: "إدريس عليه السلام", it: "Idris (pace su di lui)" },
      { ar: "عيسى عليه السلام", it: "Gesù (pace su di lui)" }
    ],
    correctIndex: 0
  },
  {
    id: "category-3-question-13",
    sectionId: 3,
    number: 13,
    ar: "من يوجد في السماء السابعة؟",
    it: "Chi si trova nel settimo cielo?",
    options: [
      { ar: "إبراهيم عليه السلام", it: "Abramo (pace su di lui)" },
      { ar: "هارون عليه السلام", it: "Aronne (pace su di lui)" },
      { ar: "يوسف عليه السلام", it: "Giuseppe (pace su di lui)" }
    ],
    correctIndex: 0
  },
  {
    id: "category-3-question-14",
    sectionId: 3,
    number: 14,
    ar: "من النبي الذي بنيت الكعبة على يديه؟",
    it: "Quale profeta costruì la Kaaba con le proprie mani?",
    options: [
      { ar: "موسى وهارون عليهما السلام", it: "Mosè e Aronne (pace su entrambi)" },
      { ar: "إبراهيم وابنه إسماعيل عليهما السلام", it: "Abramo e suo figlio Ismaele (pace su entrambi)" },
      { ar: "داود وسليمان عليهما السلام", it: "Davide e Salomone (pace su entrambi)" }
    ],
    correctIndex: 1
  },
  {
    id: "category-3-question-15",
    sectionId: 3,
    number: 15,
    ar: "ما لقب إبراهيم عليه السلام؟",
    it: "Qual è l'appellativo di Abramo (pace su di lui)?",
    options: [
      { ar: "خليل الله", it: "L'amico di Allah" },
      { ar: "كليم الله", it: "Colui al quale Allah parlò" },
      { ar: "ذو النون", it: "Il compagno del pesce" }
    ],
    correctIndex: 0
  },
  {
    id: "category-3-question-16",
    sectionId: 3,
    number: 16,
    ar: "من النبي الذي صنع السفينة؟",
    it: "Quale profeta costruì l'arca?",
    options: [
      { ar: "نوح عليه السلام", it: "Noè (pace su di lui)" },
      { ar: "يونس عليه السلام", it: "Giona (pace su di lui)" },
      { ar: "صالح عليه السلام", it: "Salih (pace su di lui)" }
    ],
    correctIndex: 0
  },
  {
    id: "category-3-question-17",
    sectionId: 3,
    number: 17,
    ar: "كم دامت دعوة نوح عليه السلام؟",
    it: "Quanto durò la predicazione di Noè (pace su di lui)?",
    options: [
      { ar: "مائة سنة", it: "100 anni" },
      { ar: "خمسمائة سنة", it: "500 anni" },
      { ar: "ألف سنة إلا خمسين عامًا", it: "1000 anni meno 50" }
    ],
    correctIndex: 2
  },
  {
    id: "category-3-question-18",
    sectionId: 3,
    number: 18,
    ar: "من هو كليم الله؟",
    it: "Chi è colui al quale Allah parlò?",
    options: [
      { ar: "موسى عليه السلام", it: "Mosè (pace su di lui)" },
      { ar: "إبراهيم عليه السلام", it: "Abramo (pace su di lui)" },
      { ar: "عيسى عليه السلام", it: "Gesù (pace su di lui)" }
    ],
    correctIndex: 0
  },
  {
    id: "category-3-question-19",
    sectionId: 3,
    number: 19,
    ar: "ما اسم الجبل الذي كلم الله عليه موسى عليه السلام؟",
    it: "Qual è il nome del monte sul quale Allah parlò a Mosè (pace su di lui)?",
    options: [
      { ar: "جبل أحد", it: "Il monte Uhud" },
      { ar: "جبل الطور", it: "Il monte Tur" },
      { ar: "جبل عرفات", it: "Il monte Arafat" }
    ],
    correctIndex: 1
  },
  {
    id: "category-3-question-20",
    sectionId: 3,
    number: 20,
    ar: "من هو النبي الذي ألقي في النار؟",
    it: "Quale profeta fu gettato nel fuoco?",
    options: [
      { ar: "إبراهيم عليه السلام", it: "Abramo (pace su di lui)" },
      { ar: "يوسف عليه السلام", it: "Giuseppe (pace su di lui)" },
      { ar: "يونس عليه السلام", it: "Giona (pace su di lui)" }
    ],
    correctIndex: 0
  },
  {
    id: "category-3-question-21",
    sectionId: 3,
    number: 21,
    ar: "من هو النبي الذي ألقي في البئر؟",
    it: "Quale profeta fu gettato nel pozzo?",
    options: [
      { ar: "إسماعيل عليه السلام", it: "Ismaele (pace su di lui)" },
      { ar: "يوسف عليه السلام", it: "Giuseppe (pace su di lui)" },
      { ar: "يعقوب عليه السلام", it: "Giacobbe (pace su di lui)" }
    ],
    correctIndex: 1
  },
  {
    id: "category-3-question-22",
    sectionId: 3,
    number: 22,
    ar: "من هو النبي الذي ابتلعه الحوت؟",
    it: "Quale profeta fu inghiottito dalla balena?",
    options: [
      { ar: "أيوب عليه السلام", it: "Ayyub (pace su di lui)" },
      { ar: "يونس عليه السلام", it: "Giona (pace su di lui)" },
      { ar: "نوح عليه السلام", it: "Noè (pace su di lui)" }
    ],
    correctIndex: 1
  },
  {
    id: "category-3-question-23",
    sectionId: 3,
    number: 23,
    ar: "ما دعاء ذي النون في بطن الحوت؟",
    it: "Qual è l'invocazione del compagno del pesce nel ventre della balena?",
    options: [
      { ar: "لا إله إلا أنت سبحانك إني كنت من الظالمين", it: "Non c'è divinità all'infuori di Te, gloria a Te! In verità io sono stato tra gli ingiusti" },
      { ar: "رب اشرح لي صدري", it: "Signore, apri il mio petto" },
      { ar: "ربنا آتنا في الدنيا حسنة", it: "Nostro Signore, dacci il bene in questa vita" }
    ],
    correctIndex: 0
  },
  {
    id: "category-3-question-24",
    sectionId: 3,
    number: 24,
    ar: "من هو النبي الذي رفعه الله إلى السماء؟",
    it: "Quale profeta fu elevato da Allah al cielo?",
    options: [
      { ar: "موسى عليه السلام", it: "Mosè (pace su di lui)" },
      { ar: "عيسى عليه السلام", it: "Gesù (pace su di lui)" },
      { ar: "يحيى عليه السلام", it: "Giovanni (pace su di lui)" }
    ],
    correctIndex: 1
  },
  {
    id: "category-3-question-25",
    sectionId: 3,
    number: 25,
    ar: "من هو النبي الذي ليس له أب ولا أم؟",
    it: "Quale profeta non ha né padre né madre?",
    options: [
      { ar: "آدم عليه السلام", it: "Adamo (pace su di lui)" },
      { ar: "عيسى عليه السلام", it: "Gesù (pace su di lui)" },
      { ar: "إسماعيل عليه السلام", it: "Ismaele (pace su di lui)" }
    ],
    correctIndex: 0
  },
  {
    id: "category-3-question-26",
    sectionId: 3,
    number: 26,
    ar: "من هو النبي الذي قال الله عنه «أبو الأنبياء»؟",
    it: "Quale profeta Allah chiamò «padre dei profeti»?",
    options: [
      { ar: "إبراهيم عليه السلام", it: "Abramo (pace su di lui)" },
      { ar: "نوح عليه السلام", it: "Noè (pace su di lui)" },
      { ar: "يعقوب عليه السلام", it: "Giacobbe (pace su di lui)" }
    ],
    correctIndex: 0
  },
  {
    id: "category-3-question-27",
    sectionId: 3,
    number: 27,
    ar: "من هو النبي الذي كان يعمل بالحدادة؟",
    it: "Quale profeta faceva il fabbro?",
    options: [
      { ar: "سليمان عليه السلام", it: "Salomone (pace su di lui)" },
      { ar: "داود عليه السلام", it: "Davide (pace su di lui)" },
      { ar: "زكريا عليه السلام", it: "Zaccaria (pace su di lui)" }
    ],
    correctIndex: 1
  },
  {
    id: "category-3-question-28",
    sectionId: 3,
    number: 28,
    ar: "من النبي الذي نصح النبي ﷺ بطلب التخفيف في الصلاة؟",
    it: "Quale profeta consigliò al Profeta (pace e benedizioni su di lui) di chiedere l'alleggerimento della preghiera (salat)?",
    options: [
      { ar: "إبراهيم عليه السلام", it: "Abramo (pace su di lui)" },
      { ar: "موسى عليه السلام", it: "Mosè (pace su di lui)" },
      { ar: "عيسى عليه السلام", it: "Gesù (pace su di lui)" }
    ],
    correctIndex: 1
  },
  {
    id: "category-3-question-29",
    sectionId: 3,
    number: 29,
    ar: "من هو النبي الذي كان نبيًا وملكًا وعُلّم منطق الطير؟",
    it: "Quale profeta fu insieme profeta e re e fu istruito nel linguaggio degli uccelli?",
    options: [
      { ar: "سليمان عليه السلام", it: "Salomone (pace su di lui)" },
      { ar: "يوسف عليه السلام", it: "Giuseppe (pace su di lui)" },
      { ar: "إدريس عليه السلام", it: "Idris (pace su di lui)" }
    ],
    correctIndex: 0
  },
  {
    id: "category-3-question-30",
    sectionId: 3,
    number: 30,
    ar: "من هو النبي الذي ابتلاه الله بالمرض فصبر؟",
    it: "Quale profeta Allah mise alla prova con la malattia, ed egli seppe pazientare?",
    options: [
      { ar: "أيوب عليه السلام", it: "Ayyub (pace su di lui)" },
      { ar: "يونس عليه السلام", it: "Giona (pace su di lui)" },
      { ar: "شعيب عليه السلام", it: "Shu'ayb (pace su di lui)" }
    ],
    correctIndex: 0
  },
  {
    id: "category-3-question-31",
    sectionId: 3,
    number: 31,
    ar: "من هو النبي الذي بُعث إلى فرعون وألقى عصاه فصارت ثعبانًا؟",
    it: "Quale profeta fu inviato al faraone e gettò il suo bastone, che divenne un serpente?",
    options: [
      { ar: "موسى عليه السلام", it: "Mosè (pace su di lui)" },
      { ar: "صالح عليه السلام", it: "Salih (pace su di lui)" },
      { ar: "هود عليه السلام", it: "Hud (pace su di lui)" }
    ],
    correctIndex: 0
  },
  {
    id: "category-3-question-32",
    sectionId: 3,
    number: 32,
    ar: "من هو النبي الذي تكلم في المهد وأحيا الله له الموتى؟",
    it: "Quale profeta parlò nella culla e Allah, per suo tramite, ridonò la vita ai morti?",
    options: [
      { ar: "يحيى عليه السلام", it: "Giovanni (pace su di lui)" },
      { ar: "عيسى عليه السلام", it: "Gesù (pace su di lui)" },
      { ar: "إسماعيل عليه السلام", it: "Ismaele (pace su di lui)" }
    ],
    correctIndex: 1
  },
  {
    id: "category-3-question-33",
    sectionId: 3,
    number: 33,
    ar: "من هو النبي الذي فداه الله بذبح عظيم؟",
    it: "Quale profeta Allah riscattò con un grande sacrificio?",
    options: [
      { ar: "إسماعيل عليه السلام", it: "Ismaele (pace su di lui)" },
      { ar: "يوسف عليه السلام", it: "Giuseppe (pace su di lui)" },
      { ar: "موسى عليه السلام", it: "Mosè (pace su di lui)" }
    ],
    correctIndex: 0
  },
  {
    id: "category-3-question-34",
    sectionId: 3,
    number: 34,
    ar: "من هو النبي الذي أرسله الله إلى أهل مدين؟",
    it: "Quale profeta Allah inviò al popolo di Madian?",
    options: [
      { ar: "لوط عليه السلام", it: "Lut (pace su di lui)" },
      { ar: "شعيب عليه السلام", it: "Shu'ayb (pace su di lui)" },
      { ar: "هود عليه السلام", it: "Hud (pace su di lui)" }
    ],
    correctIndex: 1
  },
  {
    id: "category-3-question-35",
    sectionId: 3,
    number: 35,
    ar: "من هو النبي الذي أمر الله الملائكة بالسجود له؟",
    it: "Quale profeta Allah ordinò agli angeli di prostrarsi davanti a lui?",
    options: [
      { ar: "آدم عليه السلام", it: "Adamo (pace su di lui)" },
      { ar: "نوح عليه السلام", it: "Noè (pace su di lui)" },
      { ar: "إبراهيم عليه السلام", it: "Abramo (pace su di lui)" }
    ],
    correctIndex: 0
  },
  {
    id: "category-3-question-36",
    sectionId: 3,
    number: 36,
    ar: "من هو النبي الذي أنزل الله عليه الزبور؟",
    it: "Quale profeta ricevette da Allah i Salmi?",
    options: [
      { ar: "داود عليه السلام", it: "Davide (pace su di lui)" },
      { ar: "موسى عليه السلام", it: "Mosè (pace su di lui)" },
      { ar: "عيسى عليه السلام", it: "Gesù (pace su di lui)" }
    ],
    correctIndex: 0
  },
  {
    id: "category-3-question-37",
    sectionId: 3,
    number: 37,
    ar: "من هو النبي الذي أنزل الله عليه التوراة؟",
    it: "Quale profeta ricevette da Allah la Torà?",
    options: [
      { ar: "عيسى عليه السلام", it: "Gesù (pace su di lui)" },
      { ar: "موسى عليه السلام", it: "Mosè (pace su di lui)" },
      { ar: "داود عليه السلام", it: "Davide (pace su di lui)" }
    ],
    correctIndex: 1
  },
  {
    id: "category-3-question-38",
    sectionId: 3,
    number: 38,
    ar: "من هو النبي الذي أنزل الله عليه الإنجيل؟",
    it: "Quale profeta ricevette da Allah il Vangelo?",
    options: [
      { ar: "عيسى عليه السلام", it: "Gesù (pace su di lui)" },
      { ar: "داود عليه السلام", it: "Davide (pace su di lui)" },
      { ar: "إبراهيم عليه السلام", it: "Abramo (pace su di lui)" }
    ],
    correctIndex: 0
  },
  {
    id: "category-3-question-39",
    sectionId: 3,
    number: 39,
    ar: "من أكثر الأنبياء ذكرًا في القرآن الكريم؟",
    it: "Quale profeta è il più citato nel Nobile Corano?",
    options: [
      { ar: "إبراهيم عليه السلام", it: "Abramo (pace su di lui)" },
      { ar: "موسى عليه السلام", it: "Mosè (pace su di lui)" },
      { ar: "نوح عليه السلام", it: "Noè (pace su di lui)" }
    ],
    correctIndex: 1
  },
  {
    id: "category-3-question-40",
    sectionId: 3,
    number: 40,
    ar: "من أبو سليمان عليه السلام؟",
    it: "Chi è il padre di Salomone (pace su di lui)?",
    options: [
      { ar: "داود عليه السلام", it: "Davide (pace su di lui)" },
      { ar: "يعقوب عليه السلام", it: "Giacobbe (pace su di lui)" },
      { ar: "زكريا عليه السلام", it: "Zaccaria (pace su di lui)" }
    ],
    correctIndex: 0
  },
  {
    id: "category-3-question-41",
    sectionId: 3,
    number: 41,
    ar: "من خاتم النبيين وأفضل الأنبياء وأول من يؤذن له بدخول الجنة؟",
    it: "Chi è il sigillo dei profeti, il migliore dei profeti e il primo a cui sarà permesso di entrare nel Paradiso?",
    options: [
      { ar: "محمد ﷺ", it: "Muhammad (pace e benedizioni su di lui)" },
      { ar: "عيسى عليه السلام", it: "Gesù (pace su di lui)" },
      { ar: "موسى عليه السلام", it: "Mosè (pace su di lui)" }
    ],
    correctIndex: 0
  },
  {
    id: "category-3-question-42",
    sectionId: 3,
    number: 42,
    ar: "من الذي بشّر بقدوم النبي محمد ﷺ وكان قبله مباشرة؟",
    it: "Chi annunciò la venuta del Profeta Muhammad (pace e benedizioni su di lui) e lo precedette immediatamente?",
    options: [
      { ar: "عيسى عليه السلام", it: "Gesù (pace su di lui)" },
      { ar: "يوسف عليه السلام", it: "Giuseppe (pace su di lui)" },
      { ar: "سليمان عليه السلام", it: "Salomone (pace su di lui)" }
    ],
    correctIndex: 0
  },
  {
    id: "category-4-question-1",
    sectionId: 4,
    number: 1,
    ar: "من أول من آمن بالنبي ﷺ من الرجال؟",
    it: "Chi fu il primo uomo a credere nel Profeta Muhammad (pace e benedizioni su di lui)?",
    options: [
      { ar: "أبو بكر الصديق رضي الله عنه", it: "Abu Bakr as-Siddiq (che Allah sia soddisfatto di lui)" },
      { ar: "عمر بن الخطاب رضي الله عنه", it: "Umar ibn al-Khattab (che Allah sia soddisfatto di lui)" },
      { ar: "عثمان بن عفان رضي الله عنه", it: "Uthman ibn Affan (che Allah sia soddisfatto di lui)" }
    ],
    correctIndex: 0
  },
  {
    id: "category-4-question-2",
    sectionId: 4,
    number: 2,
    ar: "من أول من آمن من النساء؟",
    it: "Chi fu la prima donna a credere?",
    options: [
      { ar: "عائشة بنت أبي بكر", it: "Aisha bint Abi Bakr" },
      { ar: "خديجة بنت خويلد رضي الله عنها", it: "Khadija bint Khuwaylid (che Allah sia soddisfatta di lei)" },
      { ar: "أسماء بنت أبي بكر", it: "Asma bint Abi Bakr" }
    ],
    correctIndex: 1
  },
  {
    id: "category-4-question-3",
    sectionId: 4,
    number: 3,
    ar: "من أول من آمن من الصبيان؟",
    it: "Chi fu il primo ragazzo a credere?",
    options: [
      { ar: "علي بن أبي طالب رضي الله عنه", it: "Ali ibn Abi Talib (che Allah sia soddisfatto di lui)" },
      { ar: "عبد الله بن عباس", it: "Abdullah ibn Abbas" },
      { ar: "أنس بن مالك", it: "Anas ibn Malik" }
    ],
    correctIndex: 0
  },
  {
    id: "category-4-question-4",
    sectionId: 4,
    number: 4,
    ar: "من هو أول مؤذن في الإسلام؟",
    it: "Chi fu il primo muezzin dell'Islam?",
    options: [
      { ar: "بلال بن رباح رضي الله عنه", it: "Bilal ibn Rabah (che Allah sia soddisfatto di lui)" },
      { ar: "صهيب الرومي", it: "Suhayb ar-Rumi" },
      { ar: "سلمان الفارسي", it: "Salman al-Farisi" }
    ],
    correctIndex: 0
  },
  {
    id: "category-4-question-5",
    sectionId: 4,
    number: 5,
    ar: "من هو أول خليفة في الإسلام؟",
    it: "Chi fu il primo califfo dell'Islam?",
    options: [
      { ar: "عمر بن الخطاب", it: "Umar ibn al-Khattab" },
      { ar: "أبو بكر الصديق رضي الله عنه", it: "Abu Bakr as-Siddiq (che Allah sia soddisfatto di lui)" },
      { ar: "علي بن أبي طالب", it: "Ali ibn Abi Talib" }
    ],
    correctIndex: 1
  },
  {
    id: "category-4-question-6",
    sectionId: 4,
    number: 6,
    ar: "من هو ثاني الخلفاء الراشدين وأول من لقب بأمير المؤمنين؟",
    it: "Chi fu il secondo dei califfi ben guidati e il primo a essere chiamato 'Principe dei credenti'?",
    options: [
      { ar: "عمر بن الخطاب رضي الله عنه", it: "Umar ibn al-Khattab (che Allah sia soddisfatto di lui)" },
      { ar: "عثمان بن عفان رضي الله عنه", it: "Uthman ibn Affan (che Allah sia soddisfatto di lui)" },
      { ar: "علي بن أبي طالب رضي الله عنه", it: "Ali ibn Abi Talib (che Allah sia soddisfatto di lui)" }
    ],
    correctIndex: 0
  },
  {
    id: "category-4-question-7",
    sectionId: 4,
    number: 7,
    ar: "من هو ثالث الخلفاء الراشدين وذو النورين والحيي؟",
    it: "Chi fu il terzo dei califfi ben guidati, noto come 'Dhun-Nurayn' (il possessore delle due luci) e 'al-Hayy' (il pudico)?",
    options: [
      { ar: "عمر بن الخطاب", it: "Umar ibn al-Khattab" },
      { ar: "عثمان بن عفان رضي الله عنه", it: "Uthman ibn Affan (che Allah sia soddisfatto di lui)" },
      { ar: "الزبير بن العوام", it: "az-Zubayr ibn al-Awwam" }
    ],
    correctIndex: 1
  },
  {
    id: "category-4-question-8",
    sectionId: 4,
    number: 8,
    ar: "من هو رابع الخلفاء الراشدين والذي نام في فراش النبي ﷺ ليلة الهجرة؟",
    it: "Chi fu il quarto dei califfi ben guidati, colui che dormì nel letto del Profeta (pace e benedizioni su di lui) la notte dell'emigrazione?",
    options: [
      { ar: "علي بن أبي طالب رضي الله عنه", it: "Ali ibn Abi Talib (che Allah sia soddisfatto di lui)" },
      { ar: "أبو بكر الصديق", it: "Abu Bakr as-Siddiq" },
      { ar: "طلحة بن عبيد الله", it: "Talha ibn Ubaydillah" }
    ],
    correctIndex: 0
  },
  {
    id: "category-4-question-9",
    sectionId: 4,
    number: 9,
    ar: "من هو سيد الشهداء؟",
    it: "Chi è il signore dei martiri?",
    options: [
      { ar: "مصعب بن عمير", it: "Mus'ab ibn Umayr" },
      { ar: "حمزة بن عبد المطلب رضي الله عنه", it: "Hamza ibn Abd al-Muttalib (che Allah sia soddisfatto di lui)" },
      { ar: "جعفر بن أبي طالب", it: "Jafar ibn Abi Talib" }
    ],
    correctIndex: 1
  },
  {
    id: "category-4-question-10",
    sectionId: 4,
    number: 10,
    ar: "من هو أمين الأمة؟",
    it: "Chi è l'uomo di fiducia della comunità (Amin al-Umma)?",
    options: [
      { ar: "أبو عبيدة بن الجراح رضي الله عنه", it: "Abu Ubayda ibn al-Jarrah (che Allah sia soddisfatto di lui)" },
      { ar: "معاذ بن جبل", it: "Mu'adh ibn Jabal" },
      { ar: "سعد بن أبي وقاص", it: "Sa'd ibn Abi Waqqas" }
    ],
    correctIndex: 0
  },
  {
    id: "category-4-question-11",
    sectionId: 4,
    number: 11,
    ar: "من هو صاحب سر رسول الله ﷺ؟",
    it: "Chi è il confidente dei segreti del Messaggero di Allah (pace e benedizioni su di lui)?",
    options: [
      { ar: "حذيفة بن اليمان رضي الله عنه", it: "Hudhayfa ibn al-Yaman (che Allah sia soddisfatto di lui)" },
      { ar: "أبو هريرة", it: "Abu Hurayra" },
      { ar: "زيد بن ثابت", it: "Zayd ibn Thabit" }
    ],
    correctIndex: 0
  },
  {
    id: "category-4-question-12",
    sectionId: 4,
    number: 12,
    ar: "من هو حِبُّ النبي ﷺ والصحابي الذي ذُكر اسمه في القرآن؟",
    it: "Chi è l'amato del Profeta (pace e benedizioni su di lui) e il Compagno il cui nome è menzionato nel Corano?",
    options: [
      { ar: "زيد بن حارثة رضي الله عنه", it: "Zayd ibn Haritha (che Allah sia soddisfatto di lui)" },
      { ar: "خالد بن الوليد", it: "Khalid ibn al-Walid" },
      { ar: "بلال بن رباح", it: "Bilal ibn Rabah" }
    ],
    correctIndex: 0
  },
  {
    id: "category-4-question-13",
    sectionId: 4,
    number: 13,
    ar: "من أول شهيدة في الإسلام؟",
    it: "Chi fu la prima martire dell'Islam?",
    options: [
      { ar: "أسماء بنت أبي بكر", it: "Asma bint Abi Bakr" },
      { ar: "سمية بنت خياط رضي الله عنها", it: "Sumayya bint Khayyat (che Allah sia soddisfatta di lei)" },
      { ar: "نسيبة بنت كعب", it: "Nusayba bint Ka'b" }
    ],
    correctIndex: 1
  },
  {
    id: "category-4-question-14",
    sectionId: 4,
    number: 14,
    ar: "من هو أول سفير في الإسلام؟",
    it: "Chi fu il primo ambasciatore dell'Islam?",
    options: [
      { ar: "مصعب بن عمير رضي الله عنه", it: "Mus'ab ibn Umayr (che Allah sia soddisfatto di lui)" },
      { ar: "عمرو بن العاص", it: "Amr ibn al-As" },
      { ar: "سلمان الفارسي", it: "Salman al-Farisi" }
    ],
    correctIndex: 0
  },
  {
    id: "category-4-question-15",
    sectionId: 4,
    number: 15,
    ar: "من الصحابي الذي دفع له النبي ﷺ مفتاح الكعبة يوم الفتح؟",
    it: "Quale Compagno ricevette dal Profeta (pace e benedizioni su di lui) la chiave della Kaaba il giorno della conquista?",
    options: [
      { ar: "عثمان بن طلحة رضي الله عنه", it: "Uthman ibn Talha (che Allah sia soddisfatto di lui)" },
      { ar: "العباس بن عبد المطلب", it: "al-Abbas ibn Abd al-Muttalib" },
      { ar: "عبد الله بن مسعود", it: "Abdullah ibn Mas'ud" }
    ],
    correctIndex: 0
  },
  {
    id: "category-4-question-16",
    sectionId: 4,
    number: 16,
    ar: "من الصحابي الذي اهتز لموته عرش الرحمن؟",
    it: "Quale Compagno, alla cui morte tremò il Trono del Misericordioso?",
    options: [
      { ar: "سعد بن معاذ رضي الله عنه", it: "Sa'd ibn Mu'adh (che Allah sia soddisfatto di lui)" },
      { ar: "سعد بن أبي وقاص", it: "Sa'd ibn Abi Waqqas" },
      { ar: "حمزة بن عبد المطلب", it: "Hamza ibn Abd al-Muttalib" }
    ],
    correctIndex: 0
  },
  {
    id: "category-4-question-17",
    sectionId: 4,
    number: 17,
    ar: "من الصحابي الذي كان يُلقب بسيف الله؟",
    it: "Quale Compagno era soprannominato 'la spada di Allah'?",
    options: [
      { ar: "خالد بن الوليد رضي الله عنه", it: "Khalid ibn al-Walid (che Allah sia soddisfatto di lui)" },
      { ar: "أبو عبيدة بن الجراح", it: "Abu Ubayda ibn al-Jarrah" },
      { ar: "جعفر بن أبي طالب", it: "Jafar ibn Abi Talib" }
    ],
    correctIndex: 0
  },
  {
    id: "category-4-question-18",
    sectionId: 4,
    number: 18,
    ar: "من الصحابي الذي كانت شهادته تعدل شهادة رجلين؟",
    it: "Quale Compagno aveva una testimonianza che valeva quella di due uomini?",
    options: [
      { ar: "خزيمة بن ثابت رضي الله عنه", it: "Khuzayma ibn Thabit (che Allah sia soddisfatto di lui)" },
      { ar: "زيد بن ثابت", it: "Zayd ibn Thabit" },
      { ar: "عبد الله بن سلام", it: "Abdullah ibn Salam" }
    ],
    correctIndex: 0
  },
  {
    id: "category-4-question-19",
    sectionId: 4,
    number: 19,
    ar: "من الصحابية التي كانت تسمى ذات النطاقين؟",
    it: "Quale Compagna era chiamata 'Dhat an-Nitaqayn' (quella dei due cinturini)?",
    options: [
      { ar: "عائشة بنت أبي بكر", it: "Aisha bint Abi Bakr" },
      { ar: "أسماء بنت أبي بكر رضي الله عنها", it: "Asma bint Abi Bakr (che Allah sia soddisfatta di lei)" },
      { ar: "فاطمة الزهراء", it: "Fatima az-Zahra" }
    ],
    correctIndex: 1
  },
  {
    id: "category-4-question-20",
    sectionId: 4,
    number: 20,
    ar: "من الصحابي الذي كان يسمى ترجمان القرآن؟",
    it: "Quale Compagno era chiamato 'l'interprete del Corano'?",
    options: [
      { ar: "عبد الله بن عباس رضي الله عنهما", it: "Abdullah ibn Abbas (che Allah sia soddisfatto di entrambi)" },
      { ar: "أبو هريرة", it: "Abu Hurayra" },
      { ar: "أنس بن مالك", it: "Anas ibn Malik" }
    ],
    correctIndex: 0
  },
  {
    id: "category-4-question-21",
    sectionId: 4,
    number: 21,
    ar: "من الصحابي الذي كان أعلم الناس بالحلال والحرام؟",
    it: "Quale Compagno era il più sapiente degli uomini in materia di lecito e illecito?",
    options: [
      { ar: "معاذ بن جبل رضي الله عنه", it: "Mu'adh ibn Jabal (che Allah sia soddisfatto di lui)" },
      { ar: "بلال بن رباح", it: "Bilal ibn Rabah" },
      { ar: "صهيب الرومي", it: "Suhayb ar-Rumi" }
    ],
    correctIndex: 0
  },
  {
    id: "category-4-question-22",
    sectionId: 4,
    number: 22,
    ar: "من الصحابي الذي جمع القرآن في عهد أبي بكر؟",
    it: "Quale Compagno raccolse il Corano sotto il califfato di Abu Bakr?",
    options: [
      { ar: "زيد بن ثابت رضي الله عنه", it: "Zayd ibn Thabit (che Allah sia soddisfatto di lui)" },
      { ar: "عبد الله بن عمر", it: "Abdullah ibn Umar" },
      { ar: "خالد بن الوليد", it: "Khalid ibn al-Walid" }
    ],
    correctIndex: 0
  },
  {
    id: "category-4-question-23",
    sectionId: 4,
    number: 23,
    ar: "من الصحابي الذي أرسل لقراءة القرآن في الكوفة؟",
    it: "Quale Compagno fu inviato a Kufa per recitare il Corano?",
    options: [
      { ar: "عبد الله بن مسعود رضي الله عنه", it: "Abdullah ibn Mas'ud (che Allah sia soddisfatto di lui)" },
      { ar: "أبو ذر الغفاري", it: "Abu Dharr al-Ghifari" },
      { ar: "سلمان الفارسي", it: "Salman al-Farisi" }
    ],
    correctIndex: 0
  },
  {
    id: "category-4-question-24",
    sectionId: 4,
    number: 24,
    ar: "من هي المرأة التي ذكر اسمها في القرآن؟",
    it: "Chi è la donna il cui nome è menzionato nel Corano?",
    options: [
      { ar: "آسية امرأة فرعون", it: "Asia, la moglie del Faraone" },
      { ar: "مريم بنت عمران عليها السلام", it: "Maryam bint Imran (la pace sia su di lei)" },
      { ar: "خديجة بنت خويلد", it: "Khadija bint Khuwaylid" }
    ],
    correctIndex: 1
  },
  {
    id: "category-4-question-25",
    sectionId: 4,
    number: 25,
    ar: "من الصحابي الذي كان يكثر الرواية عن النبي ﷺ؟",
    it: "Quale Compagno era tra i più prolifici nel tramandare hadith del Profeta (pace e benedizioni su di lui)?",
    options: [
      { ar: "أبو هريرة رضي الله عنه", it: "Abu Hurayra (che Allah sia soddisfatto di lui)" },
      { ar: "عثمان بن عفان", it: "Uthman ibn Affan" },
      { ar: "سعد بن معاذ", it: "Sa'd ibn Mu'adh" }
    ],
    correctIndex: 0
  },
  {
    id: "category-4-question-26",
    sectionId: 4,
    number: 26,
    ar: "بماذا لقب جعفر بن أبي طالب رضي الله عنه؟",
    it: "Con quale soprannome fu chiamato Jafar ibn Abi Talib (che Allah sia soddisfatto di lui)?",
    options: [
      { ar: "جعفر الطيار", it: "Jafar at-Tayyar (il volatore)" },
      { ar: "ذو النورين", it: "Dhun-Nurayn (il possessore delle due luci)" },
      { ar: "الفاروق", it: "al-Faruq (il discriminatore)" }
    ],
    correctIndex: 0
  },
  {
    id: "category-5-question-1",
    sectionId: 5,
    number: 1,
    ar: "كم عدد سور المصحف الشريف؟",
    it: "Quante sono le sure del Nobile Corano?",
    options: [
      { ar: "110 سور", it: "110 sure" },
      { ar: "114 سورة", it: "114 sure" },
      { ar: "120 سورة", it: "120 sure" }
    ],
    correctIndex: 1
  },
  {
    id: "category-5-question-2",
    sectionId: 5,
    number: 2,
    ar: "ما أول سورة وأعظم سورة في المصحف؟",
    it: "Qual è la prima sura e la più grande del Corano?",
    options: [
      { ar: "سورة البقرة", it: "la sura Al-Baqara" },
      { ar: "سورة الفاتحة", it: "la sura Al-Fatiha" },
      { ar: "سورة الإخلاص", it: "la sura Al-Ikhlas" }
    ],
    correctIndex: 1
  },
  {
    id: "category-5-question-3",
    sectionId: 5,
    number: 3,
    ar: "ما آخر سورة في القرآن الكريم؟",
    it: "Qual è l'ultima sura del Nobile Corano?",
    options: [
      { ar: "سورة الفلق", it: "la sura Al-Falaq" },
      { ar: "سورة الناس", it: "la sura An-Nas" },
      { ar: "سورة النصر", it: "la sura An-Nasr" }
    ],
    correctIndex: 1
  },
  {
    id: "category-5-question-4",
    sectionId: 5,
    number: 4,
    ar: "ما أعظم آية في القرآن وفي أي سورة تقع؟",
    it: "Qual è il versetto più grande del Corano e in quale sura si trova?",
    options: [
      { ar: "آية الكرسي في سورة البقرة", it: "il versetto del Trono nella sura Al-Baqara" },
      { ar: "آية الدين في سورة آل عمران", it: "il versetto del Debito nella sura Al Imran" },
      { ar: "آية النور في سورة النساء", it: "il versetto della Luce nella sura An-Nisa" }
    ],
    correctIndex: 0
  },
  {
    id: "category-5-question-5",
    sectionId: 5,
    number: 5,
    ar: "ما أول آية نزلت من القرآن؟",
    it: "Qual è il primo versetto rivelato del Corano?",
    options: [
      { ar: "﴿اقرأ باسم ربك الذي خلق﴾", it: "«Leggi! Nel nome del tuo Signore che ha creato»" },
      { ar: "﴿يا أيها المدثر﴾", it: "«O tu che sei avvolto nel mantello»" },
      { ar: "﴿الحمد لله رب العالمين﴾", it: "«La lode appartiene ad Allah, il Signore dei mondi»" }
    ],
    correctIndex: 0
  },
  {
    id: "category-5-question-6",
    sectionId: 5,
    number: 6,
    ar: "ما هي أطول سورة في القرآن؟",
    it: "Qual è la sura più lunga del Corano?",
    options: [
      { ar: "سورة آل عمران", it: "la sura Al Imran" },
      { ar: "سورة البقرة", it: "la sura Al-Baqara" },
      { ar: "سورة النساء", it: "la sura An-Nisa" }
    ],
    correctIndex: 1
  },
  {
    id: "category-5-question-7",
    sectionId: 5,
    number: 7,
    ar: "ما أقصر سورة في القرآن؟",
    it: "Qual è la sura più corta del Corano?",
    options: [
      { ar: "سورة العصر", it: "la sura Al-Asr" },
      { ar: "سورة الكوثر", it: "la sura Al-Kawthar" },
      { ar: "سورة الإخلاص", it: "la sura Al-Ikhlas" }
    ],
    correctIndex: 1
  },
  {
    id: "category-5-question-8",
    sectionId: 5,
    number: 8,
    ar: "ما السورة التي لا بسملة فيها؟",
    it: "Qual è la sura che non contiene la basmala?",
    options: [
      { ar: "سورة التوبة", it: "la sura At-Tawba" },
      { ar: "سورة الأنفال", it: "la sura Al-Anfal" },
      { ar: "سورة هود", it: "la sura Hud" }
    ],
    correctIndex: 0
  },
  {
    id: "category-5-question-9",
    sectionId: 5,
    number: 9,
    ar: "ما السورة التي ذُكرت فيها البسملة مرتين؟",
    it: "Qual è la sura in cui la basmala è menzionata due volte?",
    options: [
      { ar: "سورة النحل", it: "la sura An-Nahl" },
      { ar: "سورة النمل", it: "la sura An-Naml" },
      { ar: "سورة القصص", it: "la sura Al-Qasas" }
    ],
    correctIndex: 1
  },
  {
    id: "category-5-question-10",
    sectionId: 5,
    number: 10,
    ar: "ما السورة التي تسمى «المنجية»؟",
    it: "Qual è la sura chiamata «la Salvatrice»?",
    options: [
      { ar: "سورة يس", it: "la sura Ya-Sin" },
      { ar: "سورة الملك", it: "la sura Al-Mulk" },
      { ar: "سورة الواقعة", it: "la sura Al-Waqi'a" }
    ],
    correctIndex: 1
  },
  {
    id: "category-5-question-11",
    sectionId: 5,
    number: 11,
    ar: "في أي سورة وردت آية الوضوء؟",
    it: "In quale sura è menzionato il versetto dell'abluzione?",
    options: [
      { ar: "سورة المائدة", it: "la sura Al-Ma'ida" },
      { ar: "سورة البقرة", it: "la sura Al-Baqara" },
      { ar: "سورة الأنعام", it: "la sura Al-An'am" }
    ],
    correctIndex: 0
  },
  {
    id: "category-5-question-12",
    sectionId: 5,
    number: 12,
    ar: "ما السورة التي تحتوي على سجدتين؟",
    it: "Qual è la sura che contiene due prosternazioni?",
    options: [
      { ar: "سورة السجدة", it: "la sura As-Sajda" },
      { ar: "سورة الحج", it: "la sura Al-Hajj" },
      { ar: "سورة فصلت", it: "la sura Fussilat" }
    ],
    correctIndex: 1
  },
  {
    id: "category-5-question-13",
    sectionId: 5,
    number: 13,
    ar: "في أي شهر وفي أي ليلة نزل القرآن؟",
    it: "In quale mese e in quale notte è stato rivelato il Corano?",
    options: [
      { ar: "شهر رمضان في ليلة القدر", it: "nel mese di Ramadan, nella Notte del Destino" },
      { ar: "شهر شعبان في ليلة النصف", it: "nel mese di Sha'ban, nella notte di metà mese" },
      { ar: "شهر ذي الحجة في يوم عرفة", it: "nel mese di Dhu al-Hijja, nel giorno di Arafa" }
    ],
    correctIndex: 0
  },
  {
    id: "category-5-question-14",
    sectionId: 5,
    number: 14,
    ar: "كم عدد أجزاء القرآن الكريم وأحزابه؟",
    it: "Quanti sono i juz' e gli ahzab del Nobile Corano?",
    options: [
      { ar: "20 جزءًا و40 حزبًا", it: "20 juz' e 40 hizb" },
      { ar: "30 جزءًا و60 حزبًا", it: "30 juz' e 60 hizb" },
      { ar: "40 جزءًا و80 حزبًا", it: "40 juz' e 80 hizb" }
    ],
    correctIndex: 1
  },
  {
    id: "category-5-question-15",
    sectionId: 5,
    number: 15,
    ar: "كم دام نزول القرآن الكريم؟",
    it: "Quanto è durata la rivelazione del Nobile Corano?",
    options: [
      { ar: "عشر سنوات", it: "10 anni" },
      { ar: "ثلاث وعشرون سنة", it: "23 anni" },
      { ar: "ثلاثون سنة", it: "30 anni" }
    ],
    correctIndex: 1
  },
  {
    id: "category-5-question-16",
    sectionId: 5,
    number: 16,
    ar: "من هو الملك الموكل بتنزيل القرآن؟",
    it: "Chi è l'angelo incaricato della rivelazione del Corano?",
    options: [
      { ar: "جبريل عليه السلام", it: "Jibril (Gabriele), la pace su di lui" },
      { ar: "ميكائيل عليه السلام", it: "Mika'il (Michele), la pace su di lui" },
      { ar: "إسرافيل عليه السلام", it: "Israfil, la pace su di lui" }
    ],
    correctIndex: 0
  },
  {
    id: "category-6-question-1",
    sectionId: 6,
    number: 1,
    ar: "كم أنواع الطهارة؟",
    it: "Quanti tipi di purezza rituale (taharah) esistono?",
    options: [
      { ar: "نوعان: حسية ومعنوية", it: "Due tipi: materiale e spirituale" },
      { ar: "ثلاثة أنواع", it: "Tre tipi" },
      { ar: "نوع واحد", it: "Un solo tipo" }
    ],
    correctIndex: 0
  },
  {
    id: "category-6-question-2",
    sectionId: 6,
    number: 2,
    ar: "بماذا تصح الطهارة؟",
    it: "Con che cosa si ottiene la purezza rituale?",
    options: [
      { ar: "بالماء الطاهر أو التيمم عند انعدام الماء", it: "Con acqua pura o con il tayammum in mancanza d'acqua" },
      { ar: "بأي سائل", it: "Con qualsiasi liquido" },
      { ar: "بالعطر فقط", it: "Solo con il profumo" }
    ],
    correctIndex: 0
  },
  {
    id: "category-6-question-3",
    sectionId: 6,
    number: 3,
    ar: "هل يصح الغسل بماء البحر؟",
    it: "È valido il ghusl (bagno rituale) con l'acqua di mare?",
    options: [
      { ar: "لا يصح لأنه مالح", it: "No, non è valido perché è salata" },
      { ar: "نعم، هو الطهور ماؤه الحل ميتته", it: "Sì: la sua acqua è purificante e ciò che vi muore è lecito" },
      { ar: "يكره فقط", it: "È soltanto riprovevole (makruh)" }
    ],
    correctIndex: 1
  },
  {
    id: "category-6-question-4",
    sectionId: 6,
    number: 4,
    ar: "هل يصح الغسل أو الوضوء دون نية؟",
    it: "Sono validi il ghusl o l'abluzione (wudu) senza l'intenzione?",
    options: [
      { ar: "نعم يصح", it: "Sì, sono validi" },
      { ar: "لا، لا بد من النية", it: "No, è necessaria l'intenzione" },
      { ar: "يصح في الصيف فقط", it: "Sono validi solo d'estate" }
    ],
    correctIndex: 1
  },
  {
    id: "category-6-question-5",
    sectionId: 6,
    number: 5,
    ar: "ما حكم من ترك بقعة من أعضاء الوضوء لم يصلها الماء؟",
    it: "Qual è il giudizio su chi lascia una zona delle membra dell'abluzione (wudu) che l'acqua non ha raggiunto?",
    options: [
      { ar: "يصح وضوؤه", it: "La sua abluzione è valida" },
      { ar: "لا يصح وضوؤه", it: "La sua abluzione non è valida" },
      { ar: "يعيد الصلاة فقط", it: "Ripete soltanto la preghiera" }
    ],
    correctIndex: 1
  },
  {
    id: "category-6-question-6",
    sectionId: 6,
    number: 6,
    ar: "كم مرة يُمسح الرأس في الوضوء؟",
    it: "Quante volte si passa la mano bagnata sulla testa durante l'abluzione (wudu)?",
    options: [
      { ar: "مرة واحدة", it: "Una volta" },
      { ar: "ثلاث مرات", it: "Tre volte" },
      { ar: "مرتان", it: "Due volte" }
    ],
    correctIndex: 0
  },
  {
    id: "category-6-question-7",
    sectionId: 6,
    number: 7,
    ar: "ما مدة المسح على الخفين للمقيم وللمسافر؟",
    it: "Quanto dura il masah sui calzini di cuoio per chi risiede e per il viaggiatore?",
    options: [
      { ar: "يوم وليلة للمقيم، وثلاثة أيام للمسافر", it: "Un giorno e una notte per chi risiede, e tre giorni per il viaggiatore" },
      { ar: "ثلاثة أيام للمقيم، وأسبوع للمسافر", it: "Tre giorni per chi risiede, e una settimana per il viaggiatore" },
      { ar: "يومان للجميع", it: "Due giorni per tutti" }
    ],
    correctIndex: 0
  },
  {
    id: "category-6-question-8",
    sectionId: 6,
    number: 8,
    ar: "بماذا يصح التيمم؟",
    it: "Con che cosa è valido il tayammum?",
    options: [
      { ar: "بالتراب والحجر والرمل", it: "Con terra, pietra e sabbia" },
      { ar: "بالخشب فقط", it: "Solo con il legno" },
      { ar: "بالورق", it: "Con la carta" }
    ],
    correctIndex: 0
  },
  {
    id: "category-7-question-1",
    sectionId: 7,
    number: 1,
    ar: "كم عدد الصلوات المفروضة في اليوم والليلة؟",
    it: "Quante sono le preghiere obbligatorie nel giorno e nella notte?",
    options: [
      { ar: "ثلاث صلوات", it: "3 preghiere" },
      { ar: "خمس صلوات", it: "5 preghiere" },
      { ar: "سبع صلوات", it: "7 preghiere" }
    ],
    correctIndex: 1
  },
  {
    id: "category-7-question-2",
    sectionId: 7,
    number: 2,
    ar: "في أي ليلة فُرضت الصلاة؟",
    it: "In quale notte fu resa obbligatoria la preghiera?",
    options: [
      { ar: "ليلة القدر", it: "La notte del Destino" },
      { ar: "ليلة الإسراء والمعراج", it: "La notte dell'Isra e del Mi'raj" },
      { ar: "ليلة الهجرة", it: "La notte dell'Egira" }
    ],
    correctIndex: 1
  },
  {
    id: "category-7-question-3",
    sectionId: 7,
    number: 3,
    ar: "ما هي الصلاة الوسطى؟",
    it: "Qual è la preghiera centrale?",
    options: [
      { ar: "صلاة الظهر", it: "La preghiera di Zuhr" },
      { ar: "صلاة العصر", it: "La preghiera di Asr" },
      { ar: "صلاة الفجر", it: "La preghiera di Fajr" }
    ],
    correctIndex: 1
  },
  {
    id: "category-7-question-4",
    sectionId: 7,
    number: 4,
    ar: "كم عدد أعضاء السجود؟",
    it: "Quanti sono gli arti coinvolti nella prosternazione (sujud)?",
    options: [
      { ar: "خمسة", it: "5" },
      { ar: "سبعة", it: "7" },
      { ar: "ثمانية", it: "8" }
    ],
    correctIndex: 1
  },
  {
    id: "category-7-question-5",
    sectionId: 7,
    number: 5,
    ar: "ما أول ما يُسأل عنه العبد يوم القيامة؟",
    it: "Qual è la prima cosa di cui il servo sarà interrogato nel Giorno della Resurrezione?",
    options: [
      { ar: "الصيام", it: "Il digiuno" },
      { ar: "الصلاة", it: "La preghiera (salat)" },
      { ar: "الزكاة", it: "La zakat" }
    ],
    correctIndex: 1
  },
  {
    id: "category-7-question-6",
    sectionId: 7,
    number: 6,
    ar: "ماذا يُقال في الركوع وفي السجود؟",
    it: "Cosa si dice nell'inchino (ruku') e nella prosternazione (sujud)?",
    options: [
      { ar: "سبحان ربي العظيم في الركوع، وسبحان ربي الأعلى في السجود", it: "«Gloria al mio Signore l'Immenso» nell'inchino, e «Gloria al mio Signore l'Altissimo» nella prosternazione" },
      { ar: "الله أكبر في الاثنين فقط", it: "Solo «Allah è il più grande» in entrambi" },
      { ar: "سبحان ربي الأعلى في الركوع، والعظيم في السجود", it: "«Gloria al mio Signore l'Altissimo» nell'inchino, e «Gloria al mio Signore l'Immenso» nella prosternazione" }
    ],
    correctIndex: 0
  },
  {
    id: "category-7-question-7",
    sectionId: 7,
    number: 7,
    ar: "ما فضل صلاة الجماعة على صلاة الفذ؟",
    it: "Qual è il merito della preghiera in congregazione rispetto a quella solitaria?",
    options: [
      { ar: "سبع درجات", it: "7 gradi" },
      { ar: "سبع وعشرون درجة", it: "27 gradi" },
      { ar: "عشر درجات", it: "10 gradi" }
    ],
    correctIndex: 1
  },
  {
    id: "category-7-question-8",
    sectionId: 7,
    number: 8,
    ar: "ما فضل الصلاة في المسجد الحرام، والنبوي، والأقصى؟",
    it: "Qual è il merito della preghiera nella Moschea Sacra, nella Moschea del Profeta e nella Moschea al-Aqsa?",
    options: [
      { ar: "مائة ألف، وألف، وخمسمائة صلاة", it: "100.000, 1.000 e 500 preghiere" },
      { ar: "ألف، ومائة، وخمسون صلاة", it: "1.000, 100 e 50 preghiere" },
      { ar: "متساوية في الأجر", it: "Sono uguali quanto a ricompensa" }
    ],
    correctIndex: 0
  },
  {
    id: "category-7-question-9",
    sectionId: 7,
    number: 9,
    ar: "ما الصلاة التي لا ركوع فيها ولا سجود؟",
    it: "Qual è la preghiera che non prevede né inchino né prosternazione?",
    options: [
      { ar: "صلاة الكسوف", it: "La preghiera dell'eclissi" },
      { ar: "صلاة الجنازة", it: "La preghiera funebre" },
      { ar: "صلاة الاستسقاء", it: "La preghiera per la pioggia" }
    ],
    correctIndex: 1
  },
  {
    id: "category-7-question-10",
    sectionId: 7,
    number: 10,
    ar: "كم أقل ركعات صلاة الوتر؟",
    it: "Qual è il numero minimo di rak'a nella preghiera del Witr?",
    options: [
      { ar: "ركعة واحدة", it: "1 rak'a" },
      { ar: "ثلاث ركعات", it: "3 rak'a" },
      { ar: "خمس ركعات", it: "5 rak'a" }
    ],
    correctIndex: 0
  },
  {
    id: "category-8-question-1",
    sectionId: 8,
    number: 1,
    ar: "ما نسبة الزكاة في الأموال النقدية؟",
    it: "Qual è la percentuale della zakat sul denaro contante?",
    options: [
      { ar: "ربع العشر (2.5%)", it: "Un quarto della decima (2,5%)" },
      { ar: "العشر (10%)", it: "La decima (10%)" },
      { ar: "نصف العشر (5%)", it: "Mezza decima (5%)" }
    ],
    correctIndex: 0
  },
  {
    id: "category-8-question-2",
    sectionId: 8,
    number: 2,
    ar: "ما نصاب الزكاة في الذهب؟",
    it: "Qual è la soglia minima (nisab) della zakat sull'oro?",
    options: [
      { ar: "50 غرامًا", it: "50 grammi" },
      { ar: "85 غرامًا", it: "85 grammi" },
      { ar: "100 غرام", it: "100 grammi" }
    ],
    correctIndex: 1
  },
  {
    id: "category-8-question-3",
    sectionId: 8,
    number: 3,
    ar: "كم عدد أصناف المستحقين للزكاة؟",
    it: "Quante sono le categorie di aventi diritto alla zakat?",
    options: [
      { ar: "خمسة", it: "Cinque" },
      { ar: "سبعة", it: "Sette" },
      { ar: "ثمانية", it: "Otto" }
    ],
    correctIndex: 2
  },
  {
    id: "category-9-question-1",
    sectionId: 9,
    number: 1,
    ar: "في أي سنة فُرض الصيام؟",
    it: "In quale anno fu reso obbligatorio il digiuno?",
    options: [
      { ar: "السنة الأولى للهجرة", it: "Il primo anno dell'Egira" },
      { ar: "السنة الثانية للهجرة", it: "Il secondo anno dell'Egira" },
      { ar: "السنة التاسعة للهجرة", it: "Il nono anno dell'Egira" }
    ],
    correctIndex: 1
  },
  {
    id: "category-9-question-2",
    sectionId: 9,
    number: 2,
    ar: "ما الباب الذي يدخل منه الصائمون إلى الجنة؟",
    it: "Da quale porta entrano in Paradiso coloro che digiunano?",
    options: [
      { ar: "باب الصلاة", it: "La porta della preghiera" },
      { ar: "باب الريان", it: "La porta di al-Rayyan" },
      { ar: "باب الصدقة", it: "La porta della carità" }
    ],
    correctIndex: 1
  },
  {
    id: "category-9-question-3",
    sectionId: 9,
    number: 3,
    ar: "ما فضل صوم يوم عرفة لغير الحاج؟",
    it: "Qual è il merito del digiuno nel giorno di Arafa per chi non è pellegrino?",
    options: [
      { ar: "يكفر ذنوب سنة", it: "Espia i peccati di un anno" },
      { ar: "يكفر ذنوب سنتين", it: "Espia i peccati di due anni" },
      { ar: "كصيام الدهر", it: "È come il digiuno di un'intera vita" }
    ],
    correctIndex: 1
  },
  {
    id: "category-9-question-4",
    sectionId: 9,
    number: 4,
    ar: "ما حكم من أكل ناسيًا في نهار رمضان؟",
    it: "Qual è la norma per chi mangia per dimenticanza durante il giorno di Ramadan?",
    options: [
      { ar: "بطل صومه", it: "Il suo digiuno è invalidato" },
      { ar: "صومه صحيح", it: "Il suo digiuno è valido" },
      { ar: "عليه كفارة", it: "Deve compiere un'espiazione" }
    ],
    correctIndex: 1
  },
  {
    id: "category-10-question-1",
    sectionId: 10,
    number: 1,
    ar: "في أي سنة فُرض الحج؟",
    it: "In quale anno fu reso obbligatorio il pellegrinaggio (hajj)?",
    options: [
      { ar: "السنة التاسعة للهجرة", it: "Il nono anno dopo l'Egira" },
      { ar: "السنة الثانية للهجرة", it: "Il secondo anno dopo l'Egira" },
      { ar: "السنة الخامسة للهجرة", it: "Il quinto anno dopo l'Egira" }
    ],
    correctIndex: 0
  },
  {
    id: "category-10-question-2",
    sectionId: 10,
    number: 2,
    ar: "ما هو «يوم التروية»؟",
    it: "Che cos'è il «giorno della Tarwiya»?",
    options: [
      { ar: "اليوم الثامن من ذي الحجة", it: "L'ottavo giorno di Dhu al-Hijja" },
      { ar: "اليوم التاسع من ذي الحجة", it: "Il nono giorno di Dhu al-Hijja" },
      { ar: "اليوم العاشر من ذي الحجة", it: "Il decimo giorno di Dhu al-Hijja" }
    ],
    correctIndex: 0
  },
  {
    id: "category-10-question-3",
    sectionId: 10,
    number: 3,
    ar: "كم مرة حج النبي ﷺ وما اسم حجته؟",
    it: "Quante volte il Profeta Muhammad, pace e benedizioni su di lui, compì il pellegrinaggio (hajj) e qual è il nome del suo pellegrinaggio?",
    options: [
      { ar: "مرتين", it: "Due volte" },
      { ar: "مرة واحدة (حجة الوداع)", it: "Una volta sola (il pellegrinaggio dell'addio)" },
      { ar: "ثلاث مرات", it: "Tre volte" }
    ],
    correctIndex: 1
  },
  {
    id: "category-11-question-1",
    sectionId: 11,
    number: 1,
    ar: "كم حسنة في قول «السلام عليكم ورحمة الله وبركاته»؟",
    it: "Quante buone azioni si ottengono dicendo «La pace sia su di voi, la misericordia di Allah e le Sue benedizioni»?",
    options: [
      { ar: "عشر حسنات", it: "Dieci buone azioni" },
      { ar: "عشرون حسنة", it: "Venti buone azioni" },
      { ar: "ثلاثون حسنة", it: "Trenta buone azioni" }
    ],
    correctIndex: 2
  },
  {
    id: "category-11-question-2",
    sectionId: 11,
    number: 2,
    ar: "ماذا نقول عند الخروج من الحمام؟",
    it: "Cosa diciamo quando usciamo dal bagno?",
    options: [
      { ar: "غفرانك", it: "Ti chiedo perdono, o Allah" },
      { ar: "بسم الله", it: "Nel nome di Allah" },
      { ar: "الحمد لله", it: "Lode ad Allah" }
    ],
    correctIndex: 0
  },
  {
    id: "category-11-question-3",
    sectionId: 11,
    number: 3,
    ar: "ماذا نقول إذا نسينا التسمية قبل الأكل؟",
    it: "Cosa diciamo se dimentichiamo di dire «Nel nome di Allah» prima di mangiare?",
    options: [
      { ar: "بسم الله أوله وآخره", it: "Nel nome di Allah, all'inizio e alla fine" },
      { ar: "أستغفر الله", it: "Chiedo perdono ad Allah" },
      { ar: "لا نقول شيئًا", it: "Non diciamo nulla" }
    ],
    correctIndex: 0
  },
  {
    id: "category-12-question-1",
    sectionId: 12,
    number: 1,
    ar: "مِمَّ خُلقت الملائكة؟",
    it: "Da cosa sono stati creati gli angeli?",
    options: [
      { ar: "من نور", it: "Dalla luce" },
      { ar: "من تراب", it: "Dalla terra" },
      { ar: "من نار", it: "Dal fuoco" }
    ],
    correctIndex: 0
  },
  {
    id: "category-12-question-2",
    sectionId: 12,
    number: 2,
    ar: "من الملك الموكل بالمطر؟",
    it: "Qual è l'angelo incaricato della pioggia?",
    options: [
      { ar: "جبريل عليه السلام", it: "Jibril (Gabriele), pace su di lui" },
      { ar: "ميكائيل عليه السلام", it: "Mika'il (Michele), pace su di lui" },
      { ar: "إسرافيل عليه السلام", it: "Israfil, pace su di lui" }
    ],
    correctIndex: 1
  },
  {
    id: "category-12-question-3",
    sectionId: 12,
    number: 3,
    ar: "من خازن النار ومن الموكل بالجنة؟",
    it: "Chi è il custode dell'Inferno e chi è l'angelo incaricato del Paradiso?",
    options: [
      { ar: "مالك خازن النار، ورضوان خازن الجنة", it: "Malik, custode dell'Inferno, e Ridwan, custode del Paradiso" },
      { ar: "رضوان خازن النار، ومالك خازن الجنة", it: "Ridwan, custode dell'Inferno, e Malik, custode del Paradiso" },
      { ar: "منكر ونكير", it: "Munkar e Nakir" }
    ],
    correctIndex: 0
  },
  {
    id: "category-13-question-1",
    sectionId: 13,
    number: 1,
    ar: "من هما الملكان اللذان يسألان الميت في قبره؟",
    it: "Chi sono i due angeli che interrogano il defunto nella sua tomba?",
    options: [
      { ar: "منكر ونكير", it: "Munkar e Nakir" },
      { ar: "هاروت وماروت", it: "Harut e Marut" },
      { ar: "جبريل وميكائيل", it: "Jibril (Gabriele) e Mika'il (Michele)" }
    ],
    correctIndex: 0
  },
  {
    id: "category-13-question-2",
    sectionId: 13,
    number: 2,
    ar: "ما أعلى درجة في الجنة؟",
    it: "Qual è il grado più alto del Paradiso?",
    options: [
      { ar: "الفردوس الأعلى", it: "Il Firdaws supremo" },
      { ar: "دار السلام", it: "La dimora della pace" },
      { ar: "جنة المأوى", it: "Il giardino del rifugio" }
    ],
    correctIndex: 0
  },
  {
    id: "category-13-question-3",
    sectionId: 13,
    number: 3,
    ar: "ما هي أعظم نعمة في الجنة؟",
    it: "Qual è la più grande benedizione del Paradiso?",
    options: [
      { ar: "الأنهار والقصور", it: "I fiumi e i palazzi" },
      { ar: "رؤية وجه الله تعالى", it: "La visione del volto di Allah l'Altissimo" },
      { ar: "الفواكه المتنوعة", it: "I frutti assortiti" }
    ],
    correctIndex: 1
  },
  {
    id: "category-14-question-1",
    sectionId: 14,
    number: 1,
    ar: "ما أصح كتب الحديث؟",
    it: "Quali sono i libri di hadith più autentici?",
    options: [
      { ar: "صحيح البخاري ثم صحيح مسلم", it: "Sahih al-Bukhari, poi Sahih Muslim" },
      { ar: "سنن أبي داود والترمذي", it: "Sunan di Abu Dawud e di al-Tirmidhi" },
      { ar: "موطأ مالك", it: "Muwatta di Malik" }
    ],
    correctIndex: 0
  },
  {
    id: "category-14-question-2",
    sectionId: 14,
    number: 2,
    ar: "ما المقصود بالحديث القدسي؟",
    it: "Che cosa si intende per hadith qudsi?",
    options: [
      { ar: "كلام الله تعالى بلفظ النبي ﷺ", it: "Le parole di Allah l'Altissimo nella formulazione del Profeta, pace e benedizioni su di lui" },
      { ar: "كلام الصحابة", it: "Le parole dei Compagni" },
      { ar: "كلام الفقهاء", it: "Le parole dei giuristi" }
    ],
    correctIndex: 0
  }
];
