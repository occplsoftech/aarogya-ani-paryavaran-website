// All page content. Every text is written as t(Marathi, English). Facts come from the foundation's own documents (see README).
import { ORG } from './layout.mjs';

// Online school survey (separate app). Opened as its own page: it needs the phone's location, and it cannot be embedded.
const SURVEY = 'https://survey.aarogyaaniparyavaran.org/';

const DISTRICTS = [['पालघर', 'Palghar'], ['ठाणे', 'Thane'], ['मुंबई उपनगर', 'Mumbai Suburban'], ['मुंबई शहर', 'Mumbai City'], ['रायगड', 'Raigad'], ['रत्नागिरी', 'Ratnagiri'], ['सिंधुदुर्ग', 'Sindhudurg']];
const coast = (t) => `<ol class="coast full">${DISTRICTS.map((d) => `<li>${t(...d)}</li>`).join('')}</ol>`;
const figures = (t) => `<dl class="figures full">
<div><dt>${t('कोकण विभागातील जिल्हे', 'districts of Konkan division')}</dt><dd>${t('७', '7')}</dd></div>
<div><dt>${t('शाळा', 'schools')}</dt><dd>${t('१०,५००', '10,500')}</dd></div>
<div><dt>${t('इयत्ता ६ वी ते १२ वीच्या मुली', 'girls in classes 6 to 12')}</dt><dd>${t('१०.६० लाख', '10.60 lakh')}</dd></div>
<div><dt>${t('प्रत्येक मुलीला दरमहा मोफत पॅड', 'free pads for each girl every month')}</dt><dd>${t('१६', '16')}</dd></div></dl>
<p class="note">${t('ही पहिल्या टप्प्याची उद्दिष्टे आहेत, पूर्ण झालेले वाटप नाही.', 'These are targets for the first phase, not distribution already completed.')}</p>`;
const table = (rows, head) => `<div class="scroll" tabindex="0"><table>${head ? `<thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead>` : ''}<tbody>${rows.map(([h, ...c]) => `<tr><th scope="row">${h}</th>${c.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const list = (items, cls = '') => `<ul${cls ? ` class="${cls}"` : ''}>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const steps = (items) => `<ol class="steps">${items.map(([h, p]) => `<li><strong>${h}</strong>${p}</li>`).join('')}</ol>`;

export const pages = [
{ slug: '', home: true, title: ['मुख्यपृष्ठ', 'Home'],
  seo: ['मुलींसाठी मोफत सॅनिटरी पॅड', 'Free sanitary pads for school girls'],
  desc: ['इयत्ता ६ वी ते १२ वीच्या मुलींसाठी मोफत सॅनिटरी पॅड, मासिक पाळीविषयी जनजागृती आणि सॅनिटरी कचऱ्याची शास्त्रीय विल्हेवाट. कोकण विभागातील स्मार्ट मैत्रीण प्रोजेक्ट.', 'Free sanitary pads, menstrual health awareness and scientific sanitary waste disposal for girls in classes 6 to 12. Smart Maitrin Project, Konkan, Maharashtra.'],
  body: ({ t, url }) => `<div class="banner"><div class="wrap"><div class="txt">
<h1>${t('मासिक पाळीमुळे एकाही मुलीची शाळा सुटू नये', 'No girl should miss school because of her period')}</h1>
<p>${t('स्मार्ट मैत्रीण प्रोजेक्ट अंतर्गत आम्ही इयत्ता ६ वी ते १२ वीच्या मुलींसाठी मोफत सॅनिटरी पॅड, मासिक पाळीविषयी जनजागृती आणि वापरलेल्या पॅडची शास्त्रीय विल्हेवाट यावर काम करतो.', 'Through the Smart Maitrin Project we work on free sanitary pads for girls in classes 6 to 12, awareness about menstrual health, and the scientific disposal of used pads.')}</p>
<div class="btns"><a class="btn" href="${url('smart-maitrin')}">${t('प्रकल्पाची माहिती', 'About the project')}</a><a class="btn alt" href="${url('contact')}?type=school">${t('शाळेसाठी संपर्क करा', 'Contact us for your school')}</a><a class="btn alt" href="${SURVEY}">${t('शाळा सर्वेक्षण ऑनलाइन भरा', 'Fill the school survey online')}</a></div></div>
<figure><img fetchpriority="high" src="/assets/img/police-session.jpg" width="1400" height="870" alt="${t('मैदानावर उभ्या असलेल्या महिला पोलिसांशी संवाद साधणारे संस्थेचे प्रतिनिधी', 'A foundation representative speaking to a large group of women police personnel outdoors')}"><figcaption>${t('मुंबई पोलीस दलातील महिलांसाठी जनजागृती सत्र', 'Awareness session for women in the Mumbai Police')}</figcaption></figure></div></div>
<div class="wrap home"><div>
<section><h2>${t('पहिला टप्पा: कोकण विभाग', 'First phase: Konkan division')}</h2>
<p>${t('राज्य शैक्षणिक संशोधन व प्रशिक्षण परिषदेने (एससीईआरटी) ३० जून २०२६ च्या पत्राद्वारे २०२६-२७ या वर्षासाठी कोकण विभागातील सर्व जिल्ह्यांत उपक्रम राबविण्यास मान्यता दिली आहे.', 'By a letter dated 30 June 2026, the State Council of Educational Research and Training (SCERT), Maharashtra approved the initiative in all districts of Konkan division for the year 2026-27.')}</p>
${figures(t)}${coast(t)}</section>
<section><h2>${t('प्रकल्पात काय केले जाते', 'What the project does')}</h2><dl class="parts">
<div><dt>${t('मोफत सॅनिटरी पॅड', 'Free sanitary pads')}</dt><dd>${t('शाळेतच पॅड उपलब्ध करणे. व्हेंडिंग मशीन बसेपर्यंत ८ पॅडचे पाकीट शाळेमार्फत दिले जाईल.', 'Pads available at school. Until a vending machine is installed, they are given through the school in packs of 8.')}</dd></div>
<div><dt>${t('जनजागृती', 'Awareness')}</dt><dd>${t('पॅड का, कसे आणि किती वेळ वापरावे, तसेच गैरसमज दूर करण्यासाठी शाळांमध्ये सत्रे.', 'School sessions on why, how and for how long to use a pad, and on clearing up myths.')}</dd></div>
<div><dt>${t('सॅनिटरी कचरा व्यवस्थापन', 'Sanitary waste management')}</dt><dd>${t('शौचालयात झाकणाचे डबे, ठरलेल्या वेळी संकलन आणि शास्त्रीय पद्धतीने विल्हेवाट.', 'Covered bins in toilets, scheduled collection and scientific disposal.')}</dd></div>
<div><dt>${t('मुलींसाठी शौचालये', 'Toilets for girls')}</dt><dd>${t('ज्या शाळांत मुलींसाठी शौचालय नाही, तेथे ते बांधण्याचे उद्दिष्ट.', 'The aim is to build toilets at schools that have none for girls.')}</dd></div></dl></section>
<section><h2>${t('सर्वोच्च न्यायालयाने काय सांगितले', 'What the Supreme Court said')}</h2>
<p>${t('३० जानेवारी २०२६ रोजी डॉ. जया ठाकूर विरुद्ध भारत सरकार या प्रकरणात न्यायालयाने स्पष्ट केले की जगण्याच्या अधिकारात मासिक पाळीच्या आरोग्याचा अधिकार समाविष्ट आहे. प्रत्येक शाळेत मोफत पॅड, स्वतंत्र शौचालये, सुरक्षित विल्हेवाट आणि जनजागृतीची व्यवस्था करण्याचे निर्देश दिले.', 'On 30 January 2026, in Dr. Jaya Thakur v. Government of India, the Court held that the right to life includes the right to menstrual health. It directed that every school must have free pads, separate toilets, safe disposal and awareness measures.')}</p>
<p class="btns"><a class="btn alt" href="${url('court-directions')}">${t('सर्व निर्देश वाचा', 'Read the directions')}</a></p></section>
</div><div>
<div class="box"><h2>${t('महत्त्वाच्या घडामोडी', 'Key dates')}</h2><ul>
<li><time datetime="2026-06-30">${t('३० जून २०२६', '30 June 2026')}</time><a href="${url('smart-maitrin')}#approval">${t('२०२६-२७ साठी एससीईआरटीची मान्यता', 'SCERT approval for 2026-27')}</a></li>
<li><time datetime="2026-05-25">${t('२५ मे २०२६', '25 May 2026')}</time>${t('एससीईआरटीच्या गाभा समितीसमोर प्रकल्पाचे सादरीकरण', 'Project presented to the SCERT core committee')}</li>
<li><time datetime="2026-01-30">${t('३० जानेवारी २०२६', '30 January 2026')}</time><a href="${url('court-directions')}">${t('सर्वोच्च न्यायालयाचा निकाल', 'Supreme Court judgment')}</a></li></ul></div>
<div class="box"><h2>${t('तुमच्यासाठी', 'Find what you need')}</h2><ul>
<li><a href="${SURVEY}">${t('शाळा: सर्वेक्षण ऑनलाइन भरा', 'Schools: fill the survey online')}</a></li>
<li><a href="${url('school-survey')}">${t('शाळा: छापण्यायोग्य सर्वेक्षण नमुना', 'Schools: printable survey form')}</a></li>
<li><a href="${url('awareness')}">${t('विद्यार्थिनी व पालक: मासिक पाळीविषयी माहिती', 'Students and parents: about periods')}</a></li>
<li><a href="${url('support')}">${t('कंपन्या व देणगीदार: सहकार्य', 'Companies and donors: how to help')}</a></li>
<li><a href="${url('documents')}">${t('संस्थेची नोंदणी तपासा', 'Check our registrations')}</a></li>
<li><a href="${url('contact')}#complaints">${t('तक्रार नोंदवा', 'Make a complaint')}</a></li></ul></div>
</div></div>` },

{ slug: 'about', title: ['आमच्याविषयी', 'About us'],
  lead: ['आरोग्य आणि पर्यावरण या दोन्ही प्रश्नांवर एकत्र काम करणारी महाराष्ट्रातील ना-नफा संस्था.', 'A not-for-profit organisation in Maharashtra working on health and the environment together.'],
  desc: ['मुंबईतील आरोग्य आणि पर्यावरण सोशल वेलफेअर फाउंडेशन या कलम ८ ना-नफा संस्थेची ओळख, उद्दिष्टे, संचालक आणि कार्यालये.', 'About Aarogya ani Paryavaran Social Welfare Foundation, a Section 8 not-for-profit in Mumbai: our history since 2016, objectives, directors and offices.'],
  body: ({ t, url }) => `<h2 id="who">${t('संस्थेची ओळख', 'Who we are')}</h2>
<p>${t('आरोग्य आणि पर्यावरण सोशल वेलफेअर फाउंडेशनची स्थापना १८ मार्च २०२५ रोजी कंपनी कायदा, २०१३ च्या कलम ८ अंतर्गत झाली. संस्थेचे उत्पन्न केवळ तिच्या सामाजिक उद्दिष्टांसाठी वापरले जाते; सदस्यांना लाभांश दिला जात नाही.', 'Aarogya ani Paryavaran Social Welfare Foundation was incorporated on 18 March 2025 under Section 8 of the Companies Act, 2013. Its income can be used only for its social objectives, and no dividend is paid to members.')}</p>
<p>${t('या क्षेत्रातील काम त्याआधीपासूनचे आहे. संस्थेचे संचालक सांगली येथील एका नोंदणीकृत सार्वजनिक न्यासाचे पदाधिकारी होते आणि २०१६ पासून सॅनिटरी पॅड उपलब्धता, जनजागृती व सॅनिटरी कचरा व्यवस्थापनावर काम करत आहेत.', 'The work itself is older. Our directors were office bearers of a registered public trust in Sangli, and have worked on access to sanitary pads, awareness and sanitary waste management since 2016.')}</p>
<h2 id="objectives">${t('उद्दिष्टे', 'Our objectives')}</h2><p>${t('संस्थेच्या घटनापत्रातील (एमओए) प्रमुख उद्दिष्टे:', 'The main objectives in our Memorandum of Association include:')}</p>
${list([
t('वंचित व दुर्बल घटकांसाठी सामाजिक कल्याण व विकासाचे उपक्रम', 'Social welfare and development for underprivileged and marginalised communities'),
t('आर्थिकदृष्ट्या दुर्बल घटकांसाठी शिक्षण, प्रशिक्षण व कौशल्य विकास', 'Education, training and skill development for economically disadvantaged groups'),
t('आरोग्य शिबिरे, वैद्यकीय तपासणी व जनजागृती', 'Health camps, medical check-ups and awareness programmes'),
t('स्त्री-पुरुष समानता व महिला सक्षमीकरण', 'Gender equality and the empowerment of women'),
t('वृक्षारोपण, कचरा व्यवस्थापन व पर्यावरण संवर्धन', 'Tree plantation, waste management and environmental conservation'),
t('ग्रामीण व शहरी भागात आरोग्य, स्वच्छता व आरोग्यदायी सवयींचे शिक्षण', 'Education on health, hygiene and sanitation in rural and urban areas'),
t('पिण्याचे स्वच्छ पाणी व स्वच्छतागृहांसारख्या मूलभूत सुविधा', 'Access to basic amenities such as clean drinking water and sanitation')])}
<h2 id="directors">${t('संचालक', 'Directors')}</h2>
${table([[t('राजेंद्रकुमार परशुराम धेंडे', 'Rajendrakumar Parshuram Dhende'), t('संचालक व प्रकल्प संचालक, स्मार्ट मैत्रीण प्रोजेक्ट', 'Director, and Project Director of the Smart Maitrin Project')], [t('संतोष रामनाथ जैसवार', 'Santosh Ramnath Jaiswar'), t('संचालक', 'Director')]], [t('नाव', 'Name'), t('पद', 'Role')])}
<h2 id="offices">${t('कार्यालये', 'Offices')}</h2>
${table([[t('कॉर्पोरेट कार्यालय', 'Corporate office'), t('सी-४, केशवनिधी सीएचएस, मुलजीनगर २, बोरीवली (पश्चिम), मुंबई ४०० ०९२', 'C-4, Keshavnidhi CHS, Muljinagar 2, Borivali (West), Mumbai 400 092')], [t('नोंदणीकृत कार्यालय', 'Registered office'), t('पोल नं. ८, संतोषीमाता मंदिरासमोर, गांधीनगर, ठाणे ४०० ६०६', 'Pole No. 8, opposite Santoshi Mata Mandir, Gandhi Nagar, Thane 400 606')]])}
<p>${t(`नोंदणी क्रमांक <a href="${url('documents')}">कागदपत्रे</a> या पानावर आहेत.`, `Registration numbers are on the <a href="${url('documents')}">Documents</a> page.`)}</p>` },

{ slug: 'smart-maitrin', title: ['स्मार्ट मैत्रीण प्रोजेक्ट', 'Smart Maitrin Project'],
  lead: ['शाळेत पॅड मिळण्यापासून वापरलेल्या पॅडच्या सुरक्षित विल्हेवाटीपर्यंत एकच व्यवस्था.', 'One system that runs from getting a pad at school to disposing of it safely.'],
  seo: ['स्मार्ट मैत्रीण प्रोजेक्ट: शाळांमध्ये मोफत पॅड', 'Smart Maitrin Project: free pads in schools'],
  desc: ['कोकणातील सात जिल्ह्यांत दरमहा १६ मोफत सॅनिटरी पॅड देण्याचा स्मार्ट मैत्रीण प्रोजेक्ट: व्याप्ती, टप्पे, कचरा व्यवस्थापन आणि एससीईआरटी मान्यता.', 'The Smart Maitrin Project plans 16 free sanitary pads a month for girls in seven Konkan districts. See coverage, stages, waste disposal and SCERT approval.'],
  body: ({ t, url }) => `<h2 id="coverage">${t('व्याप्ती', 'Coverage')}</h2>
<p>${t('पहिला टप्पा कोकण विभागातील सात जिल्ह्यांत आहे. १०.६० लाख मुलींपैकी ३.५५ लाख मुंबईत आणि ७.०५ लाख उर्वरित जिल्ह्यांत आहेत.', 'The first phase covers the seven districts of Konkan division. Of the 10.60 lakh girls, 3.55 lakh are in Mumbai and 7.05 lakh in the other districts.')}</p>${figures(t)}${coast(t)}
<h2 id="approval">${t('एससीईआरटीची मान्यता', 'SCERT approval')}</h2>
<p>${t('गाभा समितीच्या निर्णयानुसार एससीईआरटी, महाराष्ट्र, पुणे यांच्या समता विभागाने ३० जून २०२६ रोजी मान्यतेचे पत्र दिले.', 'Following its core committee’s decision, the Equity Department of SCERT Maharashtra, Pune issued the approval letter on 30 June 2026.')}</p>
${table([
[t('कालावधी', 'Period'), t('सन २०२६-२७. मुदतवाढीचा निर्णय प्रगतीचा आढावा घेऊन होईल.', '2026-27. Any extension will be decided after a review of progress.')],
[t('कार्यक्षेत्र', 'Area'), t('कोकण विभागातील सर्व जिल्हे', 'All districts of Konkan division')],
[t('उपक्रम', 'Activity'), t('इयत्ता ६ वी ते १२ वीच्या विद्यार्थिनींना दरमहा १६ सॅनिटरी पॅडचे निःशुल्क वाटप, जनजागृती व कचरा व्यवस्थापन', '16 free sanitary pads a month for girls in classes 6 to 12, with awareness and waste management')],
[t('खर्च', 'Cost'), t('शासन, शाळा, शिक्षक, विद्यार्थी व पालक यांच्यावर कोणताही आर्थिक भार नाही', 'No financial burden on the government, schools, teachers, students or parents')],
[t('शाळांची निवड', 'Choice of schools'), t('जिल्हा शिक्षण व प्रशिक्षण संस्था (डाएट) आणि शिक्षणाधिकारी यांच्या समन्वयाने', 'In coordination with the District Institute of Education and Training (DIET) and the Education Officer')],
[t('पॅडची तपासणी', 'Pad testing'), t('शासकीय प्रयोगशाळेचे तपासणी प्रमाणपत्र विभागाला सादर', 'Government laboratory test certificate submitted to the department')],
[t('पत्र क्रमांक', 'Letter reference'), 'SCERT/138/2026-EQUITY, I/1990475/2026']])}
<h2 id="stages">${t('अंमलबजावणीचे टप्पे', 'Stages of work')}</h2>
${steps([
[t('सर्वेक्षण (सुरू)', 'Survey (started)'), t(`शाळेचा पत्ता, मुलींची संख्या, शौचालये, वीज आणि सध्याची कचरा व्यवस्था यांची नोंद. <a href="${url('school-survey')}">सर्वेक्षण नमुना पाहा</a>.`, `Recording each school’s address, number of girls, toilets, electricity and current waste arrangements. <a href="${url('school-survey')}">See the survey form</a>.`)],
[t('पॅड वाटप', 'Pad distribution'), t('व्हेंडिंग मशीन, डबे आणि पिशव्या बसविणे. मशीन बसेपर्यंत ८ पॅडचे पाकीट दिले जाईल आणि शाळा त्याची नोंद ठेवेल.', 'Installing vending machines, bins and bags. Until a machine is in place, packs of 8 are handed out and the school keeps the record.')],
[t('जनजागृती मोहीम', 'Awareness campaign'), t('शाळांमध्ये महिला वक्त्यांची सत्रे, माहितीपत्रके आणि फलक.', 'Sessions in schools led by women speakers, with leaflets and display boards.')],
[t('सॅनिटरी कचरा व्यवस्थापन', 'Sanitary waste management'), t('संकलन, वाहतूक आणि विल्हेवाटीची कायमस्वरूपी व्यवस्था.', 'A standing system for collection, transport and disposal.')]])}
<h2 id="waste">${t('वापरलेल्या पॅडचे पुढे काय होते', 'What happens to a used pad')}</h2>
<p>${t('केंद्रीय प्रदूषण नियंत्रण मंडळाच्या २०१८ च्या मार्गदर्शक सूचनांनुसार ही व्यवस्था आखली आहे. कचरा डम्पिंग ग्राउंडवर जाऊ नये हे उद्दिष्ट आहे.', 'The system is planned around the Central Pollution Control Board’s 2018 guidelines. The aim is that no sanitary waste goes to landfill.')}</p>
${steps([
[t('झाकणाचा डबा', 'Covered bin'), t('शौचालयातील डब्यात जैव-धोकादायक कचऱ्यासाठीची पिशवी असते.', 'The bin in the toilet is lined with a bio-hazard bag.')],
[t('संकलन', 'Collection'), t('प्रत्येक शाळेला दिलेल्या वेळापत्रकानुसार पिशव्या गोळा केल्या जातात.', 'Bags are collected on a schedule given to each school.')],
[t('वाहतूक', 'Transport'), t('पिशव्या वेगळ्या वाहनाने प्रक्रिया केंद्रापर्यंत नेल्या जातात.', 'Bags are taken by a dedicated vehicle to the treatment point.')],
[t('विल्हेवाट', 'Disposal'), t('प्लाझ्मा पायरोलिसिस किंवा फिरत्या इन्सिनरेटरमध्ये प्रशिक्षित पथकाकडून प्रक्रिया. यासाठी प्रदूषण नियंत्रण मंडळाची परवानगी आवश्यक आहे.', 'A trained team treats the waste by plasma pyrolysis or in a mobile incinerator. This needs Pollution Control Board permission.')]])}
<h2 id="accountability">${t('आमची जबाबदारी', 'What we must answer for')}</h2><p>${t('मान्यतेच्या पत्रातील अटींनुसार संस्थेने:', 'Under the conditions of the approval letter, the foundation must:')}</p>
${list([
t('काम सुरू करण्यापूर्वी डाएटचे प्राचार्य व शिक्षणाधिकारी यांची पूर्वपरवानगी घ्यावी आणि संपूर्ण नियोजन सादर करावे', 'get prior permission from the DIET principal and Education Officer, and submit the full work plan, before starting'),
t('दर तीन महिन्यांनी आकडेवारीसह अहवाल आणि शेवटी अंतिम अहवाल द्यावा', 'report every three months with figures, and submit a final report at the end'),
t('शाळेच्या वेळापत्रकात व्यत्यय आणू नये आणि विद्यार्थ्यांवर ताण येऊ देऊ नये', 'not disrupt the school timetable or put extra stress on students'),
t('एससीईआरटी अधिकाऱ्यांच्या आकस्मिक भेटींना सामोरे जावे', 'be open to surprise visits by SCERT officers'),
t('उपक्रमाविषयीच्या प्रत्येक तक्रारीची संपूर्ण जबाबदारी घ्यावी', 'take full responsibility for any complaint about the initiative')])}
<p>${t('आवश्यकता वाटल्यास मान्यता केव्हाही रद्द करण्याचा अधिकार एससीईआरटीच्या संचालकांकडे आहे.', 'The Director of SCERT can withdraw the approval at any time if needed.')}</p>` },

{ slug: 'court-directions', title: ['सर्वोच्च न्यायालयाचे निर्देश', 'Supreme Court directions'],
  lead: ['डॉ. जया ठाकूर विरुद्ध भारत सरकार व इतर, रिट याचिका (सी) क्र. १०००/२०२२, निकाल ३० जानेवारी २०२६ (2026 INSC 97).', 'Dr. Jaya Thakur v. Government of India and others, Writ Petition (C) No. 1000 of 2022, decided 30 January 2026 (2026 INSC 97).'],
  seo: ['शाळेत मोफत पॅड: सर्वोच्च न्यायालयाचे निर्देश २०२६', 'Supreme Court 2026 directions on free pads in schools'],
  desc: ['डॉ. जया ठाकूर प्रकरणातील सर्वोच्च न्यायालयाचे २०२६ चे निर्देश सोप्या भाषेत: शाळांमध्ये मोफत पॅड, शौचालये, सॅनिटरी कचरा आणि जनजागृती.', 'Jaya Thakur v. Government of India (2026 INSC 97) in plain language: what every school must provide on free pads, toilets, sanitary waste and awareness.'],
  body: ({ t }) => `<h2 id="held">${t('न्यायालयाने काय ठरवले', 'What the Court held')}</h2>
${list([
t('अनुच्छेद २१ मधील जगण्याच्या अधिकारात मासिक पाळीच्या आरोग्याचा अधिकार समाविष्ट आहे.', 'The right to life under Article 21 includes the right to menstrual health.'),
t('मासिक पाळी व्यवस्थापनाच्या सुविधा नसल्यास मुलींचा शाळेत समानतेने सहभागी होण्याचा अधिकार हिरावला जातो.', 'Without menstrual hygiene facilities, girls lose the right to take part in school on equal terms.'),
t('अनुच्छेद २१-अ अंतर्गत मोफत शिक्षणात, मुलांना शिक्षण पूर्ण करण्यापासून रोखणारा कोणताही खर्च नसणे अभिप्रेत आहे.', 'Free education under Article 21A covers any expense that would keep a child from completing elementary education.')])}
<blockquote lang="en">“A period should end a sentence – not a girl’s education.”<footer>${t('मेलिसा बर्टन यांचे वाक्य, ज्याने न्यायालयाने निकालाची सुरुवात केली', 'Melissa Berton, quoted by the Court at the start of its judgment')}</footer></blockquote>
<h2 id="schools">${t('प्रत्येक शाळेत काय हवे', 'What every school must have')}</h2>
<p>${t('हे निर्देश शासकीय व खासगी, शहरी व ग्रामीण अशा सर्व शाळांना लागू आहेत.', 'The directions apply to every school, government or private, urban or rural.')}</p>
${table([
[t('शौचालय व हात धुण्याची सोय', 'Toilets and washing'), t('मुला-मुलींसाठी स्वतंत्र, वापरण्यायोग्य व पाण्याची सोय असलेली शौचालये. गोपनीयता आणि दिव्यांग मुलांसाठी सुलभता. साबण व पाणी कायम उपलब्ध.', 'Working, gender-separate toilets with water. Privacy, and access for children with disabilities. Soap and water at all times.')],
[t('सॅनिटरी पॅड', 'Sanitary pads'), t('ASTM D-6954 मानकानुसार ऑक्सो-बायोडिग्रेडेबल पॅड मोफत. शक्यतो शौचालयातील व्हेंडिंग मशीनमधून, अन्यथा शाळेतील ठरावीक ठिकाणी किंवा व्यक्तीकडे.', 'Free oxo-biodegradable pads made to the ASTM D-6954 standard, preferably from a vending machine in the toilets, otherwise from a set place or person in the school.')],
[t('एमएचएम कोपरा', 'MHM corner'), t('जादा अंतर्वस्त्रे, गणवेश, पिशव्या व इतर आवश्यक साहित्य असलेली जागा.', 'A menstrual hygiene management corner with spare innerwear, uniforms, disposable bags and other essentials.')],
[t('सॅनिटरी कचरा', 'Sanitary waste'), t('घनकचरा व्यवस्थापन नियमांनुसार सुरक्षित विल्हेवाट. प्रत्येक शौचालयात झाकणाचा, नियमित स्वच्छ केलेला डबा.', 'Safe disposal under the Solid Waste Management Rules. A covered bin, kept clean, in each toilet unit.')],
[t('जनजागृती व प्रशिक्षण', 'Awareness and training'), t('एनसीईआरटी व एससीईआरटीच्या अभ्यासक्रमात मासिक पाळी व वयात येण्याविषयी माहिती. पुरुष व महिला अशा सर्व शिक्षकांना प्रशिक्षण.', 'Menstruation and puberty in the NCERT and SCERT curriculum. Training for all teachers, men and women.')]],
[t('विषय', 'Subject'), t('निर्देश', 'Direction')])}
<h2 id="oversight">${t('देखरेख व मुदत', 'Oversight and deadline')}</h2>
${list([
t('केंद्र, राज्ये व केंद्रशासित प्रदेशांनी निकालापासून तीन महिन्यांत अंमलबजावणी करावी.', 'The Union, States and Union Territories were to comply within three months of the judgment.'),
t('जिल्हा शिक्षणाधिकाऱ्यांनी शक्यतो वर्षातून एकदा तपासणी करावी आणि विद्यार्थ्यांकडून निनावी अभिप्राय घ्यावा.', 'The District Education Officer must inspect schools, preferably once a year, and collect anonymous feedback from students.'),
t('राष्ट्रीय व राज्य बालहक्क संरक्षण आयोगांनी अंमलबजावणीवर देखरेख ठेवावी.', 'The national and state commissions for protection of child rights are asked to oversee implementation.'),
t('शिक्षण हक्क कायद्याच्या तरतुदींचे उल्लंघन करणाऱ्या खासगी शाळेची मान्यता रद्द होऊ शकते; शासकीय शाळेबाबत राज्य जबाबदार असेल.', 'A private school that breaches the Right to Education Act can lose recognition. For government schools, the State is accountable.')])}
<h2 id="rules">${t('संबंधित नियम', 'Related rules')}</h2>
${list([
t('<strong>राष्ट्रीय मासिक पाळी स्वच्छता व्यवस्थापन मार्गदर्शक सूचना, २०१५:</strong> माहिती, पाणी, खासगी जागा व सुरक्षित विल्हेवाट.', '<strong>National Guidelines for Menstrual Hygiene Management, 2015:</strong> information, water, private space and safe disposal.'),
t('<strong>घनकचरा व्यवस्थापन नियम, २०१६:</strong> सॅनिटरी उत्पादनांच्या उत्पादकांवर कचरा व्यवस्थापनाची जबाबदारी.', '<strong>Solid Waste Management Rules, 2016:</strong> a duty on makers of sanitary products towards managing the waste.'),
t('<strong>सीपीसीबी मार्गदर्शक सूचना, मे २०१८:</strong> सॅनिटरी कचऱ्याचे व्यवस्थापन.', '<strong>CPCB guidelines, May 2018:</strong> management of sanitary waste.')])}
<div class="notice"><p><a href="/assets/docs/supreme-court-wpc-1000-2022-extract.pdf">${t('निकालाचा संक्षिप्त उतारा (PDF, इंग्रजी, १५ पाने)', 'Extract of the judgment (PDF, English, 15 pages)')}</a></p><p class="note">${t('हा निवडक भाग आहे. मूळ निकाल १२६ पानांचा आहे. या पानावरील मजकूर सोपा सारांश आहे, कायदेशीर सल्ला नाही.', 'This contains selected parts; the full judgment is 126 pages. The text on this page is a plain summary, not legal advice.')}</p></div>` },

{ slug: 'our-work', title: ['आमचे काम', 'Our work'],
  lead: ['२०१६ पासून महापालिका, पोलीस, रेल्वे आणि शिक्षण संस्थांसोबत केलेले काम.', 'Work since 2016 with municipal bodies, police, railways and educational institutions.'],
  seo: ['आमचे काम: प्रकल्प व जनजागृती मोहिमा', 'Our work: projects and awareness campaigns'],
  desc: ['महापालिका, मुंबई पोलीस, रेल्वे व शिक्षण संस्थांसोबतचे मासिक पाळी जनजागृती व सॅनिटरी कचरा प्रकल्प, मुंबई सर्वेक्षणाचे निष्कर्ष आणि छायाचित्रे.', 'Menstrual hygiene and sanitary waste projects with municipal bodies, Mumbai Police and railways, with findings from our Mumbai survey and photographs.'],
  body: ({ t }) => `<h2 id="projects">${t('प्रकल्प', 'Projects')}</h2>
<h3>${t('पथदर्शी प्रकल्प', 'Pilot projects')}</h3>${list([t('पिंपरी-चिंचवड महानगरपालिका', 'Pimpri-Chinchwad Municipal Corporation'), t('वेंगुर्ला नगरपरिषद', 'Vengurla Municipal Council'), t('नवी मुंबई महानगरपालिका', 'Navi Mumbai Municipal Corporation'), t('कल्याण-डोंबिवली महानगरपालिका', 'Kalyan-Dombivali Municipal Corporation'), t('पुणे महानगरपालिका', 'Pune Municipal Corporation'), t('मुंबई पोलीस', 'Mumbai Police'), t('मुंबई उच्च न्यायालय', 'Bombay High Court')], 'two')}
<h3>${t('नियमित प्रकल्प', 'Regular projects')}</h3>${list([t('मुंबई पोलीस', 'Mumbai Police'), t('शिक्षण विभाग, बृहन्मुंबई महानगरपालिका (आर सेंट्रल वॉर्ड)', 'Education Department, Brihanmumbai Municipal Corporation (R Central ward)')])}
<h2 id="campaigns">${t('जनजागृती मोहिमा', 'Awareness campaigns')}</h2>
${list([t('भारतीय रेल्वे, पश्चिम विभाग', 'Indian Railways, western region'), t('डी. वाय. पाटील वैद्यकीय महाविद्यालय, नवी मुंबई', 'D. Y. Patil Medical College, Navi Mumbai'), t('मुंबई शिक्षण विभाग', 'Mumbai Education Department'), t('मुंबई पोलीस', 'Mumbai Police'), t('पुणे महानगरपालिका क्षेत्र', 'Pune Municipal Corporation area'), t('पिंपरी-चिंचवड महानगरपालिका', 'Pimpri-Chinchwad Municipal Corporation'), t('नवी मुंबई महानगरपालिका', 'Navi Mumbai Municipal Corporation'), t('कल्याण-डोंबिवली महानगरपालिका', 'Kalyan-Dombivali Municipal Corporation'), t('वेंगुर्ला नगरपरिषद', 'Vengurla Municipal Council')], 'two')}
<h2 id="findings">${t('मुंबईतील सर्वेक्षणात काय आढळले', 'What our Mumbai survey found')}</h2>
<p>${t('संस्थेने मुंबईत प्रभाग १६९ मध्ये घरोघरी सर्वेक्षण व जनजागृती केली. फेब्रुवारी २०२६ मध्ये शालेय शिक्षण विभागाला सादर केलेल्या प्रस्तावातील काही निष्कर्ष:', 'We carried out a door-to-door survey and awareness drive in ward 169, Mumbai. These findings are from our February 2026 proposal to the School Education Department:')}</p>
${table([
[t('६०%', '60%'), t('झोपडपट्टीतील महिला पाळीच्या काळात कापड वापरतात', 'of women in slums use cloth during their periods')],
[t('२ ते ४', '2 to 4'), t('पॅड, इतकाच सरासरी वापर एका पाळीत इतर महिला करतात', 'pads is the average that other women use in one cycle')],
[t('१६%', '16%'), t('मुलींना पाळीच्या काळात वेगळे बसवले जाते', 'of girls are made to sit apart during their periods')],
[t('९०%', '90%'), t('कचरा वर्गीकरण न करता दिला जातो', 'of waste is handed over unsegregated')]])}
<p>${t('१२ ते १३ वर्षांच्या मुलींना मासिक पाळीविषयी माहिती मिळालेली नव्हती. वापरलेले पॅड शौचालयात टाकले जात होते किंवा कागदात गुंडाळून सामान्य कचऱ्यात जात होते.', 'Girls aged 12 to 13 had received no information about menstruation. Used pads were flushed down toilets, or wrapped in paper and put in ordinary bins.')}</p>
<h2 id="photos">${t('छायाचित्रे', 'Photographs')}</h2>
<div class="gallery"><figure><img loading="lazy" src="/assets/img/police-session.jpg" width="1400" height="870" alt="${t('मैदानावर महिला पोलिसांशी संवाद', 'A speaker addressing women police personnel outdoors')}"><figcaption>${t('मुंबई पोलीस दलातील महिलांसाठी जनजागृती सत्र', 'Awareness session for women in the Mumbai Police')}</figcaption></figure>
<figure><img loading="lazy" src="/assets/img/railway-session.jpg" width="1200" height="688" alt="${t('फलकासमोर बोलणारे वक्ते आणि बसलेल्या महिला', 'A speaker in front of a banner, with women seated around')}"><figcaption>${t('पश्चिम रेल्वेसोबत पॅडचा वापर व सुरक्षित विल्हेवाट यावरील कार्यक्रम', 'Programme with Western Railway on using pads and disposing of them safely')}</figcaption></figure>
<figure><img loading="lazy" src="/assets/img/police-visit.jpg" width="1200" height="642" alt="${t('महिला पोलीस अधिकाऱ्यांना माहिती देणारे संस्थेचे प्रतिनिधी', 'A foundation representative explaining an installation to a woman police officer')}"><figcaption>${t('स्वच्छतागृहातील यंत्राची माहिती देताना', 'Explaining an installation at a washroom')}</figcaption></figure></div>` },

{ slug: 'awareness', title: ['मासिक पाळीविषयी माहिती', 'About periods'],
  lead: ['मासिक पाळी ही नैसर्गिक आहे. त्यात लाज वाटण्यासारखे काही नाही.', 'Periods are natural. There is nothing to be ashamed of.'],
  seo: ['मासिक पाळी म्हणजे काय? मुली व पालकांसाठी माहिती', 'What is a period? A guide for girls and parents'],
  desc: ['मासिक पाळी म्हणजे काय, पॅड कसा वापरावा व टाकावा, आणि पालक व शिक्षकांनी काय करावे: सोप्या मराठीत माहिती.', 'What a period is, how to use and dispose of a pad, and how parents and teachers can help. Simple information in English and Marathi.'],
  body: ({ t, url }) => `<h2 id="what">${t('मासिक पाळी म्हणजे काय', 'What is a period')}</h2>
<p>${t('गर्भाशयाच्या आतील अस्तर दर महिन्याला रक्तासोबत योनीमार्गे शरीराबाहेर येते. यालाच मासिक पाळी म्हणतात. पहिली पाळी साधारण ८ ते १५ वर्षांच्या दरम्यान येते आणि त्यानंतर साधारण २८ दिवसांनी येते. प्रत्येकीचे चक्र थोडे वेगळे असू शकते.', 'About once a month, the inner lining of the uterus leaves the body through the vagina along with some blood. This is a period. The first one usually comes between the ages of 8 and 15, and after that at intervals of about 28 days. Each girl’s cycle can be a little different.')}</p>
<h2 id="do">${t('आपण काय करू शकतो', 'What we can do')}</h2>
${list([t('<strong>स्वच्छता पाळा.</strong> पॅड बदलण्यापूर्वी व नंतर साबणाने हात धुवा.', '<strong>Keep clean.</strong> Wash your hands with soap before and after changing a pad.'), t('<strong>पॅड नियमित बदला.</strong> एकच पॅड दिवसभर वापरू नका.', '<strong>Change pads regularly.</strong> Do not wear one pad all day.'), t('<strong>वापरलेला पॅड वेगळा ठेवा.</strong> तो कागदात गुंडाळून झाकणाच्या डब्यात टाका.', '<strong>Keep used pads separate.</strong> Wrap them in paper and put them in the covered bin.'), t('<strong>शौचालयात टाकू नका.</strong> त्यामुळे नळ व गटारे तुंबतात.', '<strong>Never flush a pad.</strong> It blocks pipes and drains.'), t('<strong>मोकळेपणाने बोला.</strong> गैरसमज बोलण्यानेच दूर होतात.', '<strong>Talk openly.</strong> Talking is how myths go away.')])}
<div class="notice"><p>${t('खूप वेदना, खूप जास्त रक्तस्राव किंवा इतर काळजी वाटत असल्यास घरातील मोठ्या व्यक्तीला, शिक्षिकेला किंवा डॉक्टरांना सांगा.', 'If you have severe pain, very heavy bleeding or any other worry, tell an adult at home, a teacher or a doctor.')}</p></div>
<h2 id="adults">${t('पालक व शिक्षकांसाठी', 'For parents and teachers')}</h2>
${list([t('पहिली पाळी येण्यापूर्वीच मुलींशी बोला.', 'Talk to girls before their first period.'), t('पाळीच्या काळात मुलीला वेगळे बसवू नका किंवा शाळेतून घरी ठेवू नका.', 'Do not make a girl sit apart or keep her home from school during her period.'), t('मुलांनाही माहिती द्या, म्हणजे चिडवणे थांबेल.', 'Teach boys too, so that teasing stops.'), t('शाळेत पॅड कोठे व कोणाकडे मिळतील हे सर्व मुलींना सांगा.', 'Make sure every girl knows where and from whom she can get a pad at school.')])}
<h2 id="waste">${t('कचऱ्याचे चार प्रकार', 'Four kinds of waste')}</h2><p>${t('१ एप्रिल २०२६ पासून घरातील कचरा चार भागांत वेगळा करणे बंधनकारक आहे.', 'Since 1 April 2026, household waste must be separated into four kinds.')}</p>
${table([[t('ओला कचरा', 'Wet waste'), t('स्वयंपाकघरातील व बागेतील कचरा', 'Kitchen and garden waste')], [t('सुका कचरा', 'Dry waste'), t('कागद, प्लास्टिक, काच, धातू', 'Paper, plastic, glass, metal')], [t('सॅनिटरी कचरा', 'Sanitary waste'), t('वापरलेले पॅड व डायपर', 'Used pads and diapers')], [t('घातक घरगुती कचरा', 'Domestic hazardous waste'), t('औषधे, बॅटरी, रंग, कीटकनाशके', 'Medicines, batteries, paint, insecticides')]])}
<p class="btns"><a class="btn" href="${url('contact')}?type=session">${t('जनजागृती सत्रासाठी विनंती करा', 'Request an awareness session')}</a></p>` },

{ slug: 'documents', title: ['कागदपत्रे व नोंदणी', 'Documents and registrations'],
  lead: ['संस्थेची नोंदणी कोणीही संबंधित शासकीय पोर्टलवर तपासू शकते.', 'Anyone can check our registrations on the relevant government portals.'],
  desc: ['संस्थेचे CIN, एनजीओ दर्पण, १२अ व ८०जी नोंदणी क्रमांक, ते कसे तपासावेत आणि डाउनलोड करण्यायोग्य कागदपत्रे.', 'CIN, NGO Darpan, 12A and 80G registration numbers of the foundation, how to verify them, and documents to download.'],
  body: ({ t, url }) => `<h2 id="registrations">${t('नोंदणी', 'Registrations')}</h2>
${table([
[t('नोंदणीकृत नाव', 'Registered name'), 'AAROGYAANIPARYAVARAN SOCIAL WELFARE FOUNDATION'],
[t('कंपनी ओळख क्रमांक (CIN)', 'Corporate Identity Number (CIN)'), '<span class="num">U88900MH2025NPL443067</span>'],
[t('स्थापना', 'Incorporated'), t('१८ मार्च २०२५', '18 March 2025')],
[t('कलम ८ परवाना क्रमांक', 'Section 8 licence number'), '165879'],
[t('एनजीओ दर्पण आयडी', 'NGO Darpan ID'), 'MH/2025/0571771'],
[t('ई-अनुदान एनजीओ आयडी', 'e-Anudaan NGO ID'), 'MH/00042892'],
[t('कलम १२अ नोंदणी (तात्पुरती)', 'Section 12A registration (provisional)'), `<span class="num">ABCCA4334RE20241</span><br>${t('कर निर्धारण वर्ष २०२५-२६ ते २०२७-२८', 'Assessment years 2025-26 to 2027-28')}`],
[t('कलम ८०जी मान्यता (तात्पुरती)', 'Section 80G approval (provisional)'), `<span class="num">ABCCA4334RF20251</span><br>${t('कर निर्धारण वर्ष २०२५-२६ ते २०२७-२८', 'Assessment years 2025-26 to 2027-28')}`]],
[t('तपशील', 'Detail'), t('माहिती', 'Information')])}
<h2 id="verify">${t('नोंदणी कशी तपासावी', 'How to check')}</h2>
${list([t('कंपनी नोंदणी: <a href="https://www.mca.gov.in">mca.gov.in</a> वर CIN टाका', 'Company registration: enter the CIN at <a href="https://www.mca.gov.in">mca.gov.in</a>'), t('एनजीओ दर्पण: <a href="https://ngodarpan.gov.in">ngodarpan.gov.in</a> वर आयडी शोधा', 'NGO Darpan: search for the ID at <a href="https://ngodarpan.gov.in">ngodarpan.gov.in</a>')])}
<h2 id="downloads">${t('डाउनलोड', 'Downloads')}</h2>
${list([`<a href="/assets/docs/supreme-court-wpc-1000-2022-extract.pdf">${t('सर्वोच्च न्यायालयाच्या निकालाचा उतारा, रिट याचिका (सी) १०००/२०२२ (PDF, इंग्रजी)', 'Extract of the Supreme Court judgment, W.P. (C) 1000/2022 (PDF, English)')}</a>`, `<a href="${url('school-survey')}">${t('शाळा सर्वेक्षण नमुना (छापण्यायोग्य)', 'School survey form (printable)')}</a>`])}
<p>${t(`प्रमाणपत्रांच्या प्रती हव्या असल्यास <a href="${url('contact')}">संपर्क करा</a>.`, `For copies of certificates, please <a href="${url('contact')}">contact us</a>.`)}</p>` },

{ slug: 'support', title: ['सहकार्य करा', 'Support us'],
  lead: ['हा प्रकल्प सीएसआर निधी आणि देणग्यांवर चालतो. शाळा किंवा पालकांकडून पैसे घेतले जात नाहीत.', 'The project runs on CSR funds and donations. Schools and parents are not charged.'],
  seo: ['सहकार्य करा: सीएसआर, देणगी व स्वयंसेवा', 'Support us: CSR, donations and volunteering'],
  desc: ['मुलींच्या मासिक पाळी आरोग्यासाठी सीएसआर निधी, ८०जी अंतर्गत देणगी किंवा स्वयंसेवेद्वारे सहभागी व्हा. शाळांसाठीही माहिती.', 'Support menstrual health for school girls in Maharashtra through CSR funding, donations (provisional 80G approval) or volunteering. Information for schools too.'],
  body: ({ t, url }) => `<h2 id="csr">${t('कंपन्या (सीएसआर)', 'Companies (CSR)')}</h2>
<p>${t('कंपन्या ठरावीक जिल्हा, शाळांचा गट किंवा कामाचा एक भाग प्रायोजित करू शकतात:', 'A company can fund a district, a group of schools, or one part of the work:')}</p>
${list([t('सॅनिटरी पॅड व त्यांची वाहतूक', 'Sanitary pads and their transport'), t('व्हेंडिंग मशीन', 'Vending machines'), t('झाकणाचे डबे व संकलन पिशव्या', 'Covered bins and collection bags'), t('शाळांमधील जनजागृती सत्रे', 'Awareness sessions in schools'), t('सॅनिटरी कचरा संकलन व विल्हेवाट', 'Sanitary waste collection and disposal'), t('मुलींसाठी शौचालये', 'Toilets for girls')])}
<p class="btns"><a class="btn" href="${url('contact')}?type=csr">${t('सीएसआर चर्चेसाठी संपर्क', 'Discuss CSR support')}</a></p>
<h2 id="donate">${t('देणगीदार', 'Donors')}</h2>
<p>${t('संस्थेला आयकर कायद्याच्या कलम ८०जी अंतर्गत तात्पुरती मान्यता आहे (कर निर्धारण वर्ष २०२५-२६ ते २०२७-२८). करसवलत तुमच्या करप्रणालीवर अवलंबून असते.', 'The foundation has provisional approval under Section 80G of the Income Tax Act (assessment years 2025-26 to 2027-28). Whether you can claim a deduction depends on your tax regime.')}</p>
<div class="notice"><p>${t('या संकेतस्थळावर पैसे स्वीकारले जात नाहीत. देणगी देण्यापूर्वी 99306 13911 या क्रमांकावर फोन करून बँक तपशील व पावतीची खात्री करा.', 'We do not take payments on this website. Before donating, call 99306 13911 to confirm the bank details and your receipt.')}</p></div>
<h2 id="schools">${t('शाळा', 'Schools')}</h2>
<p>${t(`कोकण विभागातील शाळा <a href="${url('school-survey')}">सर्वेक्षण नमुना</a> भरून तयार ठेवू शकतात. शाळांची अंतिम निवड डाएट व शिक्षणाधिकारी यांच्या समन्वयाने होते.`, `Schools in Konkan division can fill in the <a href="${url('school-survey')}">survey form</a> and keep it ready. The final choice of schools is made in coordination with DIET and the Education Officer.`)}</p>
<p class="btns"><a class="btn" href="${SURVEY}">${t('शाळा सर्वेक्षण ऑनलाइन भरा', 'Fill the school survey online')}</a></p>
<h2 id="volunteer">${t('स्वयंसेवक', 'Volunteers')}</h2>
<p>${t('सर्वेक्षण, जनजागृती सत्रे आणि जिल्हा समन्वय यासाठी मदतीची गरज आहे.', 'We need help with surveys, awareness sessions and district coordination.')}</p>
<p class="btns"><a class="btn alt" href="${url('contact')}?type=volunteer">${t('स्वयंसेवक व्हा', 'Volunteer with us')}</a></p>` },

{ slug: 'contact', title: ['संपर्क', 'Contact'],
  desc: ['आरोग्य आणि पर्यावरण फाउंडेशन, बोरीवली (मुंबई) व ठाणे: पत्ता, फोन 99306 13911, ईमेल, शाळांसाठी चौकशी आणि तक्रार निवारण.', 'Contact the foundation in Borivali, Mumbai and Thane: address, phone 99306 13911, email, school enquiries and complaints.'],
  body: ({ t }) => `<h2 id="details">${t('पत्ता व फोन', 'Address and phone')}</h2>
${table([
[t('फोन', 'Phone'), `<a href="tel:+91${ORG.phone}">+91 99306 13911</a>`],
[t('ईमेल', 'Email'), `<a href="mailto:${ORG.email}">${ORG.email}</a><br><a href="mailto:smartmaitrin@gmail.com">smartmaitrin@gmail.com</a> (${t('स्मार्ट मैत्रीण प्रोजेक्ट', 'Smart Maitrin Project')})`],
[t('कॉर्पोरेट कार्यालय', 'Corporate office'), t('सी-४, केशवनिधी सीएचएस, मुलजीनगर २, बोरीवली (पश्चिम), मुंबई ४०० ०९२', 'C-4, Keshavnidhi CHS, Muljinagar 2, Borivali (West), Mumbai 400 092')],
[t('प्रकल्प संपर्क, ठाणे', 'Project contact, Thane'), t('जी-३३, वंडर मॉल, जी. बी. रोड, ठाणे (पश्चिम) ४०० ६०७', 'G-33, Wonder Mall, G. B. Road, Thane (West) 400 607')]])}
<h2 id="enquiry">${t('चौकशी', 'Send an enquiry')}</h2>
<p>${t('माहिती भरा. पुढे तुमच्या ईमेल ॲपमध्ये संदेश तयार होईल; तो तेथून पाठवा. विद्यार्थिनींची नावे किंवा वैयक्तिक माहिती लिहू नका.', 'Fill in the details. A message will open in your email app, and you send it from there. Please do not include students’ names or personal details.')}</p>
<form data-mail-form="${ORG.email}" action="mailto:${ORG.email}" method="post" enctype="text/plain">
<div><label for="type">${t('विषय', 'Subject')}</label><select id="type" name="type"><option value="general">${t('सामान्य चौकशी', 'General enquiry')}</option><option value="school">${t('शाळेचा सहभाग', 'School participation')}</option><option value="session">${t('जनजागृती सत्राची विनंती', 'Awareness session request')}</option><option value="csr">${t('सीएसआर सहकार्य', 'CSR support')}</option><option value="volunteer">${t('स्वयंसेवक', 'Volunteering')}</option><option value="complaint">${t('तक्रार', 'Complaint')}</option></select></div>
<div><label for="name">${t('तुमचे नाव', 'Your name')}</label><input id="name" name="name" autocomplete="name" required></div>
<div><label for="org">${t('शाळा किंवा संस्था', 'School or organisation')} <small>(${t('ऐच्छिक', 'optional')})</small></label><input id="org" name="org" autocomplete="organization"></div>
<div><label for="phone">${t('फोन नंबर', 'Phone number')}</label><input id="phone" name="phone" type="tel" autocomplete="tel" required></div>
<div><label for="message">${t('संदेश', 'Message')}</label><textarea id="message" name="message" rows="5" required></textarea></div>
<button class="btn">${t('ईमेल तयार करा', 'Prepare email')}</button>
<p role="status" hidden>${t(`ईमेल ॲप उघडले नसेल तर थेट ${ORG.email} वर लिहा किंवा फोन करा.`, `If your email app did not open, write to ${ORG.email} or call us.`)}</p></form>
<h2 id="complaints">${t('तक्रार निवारण', 'Complaints')}</h2>
<p>${t('पॅडचा पुरवठा, गुणवत्ता, कचरा संकलन किंवा आमच्या प्रतिनिधींच्या वर्तनाविषयी तक्रार असल्यास फोन करा किंवा वरील नमुन्यात “तक्रार” निवडा. शाळेचे नाव, तारीख आणि काय घडले ते सांगा. उपक्रमाविषयीच्या तक्रारींची जबाबदारी संस्थेची आहे.', 'For a complaint about pad supply, quality, waste collection or the conduct of our representatives, call us or choose “Complaint” in the form above. Tell us the school, the date and what happened. The foundation is responsible for complaints about the initiative.')}</p>` },

{ slug: 'school-survey', title: ['शाळा सर्वेक्षण नमुना', 'School survey form'],
  seo: ['शाळा सर्वेक्षण ऑनलाइन भरा: इयत्ता ६ ते १२ मधील मुली', 'Fill the school survey online: girls in classes 6 to 12'],
  desc: ['स्मार्ट मैत्रीण प्रोजेक्टसाठी शाळा सर्वेक्षण: शाळेचे स्थान आणि इयत्ता ६ ते १२ मधील मुलींची संख्या फोनवरून ऑनलाइन भरा, किंवा छापण्यायोग्य नमुना वापरा.',
    'School survey for the Smart Maitrin Project: record the school\'s location and the number of girls in classes 6 to 12 online from a phone, or use the printable form.'],
  body: ({ t }) => `<div class="noprint"><h2 id="online">${t('ऑनलाइन भरा', 'Fill it online')}</h2>
<p>${t('शाळेतील कर्मचाऱ्यांनी शाळेच्या आवारात असताना मोबाइलवर हा नमुना भरावा. तुमची शाळा शोधा, शाळेचे स्थान नोंदवा आणि इयत्ता ६ वी ते १२ वीच्या मुलींची संख्या भरा. फोन स्थान (लोकेशन) विचारेल तेव्हा परवानगी द्या.', 'School staff should fill this in on a mobile phone while at the school. Find your school, record its location and enter the number of girls in classes 6 to 12. Allow location when your phone asks.')}</p>
<p class="btns"><a class="btn" href="${SURVEY}">${t('सर्वेक्षण ऑनलाइन भरा', 'Fill the survey online')}</a></p>
<p class="note">${t('ऑनलाइन नमुन्यात भरणाऱ्याचे नाव, मोबाइल नंबर आणि आधारचे फक्त शेवटचे ४ अंक घेतले जातात. विद्यार्थिनींची नावे घेतली जात नाहीत.', 'The online form asks for the name and mobile number of the person filling it and only the last 4 digits of their Aadhaar. It does not ask for any student’s name.')}</p>
<h2 id="verify">${t('संस्थेच्या टीमसाठी: शाळा पडताळणी', 'For the foundation team: verify schools')}</h2>
<p>${t('शाळांनी पाठवलेली माहिती तपासणे, ती योग्य असल्याचे नोंदवणे (Checked) किंवा कारणासह नाकारणे (Rejected) आणि एक्सेल डाउनलोड करणे यासाठी संस्थेच्या अधिकृत सदस्यांनी साइन इन करावे.', 'Authorised members of the foundation sign in to review what schools have sent, mark entries as checked or reject them with a reason, and download the Excel file.')}</p>
<p class="btns"><a class="btn alt" href="https://survey.aarogyaaniparyavaran.org/admin" rel="nofollow">${t('टीम साइन इन', 'Team sign in')}</a></p>
<h2 id="print">${t('छापण्यायोग्य नमुना', 'Printable form')}</h2>
<p>${t('हा नमुना छापून भरा आणि सर्वेक्षकाकडे द्या. विद्यार्थिनींची नावे लिहू नका; फक्त संख्या लिहा.', 'Print this form, fill it in and give it to the surveyor. Do not write students’ names, only numbers.')}</p><p class="btns" style="margin-bottom:1.5rem"><button type="button" class="btn alt" data-print>${t('नमुना छापा', 'Print form')}</button></p></div>
<table class="survey full"><tbody>${[
t('दिनांक व वेळ', 'Date and time'), t('शाळेचे नाव, पत्ता व फोन', 'School name, address and phone'), t('मुख्याध्यापक / प्राचार्यांचे नाव व मोबाइल', 'Principal name and contact number'), t('शाळा समन्वयकाचे नाव व मोबाइल', 'School coordinator name and contact number'),
t('शाळेतील एकूण वर्ग', 'Total classes in the school'), t('इयत्ता ६ वी ते १२ वीचे वर्ग', 'Classes from 6 to 12'), t('इयत्ता ६ वी ते १२ वीच्या मुलींची संख्या', 'Number of girls in classes 6 to 12'),
t('शाळेची सत्रे व वेळा', 'School sessions and timings'), t('जवळची खूण, अक्षांश व रेखांश', 'Nearest landmark, latitude and longitude'), t('महिला शिक्षक व शिक्षकेतर कर्मचारी', 'Women teaching and non-teaching staff'),
t('मुलींच्या / महिलांच्या शौचालयांची संख्या. विजेचे कनेक्शन (दिवा) आहे का? प्लग पॉइंट (स्विच बोर्ड) आहे का?', 'Number of ladies toilets. Is there a light connection? Is there a plug point (switch board)?'), t('पॅड व्हेंडिंग मशीन आहे का? सुरू आहे का?', 'Is there a pad vending machine? Does it work?'),
t('कचरा व्यवस्थापन: वापरलेले पॅड कोठे ठेवतात व त्यांची विल्हेवाट कशी लावतात?', 'Waste management: where are used pads kept, and how are they disposed of?'), t('यापूर्वी जनजागृती सत्र झाले आहे का? कोणी घेतले?', 'Has there been an awareness session before? By whom?'), t('शौचालय स्वच्छता कर्मचाऱ्याचे नाव व मोबाइल', 'Toilet cleaning staff name and contact number'),
t('इतर माहिती', 'Other information'), t('माहिती देणाऱ्याचे नाव, सही व शिक्का', 'Name, signature and seal for the school'), t('सर्वेक्षकाचे नाव व सही', 'Name and signature of surveyor')].map((r, i) => `<tr><th scope="row">${t(String(i + 1).replace(/\d/g, (d) => '०१२३४५६७८९'[d]), i + 1)}. ${r}</th><td></td></tr>`).join('')}</tbody></table>` },

{ slug: 'policies', title: ['गोपनीयता व अस्वीकरण', 'Privacy and disclaimer'],
  desc: ['आम्ही कोणती माहिती गोळा करतो, ती कुठे ठेवली जाते, ऑनलाइन शाळा सर्वेक्षणाची माहिती, तसेच संकेतस्थळाचे अस्वीकरण आणि सुलभता.',
    'What information we collect and where it is kept, including the online school survey, plus this website\'s disclaimer and accessibility.'],
  body: ({ t }) => `<h2 id="disclaimer">${t('अस्वीकरण', 'Disclaimer')}</h2>
<p>${t('हे आरोग्य आणि पर्यावरण सोशल वेलफेअर फाउंडेशन या स्वयंसेवी संस्थेचे संकेतस्थळ आहे. ते महाराष्ट्र शासन, भारत सरकार किंवा एससीईआरटी यांचे संकेतस्थळ नाही. न्यायालयीन निकाल व नियमांचे सारांश माहितीसाठी आहेत; अधिकृत मजकूर मूळ कागदपत्रांतच पाहावा.', 'This is the website of Aarogya ani Paryavaran Social Welfare Foundation, an NGO. It is not a website of the Government of Maharashtra, the Government of India or SCERT. Summaries of judgments and rules are for information; please rely on the original documents for the official text.')}</p>
<h2 id="privacy">${t('गोपनीयता', 'Privacy')}</h2>
<p>${t('हे संकेतस्थळ तुमची माहिती साठवत नाही आणि जाहिरात किंवा ट्रॅकिंग कुकीज वापरत नाही. चौकशी नमुना तुमच्या स्वतःच्या ईमेल ॲपमध्ये संदेश तयार करतो. अक्षरांचा आकार व रंगसंगतीची निवड फक्त तुमच्या ब्राउझरमध्ये राहते. फॉन्ट Google Fonts वरून येतात, त्यामुळे तुमचा आयपी पत्ता Google कडे जातो.', 'This website does not store your information and uses no advertising or tracking cookies. The enquiry form prepares a message in your own email app. Your text size and contrast choices stay in your browser. Fonts are loaded from Google Fonts, so Google receives your IP address.')}</p>
<p>${t(`ऑनलाइन शाळा सर्वेक्षण (<a href="${SURVEY}">survey.aarogyaaniparyavaran.org</a>) हे स्वतंत्र ॲप आहे. ते शाळेची माहिती, शाळेचे स्थान, मुलींची संख्या, मुलींच्या शौचालयांची व कचरा व्यवस्थापनाची माहिती, मुख्याध्यापक, शाळा समन्वयक व शौचालय स्वच्छता कर्मचाऱ्याचे नाव व मोबाइल नंबर, आणि भरणाऱ्याचे नाव, भूमिका, मोबाइल नंबर व आधारचे शेवटचे ४ अंक साठवते. ही माहिती फक्त प्रकल्पासाठी वापरली जाते, संस्थेच्या अधिकृत सदस्यांनाच दिसते आणि ॲमेझॉन वेब सर्व्हिसेसच्या सिडनी (ऑस्ट्रेलिया) येथील सर्व्हरवर साठवली जाते.`, `The online school survey (<a href="${SURVEY}">survey.aarogyaaniparyavaran.org</a>) is a separate app. It stores school details, the school’s location, the number of girls, the ladies’ toilets and how sanitary waste is handled, the names and mobile numbers of the principal, the school coordinator and the toilet cleaning staff, and the name, role, mobile number and last 4 Aadhaar digits of the person filling it. This information is used only for the project, is seen only by authorised members of the foundation, and is stored on Amazon Web Services servers in Sydney, Australia.`)}</p>
<h2 id="accessibility">${t('सुलभता', 'Accessibility')}</h2>
<p>${t('वरच्या पट्टीतून अक्षरांचा आकार, गडद रंगसंगती व भाषा बदलता येते. संकेतस्थळ कीबोर्डने वापरता येते. काही अडचण आल्यास आम्हाला कळवा.', 'You can change text size, contrast and language from the top bar, and use the site with a keyboard. If something does not work for you, please tell us.')}</p>` },

{ slug: '404', title: ['पान सापडले नाही', 'Page not found'], desc: ['पान सापडले नाही', 'Page not found'],
  body: ({ t, url }) => `<p>${t('हे पान हलवले गेले असेल किंवा पत्ता चुकीचा असेल.', 'The page may have moved, or the address may be wrong.')}</p><p class="btns"><a class="btn" href="${url('')}">${t('मुख्यपृष्ठावर जा', 'Go to the home page')}</a></p>` },
];
