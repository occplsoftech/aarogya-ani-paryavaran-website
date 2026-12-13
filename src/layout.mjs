export const ORG = {
  mr: 'आरोग्य आणि पर्यावरण सोशल वेलफेअर फाउंडेशन',
  en: 'Aarogya ani Paryavaran Social Welfare Foundation',
  phone: '9930613911', email: 'aarogyaaniparyavaran@gmail.com',
};
const UPDATED = ['७ डिसेंबर २०२६', '7 December 2026'];
const NAV = [['', 'मुख्यपृष्ठ', 'Home'], ['about', 'आमच्याविषयी', 'About us'], ['smart-maitrin', 'स्मार्ट मैत्रीण', 'Smart Maitrin'],
  ['court-directions', 'न्यायालयाचे निर्देश', 'Court directions'], ['our-work', 'आमचे काम', 'Our work'], ['awareness', 'जनजागृती', 'Awareness'],
  ['documents', 'कागदपत्रे', 'Documents'], ['support', 'सहकार्य', 'Support us'], ['contact', 'संपर्क', 'Contact']];
const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

// Search engine and link-preview tags. Every fact here is also visible on the site.
function seo({ page, title, fullTitle, t, url, lang, siteUrl, live, path }) {
  const verify = [['google-site-verification', process.env.GOOGLE_VERIFICATION], ['msvalidate.01', process.env.BING_VERIFICATION]]
    .filter(([, v]) => v).map(([n, v]) => `<meta name="${n}" content="${esc(v)}">`).join('\n');
  if (!live || page.slug === '404') return `<meta name="robots" content="noindex,nofollow">`;
  const tail = path ? `${path}/` : '', here = siteUrl + url(path), desc = esc(t(...page.desc)), home = siteUrl + url('');
  const org = { '@type': 'NGO', '@id': `${siteUrl}/#org`, name: ORG.en, alternateName: [ORG.mr, 'आरोग्य आणि पर्यावरण', 'Arogya ani Paryavaran', 'Aarogya ani Paryavaran Foundation', 'Smart Maitrin Project'],
    legalName: 'AAROGYAANIPARYAVARAN SOCIAL WELFARE FOUNDATION', url: `${siteUrl}/`, logo: `${siteUrl}/assets/img/icon.png`, image: `${siteUrl}/assets/img/share.jpg`,
    foundingDate: '2025-03-18', telephone: `+91${ORG.phone}`, email: ORG.email, areaServed: { '@type': 'State', name: 'Maharashtra' },
    address: { '@type': 'PostalAddress', streetAddress: 'C-4, Keshavnidhi CHS, Muljinagar 2, Borivali (West)', addressLocality: 'Mumbai', addressRegion: 'Maharashtra', postalCode: '400092', addressCountry: 'IN' },
    identifier: [{ '@type': 'PropertyValue', propertyID: 'CIN', value: 'U88900MH2025NPL443067' }, { '@type': 'PropertyValue', propertyID: 'NGO Darpan', value: 'MH/2025/0571771' }] };
  const graph = page.home
    ? [org, { '@type': 'WebSite', '@id': `${siteUrl}/#site`, url: `${siteUrl}/`, name: ORG.en, alternateName: ORG.mr, inLanguage: ['mr', 'en'], publisher: { '@id': org['@id'] } }]
    : [...(['about', 'contact'].includes(page.slug) ? [org] : []),
      { '@type': { about: 'AboutPage', contact: 'ContactPage' }[page.slug] || 'WebPage', '@id': here, url: here, name: title, description: t(...page.desc), inLanguage: lang, about: { '@id': org['@id'] } },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t('मुख्यपृष्ठ', 'Home'), item: home }, { '@type': 'ListItem', position: 2, name: title, item: here }] }];
  return `<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${here}">
<link rel="alternate" hreflang="mr" href="${siteUrl}/${tail}">
<link rel="alternate" hreflang="en" href="${siteUrl}/en/${tail}">
<link rel="alternate" hreflang="x-default" href="${siteUrl}/${tail}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(ORG[lang])}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${here}">
<meta property="og:locale" content="${t('mr_IN', 'en_IN')}">
<meta property="og:locale:alternate" content="${t('en_IN', 'mr_IN')}">
<meta property="og:image" content="${siteUrl}/assets/img/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${t('महिला पोलिसांसाठी जनजागृती सत्र', 'Awareness session for women police personnel')}">
<meta name="twitter:card" content="summary_large_image">
${verify ? `${verify}\n` : ''}<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')}</script>`;
}

