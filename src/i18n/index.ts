// Every word on the site, in Hausa (default), English and Arabic.
// Hausa lives at /, English at /en/, Arabic at /ar/. Page slugs stay the same in every language.

export const langs = ['ha', 'en', 'ar'] as const;
export type Lang = (typeof langs)[number];

export const dateLocale: Record<Lang, string> = { ha: 'ha', en: 'en-GB', ar: 'ar' };

// For getStaticPaths: one page per language (Hausa has no prefix).
export const langPaths = () => langs.map((lang) => ({ params: { lang: lang === 'ha' ? undefined : lang }, props: { lang } }));

export function langFromUrl(url: URL): Lang {
  const first = url.pathname.split('/')[1];
  return first === 'en' || first === 'ar' ? first : 'ha';
}

// '/bidiyo' in English -> '/en/bidiyo'. Hashes are kept: '/#tarihi' -> '/en/#tarihi'.
export function localize(path: string, lang: Lang) {
  if (lang === 'ha') return path;
  return path === '/' || path.startsWith('/#') ? `/${lang}${path}` : `/${lang}${path}`;
}

// The same page in another language.
export function switchLang(url: URL, to: Lang) {
  const bare = url.pathname.replace(/^\/(en|ar)(?=\/|$)/, '') || '/';
  return localize(bare, to);
}

const ha = {
  name: 'Dr. Abdullah Muhammad Getso',
  short: 'Dr. Abdullah Getso',
  role: 'Masanin Addinin Musulunci',
  description:
    'Dr. Abdullah Muhammad Getso: masani na addinin Musulunci, malami, kuma marubuci daga Kano. Tarihin rayuwarsa, littattafansa da karatuttukansa.',
  langNames: { ha: 'Hausa', en: 'Turanci', ar: 'Larabci' },
  nav: { home: 'Gida', bio: 'Tarihi', videos: 'Bidiyo', books: 'Littattafai', contact: 'Tuntuɓa' },
  ui: {
    skip: 'Tsallaka zuwa abin ciki',
    menuOpen: 'Buɗe menu',
    menuClose: 'Rufe menu',
    mainMenu: 'Babban menu',
    footerMenu: 'Menu na ƙasa',
    social: 'Kafafen sada zumunta',
    theme: 'Yanayin launi',
    themeSystem: 'Bi na na’ura',
    themeLight: 'Haske',
    themeDark: 'Duhu',
    themeLabel: 'Launi',
    language: 'Harshe',
    play: 'Kunna',
  },
  hero: {
    eyebrow: 'Malami · Marubuci · Mai bincike',
    lead: 'Masani na addinin Musulunci, malami, kuma marubuci. Yana koyarwa da bincike a Kano.',
    readBio: 'Karanta tarihinsa',
    watch: 'Kalli karatuttuka',
  },
  facts: [
    { k: 'PhD', v: 'Nazarin Musulunci, 2013' },
    { k: 'Madina', v: 'Jami’ar Islamiyya, 1993 – 1997' },
    { k: 'Kano', v: 'Cibiyar Imam al-Bukhari' },
  ],
  bio: {
    title: 'Tarihin rayuwa',
    lead: 'Asalinsa, karatunsa da ayyukansa.',
    photoAlt: 'Dr. Abdullah Getso yana karantarwa a masallaci',
    origin: {
      h: 'Sunansa da asalinsa',
      p: 'Sunansa shi ne Abdullah ɗan Muhammad ɗan Uthman ɗan Ali ɗan Sabo ɗan Sulaiman wanda aka fi sani da “Gankai” saboda ƙauyen da yake daga cikin garin Katsina. Sulaiman shi ne wanda ya yi hijira da jama’arsa da dabbobinsa daga jihar Katsina, suka zauna a ƙauyen “Talangash” da ke cikin lardin Gwarzo na jihar Kano a yanzu.',
    },
    names: {
      h: 'Lakabi da farkon karatu',
      p: 'An fi saninsa da kunyarsa Abu Jabir da Abu Abdurrahman. Lakabinsa shi ne “Getso”, sunan ƙauyen da Alhaji Khamis (Allah ya jikansa) yake zaune. Ya fara karatun Alƙur’ani da ilimin addini tun yana ƙarami a ƙauyensu Talangash.',
    },
    study: {
      h: 'Ilimi',
      items: [
        { when: '1985 – 1991', what: 'Makarantar Kimiyyar Larabci ta Kano' },
        { when: '1993 – 1997', what: 'Jami’ar Islamiyya ta Madina: digiri na farko a fannin Shari’a' },
        { when: '2004', what: 'Digiri na biyu a fannin Nazarin Musulunci' },
        { when: '2013', what: 'Digiri na uku (PhD) a fannin Nazarin Musulunci' },
      ],
    },
    work: {
      h: 'Ayyukansa',
      p: 'Ya yi aiki a matsayin malami a Kwalejin Shari’a da Dokoki ta Ringim, jihar Jigawa. A yanzu yana ci gaba da bincike da koyarwa a Cibiyar Bincike da Fassara ta Imam al-Bukhari ta Kano.',
    },
  },
  latest: { title: 'Sabbin karatuttuka', lead: 'Bidiyo na baya-bayan nan daga tashar YouTube ta Malam.', all: 'Dukkan bidiyo' },
  videos: {
    title: 'Bidiyo',
    description: 'Dukkan karatuttuka, wa’azi da jerin bidiyo na Dr. Abdullah Getso.',
    lead: 'Karatuttuka da wa’azi daga tashar YouTube ta Malam.',
    channel: 'Tashar YouTube',
    playlists: 'Jerin karatuttuka',
    newest: 'Sabbin bidiyo',
    empty: 'Ba a samu bidiyo ba a yanzu. Duba tashar YouTube.',
    more: 'Nuna ƙari',
    back: 'Dukkan bidiyo',
    count: (n: number) => `${n} bidiyo`,
    openYt: 'Buɗe a YouTube',
    listOf: 'Jerin bidiyo',
  },
  books: {
    title: 'Littattafai',
    description: 'Littattafan da Dr. Abdullah Getso ke karantarwa: karanta ko sauke su kyauta.',
    lead: 'Littattafan da Malam ke karantarwa. Karanta ko sauke su kyauta.',
    homeTitle: 'Littattafan karatu',
    all: 'Dukkan littattafai',
    open: 'Karanta',
    download: 'Sauke',
    empty: 'Ana shirya littattafai. Za su bayyana a nan ba da jimawa ba.',
  },
  contact: {
    title: 'Tuntuɓa',
    lead: 'Don tuntuɓar Malam Abdullah ko neman karatuttukansa.',
    place: 'Wuri',
    phone: 'Waya',
    email: 'Imel',
    address: 'Cibiyar Imam al-Bukhari ta Bincike da Fassara, Kano, Nijeriya',
  },
  footer: { about: 'Masani na addinin Musulunci, malami, kuma marubuci. Yana koyarwa da bincike a Kano.' },
  notFound: { title: 'Ba a samu shafin ba', lead: 'Shafin da kake nema ba ya nan, ko an canja masa adireshi.', home: 'Koma gida' },
};

