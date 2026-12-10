// Static site generator for the Chisako Mikami sample (Silver Fox Production ATL, Inc.)
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const data = require('./data.js');

const ROOT = path.resolve(__dirname, '..');
const BASE_URL = 'https://silverfoxproductionatl-rgb.github.io/chisako-mikami-sample/';
const EXTERNAL = {
  shop: 'https://mikamichisak.thebase.in/',
  blog: 'https://ameblo.jp/mikamichisako/',
  youtube: 'https://www.youtube.com/channel/UCQmHrrshM_ubfC8fHKqQc_A/videos',
  x: 'https://twitter.com/mikamichisako?lang=ja',
  facebook: 'https://www.facebook.com/mikamichisako'
};
const ver = (f) => crypto.createHash('md5').update(fs.readFileSync(path.join(ROOT, 'assets', f))).digest('hex').slice(0, 8);
const V = { css: ver('style.css'), js: ver('app.js') };

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const linkify = (s) => esc(s).replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');

const SIZES = require('./imgsize.json');
const IMG = {
  'news|2024.11.1': 'dasei', 'news|2024.10.19': 'do_or_die',
  'release|2024.3.20': 'ep_aor', 'release|2024.3.6': 'ep_aor', 'release|2024.2.15': 'kyokai_jk', 'release|2023.9.21': 'nine', 'release|2023.9.8': 'sayuras01',
  'release|2022.11.9': 'knot6', 'release|2022.7.6': 'replicant', 'release|2022.6.22': 'replicant', 'release|2022.7.3': 'artist2022', 'release|2020.8.12': 'emergence', 'release|2020.8.11': 'redburn',
  'live|2024.12.14': 'o_zero_1214', 'live|2024.11.29': 'o_zero_1129', 'live|2024.11.15': 'o_zero_1115', 'live|2024.10.19': 'do_or_die', 'live|2024.10.8': 'cafe2',
  'live|2024.8.28': 'harmonoise_0828', 'live|2024.8.17': 'harmonoise_0817', 'live|2024.8.7': 'harmonoise_0807', 'live|2024.7.23': 'cover_0723',
  'live|2024.6.15': 'dod_0615', 'live|2024.5.23': 'dod_0523', 'live|2024.4.26': 'dod_0426', 'live|2024.4.10': 'aor_sold',
  'video|2024.11.11': 'mv_dasei_short', 'video|2024.10.12': 'mv_joker', 'video|2024.2.15': 'mv_kyokai', 'video|2023.10.5': 'mv_nine', 'video|2022.12.6': 'mv_break',
  'media|2023.10.1': 'chilling'
};
const COVER = new Set(['cover_0723', 'redburn', 'fb_1', 'fb_2', 'fb_3']);
const FB = ['fb_1', 'fb_3', 'fb_2'];
const TILE_IMG = { news: 'fb_3', profile: 'fb_1', release: 'ep_aor', live: 'dod_0523', video: 'mv_joker', media: 'cover_0723' };
const PAGES = ['news', 'profile', 'release', 'live', 'video', 'media', 'contact'];
const T = {
  jp: {
    lang: 'ja', htmlLang: 'ja', switchLabel: 'EN', switchTitle: 'View in English',
    nav: { news: 'NEWS', profile: 'PROFILE', release: 'RELEASE', live: 'LIVE', video: 'VIDEO', media: 'MEDIA', shop: 'SHOP', blog: 'BLOG', contact: 'CONTACT' },
    site: '三上ちさこ｜CHISAKO MIKAMI',
    tagline: 'fra-foa元ボーカリスト。sayuras。',
    heroSub: '2000年fra-foaでメジャーデビュー。2023年、約20年ぶりのバンド sayuras を結成。',
    ctaLive: 'LIVE情報', ctaContact: 'お問い合わせ',
    latest: '最新ニュース', explore: 'コンテンツ', follow: 'FOLLOW', profileHead: 'PROFILE', more: '一覧を見る', profileMore: 'プロフィール全文',
    tileText: { news: 'お知らせ', profile: '経歴とラジオ', release: '音源リリース', live: 'ライブ・ツアー', video: 'MV・ライブ映像', media: 'ラジオ・TV・記事' },
    close: '閉じる', prev: '前へ', next: '次へ', watch: 'YouTubeで見る',
    pageDesc: {
      news: '三上ちさこ・sayurasの最新ニュース。', profile: '三上ちさこのプロフィール。山形県出身。fra-foaのボーカリストを経て、2023年にsayurasを結成。',
      release: '三上ちさこ、sayurasのリリース情報。', live: '三上ちさこ、sayurasのライブ・ツアー情報。', video: '三上ちさこ、sayurasのミュージックビデオとライブ映像。',
      media: '三上ちさこのラジオ、テレビ、Web記事の出演情報。', contact: '三上ちさこへのお問い合わせ。'
    },
    pageNote: '各一覧は、現行サイトの最新ページの内容を掲載しています。',
    contact: {
      lead: ['下記の各記入欄に必要事項とお問い合わせ内容を入力の上、送信をお願いいたします。', 'お客さまの個人情報は他の目的では使用いたしません。', 'お問い合わせ状況やご質問内容によって、返信に多少のお時間を頂く場合がございます。あらかじめご了承ください。', '「※」の項目は記入必須項目です。'],
      notice: 'このフォームはデザイン提案用のサンプルで、まだ送信先に接続されていません。送信しても内容は届きません。',
      fields: { company: '会社名', name: 'お名前', kana: 'フリガナ', email: 'メールアドレス', email2: 'メールアドレス（確認用再入力）', tel: '電話番号', zip: '郵便番号', pref: '都道府県', prefPh: '【選択して下さい】', addr: '住所', msg: 'お問い合わせ内容' },
      req: '※', submit: '送信する', sampleResult: 'サンプルのため送信されていません。', required: '必須項目'
    },
    credit: { pre: 'Website designed by ', name: 'Silver Fox Production ATL, Inc.', url: 'https://silverfoxpro.com/jap/' },
    copy: '© CHISAKO MIKAMI All Rights Reserved.',
    sample: 'デザイン提案用サンプル(非公式)',
    external: '外部サイトへ移動します'
  },
  en: {
    lang: 'en', htmlLang: 'en', switchLabel: 'JP', switchTitle: '日本語で見る',
    nav: { news: 'NEWS', profile: 'PROFILE', release: 'RELEASE', live: 'LIVE', video: 'VIDEO', media: 'MEDIA', shop: 'SHOP', blog: 'BLOG', contact: 'CONTACT' },
    site: 'Chisako Mikami | Vocalist, sayuras',
    tagline: 'Former fra-foa vocalist. Now sayuras.',
    heroSub: 'Major label debut with fra-foa in 2000. In 2023 she formed sayuras, her first band in about 20 years.',
    ctaLive: 'Live dates', ctaContact: 'Contact',
    latest: 'Latest news', explore: 'Explore', follow: 'FOLLOW', profileHead: 'PROFILE', more: 'See all', profileMore: 'Read the full profile',
    tileText: { news: 'Announcements', profile: 'Career and radio', release: 'New music', live: 'Shows and tours', video: 'Music videos and live clips', media: 'Radio, TV and press' },
    close: 'Close', prev: 'Previous', next: 'Next', watch: 'Watch on YouTube',
    pageDesc: {
      news: 'The latest news from Chisako Mikami and sayuras.', profile: 'Chisako Mikami was born in Yamagata Prefecture, fronted fra-foa, and formed the band sayuras in 2023.',
      release: 'Releases from Chisako Mikami and sayuras.', live: 'Live shows and tours from Chisako Mikami and sayuras.', video: 'Music videos and live clips from Chisako Mikami and sayuras.',
      media: 'Radio, TV and press appearances by Chisako Mikami.', contact: 'Get in touch with Chisako Mikami.'
    },
    pageNote: 'Each list shows the most recent page of the current official site. Japanese details are the source of record.',
    contact: {
      lead: ['Please fill in the fields below and send your message.', 'Your personal information will not be used for any other purpose.', 'Depending on the volume of inquiries, replies may take some time.', 'Fields marked with * are required.'],
      notice: 'This form is a design sample and is not connected to an inbox yet. Nothing you submit will be delivered.',
      fields: { company: 'Company', name: 'Name', kana: 'Name (furigana)', email: 'Email', email2: 'Confirm email', tel: 'Phone', zip: 'Postal code', pref: 'Prefecture or region', prefPh: '', addr: 'Address', msg: 'Message' },
      req: '*', submit: 'Send', sampleResult: 'This is a sample, so nothing was sent.', required: 'Required'
    },
    credit: { pre: 'Website designed by ', name: 'Silver Fox Production ATL, Inc.', url: 'https://silverfoxpro.com/' },
    copy: '© CHISAKO MIKAMI All Rights Reserved.',
    sample: 'Design proposal sample (unofficial)',
    external: 'Opens an external site'
  }
};

