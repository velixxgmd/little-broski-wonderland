import type {
  ChristmasMemorySlot,
  ChristmasOrnament,
  EnvelopeMessage,
  MoodOption,
  WheelPrize,
} from '@/types/wonderland';

export const ENVELOPE_MESSAGES: readonly EnvelopeMessage[] = [
  {
    id: 'env-01',
    tag: 'Origin Lore',
    text: "Imagine becoming Broskis in less than a week. Honestly, neither of us saw that coming.",
  },
  {
    id: 'env-02',
    tag: 'City Distance',
    text: "Delhi and Hyderabad are officially too far apart for two people who deserve random accidental meetings.",
  },
  {
    id: 'env-03',
    tag: 'Inside Joke',
    text: "Reminder: the next time you say \"sun ek imp chej bathani hh\", I am preparing for absolutely anything—including a sudden song concert.",
    isRare: true,
  },
  {
    id: 'env-04',
    tag: 'Voice Note Club',
    text: "Your voice notes have their own personality. Especially when typing is apparently too much work.",
  },
  {
    id: 'env-05',
    tag: 'Chaos Appreciation',
    text: "This is a reminder that your random jokes are appreciated. Even the completely meaningless nonsense ones.",
  },
  {
    id: 'env-06',
    tag: 'Core Memory',
    text: "Someone made a little website just because their Broski was feeling sad. That was genuinely thoughtful. ♡",
    isRare: true,
  },
  {
    id: 'env-07',
    tag: 'Friendship Note',
    text: "You are officially part of the tiny group of people who can turn a random conversation into a whole memory.",
  },
  {
    id: 'env-08',
    tag: 'Unexpected Lore',
    text: "A friendship that starts with a business group and ends up with random songs and late-night conversations? Unexpected lore.",
  },
  {
    id: 'env-09',
    tag: 'Official Request',
    text: "You once said not to stop sending adorable pictures and gifts. Request acknowledged and permanently filed.",
  },
  {
    id: 'env-10',
    tag: 'Gratitude',
    text: "A little thank-you for listening, laughing, sharing and making ordinary conversations memorable.",
  },
  {
    id: 'env-11',
    tag: 'Speedrun Stats',
    text: "Our friendship timeline is short, but the number of random conversations is definitely doing overtime.",
  },
  {
    id: 'env-12',
    tag: 'Soft Reminder',
    text: "Somewhere between the jokes, the voice notes and the late-night chats, a very cute friendship happened.",
  },
  {
    id: 'env-13',
    tag: 'Zero Pressure',
    text: "A tiny reminder that you don't have to be available all the time for someone to appreciate you. ♡",
  },
  {
    id: 'env-14',
    tag: 'Chaos Report',
    text: "One Hyderabad person, one Delhi person, and an unreasonable amount of random chaos.",
  },
  {
    id: 'env-15',
    tag: 'Pastel Delivery',
    text: "Hope something makes you smile today. Consider this envelope a tiny delivery of pastel happiness.",
  },
  {
    id: 'env-16',
    tag: 'Late Night',
    text: "The best conversations really do happen at random late hours when neither person has any structured topic at all.",
  },
  {
    id: 'env-17',
    tag: 'Festive Builder',
    text: "Not everyone builds a whole Christmas website just to make people smile. You really do put your heart into little gifts.",
    isRare: true,
  },
  {
    id: 'env-18',
    tag: 'Trust & Openness',
    text: "Thank you for being the kind of friend it's easy to talk to—whether the day is super bright or a little bit heavy. ♡",
  },
  {
    id: 'env-19',
    tag: 'Typing Allergy',
    text: "If there were an award for \"most entertaining voice note sent strictly out of laziness to type\", you'd win effortlessly.",
  },
  {
    id: 'env-20',
    tag: 'Plot Twist',
    text: "Four to five days to go from strangers to Broskis has to be some kind of friendship speedrun record.",
  },
  {
    id: 'env-21',
    tag: 'Golden Keepsake',
    text: "You made a website to cheer me up, so it's only fair you get an entire pastel wonderland of your own, Broski. ♡",
    isRare: true,
  },
  {
    id: 'env-22',
    tag: 'Tiny Cheer',
    text: "Whatever is on your plate today, you're doing better than you think. Take a breather and enjoy a little pastel magic.",
  },
];

