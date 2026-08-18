// מילון קטגוריות ואוצר מילים לכיתות ג'-ד'
const CATEGORIES = [
  {
    id: "abc",
    name: "האלפבית",
    icon: "🔤",
    color: "#F6D186",
    words: [
      { en: "apple", he: "האות A", emoji: "🍎" },
      { en: "ball", he: "האות B", emoji: "⚽" },
      { en: "cat", he: "האות C", emoji: "🐱" },
      { en: "dog", he: "האות D", emoji: "🐶" },
      { en: "egg", he: "האות E", emoji: "🥚" },
      { en: "fish", he: "האות F", emoji: "🐟" },
      { en: "grapes", he: "האות G", emoji: "🍇" },
      { en: "hat", he: "האות H", emoji: "🧢" },
      { en: "ice cream", he: "האות I", emoji: "🍦" },
      { en: "juice", he: "האות J", emoji: "🧃" },
      { en: "kite", he: "האות K", emoji: "🪁" },
      { en: "lion", he: "האות L", emoji: "🦁" },
      { en: "moon", he: "האות M", emoji: "🌙" },
      { en: "nest", he: "האות N", emoji: "🪺" },
      { en: "orange", he: "האות O", emoji: "🍊" },
      { en: "pig", he: "האות P", emoji: "🐷" },
      { en: "queen", he: "האות Q", emoji: "👸" },
      { en: "rainbow", he: "האות R", emoji: "🌈" },
      { en: "sun", he: "האות S", emoji: "☀️" },
      { en: "tree", he: "האות T", emoji: "🌳" },
      { en: "umbrella", he: "האות U", emoji: "☂️" },
      { en: "van", he: "האות V", emoji: "🚐" },
      { en: "watch", he: "האות W", emoji: "⌚" },
      { en: "x-ray", he: "האות X", emoji: "🩻" },
      { en: "yo-yo", he: "האות Y", emoji: "🪀" },
      { en: "zebra", he: "האות Z", emoji: "🦓" }
    ]
  },
  {
    id: "family",
    name: "משפחה",
    icon: "👨‍👩‍👧‍👦",
    color: "#FF6B6B",
    words: [
      { en: "mom", he: "אמא", emoji: "👩" },
      { en: "dad", he: "אבא", emoji: "👨" },
      { en: "sister", he: "אחות", emoji: "👧" },
      { en: "brother", he: "אח", emoji: "👦" },
      { en: "baby", he: "תינוק", emoji: "👶" },
      { en: "grandma", he: "סבתא", emoji: "👵" },
      { en: "grandpa", he: "סבא", emoji: "👴" },
      { en: "family", he: "משפחה", emoji: "👨‍👩‍👧‍👦" },
      { en: "friend", he: "חבר/ה", emoji: "🧑‍🤝‍🧑" },
      { en: "dog", he: "כלב", emoji: "🐶" }
    ]
  },
  {
    id: "colors",
    name: "צבעים",
    icon: "🎨",
    color: "#4ECDC4",
    words: [
      { en: "red", he: "אדום", emoji: "🔴" },
      { en: "blue", he: "כחול", emoji: "🔵" },
      { en: "green", he: "ירוק", emoji: "🟢" },
      { en: "yellow", he: "צהוב", emoji: "🟡" },
      { en: "orange", he: "כתום", emoji: "🟠" },
      { en: "purple", he: "סגול", emoji: "🟣" },
      { en: "pink", he: "ורוד", emoji: "💗" },
      { en: "black", he: "שחור", emoji: "⚫" },
      { en: "white", he: "לבן", emoji: "⚪" },
      { en: "brown", he: "חום", emoji: "🟤" }
    ]
  },
  {
    id: "numbers",
    name: "מספרים",
    icon: "🔢",
    color: "#FFD93D",
    words: [
      { en: "one", he: "אחת", emoji: "1️⃣" },
      { en: "two", he: "שתיים", emoji: "2️⃣" },
      { en: "three", he: "שלוש", emoji: "3️⃣" },
      { en: "four", he: "ארבע", emoji: "4️⃣" },
      { en: "five", he: "חמש", emoji: "5️⃣" },
      { en: "six", he: "שש", emoji: "6️⃣" },
      { en: "seven", he: "שבע", emoji: "7️⃣" },
      { en: "eight", he: "שמונה", emoji: "8️⃣" },
      { en: "nine", he: "תשע", emoji: "9️⃣" },
      { en: "ten", he: "עשר", emoji: "🔟" }
    ]
  },
  {
    id: "animals",
    name: "חיות",
    icon: "🐾",
    color: "#95E1D3",
    words: [
      { en: "cat", he: "חתול", emoji: "🐱" },
      { en: "dog", he: "כלב", emoji: "🐶" },
      { en: "bird", he: "ציפור", emoji: "🐦" },
      { en: "fish", he: "דג", emoji: "🐟" },
      { en: "lion", he: "אריה", emoji: "🦁" },
      { en: "elephant", he: "פיל", emoji: "🐘" },
      { en: "monkey", he: "קוף", emoji: "🐵" },
      { en: "horse", he: "סוס", emoji: "🐴" },
      { en: "cow", he: "פרה", emoji: "🐮" },
      { en: "rabbit", he: "ארנב", emoji: "🐰" },
      { en: "tiger", he: "טיגריס", emoji: "🐯" },
      { en: "bear", he: "דוב", emoji: "🐻" }
    ]
  },
  {
    id: "food",
    name: "אוכל",
    icon: "🍎",
    color: "#F38181",
    words: [
      { en: "apple", he: "תפוח", emoji: "🍎" },
      { en: "banana", he: "בננה", emoji: "🍌" },
      { en: "bread", he: "לחם", emoji: "🍞" },
      { en: "milk", he: "חלב", emoji: "🥛" },
      { en: "egg", he: "ביצה", emoji: "🥚" },
      { en: "cheese", he: "גבינה", emoji: "🧀" },
      { en: "water", he: "מים", emoji: "💧" },
      { en: "pizza", he: "פיצה", emoji: "🍕" },
      { en: "cake", he: "עוגה", emoji: "🎂" },
      { en: "rice", he: "אורז", emoji: "🍚" },
      { en: "chicken", he: "עוף", emoji: "🍗" },
      { en: "salad", he: "סלט", emoji: "🥗" }
    ]
  },
  {
    id: "school",
    name: "בית הספר",
    icon: "🎒",
    color: "#AA96DA",
    words: [
      { en: "book", he: "ספר", emoji: "📖" },
      { en: "pen", he: "עט", emoji: "🖊️" },
      { en: "pencil", he: "עיפרון", emoji: "✏️" },
      { en: "bag", he: "תיק", emoji: "🎒" },
      { en: "table", he: "שולחן", emoji: "🪑" },
      { en: "board", he: "לוח", emoji: "🖇️" },
      { en: "teacher", he: "מורה", emoji: "🧑‍🏫" },
      { en: "student", he: "תלמיד/ה", emoji: "🧑‍🎓" },
      { en: "ruler", he: "סרגל", emoji: "📏" },
      { en: "eraser", he: "מחק", emoji: "🧼" },
      { en: "scissors", he: "מספריים", emoji: "✂️" }
    ]
  },
  {
    id: "body",
    name: "גוף",
    icon: "🧍",
    color: "#FCBAD3",
    words: [
      { en: "head", he: "ראש", emoji: "🗣️" },
      { en: "eyes", he: "עיניים", emoji: "👀" },
      { en: "ears", he: "אוזניים", emoji: "👂" },
      { en: "nose", he: "אף", emoji: "👃" },
      { en: "mouth", he: "פה", emoji: "👄" },
      { en: "hand", he: "יד", emoji: "✋" },
      { en: "leg", he: "רגל", emoji: "🦵" },
      { en: "foot", he: "כף רגל", emoji: "🦶" },
      { en: "hair", he: "שיער", emoji: "💇" },
      { en: "teeth", he: "שיניים", emoji: "🦷" }
    ]
  },
  {
    id: "days",
    name: "ימים בשבוע",
    icon: "📅",
    color: "#A8D8EA",
    words: [
      { en: "sunday", he: "יום ראשון", emoji: "☀️" },
      { en: "monday", he: "יום שני", emoji: "📅" },
      { en: "tuesday", he: "יום שלישי", emoji: "📅" },
      { en: "wednesday", he: "יום רביעי", emoji: "📅" },
      { en: "thursday", he: "יום חמישי", emoji: "📅" },
      { en: "friday", he: "יום שישי", emoji: "🕯️" },
      { en: "saturday", he: "שבת", emoji: "🌟" }
    ]
  },
  {
    id: "weather",
    name: "מזג אוויר",
    icon: "⛅",
    color: "#FFDAC1",
    words: [
      { en: "sunny", he: "שמשי", emoji: "☀️" },
      { en: "rainy", he: "גשום", emoji: "🌧️" },
      { en: "cloudy", he: "מעונן", emoji: "☁️" },
      { en: "windy", he: "סוער", emoji: "💨" },
      { en: "snowy", he: "שלגי", emoji: "❄️" },
      { en: "hot", he: "חם", emoji: "🥵" },
      { en: "cold", he: "קר", emoji: "🥶" }
    ]
  },
  {
    id: "clothes",
    name: "בגדים",
    icon: "👕",
    color: "#B5EAD7",
    words: [
      { en: "shirt", he: "חולצה", emoji: "👕" },
      { en: "pants", he: "מכנסיים", emoji: "👖" },
      { en: "dress", he: "שמלה", emoji: "👗" },
      { en: "shoes", he: "נעליים", emoji: "👟" },
      { en: "hat", he: "כובע", emoji: "🧢" },
      { en: "socks", he: "גרביים", emoji: "🧦" },
      { en: "jacket", he: "מעיל", emoji: "🧥" }
    ]
  }
];
