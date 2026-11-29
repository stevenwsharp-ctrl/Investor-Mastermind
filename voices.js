/* Big Voices: the top-earning finance Substacks and their newest public calls.
   Update this file to refresh the home page. Newest call first in each "calls" list.
   Text is a short summary of public reports. Paid posts are not copied.
   side: "long" | "short" | "watch". */
window.VOICES_UPDATED = "2026-11-28";

window.VOICES = [
 {
  id: "burry",
  name: "Michael Burry",
  pub: "Cassandra Unchained",
  url: "https://michaeljburry.substack.com",
  price: "$379/yr (about $32/mo)",
  reach: "330K+ subscribers, 10,000+ paid (Substack finance #4)",
  why: "\"Big Short\" investor. Closed his fund in Nov 2025. Now posts his real trades on Substack.",
  calls: [
   {
    date: "2026-11-25",
    title: "\"Temporarily almost entirely long\"",
    stance: "Bullish (short term)",
    tone: "up",
    points: [
     "Most long and least short in a long time. About 25% cash, to use for new buys.",
     "Sold the last half of his Nasdaq 100 puts. Puts are too expensive with the VIX high.",
     "Bought far out-of-the-money NVDA calls on Nov 20. He plans to short NVDA again near $200, but \"not now\".",
     "Largest longs: MercadoLibre, JD.com (with calls to 2029), Temple & Webster (ASX). Added LULU near $106 and PYPL.",
     "Bearish bets left: puts on PLTR (Sep 2027 expiry) and MET (LEAP puts, strikes in the $70s)."
    ],
    tickers: [
     ["MELI","long"],["JD","long"],["LULU","long"],["PYPL","long"],["NVDA","long","short-term calls"],
     ["PLTR","short","puts"],["MET","short","puts"],["QQQ","watch","puts closed"]
    ],
    sources: [
     ["24/7 Wall St, Nov 26","https://247wallst.com/investing/2026/11/26/michael-burry-just-flipped-bullish-and-went-on-a-shopping-spree-for-stocks/"],
     ["TheStreet via AOL, Nov 28","https://www.aol.com/articles/michael-burry-still-sees-2-010700000.html"]
    ]
   },
   {
    date: "2026-07-13",
    title: "Short the AI and chip run",
    stance: "Bearish (older call)",
    tone: "dn",
    points: [
     "Shorts on NVDA (at $198), MU, AMAT, SOXX, TSLA and CAT. Most of these he has since cut.",
     "Longs: PYPL, ADBE, ADSK, VEEV, MOH, LULU, BABA, JD."
    ],
    tickers: [["NVDA","short"],["MU","short"],["AMAT","short"],["SOXX","short"],["TSLA","short"]],
    sources: [["Stocktwits, Jul 13","https://stocktwits.com/news-articles/markets/equity/michael-burry-100m-this-year-over-300k-substack-subscribers/cZmzhjQR7o0"]]
   }
  ]
 },
 {
  id: "citrini",
  name: "Citrini Research",
  pub: "James van Geelen",
  url: "https://www.citriniresearch.com",
  price: "$125/mo",
  reach: "260K+ subscribers, 1,000+ paid (Substack finance #13)",
  why: "Theme trader who was early on AI, GLP-1 and the 2026 \"AI scare trade\". Bought by SemiAnalysis (reported Sep 2026).",
  calls: [
   {
    date: "2026-11-04",
    title: "\"The End of the Trade (as we know it)\"",
    stance: "AI: neutral pairs. Rotate to overlooked names.",
    tone: "gold",
    points: [
     "Peak AI capex growth has likely passed: hyperscaler capex near $1T a year against about $200B of AI revenue.",
     "Rebuilt the whole model portfolio: reversals and pairs, not trend-following.",
     "AI book becomes a market-neutral pair. Reported longs: NVDA, ORCL, META, GEV. Reported shorts: AMD, GOOGL, Nebius, BE, EnerSys, SK Hynix.",
     "New themes: \"Boomer Software\" (data-moat SaaS), beaten-down drinks makers, banks, and live entertainment.",
     "Macro: late-cycle expansion with a stagflation tilt."
    ],
    tickers: [
     ["NVDA","long","pair leg"],["ORCL","long","pair leg"],["META","long","pair leg"],["GEV","long","pair leg"],
     ["AMD","short","pair leg"],["GOOGL","short","pair leg"],["BE","short","pair leg"]
    ],
    note: "The capex view is from Citrini's free preview. The ticker list is from a second-hand summary of the paid post. Check it before you trade.",
    sources: [
     ["Citrini (free preview)","https://www.citriniresearch.com/p/state-of-the-themes-556"],
     ["Second-hand summary (Xueqiu)","https://www.xueqiu.com/8984883149/416017035"]
    ]
   },
   {
    date: "2026-08-08",
    title: "Memory: short-term bearish",
    stance: "Bearish memory, bullish optics",
    tone: "dn",
    points: ["Sold all memory. Still positive long term. Moved the money into optical networking."],
    tickers: [["MU","short","short term"]],
    sources: [["Second-hand summary (Xueqiu)","https://www.xueqiu.com/8984883149/416017035"]]
   }
  ]
 },
 {
  id: "doomberg",
  name: "Doomberg",
  pub: "Doomberg",
  url: "https://newsletter.doomberg.com",
  price: "About $40/mo (Pro tier costs more)",
  reach: "380K+ subscribers, 10,000+ paid (Substack finance #7)",
  why: "Energy, commodities and geopolitics. The \"green chicken\". Seldom names tickers.",
  calls: [
   {
    date: "2026-11-19",
    title: "\"The Internet of Gas\"",
    stance: "Bullish US gas pipelines",
    tone: "up",
    points: [
     "The US gas network grows fast: 46.5 Bcf/d of new pipelines proposed in 2026. About 20 Bcf/d of this starts in Texas.",
     "Demand comes from LNG exports, power plants and data centers. This is the power side of the AI capex story.",
     "Names in the post: Kinder Morgan, EQT, Antero."
    ],
    tickers: [["KMI","watch"],["EQT","watch"],["AR","watch"]],
    sources: [["Doomberg (free preview)","https://newsletter.doomberg.com/p/the-internet-of-gas"]]
   },
   {
    date: "2026-11-11",
    title: "\"Cat-Scratch Fervo\"",
    stance: "Skeptical of new energy IPOs",
    tone: "dn",
    points: [
     "Fervo (geothermal) IPO in May raised $2B+, then fell almost 70% after a short report, then jumped 25% after Q3.",
     "Doomberg thinks IPO quality is down. No clear buy or sell call."
    ],
    tickers: [],
    sources: [["Doomberg (free preview)","https://newsletter.doomberg.com/p/cat-scratch-fervo"]]
   }
  ]
 }
];