const PREFS = '北海道 青森県 岩手県 秋田県 宮城県 山形県 福島県 栃木県 群馬県 茨城県 埼玉県 東京都 千葉県 神奈川県 山梨県 長野県 新潟県 富山県 石川県 福井県 静岡県 岐阜県 愛知県 三重県 滋賀県 京都府 大阪府 兵庫県 奈良県 和歌山県 徳島県 香川県 愛媛県 高知県 鳥取県 島根県 岡山県 広島県 山口県 福岡県 佐賀県 長崎県 大分県 熊本県 宮崎県 鹿児島県 沖縄県'.split(' ');

function pagePath(lang, page) { return (lang === 'en' ? 'en/' : '') + (page ? page + '/' : ''); }
function relPrefix(lang, page) { return '../'.repeat((lang === 'en' ? 1 : 0) + (page ? 1 : 0)); }

function nav(lang, page, p) {
  const t = T[lang];
  const internal = ['news', 'profile', 'release', 'live', 'video', 'media'];
  const li = internal.map((k) => `<li><a href="${p}${pagePath(lang, k)}"${page === k ? ' aria-current="page"' : ''}>${t.nav[k]}</a></li>`).join('');
  const ext = [['shop', EXTERNAL.shop], ['blog', EXTERNAL.blog]].map(([k, u]) => `<li><a href="${u}" target="_blank" rel="noopener" title="${esc(t.external)}">${t.nav[k]}<span class="ext" aria-hidden="true">↗</span></a></li>`).join('');
  const contact = `<li class="nav__cta"><a href="${p}${pagePath(lang, 'contact')}"${page === 'contact' ? ' aria-current="page"' : ''}>${t.nav.contact}</a></li>`;
  const other = lang === 'jp' ? 'en' : 'jp';
  return `<header class="nav" id="top"><div class="nav__in">
<a class="nav__logo" href="${p}${pagePath(lang, '')}" aria-label="CHISAKO MIKAMI"><span>CHISAKO</span> MIKAMI</a>
<nav class="nav__menu" id="menu" aria-label="Main"><ul>${li}${ext}${contact}</ul></nav>
<a class="nav__lang" href="${p}${pagePath(other, page)}" hreflang="${T[other].lang}" lang="${T[other].lang}" title="${esc(t.switchTitle)}">${t.switchLabel}</a>
<button class="nav__burger" aria-expanded="false" aria-controls="menu" aria-label="Menu"><i></i><i></i><i></i></button>
</div></header>`;
}

