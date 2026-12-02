// Junior Draft Hub — home page + one page per league (OHL, WHL, QMJHL).
// Cloudflare Worker. The draft year, birth years, countdowns and
// "done / upcoming" labels are all worked out from today's date.
// Once a year: add the next year's announced dates to EVENTS below.

const SITE_NAME = "Junior Draft Hub";
const CACHE_SECONDS = 3600;

// ---- Announced dates (update once a year when leagues announce them) ----
// date: first day (YYYY-MM-DD); end: last day; null = not announced yet.
const EVENTS = {
  2027: {
    whl: { date: null, end: null, place: null },
    ohl: { date: null, end: null, place: null },
    qmjhl: { date: "2027-06-04", end: "2027-06-05", place: "Victoriaville, Que. (Colisée Desjardins)" },
  },
};

// Other dates worth counting down to (shown in the home page calendar).
const EXTRA_DATES = [
  { date: "2027-01-20", end: null, title: "OHL Top Prospects Game", place: "Owen Sound, Ont.", tag: "NHL prospects" },
  { date: "2027-05-20", end: "2027-05-30", title: "Memorial Cup", place: "Guelph, Ont.", tag: "CHL championship" },
];

// ---- League content ----
const LEAGUES = {
  whl: {
    key: "whl",
    slug: "/whl-draft",
    short: "WHL",
    name: "WHL Prospects Draft",
    league: "Western Hockey League",
    ageOffset: 15,
    when: "Usually early May",
    last: "2026: May 6–7, first round streamed live",
    rounds: "Two-day draft",
    territory: "Western Canada (B.C., Alberta, Saskatchewan, Manitoba, territories). Since 2026, all North American players are eligible.",
    firstSeason: "Drafted at 15, plays one more minor hockey season (up to 10 WHL games), then joins full-time at 16.",
    color: "#2f7bff",
    color2: "#0b2a66",
    how: [
      ["The draft lottery", "The teams that missed the playoffs enter a lottery for the first-round order. A team can move up at most two spots, and only the first round is affected. From round two, teams pick in reverse order of the final standings."],
      ["Two days of picks", "In 2026 the first round ran on a Wednesday evening, streamed free on Victory+, and the remaining rounds were completed the next morning."],
      ["Who is eligible", "Players in their U15 season — a year younger than the OHL and QMJHL. The 2026 draft was for 2011-born players from Western Canada, the territories and many U.S. states."],
      ["One draft for all North Americans", "Until 2025, most American players went through a separate WHL U.S. Priority Draft. From 2026, it is folded into the WHL Prospects Draft, open to all North American players."],
      ["After the draft", "Drafted 15-year-olds usually play one more season of minor or prep hockey and can play up to 10 WHL games, then join their team full-time at 16."],
    ],
    numbers: [
      ["7", "non-playoff teams in the 2026 draft lottery"],
      ["28", "lottery balls shared between those teams"],
      ["2", "spots: the most a team can move up in the lottery"],
      ["33", "Saskatchewan-born players picked in 2026"],
    ],
    faq: (Y, born, dateText) => [
      [`When is the ${Y} WHL draft?`, `The ${Y} WHL Prospects Draft ${dateText || "date has not been announced yet. It is usually held in early May; the 2026 edition was May 6–7"}.`],
      [`Who is eligible for the ${Y} WHL draft?`, `Players born in ${born}. The WHL drafts players in their U15 season, a year younger than the OHL and QMJHL.`],
      ["Can American players be picked in the WHL Prospects Draft?", "Yes. From 2026, the separate WHL U.S. Priority Draft was merged into the WHL Prospects Draft, which is now open to all North American players."],
      ["How does the WHL draft lottery work?", "The non-playoff teams enter a lottery for the first-round order, and a team can move up a maximum of two positions. From the second round on, teams pick in reverse order of the regular-season standings."],
      ["Can a drafted 15-year-old play in the WHL?", "Yes, but only part-time: a drafted 15-year-old can play up to 10 WHL games in the following season, then join full-time at 16. Only exceptional-status players, such as Connor Bedard and Landon DuPont, have played full-time at 15."],
    ],
  },
  ohl: {
    key: "ohl",
    slug: "/ohl-draft",
    short: "OHL",
    name: "OHL Priority Selection",
    league: "Ontario Hockey League",
    ageOffset: 16,
    when: "Usually June",
    last: "2026: June 12–13, in person in Kingston, Ont. · 15 rounds · 301 players",
    rounds: "15 rounds",
    territory: "Ontario and select U.S. states in OHL territory.",
    firstSeason: "Drafted in their U16 year, can join the OHL at 16. Ontario U18 players get a second chance in the OHL Under-18 Priority Selection.",
    color: "#ff3b4e",
    color2: "#5a0f1c",
    how: [
      ["The draft lottery", "A lottery decides who picks first overall. In 2026, the Oshawa Generals won the lottery and made the first pick."],
      ["15 rounds over two days", "In 2026, round one ran on Friday evening in Kingston and rounds 2–15 followed on Saturday morning. It was the OHL's first in-person draft since 2000."],
      ["Who is eligible", "North American players in their U16 season from Ontario and OHL territory in the U.S. In 2026, 289 of the 301 picks were born in 2010, but 12 older players were picked too."],
      ["How many can play at 16", "OHL teams can register at most four 16-year-old draftees: their first two picks plus up to two wild cards. Other draftees can be called up as affiliated players for a limited number of games."],
      ["A second chance at U18", "Ontario U18 AAA players who were not drafted get another chance in the OHL Under-18 Priority Selection, held a few days before the main draft."],
    ],
    numbers: [
      ["301", "players picked in the 2026 OHL Priority Selection"],
      ["171", "forwards · 95 defencemen · 35 goalies"],
      ["81", "players from U.S.-based teams in 2025, a record"],
      ["52", "players picked in the 2026 Under-18 Priority Selection"],
    ],
    faq: (Y, born, dateText) => [
      [`When is the ${Y} OHL draft?`, `The ${Y} OHL Priority Selection ${dateText || "date has not been announced yet. It is usually held in June; the 2026 edition was June 12–13 in Kingston"}.`],
      [`Who is eligible for the ${Y} OHL draft?`, `Mainly players born in ${born}, in their U16 season, from Ontario and OHL territory in the U.S. Older players who were not picked before can also be selected.`],
      ["How many rounds are in the OHL draft?", "15 rounds. In 2026, a total of 301 players were selected."],
      ["Can American players be drafted into the OHL?", "Yes, from U.S. states in OHL territory. In 2025, a record 81 players were chosen from American-based teams."],
      ["What is the OHL Under-18 Priority Selection?", "A separate, smaller draft for Ontario U18 AAA players who are not on an OHL team's list. In 2026 it was held on June 8 and 52 players were picked."],
    ],
  },
  qmjhl: {
    key: "qmjhl",
    slug: "/qmjhl-draft",
    short: "QMJHL",
    name: "QMJHL Draft",
    league: "Quebec Maritimes Junior Hockey League (LHJMQ)",
    ageOffset: 16,
    when: "Usually early June",
    last: "2026: June 5–6 in Halifax, N.S. · 12 rounds · 216 players",
    rounds: "12 rounds",
    territory: "Quebec, Atlantic Canada (N.B., N.S., P.E.I., N.L.) and U.S. players, notably from New England.",
    firstSeason: "Drafted in their U16 year, can join the QMJHL at 16.",
    color: "#19c2a0",
    color2: "#064a3f",
    how: [
      ["The draft lottery", "A lottery in the spring sets the top of the draft order. In 2026, it took place on April 21."],
      ["Central Scouting rankings", "The QMJHL's Central Scouting (CSR) publishes prospect rankings before the draft, including a separate list for U.S. players."],
      ["12 rounds over two days", "The first round is held on Friday evening and rounds 2–12 on Saturday. The 2027 draft is in Victoriaville, the first time the city has hosted since 2011."],
      ["Who is eligible", "Players in their U16 season from Quebec, Atlantic Canada and the U.S. Most of the 216 players picked in 2026 were born in 2010."],
      ["Training camp", "Drafted players try to earn a roster spot at training camps, which begin in August."],
    ],
    numbers: [
      ["216", "players picked in the 2026 QMJHL Draft"],
      ["12", "rounds in the QMJHL Draft"],
      ["18", "QMJHL teams picking players"],
      ["2011", "the last time Victoriaville hosted, before 2027"],
    ],
    faq: (Y, born, dateText) => [
      [`When is the ${Y} QMJHL draft?`, `The ${Y} QMJHL Draft ${dateText || "date has not been announced yet. It is usually held in early June"}.`],
      [`Who is eligible for the ${Y} QMJHL draft?`, `Mainly players born in ${born}, in their U16 season, from Quebec, Atlantic Canada and the United States.`],
      ["How many rounds are in the QMJHL draft?", "12 rounds over two days. In 2026, 216 players were selected."],
      ["Does the QMJHL draft American players?", "Yes. The QMJHL lists eligible U.S. players, many from New England, and its Central Scouting publishes a separate ranking of U.S. prospects."],
      ["Has anyone joined the QMJHL at 15?", "Only one player: Joe Veleno, who was granted exceptional status in 2015 and picked first overall by the Saint John Sea Dogs."],
    ],
  },
};

