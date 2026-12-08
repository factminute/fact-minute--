/**
 * Fact Minute (දැනුම මිනිත්තුව) — Official Dataset & LocalStorage State Manager
 * Pure client-side (no Node.js or backend required).
 */

window.FACT_MINUTE_CONFIG = {
  brandName: "දැනුම මිනිත්තුව - Fact Minute",
  shortName: "Fact Minute",
  sinhalaName: "දැනුම මිනිත්තුව",
  tagline: "විනාඩියෙන් දැනුම බෙදා ගන්නා Facebook පිටුව • AI තාක්ෂණයෙන් සෑමදාම අලුත් දෙයක්",
  bio: "ලොව වටා තොරතුරු සහ ඔබ නොදන්නා කරුණු AI තාක්ෂණය ඔස්සේ විනාඩියෙන් දැනගන්න අප හා එක්වන්න 🧠 ... !",
  category: "Education",
  profileImage: "assets/images/fb-profile.jpg",
  coverImage: "assets/images/fb-cover.jpg",
  facebookPageName: "දැනුම මිනිත්තුව - Fact Minute",
  facebookPageUrl: "https://www.facebook.com/share/1A69Ed4NEB/",
  contact: {
    email: "factminute1000@gmail.com",
    phoneDisplay: "+94 70 446 9713",
    phoneRaw: "94704469713",
    messengerName: "දැනුම මිනිත්තුව - Fact Minute"
  },
  stats: {
    followers: "16K+",
    reactions: "109K+",
    avgWatchTime: "0:58"
  }
};