export const MOOD_OPTIONS: readonly MoodOption[] = [
  {
    id: 'happy',
    label: 'Happy',
    message: "Someone's having a sunshine day! Keep that lovely energy going.",
    gardenNote: 'The garden flowers just perked up and started glowing!',
    skyGradient: 'from-[#FFF4CC] via-[#FFE4ED] to-[#DDF2FF]',
    accentBg: 'bg-[#FFF5DF]',
    particleType: 'sunbeams',
  },
  {
    id: 'excited',
    label: 'Excited',
    message: "AAAAA THE EXCITEMENT IS CONTAGIOUS!! Go enjoy your moment!",
    gardenNote: 'Sparkles and stars are bouncing around the whole meadow!',
    skyGradient: 'from-[#FFE0F0] via-[#F0E8FF] to-[#FFF5DF]',
    accentBg: 'bg-[#FFE4ED]',
    particleType: 'stars',
  },
  {
    id: 'tired',
    label: 'Tired',
    message: "Your tiny garden recommends a little break and some peaceful cloud watching.",
    gardenNote: 'Extra fluffy pastel clouds have drifted in for you.',
    skyGradient: 'from-[#E5E8FF] via-[#F0E8FF] to-[#DDF2FF]',
    accentBg: 'bg-[#DDF2FF]',
    particleType: 'clouds',
  },
  {
    id: 'bored',
    label: 'Bored',
    message: "Emergency! Deploying the chaos wheel immediately.",
    gardenNote: 'Tiny sparkles are pointing straight toward the arcade!',
    skyGradient: 'from-[#F0E8FF] via-[#FFE4ED] to-[#DDF5E7]',
    accentBg: 'bg-[#F0E8FF]',
    particleType: 'sparkles',
    suggestedActivity: 'chaos-wheel',
    suggestedLabel: 'Open Chaos Wheel',
  },
  {
    id: 'sad',
    label: 'Sad',
    message: "Sending a tiny cloud of kindness your way. It's okay to take things one moment at a time. ♡",
    gardenNote: 'Gentle pastel raindrops are watering new little blossoms for you.',
    skyGradient: 'from-[#DCEBFF] via-[#E8E2FF] to-[#F4ECF8]',
    accentBg: 'bg-[#DDF2FF]',
    particleType: 'raindrops',
  },
  {
    id: 'stressed',
    label: 'Stressed',
    message: "Take a breath, Broski. You don't have to figure out everything all at once.",
    gardenNote: 'A soft mint breeze is floating peacefully across the grass.',
    skyGradient: 'from-[#DDF5E7] via-[#E8F7FF] to-[#FFF5DF]',
    accentBg: 'bg-[#DDF5E7]',
    particleType: 'leaves',
  },
  {
    id: 'calm',
    label: 'Calm',
    message: "A peaceful little flower has appeared just for you.",
    gardenNote: 'Soft petals are drifting slowly through the pastel air.',
    skyGradient: 'from-[#FFEAF3] via-[#F0E8FF] to-[#DDF5E7]',
    accentBg: 'bg-[#FFE4ED]',
    particleType: 'petals',
  },
  {
    id: 'silly',
    label: 'Silly',
    message: "OFFICIAL DIAGNOSIS: Too much chaos. Prescription: one round of Catch the Chaos.",
    gardenNote: 'The garden kitty is doing happy zoomies in the flower patch!',
    skyGradient: 'from-[#FFE0EC] via-[#FFF3CC] to-[#E6DBFF]',
    accentBg: 'bg-[#FFF5DF]',
    particleType: 'hearts',
    suggestedActivity: 'catch-chaos',
    suggestedLabel: 'Play Catch the Chaos',
  },
];