const ORDER = ["ohl", "whl", "qmjhl"];

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const origin = url.origin;
    let path = url.pathname;

    if (path === "/robots.txt") {
      return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`, { headers: { "content-type": "text/plain; charset=utf-8" } });
    }
    if (path === "/sitemap.xml") {
      const today = new Date().toISOString().slice(0, 10);
      const urls = ["/", ...ORDER.map((k) => LEAGUES[k].slug)]
        .map((p) => `  <url><loc>${origin}${p}</loc><lastmod>${today}</lastmod><changefreq>daily</changefreq><priority>${p === "/" ? "1.0" : "0.9"}</priority></url>`)
        .join("\n");
      return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`, {
        headers: { "content-type": "application/xml; charset=utf-8" },
      });
    }
    if (path === "/favicon.svg") return new Response(FAVICON, { headers: { "content-type": "image/svg+xml", "cache-control": "public, max-age=86400" } });
    if (path === "/og.svg") return new Response(ogImage(draftYearNow()), { headers: { "content-type": "image/svg+xml", "cache-control": "public, max-age=86400" } });

    // /ohl-draft/ -> /ohl-draft
    if (path.length > 1 && path.endsWith("/")) return Response.redirect(origin + path.replace(/\/+$/, ""), 301);

    const leagueKey = ORDER.find((k) => LEAGUES[k].slug === path);
    if (path !== "/" && !leagueKey) {
      return new Response(renderNotFound(origin), { status: 404, headers: { "content-type": "text/html; charset=utf-8" } });
    }

    const cache = caches.default;
    const cacheKey = new Request(origin + path, { method: "GET" });
    const cached = await cache.match(cacheKey);
    if (cached) return cached;

    const html = leagueKey ? renderLeague(origin, leagueKey) : renderHome(origin);
    const response = new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": `public, max-age=${CACHE_SECONDS}` } });
    ctx.waitUntil(cache.put(cacheKey, response.clone()));
    return response;
  },
};

// ---------- date helpers ----------

function torontoParts(d = new Date()) {
  const s = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
  const [y, m, day] = s.split("-").map(Number);
  return { y, m, day, iso: s };
}

// From July onward, the site looks ahead to next year's drafts.
function draftYearNow() {
  const { y, m } = torontoParts();
  return m >= 7 ? y + 1 : y;
}

function fmtDate(iso, withYear = true) {
  const d = new Date(iso + "T12:00:00Z");
  return d.toLocaleDateString("en-CA", { month: "long", day: "numeric", ...(withYear ? { year: "numeric" } : {}), timeZone: "UTC" });
}