window.DEFAULT_FACT_VIDEOS = [
  {
    id: "reel-travis",
    title: "දරුවෙකු සේ සැදූ චිම්පන්සියා මිනීමරුවෙකු වූ මොහොත! — ට්‍රැවිස්ගේ කතාව",
    category: "Mystery & True Story",
    duration: "0:59",
    views: "61K",
    likes: 4120,
    publishedAt: "2026-12-06",
    thumbnail: "assets/images/reels/reel-04.jpg",
    isReelPoster: true,
    fbUrl: "https://www.facebook.com/share/1A69Ed4NEB/",
    embedUrl: "",
    summary: "මිනිසෙකු ලෙස ගෙදරක හැදී වැඩුණු 'ට්‍රැවිස්' නම් චිම්පන්සියාගේ ඇඟ හිරිවැටෙන සත්‍ය කතාව විනාඩියෙන් දැනගන්න.",
    factPoints: [
      "ට්‍රැවිස් කුඩා කාලයේ සිටම මිනිසුන් සමඟ එකට ජීවත් වූ සුරතල් චිම්පන්සියෙකි.",
      "වනසතුන්ගේ ස්වභාවික ආවේග කිසිදා සම්පූර්ණයෙන් පාලනය කළ නොහැකි බව මෙම සිදුවීමෙන් ඔප්පු විය.",
      "ලොව පුරා නීති රීති වෙනස් කිරීමට මෙම සත්‍ය කතාව හේතු විය."
    ]
  },
  {
    id: "reel-hardjobs",
    title: "ලෝකයේ අමාරුම සහ අමුතුම රැකියා 😱 — සල්ලිද මරණයද?",
    category: "World Wonders",
    duration: "0:58",
    views: "53K",
    likes: 3890,
    publishedAt: "2026-12-05",
    thumbnail: "assets/images/reels/reel-06.jpg",
    isReelPoster: true,
    fbUrl: "https://www.facebook.com/share/1A69Ed4NEB/",
    embedUrl: "",
    summary: "ගිනිකඳු, කුණු කාණු, උස් කුළුණු සහ වනාන්තර මැද ජීවිතය පරදුවට තබා කරන ලොව භයානකම රැකියා කිහිපයක්.",
    factPoints: [
      "සමහර අධි-අවදානම් රැකියාවලදී එක තත්පරයක අතපසුවීමක් ජීවිතයට තර්ජනයක් වේ.",
      "ගිනිකඳු ආශ්‍රිත සල්ෆර් කැණීම් හා ගැඹුරු උමං පිරිසිදු කිරීම් ලොව දුෂ්කරම රැකියා අතර වේ.",
      "ඉහළ වැටුප් ලැබුණත් මෙම රැකියා සඳහා ඉදිරිපත් වන්නේ ඉතා සුළු පිරිසකි."
    ]
  },
  {
    id: "reel-prison",
    title: "ඉර එළියක් කිසිම දිනක සිරකරුවන්ට නොලැබෙන භයානකම බන්ධනාගාරය",
    category: "Mystery & True Story",
    duration: "1:00",
    views: "34K",
    likes: 2740,
    publishedAt: "2026-12-04",
    thumbnail: "assets/images/reels/reel-01.jpg",
    isReelPoster: true,
    fbUrl: "https://www.facebook.com/share/1A69Ed4NEB/",
    embedUrl: "",
    summary: "දැඩි නීති රීති සහ අඳුරු පරිසරය නිසා ලොව කතාබහට ලක්වූ අද්භූත බන්ධනාගාරයේ සැඟවුණු තොරතුරු.",
    factPoints: [
      "මෙහි සිරකරුවන්ට දවසේ වැඩි කාලයක් ස්වභාවික හිරු එළිය දැකීමට අවස්ථාව නොලැබේ.",
      "ලොව දැඩිම ආරක්ෂක ක්‍රමවේද සහිත බන්ධනාගාර පද්ධති අතරට මෙය අයත් වේ.",
      "AI දෘශ්‍ය නිර්මාණ ඔස්සේ එහි සැබෑ පසුබිම විනාඩියෙන් පැහැදිලි කෙරේ."
    ]
  },
  {
    id: "reel-durian-coke",
    title: "දුරියන් කාලා කොකාකෝලා බිව්වොත් මැරෙනවද? — දැනුවත් පරිස්සම් වෙන්න",
    category: "Health & Food",
    duration: "0:54",
    views: "893",
    likes: 410,
    publishedAt: "2026-12-03",
    thumbnail: "assets/images/reels/reel-03.jpg",
    isReelPoster: true,
    fbUrl: "https://www.facebook.com/share/1A69Ed4NEB/",
    embedUrl: "",
    summary: "දුරියන් සමඟ කාබනේටඩ් බීම පානය කිරීම ගැන සමාජයේ පැතිරෙන කතාවේ සැබෑ විද්‍යාත්මක ඇත්ත.",
    factPoints: [
      "දුරියන්වල අඩංගු සල්ෆර් සංයෝග නිසා ආහාර ජීර්ණයේදී වායු හා උණුසුම වැඩි විය හැක.",
      "කාබනේටඩ් බීම සමඟ එක්වීමෙන් දැඩි බඩ පිපුමක් හා අපහසුතාවයක් ඇතිවිය හැකිය.",
      "විශේෂයෙන් හෘද රෝග හෝ රුධිර පීඩනය ඇති අය ප්‍රවේශම් වීම සුදුසුය."
    ]
  },
  {
    id: "reel-world-record",
    title: "පිස්සු හැදෙන ලෝකවාර්තාව! 🍺😱🔥",
    category: "World Wonders",
    duration: "0:52",
    views: "807",
    likes: 365,
    publishedAt: "2026-12-01",
    thumbnail: "assets/images/reels/reel-05.jpg",
    isReelPoster: true,
    fbUrl: "https://www.facebook.com/share/1A69Ed4NEB/",
    embedUrl: "",
    summary: "ඇදහිය නොහැකි ශාරීරික ශක්තියක් තිබූ පුද්ගලයෙකු තැබූ ලොව පුදුම හිතෙන වාර්තාවේ කතාව.",
    factPoints: [
      "සාමාන්‍ය මිනිසෙකුට සිතාගැනීමටත් නොහැකි ප්‍රමාණයක් එක දිගට පානය කළ පුරාවෘත්තය.",
      "ඔහුගේ දැවැන්ත ශරීර ප්‍රමාණය මෙම අසාමාන්‍ය දරාගැනීමට හේතු විය.",
      "විනෝදය මෙන්ම සෞඛ්‍ය අවදානම ගැනත් විනාඩියෙන් දැනුවත් වන්න."
    ]
  },
  {
    id: "reel-weird-foods",
    title: "ලෝකයේ අප්‍රසන්නම සහ අමුතුම කෑම වර්ග! 🤢",
    category: "Health & Food",
    duration: "0:57",
    views: "12.4K",
    likes: 1290,
    publishedAt: "2026-11-29",
    thumbnail: "assets/images/reels/reel-07.jpg",
    isReelPoster: true,
    fbUrl: "https://www.facebook.com/share/1A69Ed4NEB/",
    embedUrl: "",
    summary: "ලෝකයේ විවිධ රටවල සාම්ප්‍රදායිකව අනුභව කරන, දැක්කත් පුදුම හිතෙන අමුතුම ආහාර වර්ග.",
    factPoints: [
      "සමහර රටවල සජීවී කෘමීන් සහිත චීස් වර්ග විශේෂ කෑමක් ලෙස සැලකේ.",
      "පැරණි සංස්කෘතික පුරුදු නිසා අදටත් මෙම ආහාර ජනප්‍රියයි.",
      "සෞඛ්‍ය නීති නිසා සමහර කෑම වර්ග දැන් තහනම් කර ඇත."
    ]
  },
  {
    id: "reel-haircare",
    title: "කොණ්ඩෙ එපාම උන කෙල්ලෙක් නම් මේක Miss කරගන්න එපා",
    category: "Health & Tips",
    duration: "0:55",
    views: "18.2K",
    likes: 1840,
    publishedAt: "2026-11-26",
    thumbnail: "assets/images/reels/reel-08.jpg",
    isReelPoster: true,
    fbUrl: "https://www.facebook.com/share/1A69Ed4NEB/",
    embedUrl: "",
    summary: "හිසකෙස් ගැලවී යාම සහ හිසකෙස් දුර්වල වීම වළක්වා ගැනීමට ගෙදරදීම කළ හැකි සරල ස්වභාවික සත්කාරය.",
    factPoints: [
      "රතු ලූණු සහ ස්වභාවික තෙල් සංයෝගය හිස්කබලේ රුධිර සංසරණය වැඩි කරයි.",
      "රසායනික ද්‍රව්‍ය අඩු ස්වභාවික ක්‍රම මගින් හිසකෙස් ශක්තිමත් වේ.",
      "නිවැරදි භාවිතය විනාඩියෙන් ඉගෙනගන්න."
    ]
  },
  {
    id: "reel-beard",
    title: "රැවුල නෑ කියලා දුකෙන්ද? — අමුද්‍රව්‍ය 02යි මාස 02යි වැඩේ ගොඩ",
    category: "Health & Tips",
    duration: "0:56",
    views: "14.5K",
    likes: 1420,
    publishedAt: "2026-11-23",
    thumbnail: "assets/images/reels/reel-09.jpg",
    isReelPoster: true,
    fbUrl: "https://www.facebook.com/share/1A69Ed4NEB/",
    embedUrl: "",
    summary: "රැවුල වර්ධනයට උදව් වන සරල ස්වභාවික තෙල් වර්ග 02ක් සහ නිවැරදි සම්බාහන ක්‍රමවේදය.",
    factPoints: [
      "එඬරු තෙල් (Castor Oil) සහ පොල් තෙල් නිසි පරිදි භාවිතය කෙස් මුල් පෝෂණය කරයි.",
      "දිනපතා විනාඩි කිහිපයක් සම්බාහනය කිරීමෙන් හොඳ ප්‍රතිඵල ලැබේ.",
      "සමේ අසාත්මිකතා ඇත්නම් පළමුව කුඩා ප්‍රමාණයක් පරීක්ෂා කර බලන්න."
    ]
  },
  {
    id: "reel-stupa",
    title: "වලාකුළු අතරින් දිලිසෙන අද්භූත දසුන — ස්වභාවධර්මයේ විස්මය",
    category: "World Wonders",
    duration: "0:48",
    views: "147",
    likes: 98,
    publishedAt: "2026-11-20",
    thumbnail: "assets/images/reels/reel-02.jpg",
    isReelPoster: true,
    fbUrl: "https://www.facebook.com/share/1A69Ed4NEB/",
    embedUrl: "",
    summary: "මීදුම සහ ආලෝකය එක්වූ විට මැවෙන සිත නිවන අපූරු දර්ශනය සහ එහි පිටුපස ඇති කතාව.",
    factPoints: [
      "ආලෝක වර්තනය සහ මීදුම් ස්ථර නිසා ස්වභාවිකව අහසේ පාවෙන බවක් පෙනේ.",
      "බොහෝ දෙනාගේ ආකර්ෂණය දිනාගත් සුන්දර දසුනකි."
    ]
  },
  {
    id: "reel-mirror-ai",
    title: "කැඩපතෙන් පෙනෙන අමුතුම මායාව — AI කතා මාලාව",
    category: "AI & Mystery",
    duration: "0:53",
    views: "9.8K",
    likes: 880,
    publishedAt: "2026-11-17",
    thumbnail: "assets/images/reels/reel-10.jpg",
    isReelPoster: true,
    fbUrl: "https://www.facebook.com/share/1A69Ed4NEB/",
    embedUrl: "",
    summary: "AI තාක්ෂණය භාවිතයෙන් නිර්මාණය කළ සිත කලඹන කෙටි අභිරහස් කතාවක්.",
    factPoints: [
      "AI Animation ඔස්සේ සිංහලෙන් කියන අලුත්ම කෙටි කතා අත්දැකීම.",
      "ඔබේ අදහසත් Review එකක් විදියට අනිවාර්යයෙන් දාන්න!"
    ]
  },
  {
    id: "reel-beetroot",
    title: "බීට්රූට් සහ සෞඛ්‍ය රහස් — ඔබ නොදත් දේ",
    category: "Health & Food",
    duration: "0:50",
    views: "7.6K",
    likes: 720,
    publishedAt: "2026-11-14",
    thumbnail: "assets/images/reels/reel-11.jpg",
    isReelPoster: true,
    fbUrl: "https://www.facebook.com/share/1A69Ed4NEB/",
    embedUrl: "",
    summary: "බීට්රූට් ආහාරයට ගැනීමෙන් ශරීරයට හා සමට ලැබෙන පුදුමාකාර ප්‍රතිලාභ විනාඩියෙන්.",
    factPoints: [
      "ස්වභාවික නයිට්‍රේට් අඩංගු බැවින් රුධිර පීඩනය පාලනයට උදව් වේ.",
      "ශරීරයේ ශක්තිය හා රුධිර සංසරණය වැඩි දියුණු කරයි."
    ]
  },
  {
    id: "reel-teeth",
    title: "දත් ඇතුලේ හැංගිලා ඉන්න නොපෙනෙන සතුරා! — Dental Fact Minute",
    category: "Health & Food",
    duration: "0:55",
    views: "11.1K",
    likes: 960,
    publishedAt: "2026-11-10",
    thumbnail: "assets/images/reels/reel-12.jpg",
    isReelPoster: true,
    fbUrl: "https://www.facebook.com/share/1A69Ed4NEB/",
    embedUrl: "",
    summary: "දත් දිරායාමට හේතුවන බැක්ටීරියා ක්‍රියාකාරිත්වය AI දෘශ්‍ය රූප හරහා සරලව තේරුම් ගන්න.",
    factPoints: [
      "සීනි සහිත ආහාරවලින් පසු මුඛයේ ඇති බැක්ටීරියා අම්ල නිපදවයි.",
      "නිසි ලෙස දත් මැදීමෙන් දත් එනමලය ආරක්ෂා කරගත හැක."
    ]
  },
  {
    id: "vid-blackhole",
    title: "What Happens If You Fall Into a Black Hole? (කළු කුහරයකට වැටුණොත්?)",
    category: "Space & Cosmos",
    duration: "0:58",
    views: "24.2K",
    likes: 1820,
    publishedAt: "2026-11-06",
    thumbnail: "assets/images/video-thumb-space.jpg",
    isReelPoster: false,
    fbUrl: "https://www.facebook.com/share/1A69Ed4NEB/",
    embedUrl: "",
    summary: "කාලය නවතින තරමට ගුරුත්වාකර්ෂණය වැඩි කළු කුහරයක් ඇතුළත සිදුවන පුදුම භෞතික විද්‍යාව විනාඩියෙන්.",
    factPoints: [
      "Event Horizon එක අසලදී කාලය බාහිර ලෝකයට වඩා ඉතා සෙමින් ගමන් කරයි.",
      "දැඩි ගුරුත්වාකර්ෂණය නිසා Spaghettification සංසිද්ධිය සිදු වේ."
    ]
  },
  {
    id: "vid-pyramids",
    title: "පිරමීඩ ඇතුළේ සැඟවුණු රහස් කුටිය (Great Pyramid Mystery)",
    category: "Mystery & True Story",
    duration: "1:00",
    views: "19.5K",
    likes: 1510,
    publishedAt: "2026-11-02",
    thumbnail: "assets/images/video-thumb-history.jpg",
    isReelPoster: false,
    fbUrl: "https://www.facebook.com/share/1A69Ed4NEB/",
    embedUrl: "",
    summary: "අවුරුදු 4,500ක් පැරණි මහා පිරමීඩය ඇතුළත අංශු ස්කෑනර් මගින් සොයාගත් මීටර් 30ක රහස් කුහරය.",
    factPoints: [
      "ගල් කැඩීමකින් තොරව Cosmic-ray Muon තාක්ෂණයෙන් සොයා ගන්නා ලදී.",
      "මිලියන 2.3ක හුණුගල් කුට්ටිවලින් මෙම පිරමීඩය නිර්මාණය කර ඇත."
    ]
  }
];

