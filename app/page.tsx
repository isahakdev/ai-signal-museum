'use client';
import { useEffect, useMemo, useRef, useState } from 'react';

type Lang = 'en' | 'bn';
type Wing = 'all' | 'frontier' | 'science' | 'hardware' | 'machines' | 'society';

const img = (id: string) => `https://images.unsplash.com/${id}?w=1200&q=80&auto=format&fit=crop`;

const WINGS: { id: Exclude<Wing, 'all'>; en: string; bn: string; enDesc: string; bnDesc: string }[] = [
  { id: 'frontier', en: 'Frontier Models Wing', bn: 'ফ্রন্টিয়ার মডেল উইং', enDesc: 'The race at the very top of general-purpose AI.', bnDesc: 'সাধারণ-উদ্দেশ্যের এআইয়ের একদম শীর্ষের প্রতিযোগিতা।' },
  { id: 'science', en: 'Science & Safety Wing', bn: 'বিজ্ঞান ও নিরাপত্তা উইং', enDesc: 'Proofs, safeguards and the limits placed around powerful systems.', bnDesc: 'প্রমাণ, সুরক্ষা-ব্যবস্থা আর শক্তিশালী সিস্টেমের চারপাশের সীমা।' },
  { id: 'hardware', en: 'Hardware & Policy Wing', bn: 'হার্ডওয়্যার ও নীতি উইং', enDesc: 'Chips, memory and the laws that decide who may buy them.', bnDesc: 'চিপ, মেমোরি আর কে কিনতে পারবে তা ঠিক করা আইন।' },
  { id: 'machines', en: 'Machines & Tools Wing', bn: 'মেশিন ও টুলস উইং', enDesc: 'Robots, search and everyday tools people actually touch.', bnDesc: 'রোবট, সার্চ আর মানুষের হাতে পৌঁছানো দৈনন্দিন টুল।' },
  { id: 'society', en: 'Society Wing', bn: 'সমাজ উইং', enDesc: 'Courts, captions and what AI changes in ordinary life.', bnDesc: 'আদালত, ক্যাপশন আর সাধারণ জীবনে এআইয়ের বদল।' },
];

type Exhibit = {
  id: string; wing: Exclude<Wing, 'all'>; image: string; claim?: boolean;
  en: { title: string; short: string; story: string; why: string };
  bn: { title: string; short: string; story: string; why: string };
  source: string; sourceUrl: string; dateEn: string; dateBn: string;
};