export type Dict = typeof ha;

const en: Dict = {
  name: 'Dr. Abdullah Muhammad Getso',
  short: 'Dr. Abdullah Getso',
  role: 'Islamic scholar',
  description:
    'Dr. Abdullah Muhammad Getso: Islamic scholar, teacher and author from Kano. His life, his books and his lectures.',
  langNames: { ha: 'Hausa', en: 'English', ar: 'Arabic' },
  nav: { home: 'Home', bio: 'Biography', videos: 'Videos', books: 'Books', contact: 'Contact' },
  ui: {
    skip: 'Skip to content',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    mainMenu: 'Main menu',
    footerMenu: 'Footer menu',
    social: 'Social media',
    theme: 'Colour mode',
    themeSystem: 'Match device',
    themeLight: 'Light',
    themeDark: 'Dark',
    themeLabel: 'Colour',
    language: 'Language',
    play: 'Play',
  },
  hero: {
    eyebrow: 'Teacher · Author · Researcher',
    lead: 'Islamic scholar, teacher and author. He teaches and does research in Kano.',
    readBio: 'Read his biography',
    watch: 'Watch lectures',
  },
  facts: [
    { k: 'PhD', v: 'Islamic Studies, 2013' },
    { k: 'Madinah', v: 'Islamic University, 1993 – 1997' },
    { k: 'Kano', v: 'Imam al-Bukhari Centre' },
  ],
  bio: {
    title: 'Biography',
    lead: 'His origin, his studies and his work.',
    photoAlt: 'Dr. Abdullah Getso teaching in a mosque',
    origin: {
      h: 'Name and origin',
      p: 'His name is Abdullah son of Muhammad son of Uthman son of Ali son of Sabo son of Sulaiman, known as “Gankai” after his village in Katsina. Sulaiman migrated with his people and his livestock from Katsina State and settled in the village of “Talangash”, in what is today the Gwarzo area of Kano State.',
    },
    names: {
      h: 'Names and early learning',
      p: 'He is best known by the kunyas Abu Jabir and Abu Abdurrahman. His title “Getso” is the name of the village where Alhaji Khamis (may Allah have mercy on him) lived. He began learning the Qur’an and the religious sciences as a child in his home village of Talangash.',
    },
    study: {
      h: 'Education',
      items: [
        { when: '1985 – 1991', what: 'School for Arabic Studies, Kano' },
        { when: '1993 – 1997', what: 'Islamic University of Madinah: first degree in Shari’ah' },
        { when: '2004', what: 'Master’s degree in Islamic Studies' },
        { when: '2013', what: 'Doctorate (PhD) in Islamic Studies' },
      ],
    },
    work: {
      h: 'Work',
      p: 'He taught at the College of Shari’ah and Law in Ringim, Jigawa State. Today he continues his research and teaching at the Imam al-Bukhari Centre for Research and Translation in Kano.',
    },
  },
  latest: { title: 'Latest lectures', lead: 'Recent videos from his YouTube channel.', all: 'All videos' },
  videos: {
    title: 'Videos',
    description: 'All lectures, sermons and playlists of Dr. Abdullah Getso.',
    lead: 'Lectures and sermons from his YouTube channel.',
    channel: 'YouTube channel',
    playlists: 'Lecture series',
    newest: 'Latest videos',
    empty: 'No videos found right now. Visit the YouTube channel.',
    more: 'Show more',
    back: 'All videos',
    count: (n: number) => `${n} videos`,
    openYt: 'Open on YouTube',
    listOf: 'Playlist',
  },
  books: {
    title: 'Books',
    description: 'Books taught by Dr. Abdullah Getso: read or download them for free.',
    lead: 'The books he teaches. Read or download them for free.',
    homeTitle: 'Books he teaches',
    all: 'All books',
    open: 'Read',
    download: 'Download',
    empty: 'The books are being prepared. They will appear here soon.',
  },
  contact: {
    title: 'Contact',
    lead: 'To reach Dr. Abdullah or ask about his lectures.',
    place: 'Place',
    phone: 'Phone',
    email: 'Email',
    address: 'Imam al-Bukhari Centre for Research and Translation, Kano, Nigeria',
  },
  footer: { about: 'Islamic scholar, teacher and author. He teaches and does research in Kano.' },
  notFound: { title: 'Page not found', lead: 'The page you are looking for does not exist, or its address has changed.', home: 'Go home' },
};