function footer(lang, p) {
  const t = T[lang];
  const cr = t.credit;
  return `<footer class="foot"><div class="foot__in">
<div class="foot__left"><a class="foot__logo" href="${p}${pagePath(lang, '')}"><span>CHISAKO</span> MIKAMI</a><p class="foot__sample">${esc(t.sample)}</p>
<ul class="foot__sns"><li><a href="${EXTERNAL.youtube}" target="_blank" rel="noopener">YouTube</a></li><li><a href="${EXTERNAL.x}" target="_blank" rel="noopener">X</a></li><li><a href="${EXTERNAL.facebook}" target="_blank" rel="noopener">Facebook</a></li></ul>
<p class="foot__copy">${esc(t.copy)}</p></div>
<p class="foot__credit">${cr.pre}<a href="${cr.url}" target="_blank" rel="noopener"><strong>${cr.name}</strong></a></p>
</div></footer>`;
}

function head(lang, page, title, desc) {
  const t = T[lang];
  const p = relPrefix(lang, page);
  const self = BASE_URL + pagePath(lang, page);
  const jp = BASE_URL + pagePath('jp', page);
  const en = BASE_URL + pagePath('en', page);
  return `<!doctype html>
<html lang="${t.htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="noindex, nofollow">
<link rel="canonical" href="${self}">
<link rel="alternate" hreflang="ja" href="${jp}">
<link rel="alternate" hreflang="en" href="${en}">
<link rel="alternate" hreflang="x-default" href="${jp}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${self}">
<meta property="og:locale" content="${lang === 'jp' ? 'ja_JP' : 'en_US'}">
<meta name="theme-color" content="#0b0b0c">
<link rel="icon" href="${p}assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Noto+Sans+JP:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${p}assets/style.css?v=${V.css}">
</head>`;
}