function fmtRange(start, end) {
  if (!start) return null;
  if (!end) return fmtDate(start);
  const a = new Date(start + "T12:00:00Z");
  const b = new Date(end + "T12:00:00Z");
  if (a.getUTCMonth() === b.getUTCMonth()) {
    return `${a.toLocaleDateString("en-CA", { month: "long", timeZone: "UTC" })} ${a.getUTCDate()}–${b.getUTCDate()}, ${b.getUTCFullYear()}`;
  }
  return `${fmtDate(start, false)} – ${fmtDate(end)}`;
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function leagueState(k) {
  const Y = draftYearNow();
  const L = LEAGUES[k];
  const e = (EVENTS[Y] || {})[k] || {};
  return { ...L, year: Y, born: Y - L.ageOffset, date: e.date || null, end: e.end || null, place: e.place || null };
}

function dateSentence(l) {
  return l.date ? `takes place ${fmtRange(l.date, l.end)}${l.place ? " in " + l.place : ""}` : null;
}

// ---------- shared pieces ----------

function countdownCard(l, link = true) {
  return `
    <article class="cd" style="--c:${l.color}">
      <div class="cd-top"><span class="badge">${l.short}</span><span class="born">${l.born}-born</span></div>
      <h3>${esc(l.name)} ${l.year}</h3>
      ${
        l.date
          ? `<div class="clock" data-date="${l.date}">
               <div><b data-u="d">–</b><span>days</span></div>
               <div><b data-u="h">–</b><span>hrs</span></div>
               <div><b data-u="m">–</b><span>min</span></div>
               <div><b data-u="s">–</b><span>sec</span></div>
             </div>
             <p class="when">${esc(fmtRange(l.date, l.end))}${l.place ? `<br><span>${esc(l.place)}</span>` : ""}</p>`
          : `<div class="tba"><b>Date TBA</b><span>${esc(l.when)}</span></div>
             <p class="when"><span>${esc(l.last)}</span></p>`
      }
      ${link ? `<a class="more" href="${l.slug}">Full ${l.short} draft guide →</a>` : ""}
    </article>`;
}

function faqBlock(FAQ) {
  return `<div class="faq">${FAQ.map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>`;
}

function faqLd(FAQ) {
  return { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
}

function eventLd(l) {
  if (!l.date) return null;
  return {
    "@context": "https://schema.org",
    "@type": "SportsEvent",
    name: `${l.year} ${l.name}`,
    startDate: l.date,
    endDate: l.end || l.date,
    eventStatus: "https://schema.org/EventScheduled",
    location: { "@type": "Place", name: l.place || "Canada", address: l.place || "Canada" },
  };
}

function checkerBlock({ title, intro, withRegion }) {
  return `<div class="checker">
      <div>
        <span class="kicker">Free tool</span>
        <h2 class="display">${esc(title)}</h2>
        <p class="intro">${esc(intro)}</p>
        <div class="field"><label for="by">Birth year</label><select id="by"></select></div>
        ${
          withRegion
            ? `<div class="field"><label for="rg">Home region</label>
          <select id="rg">
            <option value="on">Ontario</option>
            <option value="qc">Quebec</option>
            <option value="atl">Atlantic Canada (N.B., N.S., P.E.I., N.L.)</option>
            <option value="west">Western Canada (B.C., Alta., Sask., Man.)</option>
            <option value="north">Yukon, N.W.T. or Nunavut</option>
            <option value="us">United States</option>
          </select></div>`
            : ""
        }
      </div>
      <div class="result" id="result" aria-live="polite"></div>
    </div>`;
}

// ---------- pages ----------

function renderHome(origin) {
  const Y = draftYearNow();
  const today = torontoParts().iso;
  const leagues = ORDER.map(leagueState);

  const calendar = [
    ...leagues.map((l) => ({ date: l.date, end: l.end, title: `${l.year} ${l.name}`, place: l.place, tag: `${l.born}-born players`, color: l.color, fallback: l.when, href: l.slug })),
    ...EXTRA_DATES.map((x) => ({ ...x, color: "#f5b82e" })),
  ];
  const dated = calendar.filter((c) => c.date).sort((a, b) => a.date.localeCompare(b.date));
  const undated = calendar.filter((c) => !c.date);

  const calRow = (c) => {
    const status = c.date ? ((c.end || c.date) < today ? "done" : c.date <= today ? "live" : "next") : "nodate";
    const label = { done: "Done", live: "Happening now", next: "", nodate: "Date TBA" }[status];
    const d = c.date ? new Date(c.date + "T12:00:00Z") : null;
    return `<li class="cal ${status}" style="--c:${c.color}" ${c.date && status === "next" ? `data-date="${c.date}"` : ""}>
      <div class="cal-date">${d ? `<b>${d.getUTCDate()}</b><span>${d.toLocaleDateString("en-CA", { month: "short", timeZone: "UTC" })}</span>` : `<b>?</b><span>TBA</span>`}</div>
      <div class="cal-body"><strong>${c.href ? `<a href="${c.href}">${esc(c.title)}</a>` : esc(c.title)}</strong><span>${esc(c.date ? fmtRange(c.date, c.end) : c.fallback)}${c.place ? " · " + esc(c.place) : ""}</span></div>
      <div class="cal-tag">${label ? `<em>${label}</em>` : `<em class="days"></em>`}<small>${esc(c.tag)}</small></div>
    </li>`;
  };

  const FAQ = [
    ...leagues.map((l) => [
      `When is the ${Y} ${l.short} draft?`,
      `The ${Y} ${l.name} ${dateSentence(l) || `date has not been announced yet (${l.when.toLowerCase()})`}. It is for players born in ${l.born}.`,
    ]),
    ["Why does the WHL draft players a year younger?", "The WHL drafts players at 15, a year earlier than the OHL and QMJHL. Drafted players usually spend one more season in minor hockey, can play a limited number of WHL games, and join full-time at 16."],
    ["Can American players be drafted into the CHL?", "Yes. Since 2026 the WHL Prospects Draft is open to all North American players. The OHL selects players from Ontario and U.S. states in its territory, and the QMJHL drafts U.S. players as well, notably from New England."],
    ["Does playing in the OHL, WHL or QMJHL still cost NCAA eligibility?", "Not anymore for NCAA Division I. Since August 1, 2025, CHL players can keep their Division I eligibility as long as they are not paid more than actual and necessary expenses. Players who sign an NHL contract are still not eligible, and the change does not apply to Division III."],
    ["What is exceptional player status?", "Hockey Canada can grant exceptional player status so a player can join the CHL at 15 instead of 16. It is extremely rare: only a handful of players have received it since 2005, including John Tavares, Connor McDavid and Connor Bedard."],
    ["What happens if my player is not drafted?", "Many players still make CHL teams as free agents or through training camp invites. In Ontario, U18 players also get a second chance in the OHL Under-18 Priority Selection. Players from outside North America enter through the separate CHL Import Draft."],
  ];

  const body = `
<header class="hero">
  <div class="wrap hero-grid">
    <div>
      <span class="eyebrow"><i></i> Updated automatically · ${esc(fmtDate(today))}</span>
      <h1 class="display">OHL, WHL &amp; QMJHL Draft <span class="y">${Y}</span></h1>
      <p class="lead">Every date, countdown and eligible birth year for the ${Y} major junior drafts, plus a free checker that tells you which draft your player is headed for.</p>
      <div class="cta">
        <a class="btn p" href="#checker">Check eligibility →</a>
        <a class="btn s" href="#calendar">See all key dates</a>
      </div>
    </div>
    <div class="art">${heroArt(Y, "OHL · WHL · QMJHL", "#ff3b4e")}</div>
  </div>
</header>

<div class="wrap"><div class="cds">${leagues.map((l) => countdownCard(l)).join("")}</div></div>

<section id="checker"><div class="wrap">
  ${checkerBlock({ title: "Which draft is my player in?", intro: "Pick a birth year and where your player lives. We'll show which draft they're eligible for, and when.", withRegion: true })}
</div></section>

<section id="leagues" style="padding-top:0"><div class="wrap">
  <span class="kicker">Side by side</span>
  <h2 class="display">The three drafts at a glance</h2>
  <p class="intro">The OHL, WHL and QMJHL make up the Canadian Hockey League (CHL). Each runs its own draft, with its own age and territory.</p>
  <div class="compare">
    ${leagues
      .map(
        (l) => `<article class="lg" style="--c:${l.color}">
      <a class="lg-head" href="${l.slug}">${STICKS}<div class="display">${l.short}</div><p>${esc(l.league)}</p></a>
      <dl>
        <dt>${l.year} draft</dt><dd class="big">${l.date ? esc(fmtRange(l.date, l.end)) : "Date TBA"}</dd>
        <dt>Eligible birth year</dt><dd class="big">${l.born}</dd>
        <dt>Age at the draft</dt><dd>${l.ageOffset === 15 ? "14–15 (U15 season)" : "15–16 (U16 season)"}</dd>
        <dt>Territory</dt><dd>${esc(l.territory)}</dd>
        <dt>First season</dt><dd>${esc(l.firstSeason)}</dd>
      </dl>
      <a class="lg-link" href="${l.slug}">${l.short} draft guide →</a>
    </article>`
      )
      .join("")}
  </div>
</div></section>

<section style="background:#fff"><div class="wrap">
  <span class="kicker">The pathway</span>
  <h2 class="display">The road from minor hockey to the NHL draft</h2>
  <p class="intro">A typical timeline for a player born in ${Y - 16}. WHL players are drafted a year earlier, at 15.</p>
  ${ROAD}
</div></section>

<section id="calendar"><div class="wrap">
  <span class="kicker">Mark your calendar</span>
  <h2 class="display">Key dates for ${Y}</h2>
  <p class="intro">Countdowns update by themselves. New dates are added as soon as the leagues announce them.</p>
  <ul class="cal-list">${dated.map(calRow).join("")}${undated.map(calRow).join("")}</ul>
</div></section>

<section style="background:#fff"><div class="wrap">
  <span class="kicker">What's changed</span>
  <h2 class="display">Big changes parents should know</h2>
  <div class="news">
    <article class="nw" style="--c:var(--teal)"><div class="ic">${ICON_CAP}</div><h3>NCAA door is open</h3><p>Since August 1, 2025, playing in the CHL no longer costs NCAA Division I eligibility, as long as players are not paid beyond actual and necessary expenses.</p></article>
    <article class="nw" style="--c:var(--blue)"><div class="ic">${ICON_FLAG}</div><h3>One WHL draft for all</h3><p>From 2026, the WHL folded its separate U.S. Priority Draft into the WHL Prospects Draft, which is now open to all North American players.</p></article>
    <article class="nw" style="--c:var(--red)"><div class="ic">${ICON_MIC}</div><h3>OHL draft is live again</h3><p>The 2026 OHL Priority Selection was held in person in Kingston, the league's first in-person draft since 2000.</p></article>
  </div>
</div></section>

<section id="faq"><div class="wrap">
  <span class="kicker">Questions</span>
  <h2 class="display">Frequently asked questions</h2>
  ${faqBlock(FAQ)}
</div></section>`;

  return layout({
    origin,
    path: "/",
    title: `OHL, WHL & QMJHL Draft ${Y}: Dates, Eligibility & Countdown`,
    desc: `When are the ${Y} OHL, WHL and QMJHL drafts? Live countdowns, which birth year is eligible, and a free eligibility checker for players and parents.`,
    body,
    ld: [faqLd(FAQ), ...leagues.map(eventLd).filter(Boolean)],
    client: { mode: "all", draftYear: Y, leagues: leagues.map(clientLeague) },
  });
}

function renderLeague(origin, k) {
  const Y = draftYearNow();
  const today = torontoParts().iso;
  const l = leagueState(k);
  const others = ORDER.filter((x) => x !== k).map(leagueState);
  const FAQ = l.faq(Y, l.born, dateSentence(l));

  const body = `
<header class="hero league" style="--c:${l.color};--c2:${l.color2}">
  <div class="wrap hero-grid">
    <div>
      <nav class="crumbs"><a href="/">All drafts</a> <span>/</span> ${l.short} draft</nav>
      <span class="eyebrow"><i></i> Updated automatically · ${esc(fmtDate(today))}</span>
      <h1 class="display">${l.short} Draft <span class="y">${Y}</span></h1>
      <p class="lead">Everything about the ${Y} ${esc(l.name)}: the date, a live countdown, who is eligible (players born in ${l.born}) and how the draft works.</p>
      <div class="cta">
        <a class="btn p" href="#checker">Check a birth year →</a>
        <a class="btn s" href="#how">How it works</a>
      </div>
    </div>
    <div class="art">${heroArt(Y, l.league.replace(/ \(.*\)/, ""), l.color)}</div>
  </div>
</header>

<div class="wrap"><div class="cds league-cds">
  ${countdownCard(l, false)}
  <article class="fact" style="--c:${l.color}"><span>Eligible birth year</span><b>${l.born}</b><p>${l.ageOffset === 15 ? "Players in their U15 season (age 14–15)" : "Players in their U16 season (age 15–16)"}</p></article>
  <article class="fact" style="--c:${l.color}"><span>Format</span><b>${esc(l.rounds)}</b><p>${esc(l.last)}</p></article>
</div></div>

<section id="how"><div class="wrap">
  <span class="kicker" style="color:${l.color}">Step by step</span>
  <h2 class="display">How the ${l.short} draft works</h2>
  <p class="intro">${esc(l.territory)}</p>
  <ol class="how">
    ${l.how.map(([h, p], i) => `<li style="--c:${l.color}"><span class="n">${i + 1}</span><div><h3>${esc(h)}</h3><p>${esc(p)}</p></div></li>`).join("")}
  </ol>
</div></section>

<section id="checker" style="padding-top:0"><div class="wrap">
  ${checkerBlock({ title: `When is my player's ${l.short} draft?`, intro: `Pick a birth year to see which ${l.short} draft it belongs to, and how far away it is.`, withRegion: false })}
</div></section>

<section style="background:#fff"><div class="wrap">
  <span class="kicker" style="color:${l.color}">By the numbers</span>
  <h2 class="display">The ${l.short} draft in numbers</h2>
  <div class="nums">${l.numbers.map(([n, t]) => `<div class="num" style="--c:${l.color}"><b>${esc(n)}</b><span>${esc(t)}</span></div>`).join("")}</div>
</div></section>

<section id="faq"><div class="wrap">
  <span class="kicker" style="color:${l.color}">Questions</span>
  <h2 class="display">${l.short} draft FAQ</h2>
  ${faqBlock(FAQ)}
</div></section>

<section style="background:#fff"><div class="wrap">
  <span class="kicker">The other leagues</span>
  <h2 class="display">Compare with the other drafts</h2>
  <div class="cds two">${others.map((o) => countdownCard(o)).join("")}</div>
</div></section>`;

  return layout({
    origin,
    path: l.slug,
    title: l.name === `${l.short} Draft` ? `${l.short} Draft ${Y}: Date, Eligibility & Countdown` : `${l.short} Draft ${Y}: ${l.name} Date, Eligibility & Countdown`,
    desc: `When is the ${Y} ${l.name}? Live countdown, eligible birth year (${l.born}), how the ${l.short} draft works and answers for players and parents.`,
    body,
    ld: [faqLd(FAQ), eventLd(l)].filter(Boolean),
    client: { mode: k, draftYear: Y, leagues: [l, ...others].map(clientLeague) },
    active: k,
  });
}

function renderNotFound(origin) {
  return layout({
    origin,
    path: "/",
    title: `Page not found – ${SITE_NAME}`,
    desc: "",
    body: `<header class="hero"><div class="wrap"><h1 class="display">Page not found</h1><p class="lead">Try one of the draft guides:</p>
      <div class="cta">${ORDER.map((k) => `<a class="btn s" href="${LEAGUES[k].slug}">${LEAGUES[k].short} draft</a>`).join("")}<a class="btn p" href="/">All drafts</a></div></div></header>`,
    ld: [],
    client: null,
    noindex: true,
  });
}

function clientLeague(l) {
  return { key: l.key, short: l.short, name: l.name, ageOffset: l.ageOffset, date: l.date, when: l.when, color: l.color, slug: l.slug };
}

// ---------- layout ----------

function layout({ origin, path, title, desc, body, ld, client, active, noindex }) {
  return `<!doctype html>
<html lang="en-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
${desc ? `<meta name="description" content="${esc(desc)}">` : ""}
${noindex ? `<meta name="robots" content="noindex">` : `<link rel="canonical" href="${origin}${path}">`}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta property="og:title" content="${esc(title)}">
${desc ? `<meta property="og:description" content="${esc(desc)}">` : ""}
<meta property="og:type" content="website">
<meta property="og:url" content="${origin}${path}">
<meta property="og:image" content="${origin}/og.svg">
<meta name="theme-color" content="#07111f">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
${ld.map((x) => `<script type="application/ld+json">${JSON.stringify(x)}</script>`).join("")}
<style>${CSS}${CONSENT_CSS}</style>
</head>
<body>
<nav class="nav"><div class="wrap">
  <a class="logo" href="/">${LOGO}<span>${SITE_NAME}</span></a>
  <ul>
    <li><a class="l${!active && path === "/" ? " on" : ""}" href="/">All drafts</a></li>
    ${ORDER.map((k) => `<li><a class="l${active === k ? " on" : ""}" href="${LEAGUES[k].slug}" style="--c:${LEAGUES[k].color}">${LEAGUES[k].short} draft</a></li>`).join("")}
  </ul>
</div></nav>
${body}
<footer><div class="wrap">
  <div class="fnav"><strong>${SITE_NAME}</strong>${ORDER.map((k) => `<a href="${LEAGUES[k].slug}">${LEAGUES[k].short} Draft</a>`).join("")}<a href="/#calendar">Key dates</a><a href="/#checker">Eligibility checker</a></div>
  <div>An independent fan resource for players and parents. Not affiliated with, endorsed by or connected to the CHL, OHL, WHL, QMJHL, Hockey Canada or any team. All trademarks belong to their owners. Dates come from official league announcements and can change. Always confirm with the league before making plans.</div>
  <div>${COOKIE_LINK}</div>
</div></footer>
${client ? `<script>const D=${JSON.stringify(client)};${CLIENT_JS}</script>` : ""}
${consentBar()}
</body>
</html>`;
}

// ---------- browser script (countdowns + checker) ----------

const CLIENT_JS = `
function target(d){return new Date(d+"T00:00:00-04:00").getTime()}
function tick(){
  const now=Date.now();
  document.querySelectorAll('.clock[data-date]').forEach(c=>{
    let t=Math.max(0,target(c.dataset.date)-now);
    const d=Math.floor(t/864e5);t-=d*864e5;const h=Math.floor(t/36e5);t-=h*36e5;const m=Math.floor(t/6e4);t-=m*6e4;const s=Math.floor(t/1e3);
    c.querySelector('[data-u=d]').textContent=d;c.querySelector('[data-u=h]').textContent=String(h).padStart(2,'0');
    c.querySelector('[data-u=m]').textContent=String(m).padStart(2,'0');c.querySelector('[data-u=s]').textContent=String(s).padStart(2,'0');
  });
  document.querySelectorAll('.cal[data-date] .days').forEach(e=>{
    const d=Math.ceil((target(e.closest('.cal').dataset.date)-now)/864e5);
    e.textContent=d>0?('In '+d+' day'+(d===1?'':'s')):'Today';
  });
}
tick();setInterval(tick,1000);

const by=document.getElementById('by'),rg=document.getElementById('rg'),out=document.getElementById('result');
if(by&&out){
  const L=Object.fromEntries(D.leagues.map(l=>[l.key,l]));
  const off=D.mode==='all'?16:L[D.mode].ageOffset;
  for(let y=D.draftYear-off+3;y>=D.draftYear-off-3;y--){const o=document.createElement('option');o.value=y;o.textContent=y;by.appendChild(o)}
  by.value=D.draftYear-off;
  const home={on:['ohl'],qc:['qmjhl'],atl:['qmjhl'],west:['whl'],north:['whl'],us:['whl','ohl','qmjhl']};
  const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  const fmt=d=>new Date(d+'T12:00:00Z').toLocaleDateString('en-CA',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'});
  function line(k,b){
    const l=L[k],y=b+l.ageOffset,diff=y-D.draftYear;let when;
    if(diff<0) when='This draft has already happened ('+y+').';
    else if(diff===0) when=l.date?('On '+fmt(l.date)+' — in '+Math.max(0,Math.ceil((target(l.date)-Date.now())/864e5))+' days.'):('Date not announced yet. '+l.when+'.');
    else when='In '+y+' — '+diff+' year'+(diff>1?'s':'')+' from now.';
    return {l,y,diff,when};
  }
  function render(){
    const b=+by.value;
    const region=rg?rg.value:null;
    const ks=D.mode==='all'?home[region]:[D.mode];
    const rows=ks.map(k=>line(k,b)),main=rows[0];
    let h='<div class="r-k">Born '+b+'</div>';
    if(region==='us'){
      h+='<h3>Eligible across the CHL</h3><p>U.S. players can be drafted by all three leagues, depending on where they live and play:</p>';
    }else{
      h+='<h3 style="color:'+main.l.color+'">'+esc(main.l.name)+' '+main.y+'</h3><p>'+esc(main.when)+'</p>';
    }
    h+='<div class="chips">'+rows.map(r=>'<a class="chip" href="'+r.l.slug+'" style="background:'+r.l.color+'22;color:'+r.l.color+'">'+r.l.short+' · '+r.y+'</a>').join('')+'</div>';
    if(region==='us') h+='<ul>'+rows.map(r=>'<li><b>'+esc(r.l.name)+':</b> '+esc(r.when)+'</li>').join('')+'</ul>';
    else if(main.diff<0) h+='<ul><li>Undrafted players can still join CHL teams as free agents or through camp invites.</li>'+((region==='on'||D.mode==='ohl')?'<li>Ontario U18 players get a second chance in the OHL Under-18 Priority Selection.</li>':'')+'</ul>';
    else h+='<ul><li>Players can sometimes be drafted outside their home region — check the league\\'s eligibility list.</li><li>Exceptional status (joining a year early) is extremely rare and granted by Hockey Canada.</li></ul>';
    if(D.mode!=='all'){
      const others=D.leagues.filter(x=>x.key!==D.mode).map(x=>line(x.key,b));
      h+='<p class="also">Same birth year in the other leagues: '+others.map(r=>'<a href="'+r.l.slug+'">'+r.l.short+' '+r.y+'</a>').join(' · ')+'</p>';
    }
    out.innerHTML=h;
  }
  by.onchange=render;if(rg)rg.onchange=render;render();
}`;

// ---------- styles ----------

const CSS = `
:root{--ice:#eef5fb;--navy:#07111f;--ink:#0b1626;--muted:#5d6b7e;--line:#dbe5ef;--card:#fff;--red:#ff3b4e;--blue:#2f7bff;--teal:#19c2a0;--gold:#f5b82e}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;font:16px/1.6 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--ink);background:var(--ice)}
a{color:inherit}
.wrap{max-width:1120px;margin:0 auto;padding:0 20px}
.display{font-family:Anton,Impact,"Arial Narrow",sans-serif;font-weight:400;letter-spacing:.01em;text-transform:uppercase;line-height:1}
.nav{position:absolute;top:0;left:0;right:0;z-index:5}
.nav .wrap{display:flex;align-items:center;justify-content:space-between;height:68px;gap:16px}
.logo{display:flex;align-items:center;gap:10px;font-weight:800;color:#fff;text-decoration:none;letter-spacing:.02em;white-space:nowrap}
.logo svg{width:30px;height:30px}
.nav ul{display:flex;gap:6px;list-style:none;margin:0;padding:0}
.nav a.l{color:#c4d2e4;text-decoration:none;font-size:14px;font-weight:700;padding:8px 12px;border-radius:99px;transition:background .15s}
.nav a.l:hover{color:#fff;background:rgba(255,255,255,.08)}
.nav a.l.on{color:#fff;background:var(--c,rgba(255,255,255,.16))}
.hero{position:relative;overflow:hidden;color:#fff;background:radial-gradient(1200px 600px at 85% -10%,#1d4b8f 0%,transparent 60%),radial-gradient(900px 500px at -10% 110%,#5a1530 0%,transparent 55%),linear-gradient(180deg,#07111f,#0a1a30);padding:120px 0 70px}
.hero.league{background:radial-gradient(1100px 600px at 85% -10%,color-mix(in srgb,var(--c) 70%,transparent) 0%,transparent 60%),radial-gradient(900px 500px at -10% 110%,var(--c2) 0%,transparent 60%),linear-gradient(180deg,#07111f,#0a1a30)}
.hero-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:40px;align-items:center}
.crumbs{font-size:14px;color:#9fb0c6;margin-bottom:14px}
.crumbs a{color:#fff;text-decoration:none;font-weight:700}
.crumbs span{margin:0 6px}
.eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#cfe0ff;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);padding:6px 12px;border-radius:99px}
.eyebrow i{width:8px;height:8px;border-radius:50%;background:var(--teal);box-shadow:0 0 0 4px rgba(25,194,160,.25);animation:pulse 2s infinite;flex:none}
@keyframes pulse{50%{box-shadow:0 0 0 8px rgba(25,194,160,0)}}
.hero h1{font-size:clamp(44px,7vw,84px);margin:18px 0 14px}
.hero h1 .y{display:block;background:linear-gradient(90deg,#ff5a6b,#ffb04a 50%,#5fd6ff);-webkit-background-clip:text;background-clip:text;color:transparent}
.hero.league h1 .y{background-image:linear-gradient(90deg,#fff,color-mix(in srgb,var(--c) 55%,#fff))}
.hero p.lead{font-size:clamp(17px,2vw,20px);color:#c7d4e6;max-width:560px;margin:0 0 26px}
.cta{display:flex;gap:12px;flex-wrap:wrap}
.btn{display:inline-flex;align-items:center;gap:8px;padding:14px 20px;border-radius:12px;font-weight:700;text-decoration:none;transition:transform .15s}
.btn:hover{transform:translateY(-2px)}
.btn.p{background:linear-gradient(135deg,#ff3b4e,#ff7a45);color:#fff;box-shadow:0 10px 30px -8px rgba(255,59,78,.6)}
.hero.league .btn.p{background:var(--c);box-shadow:0 10px 30px -8px color-mix(in srgb,var(--c) 70%,transparent)}
.btn.s{background:rgba(255,255,255,.08);color:#fff;border:1px solid rgba(255,255,255,.18)}
.art svg{width:100%;height:auto;display:block;filter:drop-shadow(0 30px 60px rgba(0,0,0,.45))}
.puck{animation:fly 3.6s ease-in-out infinite}
@keyframes fly{0%{transform:translate(-40px,30px)}50%{transform:translate(10px,-6px)}100%{transform:translate(-40px,30px)}}
.trail{animation:trail 3.6s ease-in-out infinite}
@keyframes trail{50%{opacity:.25}}
.cds{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:-34px;position:relative;z-index:2}
.cds.two{grid-template-columns:repeat(2,1fr);margin-top:0}
.cd,.fact{background:var(--card);border-radius:20px;padding:22px;box-shadow:0 20px 50px -20px rgba(7,17,31,.35);border-top:6px solid var(--c);position:relative;overflow:hidden}
.cd::after{content:"";position:absolute;right:-40px;top:-40px;width:140px;height:140px;border-radius:50%;background:var(--c);opacity:.08}
.cd-top{display:flex;justify-content:space-between;align-items:center}
.badge{font-family:Anton,Impact,sans-serif;font-size:20px;letter-spacing:.04em;color:#fff;background:var(--c);padding:4px 12px;border-radius:8px}
.born{font-size:13px;font-weight:700;color:var(--c);background:color-mix(in srgb,var(--c) 12%,white);padding:4px 10px;border-radius:99px}
.cd h3{font-size:17px;margin:14px 0 12px}
.clock{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.clock div{background:var(--navy);color:#fff;border-radius:12px;padding:10px 4px;text-align:center}
.clock b{display:block;font-family:Anton,Impact,sans-serif;font-size:30px;font-weight:400;line-height:1.1}
.clock span{font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:#9fb0c6}
.tba{background:var(--navy);color:#fff;border-radius:12px;padding:14px 16px}
.tba b{display:block;font-family:Anton,Impact,sans-serif;font-weight:400;font-size:30px;letter-spacing:.02em}
.tba span{color:#9fb0c6;font-size:14px}
.when{margin:12px 0 0;font-weight:600;font-size:15px}
.when span{font-weight:500;color:var(--muted);font-size:14px}
.more{display:inline-block;margin-top:14px;font-weight:800;color:var(--c);text-decoration:none}
.more:hover{text-decoration:underline}
.fact span{font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
.fact b{display:block;font-family:Anton,Impact,sans-serif;font-weight:400;font-size:56px;line-height:1.05;color:var(--c);margin:8px 0 6px}
.fact p{margin:0;color:var(--muted);font-size:15px}
section{padding:80px 0}
.kicker{font-size:13px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--red)}
h2.display{font-size:clamp(34px,5vw,54px);margin:8px 0 12px}
.intro{color:var(--muted);font-size:18px;max-width:680px;margin:0 0 34px}
.checker{display:grid;grid-template-columns:1fr 1.1fr;gap:28px;background:linear-gradient(135deg,#0b1a2e,#12294a);border-radius:28px;padding:36px;color:#fff;position:relative;overflow:hidden}
.checker::before{content:"";position:absolute;inset:auto -80px -120px auto;width:360px;height:360px;border:2px solid rgba(255,255,255,.07);border-radius:50%}
.checker h2{color:#fff}
.checker .intro{color:#b9c8dc}
.field{margin-bottom:16px}
.field label{display:block;font-size:13px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#9fb0c6;margin-bottom:6px}
.field select{width:100%;padding:14px;border-radius:12px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:#fff;font:600 16px Inter,sans-serif}
.field select option{color:#0b1626}
.result{background:#fff;color:var(--ink);border-radius:20px;padding:24px;position:relative}
.result .r-k{font-size:13px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
.result h3{font-family:Anton,Impact,sans-serif;font-weight:400;font-size:34px;text-transform:uppercase;line-height:1.05;margin:6px 0 10px}
.result .chips{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
.chip{font-size:13px;font-weight:700;padding:6px 12px;border-radius:99px;background:var(--ice);text-decoration:none}
.result ul{padding-left:18px;margin:10px 0 0;color:#2c3a4d}
.result li{margin-bottom:6px}
.result .also{margin:14px 0 0;padding-top:12px;border-top:1px solid var(--line);font-size:14px;color:var(--muted)}
.result .also a{font-weight:700;color:var(--ink)}
.compare{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.lg{background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 10px 30px -18px rgba(7,17,31,.3);display:flex;flex-direction:column}
.lg-head{display:block;text-decoration:none;padding:22px;color:#fff;background:linear-gradient(135deg,var(--c),color-mix(in srgb,var(--c) 55%,#07111f));position:relative}
.lg-head .display{font-size:44px}
.lg-head p{margin:2px 0 0;opacity:.85;font-size:14px}
.lg-head svg{position:absolute;right:14px;top:14px;width:64px;opacity:.35}
.lg dl{margin:0;padding:8px 22px 10px;flex:1}
.lg dt{font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);margin-top:14px}
.lg dd{margin:2px 0 0;font-size:15px}
.lg dd.big{font-family:Anton,Impact,sans-serif;font-size:30px;line-height:1.1}
.lg-link{display:block;padding:16px 22px;font-weight:800;color:var(--c);text-decoration:none;border-top:1px solid var(--line)}
.lg-link:hover{background:color-mix(in srgb,var(--c) 6%,white)}
.how{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,1fr);gap:16px}
.how li{display:grid;grid-template-columns:56px 1fr;gap:16px;background:#fff;border-radius:20px;padding:22px;box-shadow:0 10px 30px -20px rgba(7,17,31,.35)}
.how li:first-child{grid-column:1/-1}
.how .n{width:56px;height:56px;border-radius:16px;display:grid;place-items:center;font-family:Anton,Impact,sans-serif;font-size:28px;color:#fff;background:linear-gradient(135deg,var(--c),color-mix(in srgb,var(--c) 55%,#07111f))}
.how h3{margin:2px 0 4px;font-size:18px}
.how p{margin:0;color:#2c3a4d}
.road{position:relative;display:grid;grid-template-columns:repeat(5,1fr);gap:14px}
.road::before{content:"";position:absolute;left:4%;right:4%;top:36px;height:4px;background:repeating-linear-gradient(90deg,var(--red) 0 18px,transparent 18px 28px);opacity:.5}
.step{text-align:center;position:relative}
.step .dot{width:72px;height:72px;margin:0 auto 14px;border-radius:50%;background:#fff;border:4px solid var(--c);display:grid;place-items:center;font-family:Anton,Impact,sans-serif;font-size:26px;color:var(--c);box-shadow:0 10px 24px -12px rgba(7,17,31,.4)}
.step h3{font-size:16px;margin:0 0 4px}
.step p{margin:0;color:var(--muted);font-size:14px}
.cal-list{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.cal{display:grid;grid-template-columns:76px 1fr auto;gap:18px;align-items:center;background:#fff;border-radius:18px;padding:14px 18px;border-left:6px solid var(--c);box-shadow:0 8px 24px -18px rgba(7,17,31,.35)}
.cal-date{text-align:center;background:var(--navy);color:#fff;border-radius:12px;padding:8px 0}
.cal-date b{display:block;font-family:Anton,Impact,sans-serif;font-weight:400;font-size:28px;line-height:1}
.cal-date span{font-size:12px;text-transform:uppercase;letter-spacing:.1em;color:#9fb0c6}
.cal-body strong{display:block;font-size:17px}
.cal-body strong a{text-decoration:none}
.cal-body strong a:hover{text-decoration:underline}
.cal-body span{color:var(--muted);font-size:14px}
.cal-tag{text-align:right}
.cal-tag em{display:block;font-style:normal;font-weight:800;color:var(--c)}
.cal-tag small{color:var(--muted)}
.cal.done{opacity:.55}
.cal.nodate .cal-date{background:#c9d4e1;color:var(--ink)}
.cal.nodate .cal-date span{color:var(--ink)}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
.num{background:var(--navy);color:#fff;border-radius:22px;padding:24px;position:relative;overflow:hidden;border-bottom:5px solid var(--c,#2f7bff)}
.num b{display:block;font-family:Anton,Impact,sans-serif;font-weight:400;font-size:56px;line-height:1;background:linear-gradient(90deg,#fff,color-mix(in srgb,var(--c,#2f7bff) 45%,#fff));-webkit-background-clip:text;background-clip:text;color:transparent}
.num span{color:#b9c8dc;font-size:15px}
.news{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.nw{background:#fff;border-radius:22px;padding:24px;box-shadow:0 10px 30px -18px rgba(7,17,31,.3)}
.nw .ic{width:48px;height:48px;border-radius:14px;display:grid;place-items:center;background:color-mix(in srgb,var(--c) 14%,white);margin-bottom:12px}
.nw .ic svg{width:26px;height:26px}
.nw h3{margin:0 0 6px;font-size:18px}
.nw p{margin:0;color:var(--muted);font-size:15px}
.faq{display:grid;gap:10px;max-width:860px}
.faq details{background:#fff;border-radius:16px;padding:0 20px;box-shadow:0 6px 18px -14px rgba(7,17,31,.35)}
.faq summary{cursor:pointer;list-style:none;padding:18px 0;font-weight:700;font-size:17px;display:flex;justify-content:space-between;gap:14px}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"+";font-size:24px;line-height:1;color:var(--red);transition:transform .2s}
.faq details[open] summary::after{transform:rotate(45deg)}
.faq details p{margin:0 0 18px;color:#2c3a4d}
footer{background:var(--navy);color:#8ea0b8;padding:40px 0;font-size:14px}
footer .wrap{display:grid;gap:14px}
footer strong{color:#fff}
.fnav{display:flex;flex-wrap:wrap;gap:8px 20px;align-items:center}
.fnav a{color:#c4d2e4;text-decoration:none;font-weight:600}
.fnav a:hover{color:#fff}
@media (max-width:900px){
  .hero-grid,.checker{grid-template-columns:1fr}
  .art{order:-1;max-width:520px}
  .cds,.cds.two,.compare,.news,.how{grid-template-columns:1fr}
  .nums{grid-template-columns:repeat(2,1fr)}
  .road{grid-template-columns:1fr;gap:18px}
  .road::before{display:none}
  .step{display:grid;grid-template-columns:72px 1fr;gap:16px;text-align:left;align-items:center}
  .step .dot{margin:0}
  .nav .wrap{height:auto;padding-top:12px;padding-bottom:12px;flex-wrap:wrap}
  .nav ul{width:100%;overflow-x:auto}
  .nav a.l{white-space:nowrap;font-size:13px;padding:6px 10px}
  .hero{padding-top:120px}
  .checker{padding:24px}
}
@media (max-width:560px){
  .cal{grid-template-columns:62px 1fr}
  .cal-tag{grid-column:2;text-align:left}
  section{padding:60px 0}
  .fact b{font-size:44px}
}`;

// ---------- artwork (original SVG illustrations, no logos or photos) ----------

const ROAD = `<div class="road">
  <div class="step" style="--c:var(--blue)"><div class="dot">14</div><div><h3>U15 season</h3><p>WHL Prospects Draft at the end of the season</p></div></div>
  <div class="step" style="--c:var(--red)"><div class="dot">15</div><div><h3>U16 season</h3><p>OHL Priority Selection and QMJHL Draft</p></div></div>
  <div class="step" style="--c:var(--teal)"><div class="dot">16</div><div><h3>Rookie year</h3><p>First full major junior season</p></div></div>
  <div class="step" style="--c:var(--gold)"><div class="dot">17</div><div><h3>Draft year</h3><p>NHL scouts watch the season closely</p></div></div>
  <div class="step" style="--c:#8b5cf6"><div class="dot">18</div><div><h3>NHL Draft</h3><p>For players who turn 18 by September 15</p></div></div>
</div>`;

const LOGO = `<svg viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="lg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff3b4e"/><stop offset="1" stop-color="#ff9a3c"/></linearGradient></defs><rect width="40" height="40" rx="11" fill="url(#lg1)"/><ellipse cx="20" cy="24" rx="11" ry="4.5" fill="#07111f"/><ellipse cx="20" cy="21.5" rx="11" ry="4.5" fill="#1b2d47"/><path d="M12 10l4 6M28 10l-4 6" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`;

const FAVICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff3b4e"/><stop offset="1" stop-color="#ff9a3c"/></linearGradient></defs><rect width="40" height="40" rx="11" fill="url(#g)"/><ellipse cx="20" cy="24" rx="11" ry="4.5" fill="#07111f"/><ellipse cx="20" cy="21.5" rx="11" ry="4.5" fill="#1b2d47"/><path d="M12 10l4 6M28 10l-4 6" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`;

const STICKS = `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 6l26 40c2 3 5 4 9 4h9" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M50 6L24 46c-2 3-5 4-9 4H6" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`;

const ICON_CAP = `<svg viewBox="0 0 24 24" fill="none" stroke="#19c2a0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/><path d="M22 9v6"/></svg>`;
const ICON_FLAG = `<svg viewBox="0 0 24 24" fill="none" stroke="#2f7bff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V4"/><path d="M4 4h13l-2 4 2 4H4"/></svg>`;
const ICON_MIC = `<svg viewBox="0 0 24 24" fill="none" stroke="#ff3b4e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg>`;

function heroArt(Y, tag, accent) {
  const tagW = Math.max(150, tag.length * 9 + 36);
  return `<svg viewBox="0 0 560 460" role="img" aria-label="Illustration of a hockey rink with a flying puck">
  <defs>
    <linearGradient id="ice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f9ff"/><stop offset="1" stop-color="#d7e6f5"/></linearGradient>
    <linearGradient id="glow" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${accent}" stop-opacity="0"/><stop offset="1" stop-color="${accent}" stop-opacity=".9"/></linearGradient>
    <radialGradient id="spot" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <clipPath id="rink"><rect x="40" y="60" width="480" height="300" rx="120"/></clipPath>
  </defs>
  <g transform="rotate(-8 280 210)">
    <rect x="34" y="54" width="492" height="312" rx="126" fill="#0d1d33" opacity=".6"/>
    <rect x="40" y="60" width="480" height="300" rx="120" fill="url(#ice)"/>
    <g clip-path="url(#rink)">
      <rect x="40" y="60" width="480" height="300" fill="url(#spot)"/>
      <rect x="276" y="60" width="8" height="300" fill="#ff3b4e" opacity=".85"/>
      <rect x="200" y="60" width="10" height="300" fill="#2f7bff" opacity=".8"/>
      <rect x="350" y="60" width="10" height="300" fill="#2f7bff" opacity=".8"/>
      <rect x="92" y="60" width="3" height="300" fill="#ff3b4e" opacity=".7"/>
      <rect x="465" y="60" width="3" height="300" fill="#ff3b4e" opacity=".7"/>
      <circle cx="280" cy="210" r="46" fill="none" stroke="#2f7bff" stroke-width="3" opacity=".8"/>
      <circle cx="280" cy="210" r="5" fill="#2f7bff"/>
      <circle cx="140" cy="140" r="34" fill="none" stroke="#ff3b4e" stroke-width="3" opacity=".7"/>
      <circle cx="140" cy="280" r="34" fill="none" stroke="#ff3b4e" stroke-width="3" opacity=".7"/>
      <circle cx="420" cy="140" r="34" fill="none" stroke="#ff3b4e" stroke-width="3" opacity=".7"/>
      <circle cx="420" cy="280" r="34" fill="none" stroke="#ff3b4e" stroke-width="3" opacity=".7"/>
      <path d="M93 185a28 28 0 010 50" fill="#9fc3ff" opacity=".6"/>
      <path d="M467 185a28 28 0 000 50" fill="#9fc3ff" opacity=".6"/>
    </g>
    <rect x="40" y="60" width="480" height="300" rx="120" fill="none" stroke="#fff" stroke-width="6"/>
  </g>
  <g class="trail"><path d="M70 300 C 180 270, 260 250, 360 200" stroke="url(#glow)" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M90 330 C 190 300, 270 275, 360 215" stroke="url(#glow)" stroke-width="4" stroke-linecap="round" fill="none" opacity=".6"/></g>
  <g class="puck">
    <ellipse cx="392" cy="214" rx="40" ry="14" fill="#000" opacity=".25"/>
    <ellipse cx="390" cy="204" rx="38" ry="14" fill="#07111f"/>
    <rect x="352" y="190" width="76" height="14" fill="#07111f"/>
    <ellipse cx="390" cy="190" rx="38" ry="14" fill="#1f3350"/>
    <ellipse cx="384" cy="187" rx="16" ry="4" fill="#fff" opacity=".18"/>
  </g>
  <g transform="translate(372 300)">
    <rect width="168" height="110" rx="20" fill="#fff"/>
    <text x="20" y="34" font-family="Inter,Arial" font-size="13" font-weight="800" fill="#5d6b7e" letter-spacing="2">DRAFT CLASS</text>
    <text x="18" y="88" font-family="Anton,Impact,Arial Narrow" font-size="54" fill="#07111f">${Y}</text>
    <circle cx="146" cy="28" r="6" fill="${accent}"/>
  </g>
  <g transform="translate(18 18)">
    <rect width="${tagW}" height="52" rx="16" fill="${accent}"/>
    <text x="18" y="33" font-family="Inter,Arial" font-size="15" font-weight="800" fill="#fff">${esc(tag)}</text>
  </g>
</svg>`;
}

function ogImage(Y) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#07111f"/><stop offset="1" stop-color="#16345e"/></linearGradient>
<linearGradient id="t" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff5a6b"/><stop offset=".5" stop-color="#ffb04a"/><stop offset="1" stop-color="#5fd6ff"/></linearGradient></defs>
<rect width="1200" height="630" fill="url(#bg)"/>
<circle cx="1050" cy="120" r="260" fill="#2f7bff" opacity=".18"/>
<text x="80" y="200" font-family="Anton,Impact,Arial Narrow" font-size="96" fill="#fff">OHL · WHL · QMJHL</text>
<text x="80" y="330" font-family="Anton,Impact,Arial Narrow" font-size="140" fill="url(#t)">DRAFT ${Y}</text>
<text x="84" y="410" font-family="Inter,Arial" font-size="38" fill="#c7d4e6">Dates · Countdowns · Eligibility checker</text>
<rect x="80" y="470" width="300" height="70" rx="18" fill="#ff3b4e"/><text x="112" y="516" font-family="Inter,Arial" font-size="30" font-weight="800" fill="#fff">${SITE_NAME}</text>
</svg>`;
}

// ---------- analytics (GA4, Google's advanced consent mode) ----------
// On the live domain only, the tag loads on every page with every consent type denied (cookieless
// pings, no cookies). Accept grants analytics_storage; Decline keeps it denied and clears _ga cookies.
// Ad types stay denied (no ads). Stored-choice key v2 since 2 Dec 2026: earlier choices are asked again.
const GA_ID = "G-HNLZ96SEYE";
const GA_HOST = "juniordrafthub.com";
const CONSENT_CSS = `.cc{position:fixed;left:0;right:0;bottom:0;z-index:50;background:#1b1f24;color:#fff;font:15px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;padding:12px 16px;box-shadow:0 -2px 8px rgba(0,0,0,.2)}
.cc[hidden]{display:none}.cc .in{max-width:960px;margin:0 auto;display:flex;gap:10px 16px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.cc p{margin:0;flex:1 1 280px}.cc .b{display:flex;gap:10px}
.cc button{font:inherit;font-weight:600;padding:8px 16px;border-radius:6px;border:2px solid #fff;background:#fff;color:#1b1f24;cursor:pointer;min-width:7em}
.ccl{background:none;border:0;padding:0;color:inherit;text-decoration:underline;font:inherit;cursor:pointer}`;
function consentBar() {
  const js = `(function(){var ID=${JSON.stringify(GA_ID)},H=${JSON.stringify(GA_HOST)},K="ga-consent-v2",bar=document.getElementById("cc");
if(location.hostname!==H)return;
function get(){try{return localStorage.getItem(K)}catch(e){return null}}
function put(v){try{localStorage.setItem(K,v);localStorage.removeItem("ga-consent")}catch(e){}}
var dl=window.dataLayer=window.dataLayer||[];function gtag(){dl.push(arguments)}window.gtag=gtag;
gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"denied"});
var v=get();if(v==="yes")gtag("consent","update",{analytics_storage:"granted"});
gtag("js",new Date());gtag("config",ID);
var g=document.createElement("script");g.async=true;g.src="https://www.googletagmanager.com/gtag/js?id="+ID;document.head.appendChild(g);
function clear(){document.cookie.split(";").forEach(function(c){var n=c.split("=")[0].trim();if(n.indexOf("_ga")===0){var x=n+"=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";document.cookie=x;document.cookie=x+";domain=."+H}})}
function choose(c){put(c);bar.hidden=true;gtag("consent","update",{analytics_storage:c==="yes"?"granted":"denied"});if(c!=="yes")clear()}
if(v!=="yes"&&v!=="no")bar.hidden=false;
document.getElementById("cc-yes").onclick=function(){choose("yes")};
document.getElementById("cc-no").onclick=function(){choose("no")};
var o=document.getElementById("cc-open");if(o)o.onclick=function(){bar.hidden=false};})();`;
  return `<div class="cc" id="cc" role="region" aria-label="Cookies" hidden><div class="in">
<p>We count visits with Google Analytics without cookies until you choose. Cookies are used only if you accept.</p>
<div class="b"><button type="button" id="cc-yes">Accept</button><button type="button" id="cc-no">Decline</button></div>
</div></div>
<script>${js}</script>`;
}
const COOKIE_LINK = `<button type="button" class="ccl" id="cc-open">Cookie settings</button>`;