export function layout({ page, body, t, url, lang, version, siteUrl, live }) {
  const title = t(...page.title), name = ORG[lang];
  const other = lang === 'mr' ? 'en' : 'mr';
  const path = page.slug === '404' ? '' : page.slug;
  const otherUrl = (lang === 'mr' ? '/en/' : '/') + (path ? `${path}/` : '');
  const fullTitle = `${page.seo ? t(...page.seo) : title} | ${name}`;
  const heads = [...body.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)];
  const toc = heads.length > 1 && path ? `<aside class="side"><nav aria-labelledby="toc"><h2 id="toc">${t('या पानावर', 'On this page')}</h2><ul>${heads.map((h) => `<li><a href="#${h[1]}">${h[2]}</a></li>`).join('')}</ul></nav></aside>` : '';
  const main = page.home ? body : `<div class="crumbs"><div class="wrap"><nav aria-label="${t('मार्ग', 'Breadcrumb')}"><a href="${url('')}">${t('मुख्यपृष्ठ', 'Home')}</a> <span aria-hidden="true">›</span> <span aria-current="page">${title}</span></nav></div></div>
<div class="wrap page${toc ? ' has-side' : ''}"><div class="pagehead"><h1>${title}</h1>${page.lead ? `<p class="lead">${t(...page.lead)}</p>` : ''}</div>${toc}<div class="prose">${body}</div></div>`;
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${fullTitle}</title>
<meta name="description" content="${esc(t(...page.desc))}">
${seo({ page, title, fullTitle, t, url, lang, siteUrl, live, path })}
<link rel="icon" type="image/png" sizes="192x192" href="/assets/img/icon.png">
<link rel="apple-touch-icon" href="/assets/img/icon.png">
<meta name="theme-color" content="#143a6b">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mukta:wght@400;500;600;700&family=Tiro+Devanagari+Marathi&display=swap">
<link rel="stylesheet" href="/assets/css/site.css?v=${version}">
<script>try{var d=document.documentElement;d.dataset.size=localStorage.size||'';d.dataset.contrast=localStorage.contrast||''}catch(e){}</script>
</head>
<body>
<a class="skip" href="#main">${t('मुख्य मजकुराकडे जा', 'Skip to main content')}</a>
<div class="utility"><div class="wrap">
  <p>${t('नोंदणीकृत स्वयंसेवी संस्था (एनजीओ)', 'Registered non-governmental organisation (NGO)')}</p>
  <div class="tools">
    <div class="sizes" role="group" aria-label="${t('अक्षरांचा आकार', 'Text size')}"><button type="button" data-set-size="small" aria-label="${t('लहान अक्षरे', 'Smaller text')}">${t('अ-', 'A-')}</button><button type="button" data-set-size="" aria-label="${t('सामान्य अक्षरे', 'Normal text')}">${t('अ', 'A')}</button><button type="button" data-set-size="large" aria-label="${t('मोठी अक्षरे', 'Larger text')}">${t('अ+', 'A+')}</button></div>
    <button type="button" data-contrast-toggle aria-pressed="false">${t('गडद रंगसंगती', 'High contrast')}</button>
    <a class="lang" href="${otherUrl}" lang="${other}" hreflang="${other}">${t('English', 'मराठी')}</a>
  </div>
</div></div>
<header class="masthead"><div class="wrap">
  <a class="brand" href="${url('')}"><img src="/assets/img/mark.png" width="344" height="276" alt=""><span><strong>${name}</strong><span lang="${other}">${ORG[other]}</span></span></a>
  <p class="helpline">${t('संपर्क क्रमांक', 'Contact number')}<a href="tel:+91${ORG.phone}">99306 13911</a></p>
</div></header>
<nav class="mainnav" aria-label="${t('मुख्य मेनू', 'Main menu')}"><div class="wrap"><button type="button" class="menu" aria-expanded="false" aria-controls="menu">${t('मेनू', 'Menu')}</button><ul id="menu">${NAV.map(([s, mr, en]) => `<li><a href="${url(s)}"${s === page.slug ? ' aria-current="page"' : ''}>${t(mr, en)}</a></li>`).join('')}</ul></div></nav>
<main id="main" tabindex="-1">
${main}
</main>
<footer><div class="wrap cols">
  <div><h2>${name}</h2><p>${t('कंपनी कायदा, २०१३ च्या कलम ८ अंतर्गत नोंदणीकृत ना-नफा संस्था.', 'A not-for-profit company registered under Section 8 of the Companies Act, 2013.')}<br>CIN: U88900MH2025NPL443067<br>NGO Darpan: MH/2025/0571771</p></div>
  <div><h2>${t('संपर्क', 'Contact')}</h2><p>${t('सी-४, केशवनिधी सीएचएस, मुलजीनगर २, बोरीवली (पश्चिम), मुंबई ४०० ०९२', 'C-4, Keshavnidhi CHS, Muljinagar 2, Borivali (West), Mumbai 400 092')}<br><a href="tel:+91${ORG.phone}">+91 99306 13911</a><br><a href="mailto:${ORG.email}">${ORG.email}</a></p></div>
  <div><h2>${t('माहिती', 'Information')}</h2><ul><li><a href="${url('school-survey')}">${t('शाळा सर्वेक्षण नमुना', 'School survey form')}</a></li><li><a href="https://survey.aarogyaaniparyavaran.org/admin" rel="nofollow">${t('संस्था टीम: शाळा पडताळणी (साइन इन)', 'Foundation team: verify schools (sign in)')}</a></li><li><a href="${url('contact')}#complaints">${t('तक्रार निवारण', 'Complaints')}</a></li><li><a href="${url('policies')}">${t('गोपनीयता व अस्वीकरण', 'Privacy and disclaimer')}</a></li></ul></div>
</div>
<div class="legal"><div class="wrap"><p>${t('हे स्वयंसेवी संस्थेचे संकेतस्थळ आहे; शासनाचे अधिकृत संकेतस्थळ नाही.', 'This is the website of an NGO. It is not a government website.')}</p><p>${t('शेवटचे अद्ययावत', 'Last updated')}: ${t(...UPDATED)}</p></div></div></footer>
<script src="/assets/js/site.js?v=${version}" defer></script>
</body></html>`;
}