function shell(lang, page, title, desc, body, extraHead = '') {
  const p = relPrefix(lang, page);
  const t = T[lang];
  let html = head(lang, page, title, desc);
  if (extraHead) html = html.replace('</head>', extraHead + '\n</head>');
  return `${html}
<body data-lang="${lang}" data-close="${esc(t.close)}" data-prev="${esc(t.prev)}" data-next="${esc(t.next)}">
<a class="skip" href="#main">${lang === 'jp' ? '本文へ' : 'Skip to content'}</a>
${nav(lang, page, p)}
<main id="main">${body}</main>
${footer(lang, p)}
<script src="${p}assets/app.js?v=${V.js}" defer></script>
</body></html>`;
}

const HUES = ['a', 'b', 'c', 'd'];
function hueOf(tag) { let h = 0; for (const c of tag) h = (h * 31 + c.charCodeAt(0)) >>> 0; return HUES[h % 4]; }

function card(item, lang, group, t, cat, prOverride) {
  const c = item[lang];
  let imgKey = IMG[(cat || group) + '|' + item.d];
  if (!imgKey) { let hs = 0; for (const ch of item.d + (cat || group)) hs = (hs * 31 + ch.charCodeAt(0)) >>> 0; imgKey = FB[hs % FB.length]; }
  const [y, m, d] = item.d.split('.');
  const hue = hueOf(item.tag);
  const url = item.jp.url;
  const pr = prOverride !== undefined ? prOverride : relPrefix(lang, cat || group);
  const vis = imgKey
    ? `<img src="${pr}assets/img/${imgKey}.webp" width="${SIZES[imgKey][0]}" height="${SIZES[imgKey][1]}" alt="${esc(c.t)}" loading="lazy" decoding="async">`
    : `<span class="vis__year">${y}</span><span class="vis__md">${String(m).padStart(2, '0')}.${String(d).padStart(2, '0')}</span>`;
  const watch = url ? `<p class="full__link"><a href="${url}" target="_blank" rel="noopener">${esc(t.watch)} ↗</a></p>` : '';
  return `<li class="cell"><article class="card" data-group="${group}" data-hue="${hue}">
<div class="card__vis vis${imgKey ? (COVER.has(imgKey) ? ' vis--photo vis--cover' : ' vis--photo vis--contain') : ''}"${imgKey ? ` style="--bg:url('img/${imgKey}.webp')"` : ''}>${vis}<span class="pill" aria-hidden="true">${esc(item.tag)}</span></div>
<div class="card__body"><time datetime="${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}">${item.d}</time><h3>${esc(c.t)}</h3></div>
<button class="card__open" type="button" aria-haspopup="dialog" aria-label="${esc(c.t)}"></button>
<div class="card__full" hidden><p class="full__meta"><time>${item.d}</time> <span>${esc(item.tag)}</span></p><h3>${esc(c.t)}</h3><p class="full__text">${linkify(c.b)}</p>${watch}</div>
</article></li>`;
}