const EXHIBITS: Exhibit[] = [
  {
    id: 'nvidia-frontier', wing: 'frontier', image: img('photo-1518770660439-4636190af475'),
    en: {
      title: 'Nvidia Steps Into the Frontier Model Arena',
      short: 'Jensen Huang says Nvidia will become a frontier AI model company — open base models close to the leading general-purpose systems, with partners specialising on top.',
      story: 'On the No Priors podcast, Nvidia chief Jensen Huang said the company intends to become a frontier AI model company in its own right. The plan he described is to build open base models that sit near the level of the leading general-purpose systems, then let partners specialise those models for their own industries and products. Huang was candid about the starting point: Nvidia currently trails the leaders in language models. That honesty is what makes the exhibit interesting — the company that sells the picks and shovels of the AI boom now wants a place in the model race itself, while keeping the base open rather than locked behind one product.',
      why: 'If Nvidia ships strong open base models, smaller companies and researchers gain a frontier-grade starting point without building from scratch — and the balance between open and closed frontier AI shifts again.',
    },
    bn: {
      title: 'ফ্রন্টিয়ার মডেলের ময়দানে নামছে Nvidia',
      short: 'জেনসেন হুয়াং বলেছেন, Nvidia নিজেই ফ্রন্টিয়ার এআই মডেল কোম্পানি হবে — শীর্ষ সাধারণ-উদ্দেশ্যের সিস্টেমের কাছাকাছি ওপেন বেস মডেল, তার ওপর পার্টনারদের বিশেষায়ন।',
      story: 'No Priors পডকাস্টে Nvidia-র প্রধান জেনসেন হুয়াং বলেছেন, কোম্পানিটি নিজেই একটি ফ্রন্টিয়ার এআই মডেল কোম্পানি হতে চায়। তাঁর বর্ণিত পরিকল্পনা হলো এমন ওপেন বেস মডেল বানানো যা শীর্ষ সাধারণ-উদ্দেশ্যের সিস্টেমগুলোর কাছাকাছি মানে থাকবে, তারপর পার্টনাররা নিজেদের শিল্প ও পণ্যের জন্য সেগুলোকে বিশেষায়িত করবে। শুরুর অবস্থা নিয়ে হুয়াং খোলামেলা ছিলেন: ভাষা মডেলে Nvidia এখন নেতাদের পেছনে আছে। এই সততাই প্রদর্শনীটিকে আকর্ষণীয় করে — এআই বুমের যন্ত্রপাতি বিক্রি করা কোম্পানিটিই এখন মডেল-প্রতিযোগিতায় জায়গা চায়, তবে বেস মডেল একটি পণ্যে আটকে না রেখে ওপেন রেখে।',
      why: 'Nvidia শক্তিশালী ওপেন বেস মডেল দিলে ছোট কোম্পানি ও গবেষকরা শূন্য থেকে না বানিয়েই ফ্রন্টিয়ার-মানের শুরু পাবেন — আর ওপেন বনাম ক্লোজড ফ্রন্টিয়ার এআইয়ের ভারসাম্য আবার বদলাবে।',
    },
    source: 'AI.info Daily (TechSpot)', sourceUrl: 'https://ai.info/daily/2026-12-28', dateEn: '28 Dec 2026', dateBn: '২৮ ডিসেম্বর ২০২৬',
  },
  {
    id: 'openai-bsd', wing: 'science', image: img('photo-1509228468518-180dd4864904'), claim: true,
    en: {
      title: 'OpenAI Claims a Stronger Proof of a Famous Conjecture',
      short: 'OpenAI says an internal AI produced a stronger proof related to the BSD conjecture, posted on GitHub — a claim not yet independently verified.',
      story: 'OpenAI claims an internal AI system produced a stronger proof connected to the Birch and Swinnerton-Dyer (BSD) conjecture, one of the deep open problems of mathematics, and posted the work on GitHub. The claim arrives six days after a weaker-form claim on 19 December, and reporting describes two new mathematical theories alongside it. Hwani Studio’s summary notes eight manuscripts dated 25 December and posted on 27 December. Treat this exhibit as a claim under glass: it has not been independently verified by outside mathematicians yet, and claims of this size need careful checking before they become accepted results.',
      why: 'If the proof survives independent checking, it would show AI systems contributing to research-level mathematics, not just assisting with it. Until then, the honest label is “claimed, not confirmed”.',
    },
    bn: {
      title: 'বিখ্যাত অনুমানের শক্তিশালী প্রমাণের দাবি OpenAI-এর',
      short: 'OpenAI বলছে, তাদের অভ্যন্তরীণ এআই BSD অনুমান-সংক্রান্ত শক্তিশালী প্রমাণ তৈরি করেছে, GitHub-এ প্রকাশিত — দাবিটি এখনো স্বাধীনভাবে যাচাই হয়নি।',
      story: 'OpenAI দাবি করেছে, তাদের একটি অভ্যন্তরীণ এআই সিস্টেম Birch and Swinnerton-Dyer (BSD) অনুমান — গণিতের গভীর অমীমাংসিত সমস্যাগুলোর একটি — সংক্রান্ত শক্তিশালী প্রমাণ তৈরি করেছে এবং কাজটি GitHub-এ প্রকাশ করেছে। ১৯ ডিসেম্বরের দুর্বল-রূপের দাবির ছয় দিন পর এই দাবি এলো, আর প্রতিবেদনে এর সঙ্গে দুটি নতুন গাণিতিক তত্ত্বের কথা বলা হয়েছে। Hwani Studio-র সারাংশে বলা হয়েছে, আটটি পাণ্ডুলিপির তারিখ ২৫ ডিসেম্বর এবং প্রকাশ ২৭ ডিসেম্বর। এই প্রদর্শনীটিকে কাচের ভেতরে রাখা দাবি হিসেবেই দেখুন: বাইরের গণিতবিদরা এখনো এটি স্বাধীনভাবে যাচাই করেননি, আর এত বড় দাবি গৃহীত ফল হওয়ার আগে সযত্নে পরীক্ষা দরকার।',
      why: 'প্রমাণটি স্বাধীন যাচাইয়ে টিকলে বোঝা যাবে, এআই সিস্টেম গবেষণা-মানের গণিতে শুধু সাহায্য নয়, অবদানও রাখতে পারে। ততদিন সৎ লেবেল হলো “দাবি করা হয়েছে, নিশ্চিত নয়”।',
    },
    source: 'All Advanced AI; Hwani Studio', sourceUrl: 'https://alladvancedai.com/blog/ai-news-december-28-2026', dateEn: '28 Dec 2026', dateBn: '২৮ ডিসেম্বর ২০২৬',
  },
  {
    id: 'deepmind-crypto', wing: 'science', image: img('photo-1550751827-4bd374c3f58b'),
    en: {
      title: 'DeepMind Puts Guardrails Around Cryptanalysis',
      short: 'Gemini Carbon and Neon now refuse help that would break widely used cryptography — while post-quantum migration, audits, teaching and proofs stay allowed.',
      story: 'Google DeepMind began rolling out cryptanalysis safeguards on its Gemini Carbon and Neon models on 27 December. The safeguards block assistance aimed at breaking widely used cryptographic systems or weakening the hardness assumptions they rely on. Just as important is what remains allowed: migrating to post-quantum cryptography, security audits, teaching the subject, and mathematical proofs. DeepMind acknowledges false refusals are possible — legitimate security work may occasionally be turned away while the boundary is tuned.',
      why: 'This is frontier safety made concrete: as models grow stronger at mathematics and code, labs must decide which dual-use skills to fence off, and how to avoid fencing off the defenders too.',
    },
    bn: {
      title: 'ক্রিপ্টানালাইসিসের চারপাশে সুরক্ষা-বেড়া DeepMind-এর',
      short: 'Gemini Carbon ও Neon এখন বহুল ব্যবহৃত ক্রিপ্টোগ্রাফি ভাঙতে সাহায্য করতে অস্বীকার করে — তবে পোস্ট-কোয়ান্টাম মাইগ্রেশন, অডিট, শিক্ষাদান ও প্রমাণ অনুমোদিত থাকে।',
      story: 'Google DeepMind ২৭ ডিসেম্বর থেকে তাদের Gemini Carbon ও Neon মডেলে ক্রিপ্টানালাইসিস সুরক্ষা চালু করা শুরু করেছে। এই সুরক্ষা বহুল ব্যবহৃত ক্রিপ্টোগ্রাফিক সিস্টেম ভাঙা বা সেগুলোর নির্ভর করা কঠিনতার অনুমান দুর্বল করার উদ্দেশ্যে সাহায্য আটকে দেয়। যা অনুমোদিত থাকে তাও সমান গুরুত্বপূর্ণ: পোস্ট-কোয়ান্টাম ক্রিপ্টোগ্রাফিতে মাইগ্রেশন, নিরাপত্তা অডিট, বিষয়টি শেখানো এবং গাণিতিক প্রমাণ। DeepMind স্বীকার করেছে, ভুল অস্বীকৃতি ঘটতে পারে — সীমানা ঠিক করার সময় বৈধ নিরাপত্তা-কাজও মাঝে মাঝে ফিরিয়ে দেওয়া হতে পারে।',
      why: 'এটি ফ্রন্টিয়ার নিরাপত্তার বাস্তব রূপ: মডেল গণিত ও কোডে শক্তিশালী হলে ল্যাবগুলোকে ঠিক করতে হয় কোন দ্বৈত-ব্যবহারের দক্ষতা ঘিরে ফেলতে হবে, আর কীভাবে রক্ষাকারীদেরও ঘিরে না ফেলা যায়।',
    },
    source: 'All Advanced AI; AI.info Daily', sourceUrl: 'https://ai.info/daily/2026-12-28', dateEn: '28 Dec 2026 (rollout began 27 Dec)', dateBn: '২৮ ডিসেম্বর ২০২৬ (চালু শুরু ২৭ ডিসেম্বর)',
  },
  {
    id: 'export-law', wing: 'hardware', image: img('photo-1505664194779-8beaceb93744'),
    en: {
      title: 'Chip Export Limits Become Law in the United States',
      short: 'The Export Control Modernization Act becomes law on 1 January 2027 without a presidential signature — codifying Blackwell-class chip export limits to China in statute.',
      story: 'The United States Export Control Modernization Act becomes law on 1 January 2027. It was not signed by President Trump, but it was also not vetoed, so it takes effect without a signature. Its significance for AI is that limits on exporting Blackwell-class advanced chips to China move from executive policy into statute — written law that is harder for a future administration to quietly reverse.',
      why: 'AI hardware is now governed not only by markets and engineering, but by statute. Companies planning data centres and supply chains must treat chip access as a legal question, not just a purchasing one.',
    },
    bn: {
      title: 'যুক্তরাষ্ট্রে চিপ রপ্তানির সীমা আইনে পরিণত হচ্ছে',
      short: 'Export Control Modernization Act ১ জানুয়ারি ২০২৭ থেকে আইন হচ্ছে রাষ্ট্রপতির স্বাক্ষর ছাড়াই — চীনে Blackwell-শ্রেণির চিপ রপ্তানির সীমা বিধিবদ্ধ হচ্ছে।',
      story: 'যুক্তরাষ্ট্রের Export Control Modernization Act ১ জানুয়ারি ২০২৭ থেকে আইনে পরিণত হচ্ছে। রাষ্ট্রপতি ট্রাম্প এতে স্বাক্ষর করেননি, তবে ভেটোও দেননি, তাই স্বাক্ষর ছাড়াই এটি কার্যকর হচ্ছে। এআইয়ের জন্য এর তাৎপর্য হলো, চীনে Blackwell-শ্রেণির উন্নত চিপ রপ্তানির সীমা নির্বাহী নীতি থেকে বিধিবদ্ধ আইনে উঠে যাচ্ছে — লিখিত আইন, যা ভবিষ্যতের প্রশাসনের পক্ষে নীরবে উল্টে দেওয়া কঠিন।',
      why: 'এআই হার্ডওয়্যার এখন শুধু বাজার ও প্রকৌশল দিয়ে নয়, আইন দিয়েও শাসিত। ডেটা সেন্টার ও সরবরাহ-শৃঙ্খল পরিকল্পনা করা কোম্পানিগুলোকে চিপ পাওয়াকে শুধু কেনাকাটা নয়, আইনি প্রশ্ন হিসেবেও দেখতে হবে।',
    },
    source: 'All Advanced AI (AP)', sourceUrl: 'https://alladvancedai.com/blog/ai-news-december-28-2026', dateEn: '28 Dec 2026; law from 1 Jan 2027', dateBn: '২৮ ডিসেম্বর ২০২৬; আইন ১ জানুয়ারি ২০২৭ থেকে',
  },
  {
    id: 'skhynix-hbm', wing: 'hardware', image: img('photo-1591405351990-4726e331f141'),
    en: {
      title: 'SK hynix Moves HBM4E Memory Into Mass Production',
      short: 'An 8-layer 32GB stack, faster than 16Gbps per pin and over 20% more power-efficient than HBM4 — announced ahead of schedule.',
      story: 'SK hynix announced on 27 December that its HBM4E high-bandwidth memory has entered mass production ahead of schedule. The stack described is 8-layer with 32GB capacity, running at more than 16Gbps per pin, with over 20% better power efficiency than HBM4. Memory bandwidth is one of the quiet bottlenecks of AI accelerators: faster, more efficient memory directly shapes how large a model can run and how much each answer costs in energy.',
      why: 'Frontier models get the headlines, but memory like this decides what is practical to serve. Efficiency gains here ripple into data-centre power bills everywhere.',
    },
    bn: {
      title: 'HBM4E মেমোরি ব্যাপক উৎপাদনে নিল SK hynix',
      short: '৮-স্তরের 32GB স্ট্যাক, পিনপ্রতি 16Gbps-এর বেশি গতি এবং HBM4-এর তুলনায় ২০%-এর বেশি শক্তি-দক্ষতা — সময়ের আগেই ঘোষণা।',
      story: 'SK hynix ২৭ ডিসেম্বর ঘোষণা করেছে, তাদের HBM4E হাই-ব্যান্ডউইথ মেমোরি সময়ের আগেই ব্যাপক উৎপাদনে গেছে। বর্ণিত স্ট্যাকটি ৮-স্তরের, ধারণক্ষমতা 32GB, গতি পিনপ্রতি 16Gbps-এর বেশি, আর HBM4-এর তুলনায় শক্তি-দক্ষতা ২০%-এর বেশি ভালো। মেমোরি ব্যান্ডউইথ এআই অ্যাক্সিলারেটরের নীরব বোতল-গলাগুলোর একটি: দ্রুততর ও দক্ষ মেমোরি সরাসরি ঠিক করে কত বড় মডেল চালানো যাবে এবং প্রতিটি উত্তরে কত শক্তি খরচ হবে।',
      why: 'ফ্রন্টিয়ার মডেল শিরোনাম পায়, কিন্তু এমন মেমোরিই ঠিক করে বাস্তবে কী সার্ভ করা সম্ভব। এখানকার দক্ষতার উন্নতি সব জায়গার ডেটা সেন্টারের বিদ্যুৎ-বিলে ছড়িয়ে পড়ে।',
    },
    source: 'AI.info Daily (SK hynix Newsroom); All Advanced AI', sourceUrl: 'https://ai.info/daily/2026-12-28', dateEn: 'Announced 27 Dec 2026', dateBn: 'ঘোষণা ২৭ ডিসেম্বর ২০২৬',
  },
  {
    id: 'openmoss-robot', wing: 'machines', image: img('photo-1555255707-c07966088b7b'),
    en: {
      title: 'A Robot Agent Trained Without Human Demonstrations',
      short: 'OpenMOSS released ETA-RL-27B, a 27B robot agent trained with reinforcement learning in simulation and tested on two physical robot platforms.',
      story: 'OpenMOSS released ETA-RL-27B on Hugging Face on 26 December: a 27-billion-parameter robot agent trained through reinforcement learning in simulation, without human demonstrations. Crucially, it was also tested on two physical robot platforms, not only in simulation — the step where many robot policies fail. Removing the need for human demonstration data matters because collecting real robot demonstrations is slow and expensive.',
      why: 'If simulation-trained agents keep transferring to real hardware, robot learning can scale the way language-model training did: with compute, rather than with scarce human labour.',
    },
    bn: {
      title: 'মানব প্রদর্শন ছাড়াই প্রশিক্ষিত রোবট এজেন্ট',
      short: 'OpenMOSS প্রকাশ করেছে ETA-RL-27B — সিমুলেশনে রিইনফোর্সমেন্ট লার্নিংয়ে প্রশিক্ষিত 27B রোবট এজেন্ট, দুটি বাস্তব রোবট প্ল্যাটফর্মে পরীক্ষিত।',
      story: 'OpenMOSS ২৬ ডিসেম্বর Hugging Face-এ ETA-RL-27B প্রকাশ করেছে: ২৭ বিলিয়ন প্যারামিটারের রোবট এজেন্ট, যা মানব প্রদর্শন ছাড়াই সিমুলেশনে রিইনফোর্সমেন্ট লার্নিংয়ের মাধ্যমে প্রশিক্ষিত। গুরুত্বপূর্ণ হলো, এটি শুধু সিমুলেশনে নয়, দুটি বাস্তব রোবট প্ল্যাটফর্মেও পরীক্ষা করা হয়েছে — যে ধাপে অনেক রোবট পলিসি ব্যর্থ হয়। মানব প্রদর্শনের ডেটার প্রয়োজন দূর করা গুরুত্বপূর্ণ, কারণ বাস্তব রোবট প্রদর্শন সংগ্রহ ধীর ও ব্যয়বহুল।',
      why: 'সিমুলেশনে প্রশিক্ষিত এজেন্ট বাস্তব হার্ডওয়্যারে কাজ করতে থাকলে রোবট শেখা ভাষা-মডেল প্রশিক্ষণের মতোই বাড়তে পারবে: দুর্লভ মানবশ্রম দিয়ে নয়, কম্পিউট দিয়ে।',
    },
    source: 'AI.info Daily; Hwani Studio', sourceUrl: 'https://alt5713.com/news/2026-12-28', dateEn: 'Released 26 Dec 2026', dateBn: 'প্রকাশ ২৬ ডিসেম্বর ২০২৬',
  },
  {
    id: 'deepseek-search', wing: 'machines', image: img('photo-1531297484001-80022131f5a1'),
    en: {
      title: 'DeepSeek Search Learns to Look at Images',
      short: 'DeepSeek’s Search API now accepts image search by text or reference image — including a selected region or crop — at the same price as text search.',
      story: 'DeepSeek added image search to its Search API. Developers can search by text or by a reference image, including a selected region or crop of that image, so an application can ask “find more like this part of the picture”. The pricing detail is part of the exhibit: image search costs the same as text search, removing a reason for developers to avoid the feature.',
      why: 'Search is becoming multimodal by default. Tools that treat images as first-class queries — at no price premium — will shape how apps find products, places and information.',
    },
    bn: {
      title: 'ছবি দেখতে শিখল DeepSeek Search',
      short: 'DeepSeek-এর Search API এখন টেক্সট বা রেফারেন্স ছবি দিয়ে ছবি খুঁজতে পারে — নির্বাচিত অংশ বা ক্রপসহ — টেক্সট সার্চের একই দামে।',
      story: 'DeepSeek তাদের Search API-তে ইমেজ সার্চ যোগ করেছে। ডেভেলপাররা টেক্সট দিয়ে অথবা রেফারেন্স ছবি দিয়ে খুঁজতে পারবেন, সেই ছবির নির্বাচিত অংশ বা ক্রপসহ — ফলে একটি অ্যাপ জিজ্ঞেস করতে পারে “ছবির এই অংশের মতো আরও খুঁজে দাও”। দামের বিষয়টিও প্রদর্শনীর অংশ: ইমেজ সার্চের খরচ টেক্সট সার্চের সমান, ফলে ডেভেলপারদের এই ফিচার এড়ানোর একটি কারণ দূর হলো।',
      why: 'সার্চ এখন ডিফল্টভাবেই মাল্টিমোডাল হচ্ছে। ছবিকে পূর্ণাঙ্গ কোয়েরি হিসেবে নেওয়া টুল — বাড়তি দাম ছাড়াই — অ্যাপগুলো কীভাবে পণ্য, জায়গা ও তথ্য খুঁজবে তা গড়ে দেবে।',
    },
    source: 'AI.info Daily (DeepSeek)', sourceUrl: 'https://ai.info/daily/2026-12-28', dateEn: '28 Dec 2026', dateBn: '২৮ ডিসেম্বর ২০২৬',
  },
  {
    id: 'claude-widgets', wing: 'machines', image: img('photo-1512941937669-90a1b58e7e9c'),
    en: {
      title: 'Claude Arrives on the Home Screen',
      short: 'Anthropic’s Artifacts-powered home-screen widgets for iOS and Android are in beta for paid tiers — promising, with early limits.',
      story: 'Anthropic is testing Claude home-screen widgets powered by Artifacts, on both iOS and Android, in beta for paid tiers starting at $20 a month. The idea is small, personal, glanceable apps living on the phone’s home screen. Early limits are real: in WIRED’s test, generation could be slow — around thirty minutes — and each widget holds one app. The exhibit is a beginning, not a finished product.',
      why: 'Widgets move AI from a chat window you visit to a surface that lives with you. If generation gets fast, “make me a tiny app for this” becomes an everyday habit.',
    },
    bn: {
      title: 'হোম স্ক্রিনে পৌঁছাল Claude',
      short: 'iOS ও Android-এর জন্য Anthropic-এর Artifacts-চালিত হোম-স্ক্রিন উইজেট পেইড টিয়ারে বেটায় আছে — প্রতিশ্রুতিময়, তবে শুরুর সীমাবদ্ধতাসহ।',
      story: 'Anthropic Artifacts-চালিত Claude হোম-স্ক্রিন উইজেট পরীক্ষা করছে, iOS ও Android দুটোতেই, মাসে $20 থেকে শুরু পেইড টিয়ারের জন্য বেটায়। ধারণাটি হলো ছোট, ব্যক্তিগত, এক নজরে দেখা যায় এমন অ্যাপ ফোনের হোম স্ক্রিনে থাকবে। শুরুর সীমাবদ্ধতা বাস্তব: WIRED-এর পরীক্ষায় তৈরি হতে ধীর লেগেছে — প্রায় ত্রিশ মিনিট — আর প্রতিটি উইজেটে থাকে একটি অ্যাপ। এই প্রদর্শনী একটি শুরু, সম্পূর্ণ পণ্য নয়।',
      why: 'উইজেট এআইকে আপনার যাওয়া চ্যাট উইন্ডো থেকে আপনার সঙ্গে থাকা পৃষ্ঠে নিয়ে আসে। তৈরি দ্রুত হলে “এটার জন্য ছোট্ট একটা অ্যাপ বানিয়ে দাও” দৈনন্দিন অভ্যাস হয়ে উঠবে।',
    },
    source: 'All Advanced AI (WIRED)', sourceUrl: 'https://alladvancedai.com/blog/ai-news-december-28-2026', dateEn: '28 Dec 2026', dateBn: '২৮ ডিসেম্বর ২০২৬',
  },
  {
    id: 'llm-jp', wing: 'frontier', image: img('photo-1524995997946-a1c2e315a42f'),
    en: {
      title: 'A Japanese Open Model That Outthinks Its Bigger Sibling',
      short: 'Japan’s National Institute of Informatics released LLM-jp-4.2 8B Thinking — an open, Japanese-focused reasoning model that beats its own 33B predecessor.',
      story: 'Japan’s National Institute of Informatics (NII) released LLM-jp-4.2 8B Thinking on 25 December: an open reasoning model of about 8.6 billion parameters, focused on Japanese. The striking detail is that it beats its own 33B sibling — a much smaller model outperforming a larger one from the same family, through better training and reasoning design rather than raw size.',
      why: 'It is evidence that language-specific, open models can be both smaller and better for their community — important for countries that do not want to depend entirely on foreign frontier labs.',
    },
    bn: {
      title: 'বড় ভাইকে ছাড়িয়ে যাওয়া জাপানি ওপেন মডেল',
      short: 'জাপানের National Institute of Informatics প্রকাশ করেছে LLM-jp-4.2 8B Thinking — ওপেন, জাপানি-কেন্দ্রিক রিজনিং মডেল, যা নিজের 33B পূর্বসূরিকে হারিয়েছে।',
      story: 'জাপানের National Institute of Informatics (NII) ২৫ ডিসেম্বর LLM-jp-4.2 8B Thinking প্রকাশ করেছে: প্রায় ৮.৬ বিলিয়ন প্যারামিটারের ওপেন রিজনিং মডেল, জাপানি ভাষাকেন্দ্রিক। চমকপ্রদ বিষয় হলো, এটি নিজের 33B ভাইকেই হারিয়েছে — একই পরিবারের অনেক ছোট মডেল বড়টিকে ছাড়িয়ে গেছে, কাঁচা আকার দিয়ে নয়, ভালো প্রশিক্ষণ ও রিজনিং নকশা দিয়ে।',
      why: 'এটি প্রমাণ যে ভাষা-নির্দিষ্ট ওপেন মডেল নিজের সম্প্রদায়ের জন্য ছোট হয়েও ভালো হতে পারে — যেসব দেশ পুরোপুরি বিদেশি ফ্রন্টিয়ার ল্যাবের ওপর নির্ভর করতে চায় না, তাদের জন্য গুরুত্বপূর্ণ।',
    },
    source: 'Hwani Studio; AI.info Daily', sourceUrl: 'https://alt5713.com/news/2026-12-28', dateEn: 'Released 25 Dec 2026', dateBn: 'প্রকাশ ২৫ ডিসেম্বর ২০২৬',
  },
  {
    id: 'guangzhou-court', wing: 'society', image: img('photo-1589829545856-d10d557cf95f'),
    en: {
      title: 'A Court Rules: “The AI Wrote It” Is No Excuse',
      short: 'A Guangzhou court ordered a blogger to apologise and pay 10,000 yuan over an unchecked AI-generated article containing false claims.',
      story: 'A court in Guangzhou ruled that a blogger must apologise and pay 10,000 yuan after publishing an AI-generated article containing false claims, without checking it. The principle in the ruling is plain: using AI does not excuse a publisher from verifying what they publish, or from labelling AI-generated content. Responsibility stays with the human who pressed publish.',
      why: 'As AI writing becomes effortless, courts are drawing the accountability line. Anyone publishing with AI — bloggers, businesses, newsrooms — needs a verification habit, not just a generator.',
    },
    bn: {
      title: 'আদালতের রায়: “এআই লিখেছে” কোনো অজুহাত নয়',
      short: 'গুয়াংজু আদালত এক ব্লগারকে ক্ষমা চাইতে ও ১০,০০০ ইউয়ান দিতে বলেছে, যাচাই না করা মিথ্যা দাবিসম্বলিত এআই-তৈরি নিবন্ধের জন্য।',
      story: 'গুয়াংজুর একটি আদালত রায় দিয়েছে, এক ব্লগারকে ক্ষমা চাইতে হবে এবং ১০,০০০ ইউয়ান দিতে হবে, কারণ তিনি মিথ্যা দাবিসম্বলিত এআই-তৈরি নিবন্ধ যাচাই না করেই প্রকাশ করেছিলেন। রায়ের নীতিটি স্পষ্ট: এআই ব্যবহার প্রকাশককে তাঁর প্রকাশিত বিষয় যাচাই করার, কিংবা এআই-তৈরি কনটেন্টে লেবেল দেওয়ার দায় থেকে মুক্ত করে না। দায়িত্ব থাকে প্রকাশ বোতাম চাপা মানুষটির ওপরই।',
      why: 'এআই লেখা সহজ হয়ে উঠলে আদালত দায়বদ্ধতার সীমা টানছে। এআই দিয়ে প্রকাশ করা সবার — ব্লগার, ব্যবসা, নিউজরুম — শুধু জেনারেটর নয়, যাচাইয়ের অভ্যাস দরকার।',
    },
    source: 'AI.info Daily (Cailian Press)', sourceUrl: 'https://ai.info/daily/2026-12-28', dateEn: '28 Dec 2026', dateBn: '২৮ ডিসেম্বর ২০২৬',
  },
  {
    id: 'mercor-captions', wing: 'society', image: img('photo-1495020689067-958852a7765e'),
    en: {
      title: 'Humans Still Win the Caption Contest',
      short: 'In a Mercor study, human-written New Yorker-style captions beat GPT-6.2 Astra in 74% of paired comparisons.',
      story: 'A Mercor study pitted human writers against GPT-6.2 Astra at writing New Yorker-style cartoon captions — a task that needs timing, cultural feel and a light touch. Humans won 74% of the paired comparisons. It is a small, specific result, and that is its value: it marks a place where taste and shared context still outperform a frontier model.',
      why: 'Not every human skill falls at the same speed. Humour rooted in a specific culture remains a measurable human edge — for now, and by a clear margin in this study.',
    },
    bn: {
      title: 'ক্যাপশন প্রতিযোগিতায় এখনো মানুষই জেতে',
      short: 'Mercor-এর গবেষণায় মানুষের লেখা New Yorker-ধাঁচের ক্যাপশন জোড়া-তুলনার ৭৪%-এ GPT-6.2 Astra-কে হারিয়েছে।',
      story: 'Mercor-এর একটি গবেষণায় মানব লেখকদের মুখোমুখি করা হয়েছিল GPT-6.2 Astra-র সঙ্গে New Yorker-ধাঁচের কার্টুন ক্যাপশন লেখায় — যে কাজে দরকার টাইমিং, সাংস্কৃতিক অনুভূতি আর হালকা ছোঁয়া। জোড়া-তুলনার ৭৪%-এ মানুষ জিতেছে। এটি ছোট, নির্দিষ্ট একটি ফল, আর সেখানেই এর মূল্য: এটি এমন একটি জায়গা চিহ্নিত করে যেখানে রুচি ও যৌথ প্রেক্ষাপট এখনো ফ্রন্টিয়ার মডেলকে ছাড়িয়ে যায়।',
      why: 'সব মানবিক দক্ষতা একই গতিতে পড়ে না। নির্দিষ্ট সংস্কৃতিতে গাঁথা হাস্যরস এখনো পরিমাপযোগ্য মানবিক এগিয়ে থাকা — আপাতত, এবং এই গবেষণায় স্পষ্ট ব্যবধানে।',
    },
    source: 'AI.info Daily (Mercor study)', sourceUrl: 'https://ai.info/daily/2026-12-28', dateEn: '28 Dec 2026', dateBn: '২৮ ডিসেম্বর ২০২৬',
  },
  {
    id: 'grok-claim', wing: 'frontier', image: img('photo-1677442136019-21780ecad995'), claim: true,
    en: {
      title: 'A Benchmark Claim, Still Awaiting Its Evidence',
      short: 'Elon Musk claimed on 27 December that Grok 4.8 beats Gemini 4 Neon on multiple benchmarks — an unverified claim, shown here as a claim.',
      story: 'On 27 December, Elon Musk claimed that Grok 4.8 beats Google’s Gemini 4 Neon on multiple benchmarks. This museum labels it exactly as it stands: a claim, not a verified result. For context, an older leaderboard placed Grok 4.7 at number 26 while Gemini 4 Neon stood at number 4 — which is why independent benchmark evidence, not announcements, will settle whether the new model truly leapfrogs its rival.',
      why: 'Benchmark claims move markets and headlines before they move science. Keeping a clearly labelled “unverified” shelf protects visitors — and readers everywhere — from mistaking marketing for measurement.',
    },
    bn: {
      title: 'একটি বেঞ্চমার্ক দাবি, এখনো প্রমাণের অপেক্ষায়',
      short: 'ইলন মাস্ক ২৭ ডিসেম্বর দাবি করেছেন, Grok 4.8 একাধিক বেঞ্চমার্কে Gemini 4 Neon-কে হারায় — অযাচাইকৃত দাবি, এখানে দাবি হিসেবেই দেখানো।',
      story: '২৭ ডিসেম্বর ইলন মাস্ক দাবি করেছেন, Grok 4.8 একাধিক বেঞ্চমার্কে Google-এর Gemini 4 Neon-কে হারায়। এই জাদুঘর এটিকে ঠিক যেমন আছে তেমনই লেবেল দেয়: একটি দাবি, যাচাইকৃত ফল নয়। প্রেক্ষাপটের জন্য, পুরনো একটি লিডারবোর্ডে Grok 4.7 ছিল ২৬ নম্বরে, আর Gemini 4 Neon ছিল ৪ নম্বরে — তাই নতুন মডেল সত্যিই প্রতিদ্বন্দ্বীকে ছাড়িয়েছে কি না, তা ঘোষণা নয়, স্বাধীন বেঞ্চমার্ক প্রমাণই ঠিক করবে।',
      why: 'বেঞ্চমার্ক দাবি বিজ্ঞান নাড়ানোর আগেই বাজার ও শিরোনাম নাড়ায়। স্পষ্টভাবে লেবেল করা “অযাচাইকৃত” তাক দর্শনার্থীদের — এবং সব জায়গার পাঠকদের — বিপণনকে পরিমাপ ভেবে ভুল করা থেকে রক্ষা করে।',
    },
    source: 'All Advanced AI', sourceUrl: 'https://alladvancedai.com/blog/ai-news-december-28-2026', dateEn: 'Claimed 27 Dec 2026', dateBn: 'দাবি ২৭ ডিসেম্বর ২০২৬',
  },
];