window.DEFAULT_FACT_PHOTOS = [
  {
    id: "pho-official-cover",
    title: "දැනුම මිනිත්තුව — Official Facebook Cover & Vision",
    category: "Official Page",
    image: "assets/images/fb-cover.jpg",
    likes: 4520,
    date: "2026-12-06",
    source: "Fact Minute Official",
    caption: "විනාඩියෙන් දැනුම බෙදා ගන්නා Facebook පිටුව — AI තාක්ෂණයෙන් සෑමදාම අලුත් දෙයක්! ලොව වටා තොරතුරු සහ ඔබ නොදන්නා කරුණු විනාඩියෙන් දැනගන්න.",
    fbUrl: "https://www.facebook.com/"
  },
  {
    id: "pho-reels-collection",
    title: "Fact Minute Viral Reels Showcase (සැබෑ වීඩියෝ එකතුව)",
    category: "Official Page",
    image: "assets/images/fb-reels-showcase.jpg",
    likes: 3890,
    date: "2026-12-05",
    source: "Fact Minute Reels",
    caption: "ට්‍රැවිස්ගේ කතාව (61K), ලෝකයේ අමාරුම රැකියා (53K), අඳුරු බන්ධනාගාරය (34K) ඇතුළු අපේ Facebook පිටුවේ ජනප්‍රියම වීඩියෝ එකතුව.",
    fbUrl: "https://www.facebook.com/"
  },
  {
    id: "pho-aurora",
    title: "සූර්ය කුණාටු අහසේ මවන Neon සිතුවම (Aurora Borealis)",
    category: "Space Photos",
    image: "assets/images/photo-fact-aurora.jpg",
    likes: 2940,
    date: "2026-12-02",
    source: "Fact Minute Visuals",
    caption: "සූර්යයාගෙන් එන ආරෝපිත අංශු පෘථිවියේ චුම්භක ක්ෂේත්‍රය සමඟ ගැටීමෙන් ධ්‍රැව ප්‍රදේශවල අහස මෙලෙස කොළ සහ දම් පැහැයෙන් දිදුලයි.",
    fbUrl: "https://www.facebook.com/"
  },
  {
    id: "pho-micro",
    title: "සමනල තටුවල නිල් පාට ඇත්තටම වර්ණකයක් නෙවෙයි!",
    category: "Nature & Micro",
    image: "assets/images/photo-fact-micro.jpg",
    likes: 3410,
    date: "2026-11-28",
    source: "Micro-World Series",
    caption: "Morpho සමනලුන්ගේ පියාපත්වල නිල් වර්ණක කිසිවක් නැත. අන්වීක්ෂීය නැනෝ ව්‍යුහයන් මගින් ආලෝක තරංග පරාවර්තනය කර නිල් පැහැය මවයි.",
    fbUrl: "https://www.facebook.com/"
  },
  {
    id: "pho-ancient",
    title: "වනාන්තර යට සැඟවුණු පෞරාණික නගර",
    category: "History Rare Pics",
    image: "assets/images/photo-fact-ancient.jpg",
    likes: 2580,
    date: "2026-11-24",
    source: "Lost Civilizations",
    caption: "LiDAR ලේසර් ස්කෑන් මගින් ඝන වැසි වනාන්තර යට වසර දහස් ගණනක් සැඟවී තිබූ පුරාණ දේවාල හා මාර්ග පද්ධති අදටත් සොයාගැනේ.",
    fbUrl: "https://www.facebook.com/"
  },
  {
    id: "pho-space",
    title: "සුපිරි කළු කුහරයක ඡායාව (Supermassive Black Hole)",
    category: "Space Photos",
    image: "assets/images/video-thumb-space.jpg",
    likes: 4120,
    date: "2026-11-18",
    source: "Cosmos Archive",
    caption: "සූර්යග්‍රහ මණ්ඩලයටත් වඩා විශාල කළු කුහරයක් වටා ආලෝකය නැවී ගොස් ගිනි වළල්ලක් සේ දිස්වන ආකාරය.",
    fbUrl: "https://www.facebook.com/"
  }
];