function listPage(lang, page) {
  const t = T[lang];
  const items = data[page];
  const body = `<section class="pagehead"><p class="kicker">CHISAKO MIKAMI</p><h1>${t.nav[page]}</h1></section>
<section class="wrap"><ul class="grid" data-grid="${page}">${items.map((i) => card(i, lang, page, t, page)).join('')}</ul>
<p class="note">${esc(t.pageNote)}</p></section>`;
  return shell(lang, page, `${t.nav[page]} | ${t.site}`, t.pageDesc[page], body);
}

function profilePage(lang) {
  const t = T[lang];
  const paras = data.profile[lang].map((x) => `<p>${esc(x)}</p>`).join('');
  const body = `<section class="pagehead"><p class="kicker">CHISAKO MIKAMI</p><h1>${t.nav.profile}</h1></section>
<section class="wrap prof"><div class="prof__name"><img class="prof__photo" src="../${lang === 'en' ? '../' : ''}assets/img/hero_sp.webp" width="1000" height="1000" alt="${lang === 'jp' ? '三上ちさこ' : 'Chisako Mikami'}" loading="lazy" decoding="async"><span class="prof__big">${lang === 'jp' ? '三上ちさこ' : 'Chisako Mikami'}</span><span class="prof__sub">${lang === 'jp' ? 'CHISAKO MIKAMI' : '三上ちさこ'}</span></div>
<div class="prof__text">${paras}</div></section>`;
  const ld = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: 'Chisako Mikami', alternateName: '三上ちさこ', jobTitle: 'Singer', birthPlace: 'Yamagata, Japan' })}</script>`;
  return shell(lang, 'profile', `${t.nav.profile} | ${t.site}`, t.pageDesc.profile, body, ld);
}

function contactPage(lang) {
  const t = T[lang]; const c = t.contact; const f = c.fields;
  const row = (id, label, req, input) => `<div class="field"><label for="${id}">${esc(label)}${req ? `<b class="req" title="${esc(c.required)}">${c.req}</b>` : ''}</label>${input}</div>`;
  const inp = (id, type, req, ac) => `<input id="${id}" name="${id}" type="${type}"${req ? ' required' : ''}${ac ? ` autocomplete="${ac}"` : ''}>`;
  const pref = lang === 'jp'
    ? `<select id="pref" name="pref" required><option value="">${c.fields.prefPh}</option>${PREFS.map((x) => `<option>${x}</option>`).join('')}</select>`
    : inp('pref', 'text', true, 'address-level1');
  const body = `<section class="pagehead"><p class="kicker">CHISAKO MIKAMI</p><h1>${t.nav.contact}</h1></section>
<section class="wrap narrow"><div class="lead">${c.lead.map((x) => `<p>${esc(x)}</p>`).join('')}</div>
<p class="callout" role="note">${esc(c.notice)}</p>
<form class="form" id="contact-form" novalidate>
${row('company', f.company, false, inp('company', 'text', false, 'organization'))}
${row('name', f.name, true, inp('name', 'text', true, 'name'))}
${lang === 'jp' ? row('kana', f.kana, false, inp('kana', 'text', false)) : ''}
${row('email', f.email, true, inp('email', 'email', true, 'email'))}
${row('email2', f.email2, true, inp('email2', 'email', true, 'email'))}
${row('tel', f.tel, true, inp('tel', 'tel', true, 'tel'))}
${row('zip', f.zip, true, inp('zip', 'text', true, 'postal-code'))}
${row('pref', f.pref, true, pref)}
${row('addr', f.addr, true, inp('addr', 'text', true, 'street-address'))}
${row('msg', f.msg, true, '<textarea id="msg" name="msg" rows="7" required></textarea>')}
<p class="req-note">${c.req} ${esc(c.required)}</p>
<button class="btn btn--solid" type="submit">${esc(c.submit)}</button>
<p class="form__status" role="status" aria-live="polite" data-msg="${esc(c.sampleResult)}"></p>
</form></section>`;
  return shell(lang, 'contact', `${t.nav.contact} | ${t.site}`, t.pageDesc.contact, body);
}

function homePage(lang) {
  const t = T[lang];
  const p = '../'.repeat(lang === 'en' ? 1 : 0);
  const news = data.news.map((i) => card(i, lang, 'home-news', t, 'news', p)).join('');
  const tiles = ['news', 'profile', 'release', 'live', 'video', 'media'].map((k, i) =>
    `<li class="tile"><a href="${p}${pagePath(lang, k)}" style="--tb:url('img/${TILE_IMG[k]}.webp')"><span class="tile__n">0${i + 1}</span><span class="tile__t">${t.nav[k]}</span><span class="tile__s">${esc(t.tileText[k])}</span></a></li>`).join('');
  const body = `<section class="hero"><div class="hero__in">