export const WHEEL_PRIZES: readonly WheelPrize[] = [
  {
    id: 'compliment',
    label: 'Random Compliment',
    shortLabel: 'Compliment',
    color: '#F8BBD0',
    textColor: '#543263',
    prompts: [
      "You have the rare talent of making completely random conversations feel like the best part of the day.",
      "Your thoughtful little gestures—like building a whole website to cheer a friend up—make you genuinely awesome.",
      "You bring effortless warmth and good humour wherever you show up, Broski!",
    ],
  },
  {
    id: 'challenge',
    label: 'Silly Challenge',
    shortLabel: 'Challenge',
    color: '#DCCBFF',
    textColor: '#543263',
    prompts: [
      "Challenge: Try to beat your personal best in Catch the Chaos without blinking (okay, maybe blink a little).",
      "Challenge: Send a dramatic 3-second voice note saying \"sun ek imp chej bathani hh\" and then hum a random tune.",
      "Challenge: Pet the Virtual Kitty five times in a row until it achieves maximum fluffiness!",
    ],
  },
  {
    id: 'surprise',
    label: 'Tiny Surprise',
    shortLabel: 'Surprise',
    color: '#FFF2C6',
    textColor: '#543263',
    prompts: [
      "Surprise! You just unlocked an official voucher for 1 extra adorable picture delivery—redeemable anytime!",
      "Tiny secret hint: Try clicking the sparkling star up in the Hero sky for a very \"imp chej\" Easter egg!",
      "Surprise! The Wonderland Kitty declares you the Honorary Mayor of Pastel Chaos today.",
    ],
  },
  {
    id: 'question',
    label: 'Funny Question',
    shortLabel: 'Question',
    color: '#DDF2FF',
    textColor: '#543263',
    prompts: [
      "If Delhi and Hyderabad suddenly teleported next to each other for one afternoon, what snack are we getting first?",
      "On a scale from 1 to \"too lazy to type\", how likely is your next message to be a voice note?",
      "If our friendship had a totally serious movie title, what chaotic name would you pick?",
    ],
  },
  {
    id: 'fact',
    label: 'Friendship Fact',
    shortLabel: 'Fact',
    color: '#DDF5E7',
    textColor: '#543263',
    prompts: [
      "Verified Friendship Fact: Going from a business group to certified Broskis in 4–5 days is top-tier speedrunning.",
      "Verified Friendship Fact: Late-night meaningless nonsense jokes are statistically 10x funnier than daytime jokes.",
      "Verified Friendship Fact: Every \"sun ek imp chej bathani hh\" has a 90% chance of turning into a surprise song.",
    ],
  },
  {
    id: 'wholesome',
    label: 'Wholesome Message',
    shortLabel: 'Wholesome',
    color: '#FFD8E8',
    textColor: '#543263',
    prompts: [
      "Just a gentle reminder that you deserve good food, peaceful naps, and days that feel light and bright. ♡",
      "Thank you for always being easy to talk to—whether it's happy news, silly rants, or rough days.",
      "May your week be filled with small unexpected wins and cozy pastel moments, Broski!",
    ],
  },
  {
    id: 'starter',
    label: 'Conversation Starter',
    shortLabel: 'Chat Idea',
    color: '#E9DDFF',
    textColor: '#543263',
    prompts: [
      "Next chat topic: Rank your top 3 songs you'd ambush someone with after saying \"sun ek imp chej bathani hh\".",
      "Next chat topic: What is the funniest totally meaningless thing that happened to you this week?",
      "Next chat topic: Design the ultimate fictional cafe halfway between Hyderabad and Delhi.",
    ],
  },
  {
    id: 'task',
    label: 'Cute Task',
    shortLabel: 'Cute Task',
    color: '#FFE8D2',
    textColor: '#543263',
    prompts: [
      "Cute Task: Drink a glass of water, stretch your shoulders, and open one Secret Envelope note!",
      "Cute Task: Visit the Christmas Corner and click at least three ornaments on the pastel tree!",
      "Cute Task: Pick your current mood in the Mood Garden and give yourself a tiny pat on the back.",
    ],
  },
];