const UI = {
  en: {
    museum: 'AI Signal Museum', tagline: 'Today’s AI, exhibited',
    nav: [['Headline', '#headline'], ['Exhibits', '#exhibits'], ['Guided Tour', '#tour'], ['Timeline', '#timeline'], ['Reality Check', '#reality'], ['FAQ', '#faq'], ['Sources', '#sources']],
    dateChip: 'Exhibition of 28 December 2026',
    heroTitle: 'Walk through today’s AI, one exhibit at a time.',
    heroLead: 'Welcome to the AI Signal Museum. Inside are the genuine AI developments of 28 December 2026 — frontier models, a claimed mathematical proof, chip law, robots and courts — arranged in wings, each with its source and date. Claims are labelled as claims. Nothing is exaggerated.',
    ctaExhibits: 'Enter the exhibits', ctaTour: 'Start the guided tour',
    headlineEyebrow: 'Headline exhibit', headlineBtn: 'Read the full exhibit',
    exhibitsEyebrow: 'The wings', exhibitsTitle: 'Exhibits of the day',
    exhibitsLead: 'Choose a wing, or search by name or topic. Tap any exhibit to open its full story, why it matters, and its source.',
    allWings: 'All wings', searchPh: 'Search exhibits…', open: 'Open exhibit →',
    claimTag: 'Claim — not yet verified', empty: 'No exhibit matches that search in this wing. Try another word, or choose “All wings”.',
    why: 'Why it matters', sourceLabel: 'Source', close: 'Close',
    tourEyebrow: 'Guided tour', tourTitle: 'Tick off each wing as you visit',
    tourLead: 'A gentle route through the museum. Your ticks are saved on this device, so you can leave and return.',
    visited: 'wings visited',
    tlEyebrow: 'Recent days', tlTitle: 'Timeline: 25–28 December 2026',
    tl: [
      ['25 Dec', 'An open Japanese reasoning model', 'Japan’s NII releases LLM-jp-4.2 8B Thinking, which beats its own larger 33B sibling. OpenAI’s BSD manuscripts are dated this day.'],
      ['26 Dec', 'A robot learns in simulation', 'OpenMOSS releases ETA-RL-27B on Hugging Face, trained without human demonstrations and tested on physical robots.'],
      ['27 Dec', 'Safeguards, memory and a claim', 'DeepMind begins cryptanalysis safeguards on Gemini Carbon and Neon; SK hynix announces HBM4E mass production; OpenAI’s manuscripts are posted; a Grok 4.8 benchmark claim is made.'],
      ['28 Dec', 'The exhibition opens', 'Nvidia’s frontier ambition leads the day, alongside DeepSeek image search, Claude widgets, a Guangzhou court ruling and a human caption victory.'],
    ],
    realityEyebrow: 'Reality check', realityTitle: 'What is proven, and what is only claimed',
    reality: [
      ['Claimed, not confirmed', 'OpenAI’s stronger BSD-conjecture proof and the Grok 4.8 benchmark claim are both unverified. They are exhibited because they matter if true — and labelled so nobody mistakes them for settled fact.'],
      ['Announced, with limits', 'Claude’s home-screen widgets are a beta with slow generation and one app per widget. DeepMind’s cryptanalysis safeguards may occasionally refuse legitimate security work. Both are real, neither is finished.'],
      ['Settled and checkable', 'The chip export law taking effect on 1 January 2027, SK hynix HBM4E mass production, the Guangzhou court ruling and the Mercor caption study are reported facts with named sources below.'],
    ],
    faqEyebrow: 'Visitor questions', faqTitle: 'Frequently asked questions',
    faq: [
      ['Are all of these updates really from today?', 'The exhibition is dated 28 December 2026 and built from that day’s reporting. A few exhibits began a day or two earlier — a release on 25 or 26 December, a rollout starting 27 December — and each exhibit shows its own date honestly.'],
      ['Why are some exhibits labelled as claims?', 'Because they have not been independently verified. A mathematical proof and a benchmark boast both need outside checking before they count as results. The label keeps the museum honest.'],
      ['What is a “frontier” model?', 'A frontier model is one of the most capable general-purpose AI systems of its time — the leading edge that other models are measured against. Nvidia’s announcement is about joining that leading edge with open base models.'],
      ['Can I read everything in Bengali?', 'Yes. Use the বাংলা button in the top bar; the full exhibition — every exhibit, the tour, timeline and FAQ — is translated. Your language and theme choices are remembered on this device.'],
      ['Where can I check the facts myself?', 'Every exhibit names its source and date, and the Sources section below links to the original reporting. Checking primary sources is exactly the habit this museum hopes to encourage.'],
    ],
    sourcesEyebrow: 'Catalogue', sourcesTitle: 'Sources for this exhibition',
    sourcesLead: 'The reporting this exhibition is built from. Open them to read the originals.',
    sources: [
      ['AI.info Daily — 28 December 2026', 'https://ai.info/daily/2026-12-28', 'Nvidia frontier plans (TechSpot), DeepMind safeguards, SK hynix HBM4E (SK hynix Newsroom), OpenMOSS robot, DeepSeek image search, LLM-jp, Guangzhou court (Cailian Press), Mercor caption study.'],
      ['All Advanced AI — AI News, 28 December 2026', 'https://alladvancedai.com/blog/ai-news-december-28-2026', 'OpenAI BSD claim, DeepMind safeguards, export-control law (AP), SK hynix, Claude widgets (WIRED), Grok 4.8 claim.'],
      ['Hwani Studio — 28 December 2026', 'https://alt5713.com/news/2026-12-28', 'Nvidia summary, OpenAI manuscripts dated 25 Dec and posted 27 Dec, OpenMOSS release, LLM-jp-4.2.'],
    ],
    footTitle: 'AI Signal Museum — 28 December 2026',
    footText: 'A daily museum of real AI developments, built with React and Next.js. Every exhibit carries its source and date; unverified claims are labelled as claims.',
    portfolio: 'Portfolio', github: 'GitHub', linkedin: 'LinkedIn',
    footNote: 'Exhibition compiled from the sources above. Photographs via Unsplash. This page is a preview pending approval and is not yet live.',
    menu: 'Menu',
  },
  bn: {
    museum: 'এআই সিগন্যাল জাদুঘর', tagline: 'আজকের এআই, প্রদর্শনীতে',
    nav: [['শিরোনাম', '#headline'], ['প্রদর্শনী', '#exhibits'], ['গাইডেড ট্যুর', '#tour'], ['সময়রেখা', '#timeline'], ['বাস্তবতা যাচাই', '#reality'], ['প্রশ্নোত্তর', '#faq'], ['উৎস', '#sources']],
    dateChip: '২৮ ডিসেম্বর ২০২৬-এর প্রদর্শনী',
    heroTitle: 'আজকের এআই ঘুরে দেখুন, একেকটি প্রদর্শনী ধরে।',
    heroLead: 'এআই সিগন্যাল জাদুঘরে স্বাগতম। ভেতরে আছে ২৮ ডিসেম্বর ২০২৬-এর প্রকৃত এআই অগ্রগতি — ফ্রন্টিয়ার মডেল, দাবি করা গাণিতিক প্রমাণ, চিপ আইন, রোবট ও আদালত — উইং অনুযায়ী সাজানো, প্রতিটির উৎস ও তারিখসহ। দাবিকে দাবি হিসেবেই লেবেল করা হয়েছে। কিছুই বাড়িয়ে বলা হয়নি।',
    ctaExhibits: 'প্রদর্শনীতে ঢুকুন', ctaTour: 'গাইডেড ট্যুর শুরু করুন',
    headlineEyebrow: 'শিরোনাম প্রদর্শনী', headlineBtn: 'পুরো প্রদর্শনী পড়ুন',
    exhibitsEyebrow: 'উইংসমূহ', exhibitsTitle: 'দিনের প্রদর্শনীসমূহ',
    exhibitsLead: 'একটি উইং বেছে নিন, অথবা নাম বা বিষয় দিয়ে খুঁজুন। যেকোনো প্রদর্শনীতে চাপ দিলে পুরো গল্প, কেন গুরুত্বপূর্ণ, আর উৎস খুলবে।',
    allWings: 'সব উইং', searchPh: 'প্রদর্শনী খুঁজুন…', open: 'প্রদর্শনী খুলুন →',
    claimTag: 'দাবি — এখনো যাচাই হয়নি', empty: 'এই উইংয়ে ওই খোঁজের সঙ্গে মেলা প্রদর্শনী নেই। অন্য শব্দ চেষ্টা করুন, অথবা “সব উইং” বেছে নিন।',
    why: 'কেন গুরুত্বপূর্ণ', sourceLabel: 'উৎস', close: 'বন্ধ করুন',
    tourEyebrow: 'গাইডেড ট্যুর', tourTitle: 'ঘোরা উইংয়ে টিক দিন',
    tourLead: 'জাদুঘরের ভেতর দিয়ে একটি সহজ পথ। আপনার টিক এই ডিভাইসেই সংরক্ষিত থাকে, ফলে চলে গিয়ে আবার ফিরতে পারবেন।',
    visited: 'উইং ঘোরা হয়েছে',
    tlEyebrow: 'সাম্প্রতিক দিন', tlTitle: 'সময়রেখা: ২৫–২৮ ডিসেম্বর ২০২৬',
    tl: [
      ['২৫ ডিসেম্বর', 'ওপেন জাপানি রিজনিং মডেল', 'জাপানের NII LLM-jp-4.2 8B Thinking প্রকাশ করে, যা নিজের বড় 33B ভাইকে হারায়। OpenAI-এর BSD পাণ্ডুলিপির তারিখ এই দিন।'],
      ['২৬ ডিসেম্বর', 'সিমুলেশনে শেখে রোবট', 'OpenMOSS Hugging Face-এ ETA-RL-27B প্রকাশ করে — মানব প্রদর্শন ছাড়া প্রশিক্ষিত, বাস্তব রোবটে পরীক্ষিত।'],
      ['২৭ ডিসেম্বর', 'সুরক্ষা, মেমোরি আর একটি দাবি', 'DeepMind Gemini Carbon ও Neon-এ ক্রিপ্টানালাইসিস সুরক্ষা শুরু করে; SK hynix HBM4E ব্যাপক উৎপাদনের ঘোষণা দেয়; OpenAI-এর পাণ্ডুলিপি প্রকাশিত হয়; Grok 4.8 বেঞ্চমার্ক দাবি আসে।'],
      ['২৮ ডিসেম্বর', 'প্রদর্শনীর উদ্বোধন', 'Nvidia-র ফ্রন্টিয়ার আকাঙ্ক্ষা দিনের শীর্ষে, সঙ্গে DeepSeek ইমেজ সার্চ, Claude উইজেট, গুয়াংজু আদালতের রায় আর মানুষের ক্যাপশন জয়।'],
    ],
    realityEyebrow: 'বাস্তবতা যাচাই', realityTitle: 'কী প্রমাণিত, আর কী শুধু দাবি',
    reality: [
      ['দাবি করা, নিশ্চিত নয়', 'OpenAI-এর শক্তিশালী BSD-অনুমান প্রমাণ এবং Grok 4.8 বেঞ্চমার্ক দাবি — দুটোই অযাচাইকৃত। সত্য হলে গুরুত্বপূর্ণ বলেই এগুলো প্রদর্শিত, আর লেবেল দেওয়া যাতে কেউ এগুলোকে প্রতিষ্ঠিত সত্য ভেবে না বসে।'],
      ['ঘোষিত, সীমাবদ্ধতাসহ', 'Claude-এর হোম-স্ক্রিন উইজেট বেটা — ধীর তৈরি, উইজেটপ্রতি একটি অ্যাপ। DeepMind-এর ক্রিপ্টানালাইসিস সুরক্ষা মাঝে মাঝে বৈধ নিরাপত্তা-কাজও ফিরিয়ে দিতে পারে। দুটোই বাস্তব, কোনোটাই সম্পূর্ণ নয়।'],
      ['প্রতিষ্ঠিত ও যাচাইযোগ্য', '১ জানুয়ারি ২০২৭ থেকে কার্যকর চিপ রপ্তানি আইন, SK hynix HBM4E ব্যাপক উৎপাদন, গুয়াংজু আদালতের রায় আর Mercor ক্যাপশন গবেষণা — নামযুক্ত উৎসসহ প্রতিবেদিত তথ্য, নিচে দেওয়া।'],
    ],
    faqEyebrow: 'দর্শনার্থীর প্রশ্ন', faqTitle: 'সাধারণ প্রশ্নোত্তর',
    faq: [
      ['এই আপডেটগুলো কি সত্যিই আজকের?', 'প্রদর্শনীর তারিখ ২৮ ডিসেম্বর ২০২৬ এবং এটি সেই দিনের প্রতিবেদন থেকে তৈরি। কয়েকটি প্রদর্শনী এক-দুই দিন আগে শুরু — ২৫ বা ২৬ ডিসেম্বরের প্রকাশ, ২৭ ডিসেম্বর থেকে চালু — আর প্রতিটি প্রদর্শনী নিজের তারিখ সৎভাবে দেখায়।'],
      ['কিছু প্রদর্শনীতে দাবি লেবেল কেন?', 'কারণ সেগুলো স্বাধীনভাবে যাচাই হয়নি। গাণিতিক প্রমাণ আর বেঞ্চমার্ক বড়াই — দুটোরই ফল হিসেবে গণ্য হওয়ার আগে বাইরের যাচাই দরকার। লেবেলটি জাদুঘরকে সৎ রাখে।'],
      ['“ফ্রন্টিয়ার” মডেল কী?', 'ফ্রন্টিয়ার মডেল হলো তার সময়ের সবচেয়ে সক্ষম সাধারণ-উদ্দেশ্যের এআই সিস্টেমগুলোর একটি — সেই অগ্রভাগ, যার সঙ্গে অন্য মডেল মাপা হয়। Nvidia-র ঘোষণা ওপেন বেস মডেল নিয়ে সেই অগ্রভাগে যোগ দেওয়ার।'],
      ['সবকিছু কি বাংলায় পড়তে পারব?', 'হ্যাঁ। ওপরের বারের English বোতাম ব্যবহার করুন; পুরো প্রদর্শনী — প্রতিটি প্রদর্শনী, ট্যুর, সময়রেখা ও প্রশ্নোত্তর — অনূদিত। আপনার ভাষা ও থিম পছন্দ এই ডিভাইসে মনে রাখা হয়।'],
      ['তথ্য নিজে যাচাই করব কোথায়?', 'প্রতিটি প্রদর্শনীতে উৎস ও তারিখ আছে, আর নিচের উৎস অংশে মূল প্রতিবেদনের লিঙ্ক দেওয়া। প্রাথমিক উৎস যাচাইয়ের অভ্যাসটাই এই জাদুঘর উৎসাহিত করতে চায়।'],
    ],
    sourcesEyebrow: 'তালিকা', sourcesTitle: 'এই প্রদর্শনীর উৎস',
    sourcesLead: 'যেসব প্রতিবেদন থেকে এই প্রদর্শনী তৈরি। মূল লেখা পড়তে খুলুন।',
    sources: [
      ['AI.info Daily — ২৮ ডিসেম্বর ২০২৬', 'https://ai.info/daily/2026-12-28', 'Nvidia ফ্রন্টিয়ার পরিকল্পনা (TechSpot), DeepMind সুরক্ষা, SK hynix HBM4E (SK hynix Newsroom), OpenMOSS রোবট, DeepSeek ইমেজ সার্চ, LLM-jp, গুয়াংজু আদালত (Cailian Press), Mercor ক্যাপশন গবেষণা।'],
      ['All Advanced AI — এআই সংবাদ, ২৮ ডিসেম্বর ২০২৬', 'https://alladvancedai.com/blog/ai-news-december-28-2026', 'OpenAI BSD দাবি, DeepMind সুরক্ষা, রপ্তানি-নিয়ন্ত্রণ আইন (AP), SK hynix, Claude উইজেট (WIRED), Grok 4.8 দাবি।'],
      ['Hwani Studio — ২৮ ডিসেম্বর ২০২৬', 'https://alt5713.com/news/2026-12-28', 'Nvidia সারাংশ, ২৫ ডিসেম্বর তারিখের ও ২৭ ডিসেম্বর প্রকাশিত OpenAI পাণ্ডুলিপি, OpenMOSS প্রকাশ, LLM-jp-4.2।'],
    ],
    footTitle: 'এআই সিগন্যাল জাদুঘর — ২৮ ডিসেম্বর ২০২৬',
    footText: 'প্রকৃত এআই অগ্রগতির দৈনিক জাদুঘর, React ও Next.js দিয়ে তৈরি। প্রতিটি প্রদর্শনীতে উৎস ও তারিখ আছে; অযাচাইকৃত দাবিকে দাবি হিসেবেই লেবেল করা।',
    portfolio: 'পোর্টফোলিও', github: 'GitHub', linkedin: 'LinkedIn',
    footNote: 'প্রদর্শনী ওপরের উৎস থেকে সংকলিত। ছবি Unsplash থেকে। এই পেজটি অনুমোদনের অপেক্ষায় থাকা প্রিভিউ, এখনো লাইভ নয়।',
    menu: 'মেনু',
  },
} as const;