const ar: Dict = {
  name: 'الدكتور عبد الله محمد غيتسو',
  short: 'د. عبد الله غيتسو',
  role: 'عالم في العلوم الإسلامية',
  description:
    'الدكتور عبد الله محمد غيتسو: عالم في العلوم الإسلامية، ومدرّس، ومؤلّف من كانو. سيرته وكتبه ودروسه.',
  langNames: { ha: 'الهوسا', en: 'الإنجليزية', ar: 'العربية' },
  nav: { home: 'الرئيسية', bio: 'السيرة', videos: 'المرئيات', books: 'الكتب', contact: 'التواصل' },
  ui: {
    skip: 'انتقل إلى المحتوى',
    menuOpen: 'افتح القائمة',
    menuClose: 'أغلق القائمة',
    mainMenu: 'القائمة الرئيسية',
    footerMenu: 'قائمة التذييل',
    social: 'وسائل التواصل',
    theme: 'وضع الألوان',
    themeSystem: 'حسب الجهاز',
    themeLight: 'فاتح',
    themeDark: 'داكن',
    themeLabel: 'الألوان',
    language: 'اللغة',
    play: 'تشغيل',
  },
  hero: {
    eyebrow: 'مدرّس · مؤلّف · باحث',
    lead: 'عالم في العلوم الإسلامية، ومدرّس، ومؤلّف. يعمل في التدريس والبحث في كانو.',
    readBio: 'اقرأ سيرته',
    watch: 'شاهد الدروس',
  },
  facts: [
    { k: 'الدكتوراه', v: 'الدراسات الإسلامية، ٢٠١٣' },
    { k: 'المدينة', v: 'الجامعة الإسلامية، ١٩٩٣ – ١٩٩٧' },
    { k: 'كانو', v: 'مركز الإمام البخاري' },
  ],
  bio: {
    title: 'السيرة',
    lead: 'نسبه، وطلبه للعلم، وأعماله.',
    photoAlt: 'الدكتور عبد الله غيتسو يدرّس في المسجد',
    origin: {
      h: 'اسمه ونسبه',
      p: 'هو عبد الله بن محمد بن عثمان بن علي بن سابو بن سليمان، المعروف بـ«غانكاي» نسبةً إلى قريته في كاتسينا. وسليمان هو الذي هاجر بأهله وماشيته من ولاية كاتسينا، فاستقرّوا في قرية «تالانغاش» التابعة اليوم لمنطقة غوارزو في ولاية كانو.',
    },
    names: {
      h: 'كنيته وبداية طلبه',
      p: 'يُكنى بأبي جابر وأبي عبد الرحمن. ولقبه «غيتسو» وهو اسم القرية التي كان يسكنها الحاج خميس رحمه الله. بدأ حفظ القرآن الكريم وطلب العلوم الشرعية صغيرًا في قريته تالانغاش.',
    },
    study: {
      h: 'تعليمه',
      items: [
        { when: '١٩٨٥ – ١٩٩١', what: 'مدرسة العلوم العربية بكانو' },
        { when: '١٩٩٣ – ١٩٩٧', what: 'الجامعة الإسلامية بالمدينة المنورة: الإجازة العالية في الشريعة' },
        { when: '٢٠٠٤', what: 'الماجستير في الدراسات الإسلامية' },
        { when: '٢٠١٣', what: 'الدكتوراه في الدراسات الإسلامية' },
      ],
    },
    work: {
      h: 'أعماله',
      p: 'عمل مدرّسًا في كلية الشريعة والقانون في رينغيم بولاية جيغاوا، وهو الآن يواصل البحث والتدريس في مركز الإمام البخاري للبحوث والترجمة بكانو.',
    },
  },
  latest: { title: 'أحدث الدروس', lead: 'أحدث المرئيات من قناته على يوتيوب.', all: 'كل المرئيات' },
  videos: {
    title: 'المرئيات',
    description: 'جميع دروس الدكتور عبد الله غيتسو ومواعظه وقوائم تشغيلها.',
    lead: 'الدروس والمواعظ من قناته على يوتيوب.',
    channel: 'قناة يوتيوب',
    playlists: 'سلاسل الدروس',
    newest: 'أحدث المرئيات',
    empty: 'لا توجد مرئيات الآن. زر قناة يوتيوب.',
    more: 'عرض المزيد',
    back: 'كل المرئيات',
    count: (n: number) => `${n.toLocaleString('ar')} مقطعًا`,
    openYt: 'افتح في يوتيوب',
    listOf: 'قائمة تشغيل',
  },
  books: {
    title: 'الكتب',
    description: 'الكتب التي يدرّسها الدكتور عبد الله غيتسو: اقرأها أو حمّلها مجانًا.',
    lead: 'الكتب التي يدرّسها الشيخ. اقرأها أو حمّلها مجانًا.',
    homeTitle: 'كتب الدروس',
    all: 'كل الكتب',
    open: 'اقرأ',
    download: 'تحميل',
    empty: 'يجري إعداد الكتب، وستظهر هنا قريبًا.',
  },
  contact: {
    title: 'التواصل',
    lead: 'للتواصل مع الشيخ عبد الله أو السؤال عن دروسه.',
    place: 'العنوان',
    phone: 'الهاتف',
    email: 'البريد',
    address: 'مركز الإمام البخاري للبحوث والترجمة، كانو، نيجيريا',
  },
  footer: { about: 'عالم في العلوم الإسلامية، ومدرّس، ومؤلّف. يعمل في التدريس والبحث في كانو.' },
  notFound: { title: 'الصفحة غير موجودة', lead: 'الصفحة التي تبحث عنها غير موجودة، أو تغيّر عنوانها.', home: 'العودة إلى الرئيسية' },
};

export const dict: Record<Lang, Dict> = { ha, en, ar };
export const t = (lang: Lang) => dict[lang];