window.DEFAULT_FACT_REVIEWS = [
  {
    id: "rev-1",
    name: "Kasun Perera",
    handle: "@kasun_lk",
    rating: 5,
    targetType: "Videos",
    targetTitle: "දරුවෙකු සේ සැදූ චිම්පන්සියා මිනීමරුවෙකු වූ මොහොත! — ට්‍රැවිස්ගේ කතාව",
    comment: "Supiri video ekak machan! Travis ge kathaawa 1 minute eken supiriyatama kiyala thiyanawa. AI visuals tika nam patta!",
    date: "2026-12-06",
    verified: true,
    helpfulCount: 42
  },
  {
    id: "rev-2",
    name: "Nethmi Jayawardena",
    handle: "@nethmi_j",
    rating: 5,
    targetType: "Videos",
    targetTitle: "ලෝකයේ අමාරුම සහ අමුතුම රැකියා 😱 — සල්ලිද මරණයද?",
    comment: "Ape rate godak aya nodanna dewal saralawa Sinhala walin dena eka godak watinawa. Always waiting for Fact Minute daily videos!",
    date: "2026-12-05",
    verified: true,
    helpfulCount: 31
  },
  {
    id: "rev-3",
    name: "Dilshan Fernando",
    handle: "@dilshan_f",
    rating: 5,
    targetType: "Overall Page",
    targetTitle: "දැනුම මිනිත්තුව - Fact Minute",
    comment: "16K followers hit karapu ekata congrats! Videos, photos okkoma me site eke ekama thanaka balala review danna puluwan eka maru.",
    date: "2026-12-03",
    verified: true,
    helpfulCount: 28
  },
  {
    id: "rev-4",
    name: "Tharindu Bandara",
    handle: "@tharindu_b",
    rating: 5,
    targetType: "Videos",
    targetTitle: "දුරියන් කාලා කොකාකෝලා බිව්වොත් මැරෙනවද? — දැනුවත් පරිස්සම් වෙන්න",
    comment: "Me wage danuwath karana facts godak watinawa bro. Keep going දැනුම මිනිත්තුව!",
    date: "2026-12-01",
    verified: false,
    helpfulCount: 19
  },
  {
    id: "rev-5",
    name: "Amaya Silva",
    handle: "@amaya_reads",
    rating: 5,
    targetType: "Photos",
    targetTitle: "සමනල තටුවල නිල් පාට ඇත්තටම වර්ණකයක් නෙවෙයි!",
    comment: "Photo facts gallery eka super clean! Mage yaluwontath link eka yawuwa balanna kiyala.",
    date: "2026-11-28",
    verified: true,
    helpfulCount: 24
  },
  {
    id: "rev-6",
    name: "Sahan Wickramasinghe",
    handle: "@sahan_w",
    rating: 4,
    targetType: "Videos",
    targetTitle: "ඉර එළියක් කිසිම දිනක සිරකරුවන්ට නොලැබෙන භයානකම බන්ධනාගාරය",
    comment: "Patta interesting episode ekak! Issarahata space saha ancient mysteries gana thawa video danna.",
    date: "2026-11-25",
    verified: true,
    helpfulCount: 16
  }
];