export default function Page() {
  const [lang, setLang] = useState<Lang>('en');
  const [light, setLight] = useState(false);
  const [menu, setMenu] = useState(false);
  const [wing, setWing] = useState<Wing>('all');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [tour, setTour] = useState<string[]>([]);
  const haloRef = useRef<HTMLDivElement>(null);
  const t = UI[lang];

  useEffect(() => {
    try {
      const l = localStorage.getItem('ai-signal-museum-v1-lang');
      if (l === 'bn' || l === 'en') setLang(l);
      setLight(localStorage.getItem('ai-signal-museum-v1-theme') === 'light');
      const saved = localStorage.getItem('ai-signal-museum-v1-tour');
      if (saved) setTour(JSON.parse(saved));
    } catch {}
  }, []);

  useEffect(() => {
    let raf = 0;
    const move = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (haloRef.current) haloRef.current.style.transform = `translate(${e.clientX - 280}px, ${e.clientY - 280}px)`;
      });
    };
    window.addEventListener('mousemove', move, { passive: true });
    return () => { window.removeEventListener('mousemove', move); cancelAnimationFrame(raf); };
  }, []);

  const switchLang = () => {
    const next: Lang = lang === 'en' ? 'bn' : 'en';
    setLang(next);
    try { localStorage.setItem('ai-signal-museum-v1-lang', next); } catch {}
  };
  const switchTheme = () => {
    setLight((v) => {
      try { localStorage.setItem('ai-signal-museum-v1-theme', v ? 'dark' : 'light'); } catch {}
      return !v;
    });
  };
  const toggleTour = (id: string) => {
    setTour((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try { localStorage.setItem('ai-signal-museum-v1-tour', JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EXHIBITS.filter((e) => {
      if (wing !== 'all' && e.wing !== wing) return false;
      if (!q) return true;
      const hay = `${e.en.title} ${e.en.short} ${e.bn.title} ${e.bn.short} ${e.source}`.toLowerCase();
      return hay.includes(q);
    });
  }, [wing, query]);

  const headline = EXHIBITS[0];
  const open = EXHIBITS.find((e) => e.id === openId) || null;
  const wingName = (id: Exclude<Wing, 'all'>) => {
    const w = WINGS.find((x) => x.id === id)!;
    return lang === 'en' ? w.en : w.bn;
  };

  return (
    <div className={`museum${light ? ' light' : ''}`}>
      <div className="halo" ref={haloRef} aria-hidden="true" />

      <header className="nav">
        <div className="nav-in">
          <a className="logo" href="#top">
            <span className="logo-mark serif" aria-hidden="true">§</span>
            <span><b className="serif">{t.museum}</b><small>{t.tagline}</small></span>
          </a>
          <nav className="nav-links" aria-label="Primary">
            {t.nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div className="nav-tools">
            <button className="pill" onClick={switchLang} aria-label="Switch language">{lang === 'en' ? 'বাংলা' : 'English'}</button>
            <button className="pill" onClick={switchTheme} aria-label="Switch theme">{light ? '☾' : '☀'}</button>
            <button className="burger" onClick={() => setMenu(!menu)} aria-label={t.menu} aria-expanded={menu}>{menu ? '✕' : '☰'}</button>
          </div>
        </div>
        {menu && (
          <nav className="mobile-menu" aria-label="Mobile">
            {t.nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMenu(false)}>{label}</a>)}
          </nav>
        )}
      </header>

      <main id="top">
        <div className="wrap hero">
          <div className="hero-card">
            <img src={img('photo-1518998053901-5348d3961a04')} alt={lang === 'en' ? 'A grand museum hall' : 'একটি বিশাল জাদুঘর হল'} />
            <div className="hero-shade" />
            <div className="hero-copy">
              <span className="date-chip">{t.dateChip}</span>
              <h1 className="serif">{t.heroTitle}</h1>
              <p className="lead" style={{ marginTop: 16 }}>{t.heroLead}</p>
              <div className="cta-row">
                <a className="btn btn-gold" href="#exhibits">{t.ctaExhibits}</a>
                <a className="btn btn-ghost" href="#tour">{t.ctaTour}</a>
              </div>
            </div>
          </div>
        </div>

        <section id="headline" className="wrap">
          <p className="eyebrow">{t.headlineEyebrow}</p>
          <div className="headline">
            <img src={img('photo-1558494949-ef010cbdcc31')} alt={lang === 'en' ? 'Rows of AI servers in a data centre' : 'ডেটা সেন্টারে এআই সার্ভারের সারি'} />
            <div className="headline-copy">
              <span className="tag">{wingName(headline.wing)}</span>
              <h3 className="serif">{headline[lang].title}</h3>
              <p>{headline[lang].story}</p>
              <p className="src">{t.sourceLabel}: <a href={headline.sourceUrl} target="_blank" rel="noreferrer">{headline.source}</a> · {lang === 'en' ? headline.dateEn : headline.dateBn}</p>
              <div className="cta-row">
                <button className="btn btn-gold" onClick={() => setOpenId(headline.id)}>{t.headlineBtn}</button>
              </div>
            </div>
          </div>
        </section>

        <section id="exhibits" className="wrap">
          <p className="eyebrow">{t.exhibitsEyebrow}</p>
          <h2 className="serif">{t.exhibitsTitle}</h2>
          <div className="rule" />
          <p className="lead">{t.exhibitsLead}</p>
          <div className="controls">
            <button className={`chip${wing === 'all' ? ' on' : ''}`} onClick={() => setWing('all')}>{t.allWings}</button>
            {WINGS.map((w) => (
              <button key={w.id} className={`chip${wing === w.id ? ' on' : ''}`} onClick={() => setWing(w.id)}>
                {lang === 'en' ? w.en : w.bn}
              </button>
            ))}
            <label className="search">
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.searchPh} aria-label={t.searchPh} />
            </label>
          </div>
          {filtered.length === 0 ? (
            <div className="empty">{t.empty}</div>
          ) : (
            <div className="grid">
              {filtered.map((e) => (
                <button key={e.id} className="card" onClick={() => setOpenId(e.id)}>
                  <span className="ph"><img src={e.image} alt={e[lang].title} loading="lazy" /></span>
                  <span className="card-body" style={{ display: 'block' }}>
                    <span className={`tag${e.claim ? ' claim' : ''}`}>{e.claim ? t.claimTag : wingName(e.wing)}</span>
                    <h3 className="serif">{e[lang].title}</h3>
                    <p>{e[lang].short}</p>
                    <span className="src" style={{ display: 'block', marginBottom: 12 }}>{e.source} · {lang === 'en' ? e.dateEn : e.dateBn}</span>
                    <span className="open">{t.open}</span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>

        <section id="tour" className="wrap">
          <p className="eyebrow">{t.tourEyebrow}</p>
          <h2 className="serif">{t.tourTitle}</h2>
          <div className="rule" />
          <p className="lead" style={{ marginBottom: 24 }}>{t.tourLead}</p>
          <div className="panel">
            {WINGS.map((w) => (
              <label key={w.id} className={`tour-item${tour.includes(w.id) ? ' done' : ''}`}>
                <input type="checkbox" checked={tour.includes(w.id)} onChange={() => toggleTour(w.id)} />
                <span>
                  <b>{lang === 'en' ? w.en : w.bn}</b>
                  <span>{lang === 'en' ? w.enDesc : w.bnDesc}</span>
                </span>
              </label>
            ))}
            <div className="progress" aria-hidden="true"><i style={{ width: `${(tour.length / WINGS.length) * 100}%` }} /></div>
            <p className="src">{tour.length} / {WINGS.length} {t.visited}</p>
          </div>
        </section>

        <section id="timeline" className="wrap">
          <p className="eyebrow">{t.tlEyebrow}</p>
          <h2 className="serif">{t.tlTitle}</h2>
          <div className="rule" />
          <div className="timeline">
            {t.tl.map(([date, title, body]) => (
              <div className="tl" key={date}>
                <b>{date}</b>
                <h3 className="serif">{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="reality" className="wrap">
          <p className="eyebrow">{t.realityEyebrow}</p>
          <h2 className="serif">{t.realityTitle}</h2>
          <div className="rule" />
          <div className="reality">
            {t.reality.map(([title, body]) => (
              <article className="panel" key={title}>
                <h3 className="serif">{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="faq" className="wrap">
          <p className="eyebrow">{t.faqEyebrow}</p>
          <h2 className="serif">{t.faqTitle}</h2>
          <div className="rule" />
          <div style={{ marginTop: 24 }}>
            {t.faq.map(([q, a], i) => (
              <div className="faq-item" key={q}>
                <button className="faq-q" onClick={() => setFaqOpen(faqOpen === i ? null : i)} aria-expanded={faqOpen === i}>
                  <span>{q}</span><span aria-hidden="true">{faqOpen === i ? '−' : '+'}</span>
                </button>
                {faqOpen === i && <p className="faq-a">{a}</p>}
              </div>
            ))}
          </div>
        </section>

        <section id="sources" className="wrap">
          <p className="eyebrow">{t.sourcesEyebrow}</p>
          <h2 className="serif">{t.sourcesTitle}</h2>
          <div className="rule" />
          <p className="lead">{t.sourcesLead}</p>
          <ul className="sources">
            {t.sources.map(([name, url, note]) => (
              <li key={url}>
                <a href={url} target="_blank" rel="noreferrer">{name}</a>
                <span>{note}</span>
                <span>{url}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer>
        <div className="foot">
          <div>
            <p className="eyebrow" style={{ marginBottom: 8 }}>{t.footTitle}</p>
            <p>{t.footText}</p>
          </div>
          <div className="foot-links">
            <a className="btn btn-gold" href="https://isahak-ali-dev.netlify.app/" target="_blank" rel="noreferrer">{t.portfolio}</a>
            <a className="btn btn-ghost" href="https://github.com/isahakdev" target="_blank" rel="noreferrer">{t.github}</a>
            <a className="btn btn-ghost" href="https://www.linkedin.com/in/md-isahak-ali" target="_blank" rel="noreferrer">{t.linkedin}</a>
          </div>
          <small>{t.footNote}</small>
        </div>
      </footer>

      {open && (
        <div className="overlay" role="dialog" aria-modal="true" aria-label={open[lang].title} onClick={() => setOpenId(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="close-row">
              <button className="pill" onClick={() => setOpenId(null)}>{t.close} ✕</button>
            </div>
            <img src={open.image} alt={open[lang].title} />
            <div className="modal-body">
              <span className={`tag${open.claim ? ' claim' : ''}`}>{open.claim ? t.claimTag : wingName(open.wing)}</span>
              <h3 className="serif">{open[lang].title}</h3>
              <p>{open[lang].story}</p>
              <div className="why">
                <b>{t.why}</b>
                <p style={{ marginBottom: 0 }}>{open[lang].why}</p>
              </div>
              <p className="src">{t.sourceLabel}: <a href={open.sourceUrl} target="_blank" rel="noreferrer">{open.source}</a> · {lang === 'en' ? open.dateEn : open.dateBn}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