<p class="kicker">sayuras / fra-foa</p>
<h1 class="hero__title"><span>CHISAKO</span><span>MIKAMI</span></h1>
<p class="hero__tag">${esc(t.tagline)}</p><p class="hero__sub">${esc(t.heroSub)}</p>
<div class="hero__cta"><a class="btn btn--solid" href="${p}${pagePath(lang, 'live')}">${esc(t.ctaLive)}</a><a class="btn" href="${p}${pagePath(lang, 'contact')}">${esc(t.ctaContact)}</a></div>
</div><picture class="hero__photo"><source media="(max-width:700px)" srcset="${p}assets/img/hero_sp.webp"><img src="${p}assets/img/hero.webp" width="1800" height="1200" alt="${lang === 'jp' ? '三上ちさこ' : 'Chisako Mikami'}" fetchpriority="high" decoding="async"></picture></section>
<section class="wrap block"><div class="block__head"><h2>${esc(t.latest)}</h2><a class="more" href="${p}${pagePath(lang, 'news')}">${esc(t.more)} →</a></div><ul class="grid" data-grid="home-news">${news}</ul></section>
<section class="wrap block"><div class="block__head"><h2>${esc(t.explore)}</h2></div><ul class="bento">${tiles}</ul></section>
<section class="wrap block prof-teaser"><div class="block__head"><h2>${t.profileHead}</h2><a class="more" href="${p}${pagePath(lang, 'profile')}">${esc(t.profileMore)} →</a></div><p class="prof-teaser__text">${esc(data.profile[lang][0])}</p></section>`;
  const ld = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'MusicGroup', name: 'sayuras', member: { '@type': 'Person', name: 'Chisako Mikami', alternateName: '三上ちさこ' }, sameAs: [EXTERNAL.youtube, EXTERNAL.x, EXTERNAL.facebook] })}</script>`;
  const meta = `<meta name="claude:search" content="Design sample for a Japanese rock vocalist's website, in Japanese and English. Browse news, releases, live dates, music videos, media appearances and a profile as cards; open a card to read more, then swipe or drag to move between cards. Dark black and red look with large type. Also known as an artist site, band site or musician homepage.">`;
  return shell(lang, '', t.site, lang === 'jp' ? '三上ちさこ(sayuras)の公式サイト風デザイン提案サンプル。ニュース、リリース、ライブ、映像、メディア情報。' : 'A design sample for the site of Chisako Mikami (sayuras). News, releases, live dates, videos and media.', body, ld + meta);
}

function write(rel, html) {
  const f = path.join(ROOT, rel, 'index.html');
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
}

for (const lang of ['jp', 'en']) {
  const base = lang === 'en' ? 'en' : '';
  write(base, homePage(lang));
  for (const pg of PAGES) {
    const html = pg === 'profile' ? profilePage(lang) : pg === 'contact' ? contactPage(lang) : listPage(lang, pg);
    write(path.join(base, pg), html);
  }
}
fs.writeFileSync(path.join(ROOT, '404.html'), `<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>404</title><style>body{margin:0;display:grid;place-items:center;min-height:100vh;background:#0b0b0c;color:#f3efe9;font-family:sans-serif;text-align:center}a{color:#ff4a3d}</style></head><body><div><h1>404</h1><p><a href="./">Back to top / トップへ</a></p></div></body></html>`);
fs.writeFileSync(path.join(ROOT, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
fs.writeFileSync(path.join(ROOT, '.nojekyll'), '');
console.log('built', V);