export const HIDDEN_BOW_COMPLIMENTS: readonly string[] = [
  "You found the secret bow! Official reminder: you are a top-tier Broski. ♡",
  "Secret bow magic activated! Wishing you an extra sparkly, stress-free day!",
  "Aha! Curious explorers always get bonus pastel luck. Keep being wonderfully you!",
  "Bow blessing unlocked: may your voice notes always be effortless and your snacks always crisp!",
];

export const CHRISTMAS_ORNAMENTS: readonly ChristmasOrnament[] = [
  {
    id: 'orn-1',
    x: 50,
    y: 28,
    color: 'pink',
    title: 'Pastel Star Wish',
    wish: "Wishing you a Christmas filled with cozy laughter, delicious treats, and zero stress, Broski!",
  },
  {
    id: 'orn-2',
    x: 41,
    y: 42,
    color: 'gold',
    title: 'Golden Glow',
    wish: "Thank you for making your own Christmas website for everyone—your festive energy is unmatched!",
  },
  {
    id: 'orn-3',
    x: 59,
    y: 44,
    color: 'lavender',
    title: 'Lavender Hug',
    wish: "Sending a big virtual winter hug all the way across the Hyderabad–Delhi map! ♡",
  },
  {
    id: 'orn-4',
    x: 34,
    y: 59,
    color: 'mint',
    title: 'Minty Magic',
    wish: "May the upcoming year bring you exciting adventures, cute surprises, and happy memories.",
  },
  {
    id: 'orn-5',
    x: 50,
    y: 57,
    color: 'pink',
    title: 'Voice Note Carol',
    wish: "Festive prediction: your next \"sun ek imp chej bathani hh\" might be a Christmas song!",
  },
  {
    id: 'orn-6',
    x: 66,
    y: 61,
    color: 'blue',
    title: 'Snowflake Sparkle',
    wish: "You're genuinely appreciated—never stop bringing your random jokes and bright energy.",
  },
  {
    id: 'orn-7',
    x: 39,
    y: 74,
    color: 'gold',
    title: 'Cozy Cocoa',
    wish: "Hope you get extra good food, warm blankets, and all your favourite sweet treats this season!",
  },
  {
    id: 'orn-8',
    x: 60,
    y: 75,
    color: 'lavender',
    title: 'Broski Badge',
    wish: "Certified 10/10 Friendship Ornament—hung proudly on the Little Broski Wonderland Tree! ♡",
  },
];

export const CHRISTMAS_PRESENT_SURPRISES: readonly string[] = [
  "Inside this gift box: 1,000 virtual sparkles, endless adorable picture deliveries, and a huge thank-you for being such an awesome Broski! Merry Christmas, Priyanshi! ♡",
  "Bonus Christmas Surprise: May every late-night chat, random song, and silly joke next year be even brighter than this one. Stay wonderful, Broski! ♡",
];

export const DEFAULT_CHRISTMAS_MEMORIES: readonly ChristmasMemorySlot[] = [
  {
    id: 'mem-1',
    title: 'Christmas Memory #1',
    caption: 'Tap edit to write a favourite Christmas moment or add your own photo later!',
    tint: 'from-[#FFE4ED] to-[#FFF5DF]',
  },
  {
    id: 'mem-2',
    title: 'Cozy Winter Moment',
    caption: 'A little keepsake frame waiting for a cute festive picture or note.',
    tint: 'from-[#F0E8FF] to-[#DDF2FF]',
  },
  {
    id: 'mem-3',
    title: 'Broski Festive Snapshot',
    caption: 'Space reserved for future holiday chaos and smiles!',
    tint: 'from-[#DDF5E7] to-[#FFE4ED]',
  },
];
