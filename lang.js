/* =========================================================
   lang.js — English / Nepali
   Load this file BEFORE script.js.

   How it works
   - English text is written normally in index.html and script.js.
   - NEPALI below maps each English text to its Nepali text.
   - t('English text') gives the Nepali text when Nepali is selected.
   - To translate something new, add one line to NEPALI.
   - {n}, {v}, {name}, {status} are placeholders filled in by t().
   ========================================================= */

const LANGUAGE_KEY = 'shikshya_language';
let language = localStorage.getItem(LANGUAGE_KEY) || 'en';   // 'en' or 'ne'


/* ---------------------------------------------------------
   NEPALI TEXT
   --------------------------------------------------------- */
const NEPALI = {

  /* ----- Navigation & sidebar ----- */
  'Log in': 'लगइन',
  'Join Shikshya Connect': 'शिक्षा कनेक्टमा सामेल हुनुहोस्',
  'Dashboard': 'ड्यासबोर्ड',
  'Log out': 'लगआउट',
  'My Profile': 'मेरो प्रोफाइल',
  'Build Profile': 'प्रोफाइल बनाउनुहोस्',
  'Find Opportunities': 'अवसर खोज्नुहोस्',
  'Find Teachers': 'शिक्षक खोज्नुहोस्',
  'Find Matches': 'म्याच खोज्नुहोस्',
  'My Engagements': 'मेरा संलग्नताहरू',
  'Teacher': 'शिक्षक',
  'Institute': 'संस्था',

  /* ----- Landing page ----- */
  'Nepal · Teacher–institute platform': 'नेपाल · शिक्षक–संस्था प्लेटफर्म',
  'Connecting': '',
  'teachers': 'शिक्षक',
  'and institutes in one place.': 'र संस्थाहरूलाई एकै ठाउँमा जोड्दै।',
  'ShikshyaConnect is a staffing and matching platform — not just a job portal. Build a profile, discover the right fit, and manage offers and engagements without chasing scattered vacancy posts.':
    'शिक्षा कनेक्ट स्टाफिङ तथा म्याचिङ प्लेटफर्म हो — केवल जागिर पोर्टल मात्र होइन। प्रोफाइल बनाउनुहोस्, उपयुक्त जोडी भेट्टाउनुहोस्, र छरिएका रिक्त पदका विज्ञापनको पछि नलागी प्रस्ताव तथा संलग्नता व्यवस्थापन गर्नुहोस्।',
  'How it works': 'यसले कसरी काम गर्छ',
  'Matching supports discovery. Teachers and institutes always make the final decision.': 'म्याचिङले खोजीमा सहयोग गर्छ। अन्तिम निर्णय सधैं शिक्षक र संस्थाले नै गर्छन्।',
  'Profile-based faculty matching': 'प्रोफाइलमा आधारित शिक्षक म्याचिङ',
  'From registration to engagement': 'दर्ताबाट संलग्नतासम्म',
  'Register': 'दर्ता गर्नुहोस्',
  'Create an account and choose Teacher or Institute.': 'खाता बनाउनुहोस् र शिक्षक वा संस्था छान्नुहोस्।',
  'Add qualifications, subjects, experience or institute requirements.': 'योग्यता, विषय, अनुभव वा संस्थाको आवश्यकता थप्नुहोस्।',
  'Search': 'खोज्नुहोस्',
  'Discover teachers, institutes and opportunities.': 'शिक्षक, संस्था र अवसरहरू भेट्टाउनुहोस्।',
  'Match': 'म्याच',
  'See profile-based matches ranked by fit.': 'मिल्दो क्रमअनुसार प्रोफाइलमा आधारित म्याचहरू हेर्नुहोस्।',
  'Engage': 'संलग्न हुनुहोस्',
  'Send, accept or reject offers and track every engagement.': 'प्रस्ताव पठाउनुहोस्, स्वीकार वा अस्वीकार गर्नुहोस् र हरेक संलग्नता ट्र्याक गर्नुहोस्।',
  'Why ShikshyaConnect': 'किन शिक्षा कनेक्ट',
  'Everything recruitment needs, in one place': 'भर्नाका लागि चाहिने सबै कुरा, एकै ठाउँमा',
  'Detailed profiles': 'विस्तृत प्रोफाइल',
  'Qualifications, subjects, experience, skills and CV for teachers. Courses, location and requirements for institutes.': 'शिक्षकका लागि योग्यता, विषय, अनुभव, सीप र सिभी। संस्थाका लागि कोर्स, स्थान र आवश्यकता।',
  'Search & discovery': 'खोज र पहिचान',
  'Teachers find opportunities and institutes. Institutes search teachers by subject, location and experience.': 'शिक्षकहरूले अवसर र संस्था खोज्छन्। संस्थाहरूले विषय, स्थान र अनुभवका आधारमा शिक्षक खोज्छन्।',
  'Faculty matching': 'शिक्षक म्याचिङ',
  'Teacher profiles are compared with institute requirements to show relevant matches.': 'शिक्षकको प्रोफाइललाई संस्थाको आवश्यकतासँग तुलना गरी मिल्दा विकल्प देखाइन्छ।',
  'Engagement management': 'संलग्नता व्यवस्थापन',
  'Offers, invitations and statuses — Confirmed, Upcoming, Ongoing, Completed — with history.': 'प्रस्ताव, निमन्त्रणा र अवस्था — पुष्टि भएको, आउँदो, चलिरहेको, सम्पन्न — इतिहाससहित।',
  'Two roles': 'दुई भूमिका',
  'Built for both sides': 'दुवै पक्षका लागि बनाइएको',
  "I'm a teacher": 'म शिक्षक हुँ',
  'Show your qualifications and find institutes that need your subjects.': 'आफ्नो योग्यता देखाउनुहोस् र तपाईंको विषय चाहिने संस्था भेट्टाउनुहोस्।',
  'Join as a teacher': 'शिक्षकका रूपमा सामेल हुनुहोस्',
  'I represent an institute': 'म संस्थाको प्रतिनिधि हुँ',
  'Define faculty requirements and find suitable teachers.': 'शिक्षकको आवश्यकता तोक्नुहोस् र उपयुक्त शिक्षक भेट्टाउनुहोस्।',
  'Join as an institute': 'संस्थाका रूपमा सामेल हुनुहोस्',
  'ShikshyaConnect · Nepal': 'शिक्षा कनेक्ट · नेपाल',
  'Teacher–institute staffing & matching platform': 'शिक्षक–संस्था स्टाफिङ तथा म्याचिङ प्लेटफर्म',

  /* ----- Join & login ----- */
  "Basic account details only. You'll complete your professional profile next.": 'केवल आधारभूत खाता विवरण मात्र चाहिन्छ। व्यावसायिक प्रोफाइल अर्को चरणमा पूरा गर्नुहुनेछ।',
  'I am a…': 'म हुँ…',
  'Email': 'इमेल',
  'Password': 'पासवर्ड',
  'Password (at least 6 characters)': 'पासवर्ड (कम्तीमा ६ अक्षर)',
  'Confirm password': 'पासवर्ड पुष्टि गर्नुहोस्',
  'Create account': 'खाता बनाउनुहोस्',
  'Already registered?': 'पहिले नै दर्ता गर्नुभएको छ?',
  'New here?': 'नयाँ हुनुहुन्छ?',
  'Demo accounts — password: demo1234': 'डेमो खाताहरू — पासवर्ड: demo1234',
  'sita@demo.np (teacher) · himalaya@demo.np (institute)': 'sita@demo.np (शिक्षक) · himalaya@demo.np (संस्था)',
  'Passwords do not match.': 'पासवर्ड मिलेन।',
  'This email is already registered.': 'यो इमेल पहिले नै दर्ता भइसकेको छ।',
  'Incorrect email or password.': 'इमेल वा पासवर्ड मिलेन।',

  /* ----- My Profile ----- */
  'Edit profile': 'प्रोफाइल सम्पादन गर्नुहोस्',
  '{n}% complete': '{n}% पूरा',
  'Not added yet': 'अहिलेसम्म थपिएको छैन',
  '{n} years': '{n} वर्ष',
  'Name': 'नाम',
  'Phone': 'फोन',
  'Qualification': 'योग्यता',
  'Subjects': 'विषयहरू',
  'Experience': 'अनुभव',
  'Skills': 'सीप',
  'Preferred location': 'रुचाइएको स्थान',
  'CV': 'सिभी',
  'About': 'बारेमा',
  'Type': 'प्रकार',
  'Location': 'स्थान',
  'Telephone': 'टेलिफोन',
  'Courses': 'कोर्सहरू',
  'Departments': 'विभागहरू',
  'Faculty': 'शिक्षकसम्बन्धी जानकारी',

  /* ----- Build Profile ----- */
  'Full name': 'पूरा नाम',
  'Highest qualification': 'उच्चतम योग्यता',
  'Years of experience': 'अनुभवको वर्ष',
  'Skills (comma separated)': 'सीप (अल्पविरामले छुट्याउनुहोस्)',
  'Subjects taught': 'पढाउने विषयहरू',
  'CV / Resume (PDF or DOC)': 'सिभी / रेजुमे (PDF वा DOC)',
  'Current file: {name}': 'हालको फाइल: {name}',
  'About & teaching preferences': 'आफ्नो बारेमा र शिक्षण रुचि',
  'Save profile': 'प्रोफाइल सुरक्षित गर्नुहोस्',
  'Institute name': 'संस्थाको नाम',
  'Institute type': 'संस्थाको प्रकार',
  'Courses offered': 'प्रदान गरिने कोर्सहरू',
  'Subjects / departments': 'विषय / विभागहरू',
  'Faculty information': 'शिक्षकसम्बन्धी जानकारी',
  'Teaching requirements': 'शिक्षण आवश्यकताहरू',
  'Subject': 'विषय',
  'Minimum qualification': 'न्यूनतम योग्यता',
  'Minimum experience (years)': 'न्यूनतम अनुभव (वर्ष)',
  'Required skills (comma separated)': 'आवश्यक सीप (अल्पविरामले छुट्याउनुहोस्)',
  'Add requirement': 'आवश्यकता थप्नुहोस्',
  'No requirements yet. Add one above to start matching.': 'अहिलेसम्म कुनै आवश्यकता छैन। म्याचिङ सुरु गर्न माथि एउटा थप्नुहोस्।',
  'Close': 'बन्द गर्नुहोस्',
  'Reopen': 'फेरि खोल्नुहोस्',
  'Delete': 'हटाउनुहोस्',
  'Select…': 'छान्नुहोस्…',
  'All': 'सबै',
  '{n} yrs': '{n} वर्ष',
  '{n}+ yrs': '{n}+ वर्ष',

  /* ----- Find ----- */
  'Opportunities': 'अवसरहरू',
  'Institutes': 'संस्थाहरू',
  'Min. experience': 'न्यूनतम अनुभव',
  'Name, subject, skill…': 'नाम, विषय, सीप…',
  'No results. Try changing your filters.': 'कुनै नतिजा भेटिएन। फिल्टर परिवर्तन गरेर हेर्नुहोस्।',
  '{n} open position(s)': '{n} खुला पद',
  'Apply': 'आवेदन दिनुहोस्',
  'Applied': 'आवेदन दिइयो',
  'Send offer': 'प्रस्ताव पठाउनुहोस्',

  /* ----- Find Matches ----- */
  'Ranked by subject, qualification, experience, location and skills. You make the final decision.': 'विषय, योग्यता, अनुभव, स्थान र सीपका आधारमा क्रमबद्ध। अन्तिम निर्णय तपाईंको हो।',
  'No matches yet. Add your subjects, qualification and experience in Build Profile.': 'अहिलेसम्म कुनै म्याच छैन। प्रोफाइल बनाउनुहोस् मा आफ्ना विषय, योग्यता र अनुभव थप्नुहोस्।',
  'Add a teaching requirement in Build Profile to see matches.': 'म्याच हेर्न प्रोफाइल बनाउनुहोस् मा शिक्षण आवश्यकता थप्नुहोस्।',
  'No matching teachers yet.': 'अहिलेसम्म मिल्दो शिक्षक भेटिएन।',
  'Subject: {v}': 'विषय: {v}',
  '{n} yrs experience': '{n} वर्षको अनुभव',
  'Skills: {v}': 'सीप: {v}',

  /* ----- My Engagements ----- */
  'Offers & Invitations': 'प्रस्ताव तथा निमन्त्रणा',
  'Current & Upcoming': 'हालका र आउँदा',
  'History': 'इतिहास',
  'You have {n} item(s) waiting for your response.': 'तपाईंको जवाफको प्रतीक्षामा {n} वटा छन्।',
  'Nothing here yet.': 'यहाँ अहिलेसम्म केही छैन।',
  'Accept': 'स्वीकार गर्नुहोस्',
  'Decline': 'अस्वीकार गर्नुहोस्',
  'Awaiting response': 'जवाफको प्रतीक्षामा',
  'Mark as {status}': 'अवस्था {status} बनाउनुहोस्',
  'Offer sent': 'प्रस्ताव पठाइयो',
  'Offer received': 'प्रस्ताव प्राप्त भयो',
  'Application sent': 'आवेदन पठाइयो',
  'Application received': 'आवेदन प्राप्त भयो',
  'Accepted': 'स्वीकार गरियो',
  'Declined': 'अस्वीकार गरियो',
  'Status changed to Upcoming': 'अवस्था बदलियो: आउँदो',
  'Status changed to Ongoing': 'अवस्था बदलियो: चलिरहेको',
  'Status changed to Completed': 'अवस्था बदलियो: सम्पन्न',

  /* ----- Status words ----- */
  'open': 'खुला',
  'closed': 'बन्द',
  'pending': 'पर्खिरहेको',
  'declined': 'अस्वीकृत',
  'confirmed': 'पुष्टि भएको',
  'upcoming': 'आउँदो',
  'ongoing': 'चलिरहेको',
  'completed': 'सम्पन्न',

  /* ----- Offer popup ----- */
  'Send offer to {name}': '{name} लाई प्रस्ताव पठाउनुहोस्',
  'For requirement': 'आवश्यकताका लागि',
  'General invitation': 'सामान्य निमन्त्रणा',
  'Message (optional)': 'सन्देश (वैकल्पिक)',
  'Cancel': 'रद्द गर्नुहोस्',

  /* ----- Small messages ----- */
  'Account created. Now build your profile.': 'खाता बनियो। अब आफ्नो प्रोफाइल बनाउनुहोस्।',
  'Profile saved': 'प्रोफाइल सुरक्षित भयो',
  'Requirement added': 'आवश्यकता थपियो',
  'Engagement confirmed': 'संलग्नता पुष्टि भयो',
  'Logged out': 'लगआउट भयो',

  /* ----- Dropdown options: subjects ----- */
  'Mathematics': 'गणित',
  'English': 'अंग्रेजी',
  'Science': 'विज्ञान',
  'Physics': 'भौतिक विज्ञान',
  'Chemistry': 'रसायन विज्ञान',
  'Biology': 'जीव विज्ञान',
  'Computer Science': 'कम्प्युटर विज्ञान',
  'Accountancy': 'लेखा',
  'Economics': 'अर्थशास्त्र',
  'Nepali': 'नेपाली',
  'Social Studies': 'सामाजिक अध्ययन',
  'Management': 'व्यवस्थापन',

  /* ----- Dropdown options: qualifications ----- */
  'SEE': 'एसईई',
  '+2': '+२',
  'Bachelor': 'स्नातक',
  'Master': 'स्नातकोत्तर',
  'PhD': 'विद्यावारिधि (पीएचडी)',

  /* ----- Dropdown options: locations ----- */
  'Kathmandu': 'काठमाडौं',
  'Lalitpur': 'ललितपुर',
  'Bhaktapur': 'भक्तपुर',
  'Pokhara': 'पोखरा',
  'Chitwan': 'चितवन',
  'Biratnagar': 'विराटनगर',
  'Butwal': 'बुटवल',
  'Other': 'अन्य',
  'Any': 'कुनै पनि',

  /* ----- Dropdown options: institute types ----- */
  'School': 'विद्यालय',
  'College': 'कलेज',
  'Training Center': 'तालिम केन्द्र',
  'University': 'विश्वविद्यालय'
};