/* Where the voices agree or disagree, in one line each. */
window.VOICE_THEMES = [
 { t: "AI capex has peaked", who: "Citrini (says peak growth has passed), Burry (long-run bubble view)", fit: "This is our thesis: recognition of a slower capex rate of change. Look at the Fading names on Daily.", link: "#/daily" },
 { t: "NVDA: trade it, do not marry it", who: "Burry holds short-term calls but wants to short near $200. Citrini holds NVDA only as a pair leg.", fit: "Look at NVDA in SOXX Sniper and on Cohort Sniper.", link: "https://stevenwsharp-ctrl.github.io/SOXX-Sniper/" },
 { t: "Memory: the crowd is too long", who: "Burry shorted MU in July. Citrini sold memory in August.", fit: "MU and memory ETFs in LETF Sniper.", link: "https://stevenwsharp-ctrl.github.io/LETF-Sniper/" },
 { t: "Value outside US big tech", who: "Burry: China (JD), LatAm (MELI), Australia. Citrini: banks, drinks, old software.", fit: "Outside our AI universe. Use the evidence page or EWY Sniper for Korea.", link: "https://stevenwsharp-ctrl.github.io/EWY-Sniper/" },
 { t: "Power and gas are the bottleneck", who: "Doomberg (gas build-out), Citrini (power and turbine delays raise costs)", fit: "Power/cooling and power producers on the Spiderweb.", link: "#/web" }
];

/* Highest list prices among finance Substacks (for reference). */
window.PRICE_LIST = [
 ["Dot Macro", "$1,600/mo", "less than 100 paid", "2024 list"],
 ["Topdown Charts Professional (Callum Thomas)", "$350/mo", "Bestseller badge", "2026"],
 ["Citrini Research", "$125/mo", "1,000+ paid", "2026"],
 ["Doomberg", "about $40/mo", "10,000+ paid", "2026"],
 ["Cassandra Unchained (Michael Burry)", "$379/yr", "10,000+ paid; largest estimated revenue", "2026"]
];