/**
 * Storage Helper — merges default items with user-created items/likes/reviews in localStorage
 */
window.FactMinuteStore = {
  KEYS: {
    VIDEOS: "fm_custom_videos_v2",
    PHOTOS: "fm_custom_photos_v2",
    REVIEWS: "fm_reviews_v2",
    LIKED_IDS: "fm_liked_ids_v2",
    SAVED_IDS: "fm_saved_ids_v2",
    HELPFUL_IDS: "fm_helpful_ids_v2",
    FB_URL: "fm_fb_page_url_v2",
    VISITOR: "fm_visitor_session_v1"
  },

  _read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  },

  _write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn("LocalStorage write unavailable:", e);
    }
  },

  getFacebookUrl() {
    const saved = this._read(this.KEYS.FB_URL, "");
    if (!saved || saved === "https://www.facebook.com/") {
      return window.FACT_MINUTE_CONFIG.facebookPageUrl;
    }
    return saved;
  },

  setFacebookUrl(url) {
    this._write(this.KEYS.FB_URL, url);
  },

  getVideos() {
    const custom = this._read(this.KEYS.VIDEOS, []);
    return [...custom, ...window.DEFAULT_FACT_VIDEOS];
  },

  addVideo(video) {
    const custom = this._read(this.KEYS.VIDEOS, []);
    custom.unshift(video);
    this._write(this.KEYS.VIDEOS, custom);
    return video;
  },

  getPhotos() {
    const custom = this._read(this.KEYS.PHOTOS, []);
    return [...custom, ...window.DEFAULT_FACT_PHOTOS];
  },

  addPhoto(photo) {
    const custom = this._read(this.KEYS.PHOTOS, []);
    custom.unshift(photo);
    this._write(this.KEYS.PHOTOS, custom);
    return photo;
  },

  getReviews() {
    const stored = this._read(this.KEYS.REVIEWS, null);
    if (!stored) {
      return [...window.DEFAULT_FACT_REVIEWS];
    }
    return stored;
  },

  addReview(review) {
    const current = this.getReviews();
    current.unshift(review);
    this._write(this.KEYS.REVIEWS, current);
    return current;
  },

  deleteReview(id) {
    const current = this.getReviews().filter((r) => r.id !== id);
    this._write(this.KEYS.REVIEWS, current);
    return current;
  },

  getLikedIds() {
    return this._read(this.KEYS.LIKED_IDS, []);
  },

  toggleLike(id) {
    const liked = this.getLikedIds();
    const idx = liked.indexOf(id);
    let isNowLiked = false;
    if (idx >= 0) {
      liked.splice(idx, 1);
    } else {
      liked.push(id);
      isNowLiked = true;
    }
    this._write(this.KEYS.LIKED_IDS, liked);
    return isNowLiked;
  },

  getSavedIds() {
    return this._read(this.KEYS.SAVED_IDS, []);
  },

  toggleSave(id) {
    const saved = this.getSavedIds();
    const idx = saved.indexOf(id);
    let isNowSaved = false;
    if (idx >= 0) {
      saved.splice(idx, 1);
    } else {
      saved.push(id);
      isNowSaved = true;
    }
    this._write(this.KEYS.SAVED_IDS, saved);
    return isNowSaved;
  },

  getHelpfulIds() {
    return this._read(this.KEYS.HELPFUL_IDS, []);
  },

  toggleHelpful(reviewId) {
    const helpful = this.getHelpfulIds();
    const reviews = this.getReviews();
    const idx = helpful.indexOf(reviewId);
    let added = false;
    if (idx >= 0) {
      helpful.splice(idx, 1);
    } else {
      helpful.push(reviewId);
      added = true;
    }
    const updated = reviews.map((r) => {
      if (r.id === reviewId) {
        return {
          ...r,
          helpfulCount: Math.max(0, (r.helpfulCount || 0) + (added ? 1 : -1))
        };
      }
      return r;
    });
    this._write(this.KEYS.HELPFUL_IDS, helpful);
    this._write(this.KEYS.REVIEWS, updated);
    return { added, reviews: updated };
  },

  getVisitor() {
    return this._read(this.KEYS.VISITOR, null);
  },

  setVisitor(visitor) {
    this._write(this.KEYS.VISITOR, visitor);
  },

  clearVisitor() {
    try {
      localStorage.removeItem(this.KEYS.VISITOR);
    } catch (e) {}
  }
};