/* ---------------------------------------------------------
   TRANSLATE ONE TEXT
   t('Apply')                        → 'Apply' or 'आवेदन दिनुहोस्'
   t('{n} yrs', { n: 5 })            → '5 yrs' or '5 वर्ष'
   --------------------------------------------------------- */
function t(text, values = {}) {
  let result = (language === 'ne' && text in NEPALI) ? NEPALI[text] : text;

  for (const name in values) {
    result = result.replace('{' + name + '}', () => values[name]);
  }
  return result;
}

// Same as t(), but returns '' for empty values (handy for optional profile fields)
function tv(value) {
  return value ? t(value) : '';
}


/* ---------------------------------------------------------
   CHANGE LANGUAGE
   --------------------------------------------------------- */
function setLanguage(code) {
  language = code;
  localStorage.setItem(LANGUAGE_KEY, code);
}


/* ---------------------------------------------------------
   TRANSLATE THE TEXT WRITTEN IN index.html
   Each text node remembers its original English, so you can
   switch back and forth without losing anything.
   Areas that script.js draws itself are skipped here.
   --------------------------------------------------------- */
const originalText = new WeakMap();
const SKIP_AREAS = 'script, style, select, #profile-details, #requirement-list, #find-results, #match-results, #engagement-list';

function translateStaticText() {
  document.documentElement.lang = language;

  // 1. Text inside tags
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement.closest(SKIP_AREAS)) continue;

    if (!originalText.has(node)) originalText.set(node, node.textContent);
    const english = originalText.get(node);
    const key = english.replace(/\s+/g, ' ').trim();

    if (key) node.textContent = english.replace(english.trim(), () => t(key));
  }

  // 2. Placeholders inside input boxes
  document.querySelectorAll('[placeholder]').forEach(input => {
    if (!input.dataset.english) input.dataset.english = input.placeholder;
    input.placeholder = t(input.dataset.english);
  });

  // 3. Keep every language select showing the current language
  document.querySelectorAll('.language-select').forEach(select => select.value = language);
}

function updateLanguageButtons() {
  document.querySelectorAll('.lang-btn[data-lang]').forEach(button => {
    const selected = button.dataset.lang === language;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
}

document.addEventListener('DOMContentLoaded', () => {
  updateLanguageButtons();
  translateStaticText();
});

document.addEventListener('click', event => {
  const button = event.target.closest('.lang-btn[data-lang]');
  if (!button) return;

  setLanguage(button.dataset.lang);
  updateLanguageButtons();
  translateStaticText();
});