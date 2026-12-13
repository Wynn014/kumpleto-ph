/* Kumpleto PH — UI language (English, Filipino, Bisaya) */
(function () {
  "use strict";

  var STORAGE_KEY = "rb_lang";
  var SUPPORTED = ["en", "tgl", "fil", "ceb"];
  var HTML_LANG = { en: "en", tgl: "fil", fil: "fil", ceb: "ceb" };
  var SPEECH_LANG = { en: "en-PH", tgl: "fil-PH", fil: "fil-PH", ceb: "ceb-PH" };
  var SPEECH_FALLBACK = { en: "en-US", tgl: "en-PH", fil: "en-PH", ceb: "fil-PH" };

  var DICT = {
    en: {
      "privacy.doctitle": "Privacy & Terms — Kumpleto PH",
      "privacy.title": "Privacy & Terms",
      "privacy.updated": "Last updated: December 13, 2026",
      "privacy.h.privacy": "Privacy notice",
      "privacy.h.who": "Who we are",
      "privacy.who": "Kumpleto PH is an unofficial student project by Whinzen Ayhon (TIP QC, BSIT). It is not affiliated with any government agency.",
      "privacy.h.collect": "What we collect",
      "privacy.collect": "Kumpleto PH does not collect personal data. There are no accounts, and nothing you type is sent to us. Chat answers are prepared in your browser (offline demo mode).",
      "privacy.h.device": "What stays on your device",
      "privacy.device.intro": "The site saves some things in your browser's storage (localStorage) so they are still there when you come back:",
      "privacy.device.lang": "Your language choice.",
      "privacy.device.chat": "Your chat history: the messages you typed and the bot's replies.",
      "privacy.device.choices": "The services you picked, your answers (new or renewal, and purpose), and the city or barangay you chose or typed.",
      "privacy.device.photos": "Photos of documents that you add on the “Copies of documents” page or in the chat, if you choose to save them.",
      "privacy.device.session": "For the current browser tab only, it also remembers small flags, such as whether the demo note was already shown. These are cleared when you close the tab.",
      "privacy.device.clear": "To clear this, delete the site data for this site in your browser settings (“Clear site data” or “Clear browsing data”). Deleting a saved copy on the “Copies of documents” page removes that photo.",
      "privacy.device.share": "If you share a guide link or QR code, the link includes the services, language, and the city and barangay you entered, so the person who opens it can see them.",
      "privacy.h.location": "Location",
      "privacy.location": "“Use my location” is optional. It uses your browser's location permission, and your city is worked out on your device using a list stored with the site. Your coordinates are never sent or saved.",
      "privacy.h.third": "Third-party services",
      "privacy.third.intro": "Like most websites, this site loads some files from other services. These services may receive your IP address and browser information, as with any website:",
      "privacy.third.github": "GitHub Pages hosts the site.",
      "privacy.third.githubLink": "GitHub Privacy Statement",
      "privacy.third.fonts": "Google Fonts loads the Poppins font.",
      "privacy.third.googleLink": "Google Privacy Policy",
      "privacy.third.cdnjs": "cdnjs (Cloudflare) loads the libraries that make the QR code and the PDF.",
      "privacy.third.cfLink": "Cloudflare Privacy Policy",
      "privacy.third.links": "When you open a link to an official agency website, that website's own privacy rules apply.",
      "privacy.h.dpa": "Data Privacy Act",
      "privacy.dpa": "This site follows the principles of the Data Privacy Act of 2012 (RA 10173): transparency, legitimate purpose, and proportionality. If a future version collects personal data, this notice will be updated before that happens.",
      "privacy.h.contact": "Contact",
      "privacy.contact": "For questions about privacy, open an issue at",
      "privacy.h.terms": "Terms of use",
      "privacy.terms.guidance": "Kumpleto PH is for general guidance only. It is not legal or official advice.",
      "privacy.terms.change": "Fees, requirements, and offices can change. Always confirm on the official agency page (links are provided). The “info as of” dates show when the information was checked.",
      "privacy.terms.warranty": "The site is provided without warranty. To the extent allowed by law, the author is not liable for losses from relying on the information.",
      "privacy.terms.nofees": "No fees: Kumpleto PH never asks for payment. It is not a fixer or an appointment service. Beware of fixers.",
      "privacy.terms.credit": "Government information belongs to the respective agencies. The location list comes from PSA PSGC data through an open mirror (faeldon/philippines-json-maps); its map boundaries are from NAMRIA and PSA via OCHA COD-AB (CC BY-IGO). The code is by the author.",
      "privacy.terms.changes": "If these terms change, this page will get a new “Last updated” date.",
      "footer.privacy": "Privacy & Terms",
      "chrome.skip": "Skip to content",
      "chrome.back": "← Back",
      "chrome.home": "Home",
      "chrome.tulong": "Help",
      "chrome.navLabel": "Pages",
      "chrome.nav.home": "Home",
      "chrome.nav.chat": "Chat",
      "chrome.nav.guide": "Guide",
      "chrome.nav.uploads": "Copies",
      "chrome.nav.sabay": "Together",
      "chrome.nav.about": "About",
      "chrome.footer": "Demo for the Grokbot hackathon · Fees and offices: always check the official page.",
      "chrome.tulongAria": "Help",

      "home.title": "Kumpleto PH — Home",
      "home.h1": "Kumpleto PH",
      "home.tagline": "Get your requirements ready before you queue.",
      "brand.tagline": "Get your requirements ready before you queue.",
      "home.askLabel": "What do you want to ask?",
      "home.placeholder": "For example: how do I get an NBI clearance",
      "home.askBtn": "Ask",
      "home.micTitle": "Speak",
      "home.micAria": "Speak your question",
      "home.errorEmpty": "I did not see a question. Please type it again, for example: how do I get an NBI clearance.",

      "chat.title": "Chat — Kumpleto PH",
      "chat.h1": "Chat",
      "chat.tagline": "Ask in your own words. We will use a live answer if it is available; if not, you will get a demo answer.",
      "chat.badgeOffline": "Offline demo mode",
      "chat.badgeLive": "Live AI",
      "chat.viewGuide": "See the guide",
      "chat.addCopy": "Add a copy",
      "chat.inputLabel": "Your message",
      "chat.placeholder": "Type your answer or question here",
      "chat.send": "Send",
      "chat.attachTitle": "Add a photo",
      "chat.attachAria": "Add a photo of a document",
      "chat.micTitle": "Speak",
      "chat.micAria": "Speak",
      "chat.hello": "Hello! Just ask, for example: how do I get an NBI clearance. You can also do two at once, for example: NBI and passport together.",
      "chat.you": "You",
      "chat.replyTitle": "Your answer",
      "card.showDetails": "Show details",
      "card.asOf": "Info as of Dec 2026",
      "share.openPhone": "Open on phone",
      "share.title": "Scan to open on your phone",
      "share.hint": "Scan this QR code with your phone camera.",
      "share.copy": "Copy link",
      "share.copied": "Copied",
      "share.close": "Close",
      "chat.location": "Place:",
      "chat.pendingPhoto": "Photo ready: {name} — it is saved only on your device when you send it.",
      "chat.errorEmpty": "I did not see a message. Please type it again, for example: NBI clearance.",
      "chat.errorNotImage": "That is not a photo. Please choose a picture of a document, for example a photo of an ID.",
      "chat.errorPhoto": "I could not open that photo. Please choose the file again.",
      "chat.errorSend": "I could not get that. Please type it again, for example: NBI clearance.",
      "chat.errorMicDenied": "The microphone cannot be used. Allow it in the browser, or just type your question.",
      "chat.errorMicHear": "I did not hear your voice. Please type it again, for example: NBI clearance.",
      "chat.qNew": "New — first time",
      "chat.qRenewal": "Renewal — I already have one",
      "chat.qWork": "For work",
      "chat.qTravel": "For travel",
      "chat.qSchool": "For school",
      "chat.qOther": "Other",
      "chat.forPurpose": "for {purpose}",

      "guide.title": "Guide — Kumpleto PH",
      "guide.h1": "A guide you can print",
      "guide.tagline": "One page: steps, requirements, fee, tip, and official source.",
      "guide.empty": "There is no guide yet. Ask first, for example: how do I get an NBI clearance.",
      "guide.askHome": "Ask on Home",
      "guide.download": "Download the guide",
      "guide.print": "Print the guide",
      "guide.filename": "kumpleto-ph-guide.txt",
      "guide.sheetTagline": "Get your requirements ready before you queue.",
      "guide.place": "Place:",
      "guide.feeOfficeNote": "Fees and offices: always check the official page.",
      "guide.type": "Type:",
      "guide.for": "For:",
      "guide.steps": "Steps",
      "guide.needs": "What you need",
      "guide.fee": "Fee:",
      "guide.office": "Office:",
      "guide.tip": "Tip:",
      "guide.source": "Source:",
      "guide.docTitle": "KUMPLETO PH — One-page guide",
      "guide.stepsHead": "STEPS",
      "guide.needsHead": "WHAT YOU NEED",
      "guide.feeHead": "FEE",
      "guide.officeHead": "NEAREST OFFICE",
      "guide.tipHead": "TIP",
      "guide.sourceHead": "SOURCE",
      "guide.noTx": "No transaction has been chosen yet. Go back to Home and ask, for example: how do I get an NBI clearance.",

      "uploads.title": "Copies — Kumpleto PH",
      "uploads.h1": "Copies of documents",
      "uploads.tagline": "Upload a photo of a requirement. It is saved only on your device — it is not sent to the internet.",
      "uploads.notice": "Saved only on your device.",
      "uploads.progressNone": "No list yet — ask first on Home or in Chat.",
      "uploads.progress": "Backed up: {done} of {total} ({pct}%)",
      "uploads.whichReq": "Which requirement is this?",
      "uploads.choosePhoto": "Choose a photo",
      "uploads.save": "Save the copy",
      "uploads.savedHeading": "Saved copies",
      "uploads.noneSaved": "No photos saved yet.",
      "uploads.askFirstOption": "Ask first so there is a list",
      "uploads.hasAlready": " — already saved",
      "uploads.noList": "There is no list yet. <a href='index.html'>Ask on Home</a>, for example: NBI clearance.",
      "uploads.remove": "Remove",
      "uploads.errorNoList": "There is no list yet. Ask first, for example: NBI clearance.",
      "uploads.errorNoPhoto": "There is no photo. Choose a picture first, then press Save the copy again.",
      "uploads.errorNotImage": "That is not a photo. Please choose a picture of a document, for example a photo of an ID.",
      "uploads.errorPhoto": "I could not open that photo. Please choose the file again.",
      "uploads.previewAlt": "Preview",

      "sabay.title": "Together — Kumpleto PH",
      "sabay.h1": "Together",
      "sabay.tagline": "Choose two transactions. One list, and shared items are marked (for both ✓).",
      "sabay.whichTwo": "Which two?",
      "sabay.kind1": "First — new or renewal?",
      "sabay.purpose1": "First — what is it for?",
      "sabay.kind2": "Second — new or renewal?",
      "sabay.purpose2": "Second — what is it for?",
      "sabay.cityLabel": "Which city or barangay are you in?",
      "sabay.cityPlaceholder": "For example: Quezon City",
      "sabay.showList": "Show the list",
      "sabay.viewGuide": "See the guide",
      "sabay.continueChat": "Continue in Chat",
      "sabay.optNew": "New (first time applying)",
      "sabay.optRenewal": "Renewal (I already have one)",
      "sabay.optWork": "Work",
      "sabay.optTravel": "Travel",
      "sabay.optSchool": "School",
      "sabay.optOther": "Other",
      "sabay.errorTwo": "Please choose two transactions, for example NBI Clearance and National ID, then press Show the list again.",
      "sabay.errorCity": "Please pick your city or municipality: use a quick choice, search for yours, or use your location.",

      "about.title": "About — Kumpleto PH",
      "about.h1": "About Kumpleto PH",
      "about.tagline": "Get your requirements ready before you queue.",
      "about.problemH": "The problem",
      "about.problem": "Many Filipinos look for requirements in Facebook groups and fixer posts. Fees often differ, lists are outdated, and there is no official source. The result: the wrong documents, a wasted line, and confusion.",
      "about.solutionH": "The solution",
      "about.solution": "Kumpleto PH is a helper for many transactions: Passport, NBI Clearance, National ID, Driver's License, PSA Birth Certificate, SSS, PhilHealth, Pag-IBIG, TIN, Postal ID, Police or Barangay Clearance, and Voter Registration. It asks you two things (new or renewal, and what it is for), then your city or barangay. You get a short checklist, placeholders for the fee and office, and always a link to the official website. We do not invent fees or addresses.",
      "about.demoH": "The demo",
      "about.demo": "On Home, type your question — for example, “how do I get an NBI clearance.” In Chat, you answer a few quick questions. You can download a one-page guide, keep a photo of your documents (saved only on your device), or choose two transactions in Together.",
      "about.trustH": "Why you can trust it",
      "about.trust": "Answers come from official sources only: passport.gov.ph, clearance.nbi.gov.ph, philsys.gov.ph, comelec.gov.ph, and the official pages of the LTO, SSS, PhilHealth, Pag-IBIG, BIR, PSA, PHLPost, and PNP. If the amount or address is not confirmed, you will see “₱___ (i-check sa official page)” and the link. No fixers, no guesses.",
      "about.nextH": "What is next",
      "about.next": "Optional in a later phase: a lobby kiosk in front of government offices, so people without a phone or data can use it while waiting in line. This is not part of the one-hour build — it is only an idea for phase 2.",
      "about.askNow": "Ask now",

      "tulong.index": "This is where you ask what you need for a passport, NBI clearance, National ID, or voter registration.",
      "tulong.chat": "This is where you talk: answer two questions, say your city, then you get a list and a link to the official website.",
      "tulong.guide": "This is your one-page guide — you can download or print it, and it always links to the official source.",
      "tulong.uploads": "This is where you put photos of your documents. They are saved only on your device, not sent to the internet.",
      "tulong.sabay": "Choose two transactions to see a combined list. Shared items are marked (for both ✓).",
      "tulong.about": "This is the short story of the project: the problem, how the bot helps, and why you can trust it.",

      "kind.new": "new (first time applying)",
      "kind.renewal": "renewal (I already have one)",
      "purpose.trabaho": "work",
      "purpose.travel": "travel",
      "purpose.school": "school",
      "purpose.iba pa": "other",
      "and": "and",
      "share.tag": "(for both ✓)",
      "office.generic": "Nearest {agency} office in {place} (i-check sa official page)",
      "place.yours": "your area",
      "place.heading": "Pick your city or municipality",
      "place.chipOther": "Other city…",
      "place.useMine": "Use my location",
      "place.searchLabel": "Search your city or municipality",
      "place.searchPh": "Type to search, for example: Antipolo",
      "place.noResults": "No match. Check the spelling or try the province name.",
      "place.resultsCount": "{n} results. Use the up and down arrows, then Enter.",
      "place.change": "Change",
      "place.brgyLabel": "Barangay (optional)",
      "place.brgyPh": "For example: San Roque",
      "place.continue": "Continue",
      "place.locating": "Finding your location…",
      "place.found": "Your location looks like {place}. Not right? Tap Change.",
      "place.denied": "Location permission is off. No problem: type your city in the search box.",
      "place.unavailable": "We could not find your location right now. Please type your city in the search box.",
      "place.unsupported": "This device cannot share its location. Please type your city.",
      "place.outside": "That spot is not in our list of Philippine cities. Please type your city.",
      "place.privacy": "Your location is checked on this device only. We do not save or send your coordinates.",
      "place.loadError": "Could not load the city list. Check your connection and try again.",
      "place.source": "Location list: PSA PSGC {q}",
      "place.brgyPrefix": "Brgy. {b}",
      "office.mainNearest": "Main office: {main} · Nearest in {place}: use the official branch finder.",
      "office.mainOnly": "Main office: {main} · Nearest branch: use the official branch finder.",
      "office.noLocatorIn": "{main} · {place}",
      "office.finder": "Official branch finder:",
      "about.places": "Location list: PSA PSGC 3Q 2026 (1,642 cities and municipalities). The “Use my location” lookup uses simplified boundaries from NAMRIA and PSA via OCHA COD-AB (CC BY-IGO), matched to PSGC codes. Your location is checked on your device and is never saved or sent.",
      "bot.locate": "Thank you. Which city or municipality are you in? Pick a quick choice, search for yours, or use your location. You can add your barangay too (optional).",

      "bot.bundleIntro": "All right, we'll do both together: {names}.",
      "bot.placeLine": "Place: {place}.",
      "bot.placeUnknown": "not set yet",
      "bot.guideIntro": "All right, here is the guide for {label} — {kind}, for {purpose}.",
      "bot.secLine": "{label} — {kind}, for {purpose}",
      "bot.header.checklist": "✅ Checklist:",
      "bot.header.fee": "💸 Fee:",
      "bot.header.office": "📍 Office:",
      "bot.header.tip": "💡 Tip:",
      "bot.header.source": "🔗 Source:",
      "bot.offerGuide": "Would you like a one-page guide? Press “See the guide.”",
      "bot.offerUpload": "Do you already have a soft copy? Upload it so you have a backup.",
      "bot.youCan": "You can do this!",
      "bot.qualifyBundle": "All right, let's get ready for {names} together.\n\nJust two questions (you can answer both in one message, for each one):\n1. New, or a renewal?\n2. What is it for — work, travel, school, or other?",
      "bot.qualifySingle": "All right, {names}.\n\nJust two questions:\n1. New, or a renewal?\n2. What is it for — work, travel, school, or other?",
      "bot.qualifyFollowup": "Thank you. For {names}, is it new or a renewal? And what is it for — work, travel, school, or other?",
      "bot.askKind": "Thank you. For {names}, is it new or a renewal?",
      "bot.askPurpose": "Thank you. For {names}, what is it for — work, travel, school, or other?",
      "bot.demoNote": "Demo mode: answers on this page come from the demo, not a live government chat. Fees and offices: always check the official page.",
      "pdf.title": "One-page guide",
      "pdf.generated": "Prepared {date}",
      "pdf.current": "Your checklist",
      "pdf.ifNew": "If this is your first time (new)",
      "pdf.ifRenewal": "If this is a renewal",
      "pdf.footer": "Kumpleto PH is an unofficial student project and is not affiliated with any government agency. Fees and offices: always check the official page.",
      "pdf.page": "Page {n} of {total}",
      "guide.pdfFail": "Could not make the PDF. You can still print the guide.",
      "bot.unclear": "I did not get that. Please type it again, for example: NBI clearance.\n\nI can help with many transactions: Passport, NBI Clearance, National ID, Driver's License, PSA Birth Certificate, SSS, PhilHealth, Pag-IBIG, TIN, Postal ID, Police or Barangay Clearance, or Voter Registration. You can also do two at once, for example: NBI and passport together.",
      "bot.needSecond": "All right, we'll do two together. What is the second transaction? Passport, NBI Clearance, National ID, Driver's License, PSA Birth Certificate, SSS, PhilHealth, Pag-IBIG, TIN, Postal ID, Police or Barangay Clearance, or Voter Registration?",
      "bot.progress": "📋 Progress: {done}/{total} ({pct}%)",
      "bot.nextUpload": "Next one you can upload: {item}.",
      "bot.backupDone": "The backup on your device is complete.",
      "bot.noList": "There is no list yet. Ask first, for example: NBI clearance.",
      "bot.noQuestion": "I did not see a question. Please type it again, for example: how do I get an NBI clearance.",
      "bot.aiFail": "I could not get a live answer. I will use the demo answer for now. Please try again later, or continue on this page.",
      "bot.sentPhoto": "(sent a photo)",
      "footer.disclaimer": "This is an unofficial student project. It is not affiliated with any government agency.",
      "footer.check": "Always check fees and offices on the official page.",
      "footer.official": "Official sources",
      "home.heroCta": "Ask now",
      "home.videoTitle": "See how it works (40s)",
      "home.videoAria": "Kumpleto PH demo video, 40 seconds",
      "home.svc.passport.title": "Passport",
      "home.svc.passport.blurb": "Travel document from the DFA. Official site: passport.gov.ph",
      "home.svc.nbi.title": "NBI Clearance",
      "home.svc.nbi.blurb": "Police clearance from the NBI. Official site: clearance.nbi.gov.ph",
      "home.svc.philsys.title": "PhilSys National ID",
      "home.svc.philsys.blurb": "National ID from PSA / PhilSys. Official site: philsys.gov.ph",
      "home.svc.voter.title": "Voter Registration",
      "home.svc.voter.blurb": "Register or update your voter record with COMELEC. Official site: comelec.gov.ph",
      "home.svc.psa.title": "PSA Birth Certificate",
      "home.svc.psa.blurb": "Birth, marriage, or CENOMAR copy from the PSA. Walk-in at an outlet or order online.",
      "home.svc.lto.title": "LTO Driver's License",
      "home.svc.lto.blurb": "Student permit, new license, or renewal from the LTO. Fees from the LTO Citizen's Charter.",
      "home.svc.sss.title": "SSS Number / UMID",
      "home.svc.sss.blurb": "Social Security number and ID. UMID is now the MySSS Card.",
      "home.svc.philhealth.title": "PhilHealth ID (PIN)",
      "home.svc.philhealth.blurb": "Health insurance membership and your PhilHealth number.",
      "home.svc.pagibig.title": "Pag-IBIG MID Number",
      "home.svc.pagibig.blurb": "Pag-IBIG Fund membership number, registered online.",
      "home.svc.tin.title": "TIN (BIR)",
      "home.svc.tin.blurb": "Tax number from the BIR. Free for first-time jobseekers.",
      "home.svc.postal.title": "Postal ID",
      "home.svc.postal.blurb": "Government ID from PHLPost. ₱550 regular, ₱650 rush.",
      "home.svc.police.title": "Police Clearance",
      "home.svc.police.blurb": "National Police Clearance from the PNP. ₱150 plus a convenience fee.",
      "home.svc.barangay.title": "Barangay Clearance",
      "home.svc.barangay.blurb": "From your barangay hall. The fee varies by barangay.",
      "home.cat.ids": "IDs & Documents",
      "home.cat.clear": "Clearances",
      "home.cat.benefits": "Benefits & Membership",
      "home.filter.label": "Find a service",
      "home.filter.placeholder": "Type to filter: birth certificate, license, SSS...",
      "home.filter.none": "No service matches. Try another word.",
      "bot.guideIntroNoKind": "All right, here is the guide for {label}, for {purpose}.",
      "home.servicesLabel": "All services",
      "home.hint": "You can ask about: Passport, National ID, Postal ID, Driver's License (LTO), PSA Birth Certificate, TIN, Voter Registration, NBI, Police or Barangay Clearance, SSS, PhilHealth, or Pag-IBIG. For two at once, go to Together.",
      "picker.close": "Keep my current language"
    },
    fil: {
      "privacy.doctitle": "Privacy at Mga Tuntunin — Kumpleto PH",
      "privacy.title": "Privacy at Mga Tuntunin",
      "privacy.updated": "Huling na-update: Disyembre 13, 2026",
      "privacy.h.privacy": "Paunawa sa privacy",
      "privacy.h.who": "Sino kami",
      "privacy.who": "Ang Kumpleto PH ay isang hindi opisyal na proyekto ng estudyante ni Whinzen Ayhon (TIP QC, BSIT). Hindi ito kaakibat ng anumang ahensya ng gobyerno.",
      "privacy.h.collect": "Ano ang kinokolekta namin",
      "privacy.collect": "Hindi kumokolekta ng personal na datos ang Kumpleto PH. Walang account, at walang tina-type ka na ipinapadala sa amin. Ginagawa ang mga sagot sa chat sa iyong browser (offline demo mode).",
      "privacy.h.device": "Ano ang nananatili sa iyong device",
      "privacy.device.intro": "May sine-save ang site sa imbakan ng iyong browser (localStorage) para naroon pa rin ito kapag bumalik ka:",
      "privacy.device.lang": "Ang pinili mong wika.",
      "privacy.device.chat": "Ang kasaysayan ng iyong chat: ang mga mensaheng tina-type mo at ang mga sagot ng bot.",
      "privacy.device.choices": "Ang mga serbisyong pinili mo, ang iyong mga sagot (bago o renewal, at para saan), at ang city o barangay na pinili o tina-type mo.",
      "privacy.device.photos": "Mga larawan ng dokumento na inilagay mo sa pahinang “Mga kopya ng documents” o sa chat, kung pinili mong i-save.",
      "privacy.device.session": "Para sa kasalukuyang tab ng browser lang, naaalala rin nito ang maliliit na tanda, tulad kung naipakita na ang paalala tungkol sa demo. Nabubura ang mga ito kapag isinara mo ang tab.",
      "privacy.device.clear": "Para burahin ito, i-delete ang site data ng site na ito sa settings ng iyong browser (“Clear site data” o “Clear browsing data”). Kapag binura mo ang naka-save na kopya sa pahinang “Mga kopya ng documents”, mabubura ang larawang iyon.",
      "privacy.device.share": "Kapag nagbahagi ka ng link ng gabay o QR code, kasama sa link ang mga serbisyo, wika, at ang city at barangay na inilagay mo, kaya makikita ito ng taong magbubukas nito.",
      "privacy.h.location": "Lokasyon",
      "privacy.location": "Opsyonal ang “Gamitin ang location ko”. Ginagamit nito ang pahintulot sa lokasyon ng iyong browser, at kinukuwenta ang iyong city sa iyong device gamit ang listahang kasama sa site. Hindi kailanman ipinapadala o sine-save ang iyong coordinates.",
      "privacy.h.third": "Mga serbisyo ng third party",
      "privacy.third.intro": "Tulad ng karamihan sa mga website, naglo-load ang site na ito ng ilang file mula sa ibang serbisyo. Maaaring matanggap ng mga serbisyong ito ang iyong IP address at impormasyon ng browser, gaya ng sa anumang website:",
      "privacy.third.github": "Naka-host ang site sa GitHub Pages.",
      "privacy.third.githubLink": "Pahayag sa Privacy ng GitHub",
      "privacy.third.fonts": "Nilo-load ng Google Fonts ang font na Poppins.",
      "privacy.third.googleLink": "Patakaran sa Privacy ng Google",
      "privacy.third.cdnjs": "Nilo-load ng cdnjs (Cloudflare) ang mga library na gumagawa ng QR code at PDF.",
      "privacy.third.cfLink": "Patakaran sa Privacy ng Cloudflare",
      "privacy.third.links": "Kapag binuksan mo ang link papunta sa opisyal na website ng ahensya, ang sariling patakaran sa privacy ng website na iyon ang masusunod.",
      "privacy.h.dpa": "Data Privacy Act",
      "privacy.dpa": "Sinusunod ng site na ito ang mga prinsipyo ng Data Privacy Act of 2012 (RA 10173): transparency, legitimate purpose, at proportionality. Kung may susunod na bersyon na mangongolekta ng personal na datos, ia-update muna ang paunawang ito bago iyon mangyari.",
      "privacy.h.contact": "Makipag-ugnayan",
      "privacy.contact": "Para sa mga tanong tungkol sa privacy, magbukas ng issue sa",
      "privacy.h.terms": "Mga tuntunin ng paggamit",
      "privacy.terms.guidance": "Para sa pangkalahatang gabay lamang ang Kumpleto PH. Hindi ito legal o opisyal na payo.",
      "privacy.terms.change": "Maaaring magbago ang bayad, requirements, at mga opisina. Laging kumpirmahin sa opisyal na pahina ng ahensya (may mga link). Ipinapakita ng mga petsang “info as of” kung kailan sinuri ang impormasyon.",
      "privacy.terms.warranty": "Walang warranty ang site. Hangga't pinapayagan ng batas, hindi mananagot ang may-akda sa anumang kawalan dahil sa pag-asa sa impormasyon.",
      "privacy.terms.nofees": "Walang bayad: hindi kailanman humihingi ng bayad ang Kumpleto PH. Hindi ito fixer o serbisyo ng appointment. Mag-ingat sa mga fixer.",
      "privacy.terms.credit": "Pag-aari ng kani-kanilang ahensya ang impormasyon ng gobyerno. Galing ang listahan ng lugar sa datos ng PSA PSGC sa pamamagitan ng open mirror (faeldon/philippines-json-maps); ang mga hangganan ng mapa nito ay mula sa NAMRIA at PSA sa pamamagitan ng OCHA COD-AB (CC BY-IGO). Ang code ay gawa ng may-akda.",
      "privacy.terms.changes": "Kapag nagbago ang mga tuntuning ito, magkakaroon ang pahinang ito ng bagong petsa ng “Huling na-update”.",
      "footer.privacy": "Privacy at Mga Tuntunin",
      "chrome.skip": "Laktawan papunta sa nilalaman",
      "chrome.back": "← Bumalik",
      "chrome.home": "Home",
      "chrome.tulong": "Tulong",
      "chrome.navLabel": "Mga page",
      "chrome.nav.home": "Home",
      "chrome.nav.chat": "Usap",
      "chrome.nav.guide": "Gabay",
      "chrome.nav.uploads": "Mga kopya",
      "chrome.nav.sabay": "Sabay-sabay",
      "chrome.nav.about": "Tungkol",
      "chrome.footer": "Demo for the Grokbot hackathon · Fees and offices: always check the official page.",
      "chrome.tulongAria": "Tulong",

      "home.title": "Kumpleto PH — Home",
      "home.h1": "Kumpleto PH",
      "home.tagline": "Kumpletuhin ang requirements bago pumila.",
      "brand.tagline": "Kumpletuhin ang requirements bago pumila.",
      "home.askLabel": "Ano ang itatanong mo?",
      "home.placeholder": "Halimbawa: paano kumuha ng NBI clearance",
      "home.askBtn": "Itanong",
      "home.micTitle": "Magsalita",
      "home.micAria": "Magsalita ng tanong",
      "home.errorEmpty": "Walang nakita akong tanong. Subukan mong i-type ulit, halimbawa: paano kumuha ng NBI clearance.",

      "chat.title": "Usap — Kumpleto PH",
      "chat.h1": "Usap",
      "chat.tagline": "Tanong mo sa sarili mong salita. Tatawag kami ng live sagot kung available; kung hindi, demo sagot ang gagamitin.",
      "chat.badgeOffline": "Offline demo mode",
      "chat.badgeLive": "Live AI",
      "chat.viewGuide": "Tingnan ang gabay",
      "chat.addCopy": "Maglagay ng kopya",
      "chat.inputLabel": "Mensahe mo",
      "chat.placeholder": "I-type dito ang sagot o tanong mo",
      "chat.send": "Ipadala",
      "chat.attachTitle": "Maglagay ng litrato",
      "chat.attachAria": "Maglagay ng litrato ng document",
      "chat.micTitle": "Magsalita",
      "chat.micAria": "Magsalita",
      "chat.hello": "Kumusta! Tanong lang, halimbawa: paano kumuha ng NBI clearance. Pwede ring sabay-sabay, halimbawa: NBI at passport sabay.",
      "chat.you": "Ikaw",
      "chat.replyTitle": "Ang sagot mo",
      "card.showDetails": "Tingnan ang detalye",
      "card.asOf": "Impormasyon as of Dec 2026",
      "share.openPhone": "Buksan sa phone",
      "share.title": "I-scan para buksan sa phone",
      "share.hint": "I-scan ang QR code gamit ang camera ng phone mo.",
      "share.copy": "Kopyahin ang link",
      "share.copied": "Nakopya",
      "share.close": "Isara",
      "chat.location": "Lugar:",
      "chat.pendingPhoto": "Naka-handa ang litrato: {name} — naka-save lang sa device mo kapag ipinadala.",
      "chat.errorEmpty": "Walang nakita akong mensahe. Subukan mong i-type ulit, halimbawa: NBI clearance.",
      "chat.errorNotImage": "Hindi ito litrato. Pumili ng larawan ng document, halimbawa isang photo ng ID.",
      "chat.errorPhoto": "Hindi ko nakuha ang litrato. Subukan mong piliin ulit ang file.",
      "chat.errorSend": "Hindi ko nakuha ’yan. Subukan mong i-type ulit, halimbawa: NBI clearance.",
      "chat.errorMicDenied": "Hindi puwedeng gamitin ang mikropono. Payagan ito sa browser, o i-type na lang ang tanong mo.",
      "chat.errorMicHear": "Hindi ko narinig ang boses mo. Subukan mong i-type ulit, halimbawa: NBI clearance.",
      "chat.qNew": "Bago pa lang",
      "chat.qRenewal": "Renewal — may dati na",
      "chat.qWork": "Para sa trabaho",
      "chat.qTravel": "Para sa travel",
      "chat.qSchool": "Para sa school",
      "chat.qOther": "Iba pa",
      "chat.forPurpose": "para sa {purpose}",

      "guide.title": "Gabay — Kumpleto PH",
      "guide.h1": "Gabay na pwedeng i-print",
      "guide.tagline": "Isang pahina: hakbang, requirements, bayad, payo, at official source.",
      "guide.empty": "Wala pang gabay. Magtanong muna, halimbawa: paano kumuha ng NBI clearance.",
      "guide.askHome": "Magtanong sa Home",
      "guide.download": "I-download ang gabay",
      "guide.print": "I-print ang gabay",
      "guide.filename": "kumpleto-ph-gabay.txt",
      "guide.sheetTagline": "Kumpletuhin ang requirements bago pumila.",
      "guide.place": "Lugar:",
      "guide.feeOfficeNote": "Bayad at opisina: laging i-check sa official page.",
      "guide.type": "Uri:",
      "guide.for": "Para sa:",
      "guide.steps": "Mga hakbang",
      "guide.needs": "Mga kailangan",
      "guide.fee": "Bayad:",
      "guide.office": "Opisina:",
      "guide.tip": "Payo:",
      "guide.source": "Source:",
      "guide.docTitle": "KUMPLETO PH — Isang-pahinang gabay",
      "guide.stepsHead": "MGA HAKBANG",
      "guide.needsHead": "MGA KAILANGAN",
      "guide.feeHead": "BAYAD",
      "guide.officeHead": "PINAKAMALAPIT NA OPISINA",
      "guide.tipHead": "PAYO",
      "guide.sourceHead": "SOURCE",
      "guide.noTx": "Wala pang napiling transaksyon. Bumalik sa Home at magtanong, halimbawa: paano kumuha ng NBI clearance.",

      "uploads.title": "Mga kopya — Kumpleto PH",
      "uploads.h1": "Mga kopya ng documents",
      "uploads.tagline": "I-upload ang litrato ng requirement. Naka-save lang sa device mo — hindi isinusong sa internet.",
      "uploads.notice": "Naka-save lang sa device mo.",
      "uploads.progressNone": "Wala pang listahan — magtanong muna sa Home o sa Usap.",
      "uploads.progress": "Naka-backup: {done} sa {total} ({pct}%)",
      "uploads.whichReq": "Aling requirement ito?",
      "uploads.choosePhoto": "Pumili ng litrato",
      "uploads.save": "I-save ang kopya",
      "uploads.savedHeading": "Mga naka-save",
      "uploads.noneSaved": "Wala pang naka-save na litrato.",
      "uploads.askFirstOption": "Magtanong muna para may listahan",
      "uploads.hasAlready": " — meron na",
      "uploads.noList": "Wala pang listahan. <a href='index.html'>Magtanong sa Home</a>, halimbawa: NBI clearance.",
      "uploads.remove": "Tanggalin",
      "uploads.errorNoList": "Wala pang listahan. Magtanong muna, halimbawa: NBI clearance.",
      "uploads.errorNoPhoto": "Walang litrato. Pumili muna ng larawan, tapos pindutin ulit ang I-save ang kopya.",
      "uploads.errorNotImage": "Hindi ito litrato. Pumili ng larawan ng document, halimbawa isang photo ng ID.",
      "uploads.errorPhoto": "Hindi ko nakuha ang litrato. Subukan mong piliin ulit ang file.",
      "uploads.previewAlt": "Preview",

      "sabay.title": "Sabay-sabay — Kumpleto PH",
      "sabay.h1": "Sabay-sabay",
      "sabay.tagline": "Pumili ng dalawang transaksyon. Isang listahan, at ang shared items ay may markang (pang-dalawa ✓).",
      "sabay.whichTwo": "Aling dalawa?",
      "sabay.kind1": "Una — bago o renewal?",
      "sabay.purpose1": "Una — para saan?",
      "sabay.kind2": "Pangalawa — bago o renewal?",
      "sabay.purpose2": "Pangalawa — para saan?",
      "sabay.cityLabel": "Saang city o barangay ka?",
      "sabay.cityPlaceholder": "Halimbawa: Quezon City",
      "sabay.showList": "Ipakita ang listahan",
      "sabay.viewGuide": "Tingnan ang gabay",
      "sabay.continueChat": "Ipagpatuloy sa Usap",
      "sabay.optNew": "Bago pa lang (unang apply)",
      "sabay.optRenewal": "Renewal (may dati na)",
      "sabay.optWork": "Trabaho",
      "sabay.optTravel": "Travel",
      "sabay.optSchool": "School",
      "sabay.optOther": "Iba pa",
      "sabay.errorTwo": "Pumili ng dalawang transaksyon, halimbawa NBI Clearance at National ID, tapos pindutin ulit ang Ipakita ang listahan.",
      "sabay.errorCity": "Pakipili ang city o munisipyo mo: gumamit ng mabilis na sagot, maghanap, o gamitin ang location mo.",

      "about.title": "Tungkol — Kumpleto PH",
      "about.h1": "Tungkol sa Kumpleto PH",
      "about.tagline": "Kumpletuhin ang requirements bago pumila.",
      "about.problemH": "Ang problema",
      "about.problem": "Maraming Pilipino ang naghahanap ng requirements sa Facebook groups at fixer posts. Doon, madalas magkakaiba ang fees, outdated ang listahan, at walang official source. Ang resulta: maling documents, sayang na pila, at pagkalito.",
      "about.solutionH": "Ang solusyon",
      "about.solution": "Ang Kumpleto PH ay isang katulong para sa maraming transaksyon: Passport, NBI Clearance, National ID, Driver's License, PSA Birth Certificate, SSS, PhilHealth, Pag-IBIG, TIN, Postal ID, Police o Barangay Clearance, at Voter Registration. Tatanungin ka ng dalawang bagay (bago o renewal, at para saan), saka ang city o barangay mo. Bibigyan ka ng maikling checklist, placeholder sa bayad at opisina, at laging may link sa official website. Hindi kami gumagawa ng fees o address.",
      "about.demoH": "Ang demo",
      "about.demo": "Sa Home, i-type ang tanong mo — halimbawa, “paano kumuha ng NBI clearance.” Sa Usap, sasagutin mo ang mabilisang tanong. Pwede kang mag-download ng isang-pahinang gabay, mag-leave ng litrato ng documents (naka-save lang sa device mo), o pumili ng dalawang transaksyon sa Sabay-sabay.",
      "about.trustH": "Bakit pwedeng pagkatiwalaan",
      "about.trust": "Ang sagot ay galing sa official sources lamang: passport.gov.ph, clearance.nbi.gov.ph, philsys.gov.ph, comelec.gov.ph, at ang official pages ng LTO, SSS, PhilHealth, Pag-IBIG, BIR, PSA, PHLPost, at PNP. Kung hindi confirmed ang amount o address, makikita mo ang “₱___ (i-check sa official page)” at ang link. Walang fixer, walang hula.",
      "about.nextH": "Ano ang susunod",
      "about.next": "Opsyonal sa susunod na phase: lobby kiosk sa harap ng mga opisina, para magamit ng mga taong walang phone o data habang naghihintay sa pila. Hindi ito parte ng one-hour build — idea lang para sa phase 2.",
      "about.askNow": "Magtanong ngayon",

      "tulong.index": "Dito mo tatanong kung ano ang kailangan para sa passport, NBI clearance, National ID, o voter registration.",
      "tulong.chat": "Dito kayo mag-uusap: sagutin ang dalawang tanong, sabihin ang siyudad mo, tapos bibigyan ka ng listahan at link sa opisyal na website.",
      "tulong.guide": "Ito ang isang-pahinang gabay mo — pwedeng i-download o i-print, at laging naka-link sa opisyal na source.",
      "tulong.uploads": "Dito mo ilalagay ang litrato ng documents mo. Naka-save lang sa device mo, hindi isinusong sa internet.",
      "tulong.sabay": "Pumili ng dalawang transaksyon para makita ang pinagsamang listahan. Ang shared items ay may markang (pang-dalawa ✓).",
      "tulong.about": "Ito ang maikling kuwento ng proyekto: ano ang problema, paano tumutulong ang bot, at bakit pwedeng pagkatiwalaan.",

      "kind.new": "bago (unang apply)",
      "kind.renewal": "renewal (may dati na)",
      "purpose.trabaho": "trabaho",
      "purpose.travel": "travel",
      "purpose.school": "school",
      "purpose.iba pa": "iba pa",
      "and": "at",
      "share.tag": "(pang-dalawa ✓)",
      "office.generic": "Pinakamalapit na opisina ng {agency} sa {place} (i-check sa official page)",
      "place.yours": "lugar mo",
      "place.heading": "Piliin ang iyong city o munisipyo",
      "place.chipOther": "Ibang city…",
      "place.useMine": "Gamitin ang location ko",
      "place.searchLabel": "Hanapin ang iyong city o munisipyo",
      "place.searchPh": "I-type para maghanap, halimbawa: Antipolo",
      "place.noResults": "Walang tugma. Suriin ang spelling o subukan ang pangalan ng probinsya.",
      "place.resultsCount": "{n} resulta. Gamitin ang pataas at pababang arrow, saka Enter.",
      "place.change": "Palitan",
      "place.brgyLabel": "Barangay (optional)",
      "place.brgyPh": "Halimbawa: San Roque",
      "place.continue": "Ituloy",
      "place.locating": "Hinahanap ang location mo…",
      "place.found": "Mukhang ang location mo ay {place}. Hindi tama? Pindutin ang Palitan.",
      "place.denied": "Naka-off ang pahintulot sa location. Ayos lang: i-type ang city mo sa search box.",
      "place.unavailable": "Hindi namin mahanap ang location mo ngayon. Pakisulat ang city mo sa search box.",
      "place.unsupported": "Hindi kayang ibahagi ng device na ito ang location. Pakisulat ang city mo.",
      "place.outside": "Wala sa listahan namin ng mga city sa Pilipinas ang lugar na iyon. Pakisulat ang city mo.",
      "place.privacy": "Sa device mo lang sinusuri ang location. Hindi namin sine-save o ipinapadala ang coordinates mo.",
      "place.loadError": "Hindi ma-load ang listahan ng mga city. Suriin ang koneksyon at subukan ulit.",
      "place.source": "Listahan ng lugar: PSA PSGC {q}",
      "place.brgyPrefix": "Brgy. {b}",
      "office.mainNearest": "Pangunahing opisina: {main} · Pinakamalapit sa {place}: gamitin ang opisyal na branch finder.",
      "office.mainOnly": "Pangunahing opisina: {main} · Pinakamalapit na branch: gamitin ang opisyal na branch finder.",
      "office.noLocatorIn": "{main} · {place}",
      "office.finder": "Opisyal na branch finder:",
      "about.places": "Listahan ng lugar: PSA PSGC 3Q 2026 (1,642 city at munisipyo). Ang “Gamitin ang location ko” ay gumagamit ng pinasimpleng hangganan mula sa NAMRIA at PSA via OCHA COD-AB (CC BY-IGO), itinugma sa PSGC codes. Sa device mo lang sinusuri ang location at hindi ito sine-save o ipinapadala.",
      "bot.locate": "Salamat. Saang city o munisipyo ka? Pumili ng mabilis na sagot, hanapin ang sa iyo, o gamitin ang location mo. Pwede mo ring idagdag ang barangay mo (optional).",

      "bot.bundleIntro": "Sige, sabay-sabay: {names}.",
      "bot.placeLine": "Lugar: {place}.",
      "bot.placeUnknown": "hindi pa naka-specify",
      "bot.guideIntro": "Sige, eto ang gabay para sa {label} — {kind}, para sa {purpose}.",
      "bot.secLine": "{label} — {kind}, para sa {purpose}",
      "bot.header.checklist": "✅ Checklist:",
      "bot.header.fee": "💸 Fee:",
      "bot.header.office": "📍 Office:",
      "bot.header.tip": "💡 Tip:",
      "bot.header.source": "🔗 Source:",
      "bot.offerGuide": "Gusto mo ng one-page gabay? Pindutin ang “Tingnan ang gabay”.",
      "bot.offerUpload": "May soft copy ka na ba? I-upload mo para may backup ka.",
      "bot.youCan": "Kaya mo ’yan!",
      "bot.qualifyBundle": "Sige, sabay-sabay tayong maghanda para sa {names}.\n\nDalawang tanong lang (pwede mong sagutin sa isang mensahe, para sa bawat isa):\n1. Bago pa lang, o renewal?\n2. Para saan — trabaho, travel, school, o iba pa?",
      "bot.qualifySingle": "Sige, {names}.\n\nDalawang tanong lang:\n1. Bago pa lang, o renewal?\n2. Para saan — trabaho, travel, school, o iba pa?",
      "bot.qualifyFollowup": "Salamat. Para sa {names}, bago pa lang o renewal? At para saan — trabaho, travel, school, o iba pa?",
      "bot.askKind": "Salamat. Para sa {names}, bago pa lang o renewal?",
      "bot.askPurpose": "Salamat. Para sa {names}, para saan — trabaho, travel, school, o iba pa?",
      "bot.demoNote": "Demo mode: ang sagot sa page na ito ay galing sa demo, hindi live na government chat. Fees at opisina: i-check palagi sa official page.",
      "pdf.title": "One-page guide",
      "pdf.generated": "Inihanda noong {date}",
      "pdf.current": "Iyong checklist",
      "pdf.ifNew": "Kung first time (bago)",
      "pdf.ifRenewal": "Kung renewal",
      "pdf.footer": "Ang Kumpleto PH ay isang unofficial student project at hindi affiliated sa anumang government agency. Fees and offices: always check the official page.",
      "pdf.page": "Pahina {n} ng {total}",
      "guide.pdfFail": "Hindi nabuo ang PDF. Pwede mo pa ring i-print ang gabay.",
      "bot.unclear": "Hindi ko nakuha ’yan. Subukan mong i-type ulit, halimbawa: NBI clearance.\n\nPwede kitang tulungan sa maraming transaksyon: Passport, NBI Clearance, National ID, Driver's License, PSA Birth Certificate, SSS, PhilHealth, Pag-IBIG, TIN, Postal ID, Police o Barangay Clearance, o Voter Registration. Pwede ring sabay-sabay, halimbawa: NBI at passport sabay.",
      "bot.needSecond": "Sige, sabay-sabay. Anong pangalawang transaksyon? Passport, NBI Clearance, National ID, Driver's License, PSA Birth Certificate, SSS, PhilHealth, Pag-IBIG, TIN, Postal ID, Police o Barangay Clearance, o Voter Registration?",
      "bot.progress": "📋 Progress: {done}/{total} ({pct}%)",
      "bot.nextUpload": "Susunod na pwedeng i-upload: {item}.",
      "bot.backupDone": "Kompleto na ang backup sa device mo.",
      "bot.noList": "Wala pang listahan. Magtanong muna, halimbawa: NBI clearance.",
      "bot.noQuestion": "Walang nakita akong tanong. Subukan mong i-type ulit, halimbawa: paano kumuha ng NBI clearance.",
      "bot.aiFail": "Hindi ko nakuha ang live sagot. Gagamitin ko muna ang demo sagot. Subukan mong i-type ulit mamaya, o tuloy lang dito sa page.",
      "bot.sentPhoto": "(nagpadala ng litrato)",
      "footer.disclaimer": "Ito ay isang unofficial na student project. Hindi ito affiliated sa anumang government agency.",
      "footer.check": "Laging i-check ang bayad at opisina sa official page.",
      "footer.official": "Mga official na source",
      "home.heroCta": "Magtanong",
      "home.videoTitle": "Tingnan kung paano ito gumagana (40s)",
      "home.videoAria": "Demo video ng Kumpleto PH, 40 segundo",
      "home.svc.passport.title": "Passport",
      "home.svc.passport.blurb": "Travel document mula sa DFA. Official site: passport.gov.ph",
      "home.svc.nbi.title": "NBI Clearance",
      "home.svc.nbi.blurb": "Clearance mula sa NBI. Official site: clearance.nbi.gov.ph",
      "home.svc.philsys.title": "PhilSys National ID",
      "home.svc.philsys.blurb": "National ID mula sa PSA / PhilSys. Official site: philsys.gov.ph",
      "home.svc.voter.title": "Voter Registration",
      "home.svc.voter.blurb": "Magparehistro o mag-update ng voter record sa COMELEC. Official site: comelec.gov.ph",
      "home.svc.psa.title": "PSA Birth Certificate",
      "home.svc.psa.blurb": "Kopya ng birth, marriage, o CENOMAR mula sa PSA. Walk-in sa outlet o mag-order online.",
      "home.svc.lto.title": "LTO Driver's License",
      "home.svc.lto.blurb": "Student permit, bagong lisensya, o renewal mula sa LTO. Ang bayad ay galing sa LTO Citizen's Charter.",
      "home.svc.sss.title": "SSS Number / UMID",
      "home.svc.sss.blurb": "Social Security number at ID. Ang UMID ay MySSS Card na ngayon.",
      "home.svc.philhealth.title": "PhilHealth ID (PIN)",
      "home.svc.philhealth.blurb": "Health insurance membership at ang PhilHealth number mo.",
      "home.svc.pagibig.title": "Pag-IBIG MID Number",
      "home.svc.pagibig.blurb": "Membership number sa Pag-IBIG Fund, online ang rehistro.",
      "home.svc.tin.title": "TIN (BIR)",
      "home.svc.tin.blurb": "Tax number mula sa BIR. Libre para sa first-time jobseekers.",
      "home.svc.postal.title": "Postal ID",
      "home.svc.postal.blurb": "Government ID mula sa PHLPost. ₱550 regular, ₱650 rush.",
      "home.svc.police.title": "Police Clearance",
      "home.svc.police.blurb": "National Police Clearance mula sa PNP. ₱150 dagdag ang convenience fee.",
      "home.svc.barangay.title": "Barangay Clearance",
      "home.svc.barangay.blurb": "Mula sa barangay hall mo. Iba-iba ang bayad kada barangay.",
      "home.cat.ids": "Mga ID at Dokumento",
      "home.cat.clear": "Mga Clearance",
      "home.cat.benefits": "Benepisyo at Membership",
      "home.filter.label": "Maghanap ng serbisyo",
      "home.filter.placeholder": "I-type para mag-filter: birth certificate, lisensya, SSS...",
      "home.filter.none": "Walang tugma. Subukan ang ibang salita.",
      "bot.guideIntroNoKind": "Sige, eto ang gabay para sa {label}, para sa {purpose}.",
      "home.servicesLabel": "Lahat ng serbisyo",
      "home.hint": "Pwede: Passport, National ID, Postal ID, Lisensya (LTO), PSA Birth Certificate, TIN, Voter Registration, NBI, Police o Barangay Clearance, SSS, PhilHealth, o Pag-IBIG. Para sa dalawa sabay, pumunta sa Sabay-sabay.",
      "picker.close": "Ituloy ang kasalukuyang wika"
    },
    ceb: {
      "privacy.doctitle": "Privacy ug Mga Termino — Kumpleto PH",
      "privacy.title": "Privacy ug Mga Termino",
      "privacy.updated": "Katapusang gi-update: Disyembre 13, 2026",
      "privacy.h.privacy": "Pahibalo sa privacy",
      "privacy.h.who": "Kinsa mi",
      "privacy.who": "Ang Kumpleto PH usa ka dili opisyal nga proyekto sa estudyante ni Whinzen Ayhon (TIP QC, BSIT). Dili kini kauban sa bisan unsang ahensya sa gobyerno.",
      "privacy.h.collect": "Unsay among gikolekta",
      "privacy.collect": "Dili mangolekta og personal nga datos ang Kumpleto PH. Walay account, ug walay imong gi-type nga ipadala kanamo. Gihimo ang mga tubag sa chat sa imong browser (offline demo mode).",
      "privacy.h.device": "Unsay magpabilin sa imong device",
      "privacy.device.intro": "Adunay gitipigan ang site sa storage sa imong browser (localStorage) aron naa pa gihapon kini inig balik nimo:",
      "privacy.device.lang": "Ang imong gipili nga pinulongan.",
      "privacy.device.chat": "Ang kasaysayan sa imong chat: ang mga mensahe nga imong gi-type ug ang mga tubag sa bot.",
      "privacy.device.choices": "Ang mga serbisyo nga imong gipili, ang imong mga tubag (bag-o o renewal, ug para sa unsa), ug ang siyudad o barangay nga imong gipili o gi-type.",
      "privacy.device.photos": "Mga hulagway sa dokumento nga imong gibutang sa panid nga “Mga kopya sa dokumento” o sa chat, kung gipili nimong tipigan.",
      "privacy.device.session": "Para lang sa kasamtangang tab sa browser, mahinumdoman usab niini ang gagmay nga timailhan, sama kung napakita na ang pahinumdom bahin sa demo. Mapapas kini inig sirado nimo sa tab.",
      "privacy.device.clear": "Aron mapapas kini, i-delete ang site data niini nga site sa settings sa imong browser (“Clear site data” o “Clear browsing data”). Kung papason nimo ang gitipigang kopya sa panid nga “Mga kopya sa dokumento”, mapapas ang maong hulagway.",
      "privacy.device.share": "Kung mopaambit ka og link sa giya o QR code, apil sa link ang mga serbisyo, pinulongan, ug ang siyudad ug barangay nga imong gibutang, mao nga makita kini sa tawo nga moabli niini.",
      "privacy.h.location": "Lokasyon",
      "privacy.location": "Opsyonal ang “Gamita ang akong location”. Gigamit niini ang pagtugot sa lokasyon sa imong browser, ug kuwentahon ang imong siyudad sa imong device gamit ang listahan nga kauban sa site. Dili gyud ipadala o tipigan ang imong coordinates.",
      "privacy.h.third": "Mga serbisyo sa third party",
      "privacy.third.intro": "Sama sa kadaghanang website, nag-load kini nga site og pipila ka file gikan sa ubang serbisyo. Mahimong madawat niini nga mga serbisyo ang imong IP address ug impormasyon sa browser, sama sa bisan unsang website:",
      "privacy.third.github": "Gi-host ang site sa GitHub Pages.",
      "privacy.third.githubLink": "Pahayag sa Privacy sa GitHub",
      "privacy.third.fonts": "Gi-load sa Google Fonts ang font nga Poppins.",
      "privacy.third.googleLink": "Palisiya sa Privacy sa Google",
      "privacy.third.cdnjs": "Gi-load sa cdnjs (Cloudflare) ang mga library nga mohimo sa QR code ug PDF.",
      "privacy.third.cfLink": "Palisiya sa Privacy sa Cloudflare",
      "privacy.third.links": "Kung ablihan nimo ang link padulong sa opisyal nga website sa ahensya, ang kaugalingong palisiya sa privacy sa maong website ang masunod.",
      "privacy.h.dpa": "Data Privacy Act",
      "privacy.dpa": "Gisunod niini nga site ang mga prinsipyo sa Data Privacy Act of 2012 (RA 10173): transparency, legitimate purpose, ug proportionality. Kung adunay umaabot nga bersyon nga mangolekta og personal nga datos, i-update una kini nga pahibalo sa dili pa kana mahitabo.",
      "privacy.h.contact": "Kontaka mi",
      "privacy.contact": "Para sa mga pangutana bahin sa privacy, pag-abli og issue sa",
      "privacy.h.terms": "Mga termino sa paggamit",
      "privacy.terms.guidance": "Para sa kinatibuk-ang giya lang ang Kumpleto PH. Dili kini legal o opisyal nga tambag.",
      "privacy.terms.change": "Mahimong mausab ang bayad, requirements, ug mga opisina. Kanunay nga kumpirmaha sa opisyal nga panid sa ahensya (naay mga link). Gipakita sa mga petsa nga “info as of” kung kanus-a gisusi ang impormasyon.",
      "privacy.terms.warranty": "Walay warranty ang site. Kutob sa gitugot sa balaod, dili manubag ang tagsulat sa bisan unsang kapildihan tungod sa pagsalig sa impormasyon.",
      "privacy.terms.nofees": "Walay bayad: dili gyud mangayo og bayad ang Kumpleto PH. Dili kini fixer o serbisyo sa appointment. Pagbantay sa mga fixer.",
      "privacy.terms.credit": "Gipanag-iya sa tagsa-tagsa ka ahensya ang impormasyon sa gobyerno. Gikan ang listahan sa lugar sa datos sa PSA PSGC pinaagi sa open mirror (faeldon/philippines-json-maps); ang mga utlanan sa mapa niini gikan sa NAMRIA ug PSA pinaagi sa OCHA COD-AB (CC BY-IGO). Ang code gihimo sa tagsulat.",
      "privacy.terms.changes": "Kung mausab kini nga mga termino, makabaton kini nga panid og bag-ong petsa sa “Katapusang gi-update”.",
      "footer.privacy": "Privacy ug Mga Termino",
      "chrome.skip": "Laktaw ngadto sa sulod",
      "chrome.back": "← Balik",
      "chrome.home": "Home",
      "chrome.tulong": "Tabang",
      "chrome.navLabel": "Mga panid",
      "chrome.nav.home": "Home",
      "chrome.nav.chat": "Istorya",
      "chrome.nav.guide": "Giya",
      "chrome.nav.uploads": "Mga kopya",
      "chrome.nav.sabay": "Dungan",
      "chrome.nav.about": "Bahin",
      "chrome.footer": "Demo for the Grokbot hackathon · Fees and offices: always check the official page.",
      "chrome.tulongAria": "Tabang",

      "home.title": "Kumpleto PH — Home",
      "home.h1": "Kumpleto PH",
      "home.tagline": "Andama ang requirements una ka molinya.",
      "brand.tagline": "Andama ang requirements una ka molinya.",
      "home.askLabel": "Unsa may imong pangutana?",
      "home.placeholder": "Pananglitan: unsaon pagkuha og NBI clearance",
      "home.askBtn": "Pangutana",
      "home.micTitle": "Sulti",
      "home.micAria": "Sulti-a ang imong pangutana",
      "home.errorEmpty": "Wala koy nakita nga pangutana. Palihog i-type pag-usab, pananglitan: unsaon pagkuha og NBI clearance.",

      "chat.title": "Istorya — Kumpleto PH",
      "chat.h1": "Istorya",
      "chat.tagline": "Pangutana sa imong kaugalingong pulong. Mogamit kami og live nga tubag kung available; kung wala, demo nga tubag ang gamiton.",
      "chat.badgeOffline": "Offline demo mode",
      "chat.badgeLive": "Live AI",
      "chat.viewGuide": "Tan-awa ang giya",
      "chat.addCopy": "Butang og kopya",
      "chat.inputLabel": "Imong mensahe",
      "chat.placeholder": "I-type dinhi ang imong tubag o pangutana",
      "chat.send": "Ipadala",
      "chat.attachTitle": "Butang og litrato",
      "chat.attachAria": "Butang og litrato sa dokumento",
      "chat.micTitle": "Sulti",
      "chat.micAria": "Sulti",
      "chat.hello": "Kumusta! Pangutana lang, pananglitan: unsaon pagkuha og NBI clearance. Pwede pud dungan, pananglitan: NBI ug passport dungan.",
      "chat.you": "Ikaw",
      "chat.replyTitle": "Imong tubag",
      "card.showDetails": "Tan-awa ang detalye",
      "card.asOf": "Impormasyon as of Dec 2026",
      "share.openPhone": "Ablihi sa phone",
      "share.title": "I-scan aron ablihan sa phone",
      "share.hint": "I-scan ang QR code gamit ang camera sa imong phone.",
      "share.copy": "Kopyaha ang link",
      "share.copied": "Nakopya",
      "share.close": "Sirado",
      "chat.location": "Lugar:",
      "chat.pendingPhoto": "Andam na ang litrato: {name} — ma-save ra sa imong device kung imong ipadala.",
      "chat.errorEmpty": "Wala koy nakita nga mensahe. Palihog i-type pag-usab, pananglitan: NBI clearance.",
      "chat.errorNotImage": "Dili kini litrato. Pagpili og hulagway sa dokumento, pananglitan litrato sa ID.",
      "chat.errorPhoto": "Wala nako makuha ang litrato. Palihog pilia pag-usab ang file.",
      "chat.errorSend": "Wala nako nakuha. Palihog i-type pag-usab, pananglitan: NBI clearance.",
      "chat.errorMicDenied": "Dili magamit ang mikropono. Renda kini sa browser, o i-type na lang ang imong pangutana.",
      "chat.errorMicHear": "Wala nako madungog ang imong tingog. Palihog i-type pag-usab, pananglitan: NBI clearance.",
      "chat.qNew": "Bag-o pa lang",
      "chat.qRenewal": "Renewal — naa na koy daan",
      "chat.qWork": "Para sa trabaho",
      "chat.qTravel": "Para sa byahe",
      "chat.qSchool": "Para sa eskwela",
      "chat.qOther": "Lain pa",
      "chat.forPurpose": "para sa {purpose}",

      "guide.title": "Giya — Kumpleto PH",
      "guide.h1": "Giya nga pwede i-print",
      "guide.tagline": "Usa ka panid: mga lakang, requirements, bayad, tambag, ug official source.",
      "guide.empty": "Wala pay giya. Pangutana una, pananglitan: unsaon pagkuha og NBI clearance.",
      "guide.askHome": "Pangutana sa Home",
      "guide.download": "I-download ang giya",
      "guide.print": "I-print ang giya",
      "guide.filename": "kumpleto-ph-giya.txt",
      "guide.sheetTagline": "Andama ang requirements una ka molinya.",
      "guide.place": "Lugar:",
      "guide.feeOfficeNote": "Bayad ug opisina: i-check gyud sa official page.",
      "guide.type": "Klase:",
      "guide.for": "Para sa:",
      "guide.steps": "Mga lakang",
      "guide.needs": "Mga kinahanglan",
      "guide.fee": "Bayad:",
      "guide.office": "Opisina:",
      "guide.tip": "Tambag:",
      "guide.source": "Source:",
      "guide.docTitle": "KUMPLETO PH — Giya nga usa ka panid",
      "guide.stepsHead": "MGA LAKANG",
      "guide.needsHead": "MGA KINAHANGLAN",
      "guide.feeHead": "BAYAD",
      "guide.officeHead": "PINAKADUOL NGA OPISINA",
      "guide.tipHead": "TAMBAG",
      "guide.sourceHead": "SOURCE",
      "guide.noTx": "Wala pay gipili nga transaksyon. Balik sa Home ug pangutana, pananglitan: unsaon pagkuha og NBI clearance.",

      "uploads.title": "Mga kopya — Kumpleto PH",
      "uploads.h1": "Mga kopya sa dokumento",
      "uploads.tagline": "I-upload ang litrato sa requirement. Ma-save ra sa imong device — dili ipadala sa internet.",
      "uploads.notice": "Ma-save ra sa imong device.",
      "uploads.progressNone": "Wala pay lista — pangutana una sa Home o sa Istorya.",
      "uploads.progress": "Naka-backup: {done} sa {total} ({pct}%)",
      "uploads.whichReq": "Asa nga requirement kining litrato?",
      "uploads.choosePhoto": "Pagpili og litrato",
      "uploads.save": "I-save ang kopya",
      "uploads.savedHeading": "Mga naka-save",
      "uploads.noneSaved": "Wala pay naka-save nga litrato.",
      "uploads.askFirstOption": "Pangutana una aron naay lista",
      "uploads.hasAlready": " — naa na",
      "uploads.noList": "Wala pay lista. <a href='index.html'>Pangutana sa Home</a>, pananglitan: NBI clearance.",
      "uploads.remove": "Kuhaa",
      "uploads.errorNoList": "Wala pay lista. Pangutana una, pananglitan: NBI clearance.",
      "uploads.errorNoPhoto": "Walay litrato. Pagpili una og hulagway, dayon pindota usab ang I-save ang kopya.",
      "uploads.errorNotImage": "Dili kini litrato. Pagpili og hulagway sa dokumento, pananglitan litrato sa ID.",
      "uploads.errorPhoto": "Wala nako makuha ang litrato. Palihog pilia pag-usab ang file.",
      "uploads.previewAlt": "Preview",

      "sabay.title": "Dungan — Kumpleto PH",
      "sabay.h1": "Dungan",
      "sabay.tagline": "Pagpili og duha ka transaksyon. Usa ka lista, ug ang shared items naay marka nga (para sa duha ✓).",
      "sabay.whichTwo": "Asa nga duha?",
      "sabay.kind1": "Una — bag-o o renewal?",
      "sabay.purpose1": "Una — para unsa?",
      "sabay.kind2": "Ikaduha — bag-o o renewal?",
      "sabay.purpose2": "Ikaduha — para unsa?",
      "sabay.cityLabel": "Asa nga city o barangay ka?",
      "sabay.cityPlaceholder": "Pananglitan: Quezon City",
      "sabay.showList": "Ipakita ang lista",
      "sabay.viewGuide": "Tan-awa ang giya",
      "sabay.continueChat": "Padayon sa Istorya",
      "sabay.optNew": "Bag-o pa lang (unang apply)",
      "sabay.optRenewal": "Renewal (naa nay daan)",
      "sabay.optWork": "Trabaho",
      "sabay.optTravel": "Byahe",
      "sabay.optSchool": "Eskwela",
      "sabay.optOther": "Lain pa",
      "sabay.errorTwo": "Pagpili og duha ka transaksyon, pananglitan NBI Clearance ug National ID, dayon pindota usab ang Ipakita ang lista.",
      "sabay.errorCity": "Palihog pili-a ang imong siyudad o munisipyo: gamita ang dali nga pili, pangitaa, o gamita ang imong location.",

      "about.title": "Bahin — Kumpleto PH",
      "about.h1": "Bahin sa Kumpleto PH",
      "about.tagline": "Andama ang requirements una ka molinya.",
      "about.problemH": "Ang problema",
      "about.problem": "Daghang Pilipino ang nangita og requirements sa Facebook groups ug fixer posts. Kasagaran lahi-lahi ang fees, daan na ang lista, ug walay official source. Ang resulta: sayop nga dokumento, sayang nga pila, ug kalibog.",
      "about.solutionH": "Ang solusyon",
      "about.solution": "Ang Kumpleto PH usa ka katabang para sa daghang transaksyon: Passport, NBI Clearance, National ID, Driver's License, PSA Birth Certificate, SSS, PhilHealth, Pag-IBIG, TIN, Postal ID, Police o Barangay Clearance, ug Voter Registration. Mangutana kini og duha (bag-o o renewal, ug para unsa), dayon sa imong city o barangay. Hatagan ka og mubong lista, placeholder sa bayad ug opisina, ug kanunay nay link sa official website. Dili mi maghimo og fees o address.",
      "about.demoH": "Ang demo",
      "about.demo": "Sa Home, i-type ang imong pangutana — pananglitan, “unsaon pagkuha og NBI clearance.” Sa Istorya, tubagon nimo ang mubong pangutana. Pwede nimo i-download ang giya nga usa ka panid, butangan og litrato ang imong dokumento (ma-save ra sa imong device), o pagpili og duha ka transaksyon sa Dungan.",
      "about.trustH": "Ngano katuohan kini",
      "about.trust": "Ang tubag gikan ra sa official sources: passport.gov.ph, clearance.nbi.gov.ph, philsys.gov.ph, comelec.gov.ph, ug ang official pages sa LTO, SSS, PhilHealth, Pag-IBIG, BIR, PSA, PHLPost, ug PNP. Kung wala pa ma-confirm ang amount o address, makita nimo ang “₱___ (i-check sa official page)” ug ang link. Walay fixer, walay tana-tana.",
      "about.nextH": "Unsa ang sunod",
      "about.next": "Opsyonal sa sunod nga phase: lobby kiosk sa atubangan sa mga opisina, para magamit sa mga tawo nga walay phone o data samtang naghulat sa pila. Dili kini parte sa one-hour build — idea lang kini para sa phase 2.",
      "about.askNow": "Pangutana karon",

      "tulong.index": "Dinhi ka mangutana unsay gikinahanglan para sa passport, NBI clearance, National ID, o voter registration.",
      "tulong.chat": "Dinhi mo mag-istorya: tubaga ang duha ka pangutana, isulti ang imong siyudad, dayon hatagan ka og lista ug link sa official nga website.",
      "tulong.guide": "Kini ang imong giya nga usa ka panid — pwede i-download o i-print, ug kanunay nay link sa official source.",
      "tulong.uploads": "Dinhi nimo ibutang ang litrato sa imong dokumento. Ma-save ra sa imong device, dili ipadala sa internet.",
      "tulong.sabay": "Pagpili og duha ka transaksyon aron makita ang hiniusang lista. Ang shared items naay marka nga (para sa duha ✓).",
      "tulong.about": "Kini ang mubong istorya sa proyekto: unsay problema, unsaon pagtabang sa bot, ug ngano katuohan kini.",

      "kind.new": "bag-o (unang apply)",
      "kind.renewal": "renewal (naa nay daan)",
      "purpose.trabaho": "trabaho",
      "purpose.travel": "byahe",
      "purpose.school": "eskwela",
      "purpose.iba pa": "lain pa",
      "and": "ug",
      "share.tag": "(para sa duha ✓)",
      "office.generic": "Pinakaduol nga opisina sa {agency} sa {place} (i-check sa official page)",
      "place.yours": "imong lugar",
      "place.heading": "Pili-a ang imong siyudad o munisipyo",
      "place.chipOther": "Lain nga siyudad…",
      "place.useMine": "Gamita ang akong location",
      "place.searchLabel": "Pangitaa ang imong siyudad o munisipyo",
      "place.searchPh": "I-type aron mangita, pananglitan: Antipolo",
      "place.noResults": "Walay motakdo. Susiha ang spelling o sulayi ang ngalan sa probinsya.",
      "place.resultsCount": "{n} resulta. Gamita ang pataas ug paubos nga arrow, unya Enter.",
      "place.change": "Usba",
      "place.brgyLabel": "Barangay (optional)",
      "place.brgyPh": "Pananglitan: San Roque",
      "place.continue": "Padayon",
      "place.locating": "Gipangita ang imong location…",
      "place.found": "Ang imong location murag {place}. Dili sakto? Pindota ang Usba.",
      "place.denied": "Wala gipaabot ang pagtugot sa location. Okay ra: i-type ang imong siyudad sa search box.",
      "place.unavailable": "Dili namo makit-an ang imong location karon. Palihog i-type ang imong siyudad sa search box.",
      "place.unsupported": "Dili makabahin sa location kini nga device. Palihog i-type ang imong siyudad.",
      "place.outside": "Wala sa among listahan sa mga siyudad sa Pilipinas ang lugar nga kana. Palihog i-type ang imong siyudad.",
      "place.privacy": "Sa imong device ra gisusi ang location. Dili namo i-save o ipadala ang imong coordinates.",
      "place.loadError": "Dili ma-load ang listahan sa mga siyudad. Susiha ang koneksyon ug sulayi pag-usab.",
      "place.source": "Listahan sa lugar: PSA PSGC {q}",
      "place.brgyPrefix": "Brgy. {b}",
      "office.mainNearest": "Main nga opisina: {main} · Pinakaduol sa {place}: gamita ang opisyal nga branch finder.",
      "office.mainOnly": "Main nga opisina: {main} · Pinakaduol nga branch: gamita ang opisyal nga branch finder.",
      "office.noLocatorIn": "{main} · {place}",
      "office.finder": "Opisyal nga branch finder:",
      "about.places": "Listahan sa lugar: PSA PSGC 3Q 2026 (1,642 ka siyudad ug munisipyo). Ang “Gamita ang akong location” naggamit og gipasimple nga utlanan gikan sa NAMRIA ug PSA pinaagi sa OCHA COD-AB (CC BY-IGO), gitugma sa PSGC codes. Sa imong device ra gisusi ang location ug dili kini i-save o ipadala.",
      "bot.locate": "Salamat. Asa nga siyudad o munisipyo ka? Pili og dali nga tubag, pangitaa ang imo, o gamita ang imong location. Pwede sab nimo dugangan ang imong barangay (optional).",

      "bot.bundleIntro": "Sige, dungan nato: {names}.",
      "bot.placeLine": "Lugar: {place}.",
      "bot.placeUnknown": "wala pa naka-specify",
      "bot.guideIntro": "Sige, ani ang giya para sa {label} — {kind}, para sa {purpose}.",
      "bot.secLine": "{label} — {kind}, para sa {purpose}",
      "bot.header.checklist": "✅ Checklist:",
      "bot.header.fee": "💸 Fee:",
      "bot.header.office": "📍 Office:",
      "bot.header.tip": "💡 Tip:",
      "bot.header.source": "🔗 Source:",
      "bot.offerGuide": "Gusto ka og giya nga usa ka panid? Pindota ang “Tan-awa ang giya.”",
      "bot.offerUpload": "Naa na bay soft copy? I-upload aron naa kay backup.",
      "bot.youCan": "Kaya nimo ni!",
      "bot.qualifyBundle": "Sige, andamon nato dungan ang {names}.\n\nDuha ra ka pangutana (pwede nimo tubagon sa usa ka mensahe, para sa matag usa):\n1. Bag-o pa lang, o renewal?\n2. Para unsa — trabaho, byahe, eskwela, o lain pa?",
      "bot.qualifySingle": "Sige, {names}.\n\nDuha ra ka pangutana:\n1. Bag-o pa lang, o renewal?\n2. Para unsa — trabaho, byahe, eskwela, o lain pa?",
      "bot.qualifyFollowup": "Salamat. Para sa {names}, bag-o pa lang o renewal? Ug para unsa — trabaho, byahe, eskwela, o lain pa?",
      "bot.askKind": "Salamat. Para sa {names}, bag-o pa lang o renewal?",
      "bot.askPurpose": "Salamat. Para sa {names}, para unsa — trabaho, byahe, eskwela, o lain pa?",
      "bot.demoNote": "Demo mode: ang tubag niini nga panid gikan sa demo, dili live nga government chat. Fees ug opisina: i-check kanunay sa official page.",
      "pdf.title": "One-page guide",
      "pdf.generated": "Giandam kaniadtong {date}",
      "pdf.current": "Imong checklist",
      "pdf.ifNew": "Kung first time (bag-o)",
      "pdf.ifRenewal": "Kung renewal",
      "pdf.footer": "Ang Kumpleto PH usa ka unofficial student project ug wala affiliated sa bisan unsang government agency. Fees and offices: always check the official page.",
      "pdf.page": "Pahina {n} sa {total}",
      "guide.pdfFail": "Wala mahimo ang PDF. Mahimo pa nimo i-print ang giya.",
      "bot.unclear": "Wala nako nakuha. Palihog i-type pag-usab, pananglitan: NBI clearance.\n\nMatabangan tika sa daghang transaksyon: Passport, NBI Clearance, National ID, Driver's License, PSA Birth Certificate, SSS, PhilHealth, Pag-IBIG, TIN, Postal ID, Police o Barangay Clearance, o Voter Registration. Pwede pud dungan, pananglitan: NBI ug passport dungan.",
      "bot.needSecond": "Sige, dungan. Unsa ang ikaduhang transaksyon? Passport, NBI Clearance, National ID, Driver's License, PSA Birth Certificate, SSS, PhilHealth, Pag-IBIG, TIN, Postal ID, Police o Barangay Clearance, o Voter Registration?",
      "bot.progress": "📋 Progress: {done}/{total} ({pct}%)",
      "bot.nextUpload": "Sunod nga pwede nimo i-upload: {item}.",
      "bot.backupDone": "Kompleto na ang backup sa imong device.",
      "bot.noList": "Wala pay lista. Pangutana una, pananglitan: NBI clearance.",
      "bot.noQuestion": "Wala koy nakita nga pangutana. Palihog i-type pag-usab, pananglitan: unsaon pagkuha og NBI clearance.",
      "bot.aiFail": "Wala nako makuha ang live nga tubag. Gamiton sa una ang demo nga tubag. Sulayi pag-usab unya, o padayon lang niini nga panid.",
      "bot.sentPhoto": "(nagpadala og litrato)",
      "footer.disclaimer": "Kini usa ka unofficial nga student project. Wala kini affiliated sa bisan unsang government agency.",
      "footer.check": "I-check gyud ang bayad ug opisina sa official page.",
      "footer.official": "Mga official nga source",
      "home.heroCta": "Pangutana karon",
      "home.videoTitle": "Tan-awa kung giunsa kini paglihok (40s)",
      "home.videoAria": "Demo video sa Kumpleto PH, 40 segundos",
      "home.svc.passport.title": "Passport",
      "home.svc.passport.blurb": "Travel document gikan sa DFA. Official site: passport.gov.ph",
      "home.svc.nbi.title": "NBI Clearance",
      "home.svc.nbi.blurb": "Clearance gikan sa NBI. Official site: clearance.nbi.gov.ph",
      "home.svc.philsys.title": "PhilSys National ID",
      "home.svc.philsys.blurb": "National ID gikan sa PSA / PhilSys. Official site: philsys.gov.ph",
      "home.svc.voter.title": "Voter Registration",
      "home.svc.voter.blurb": "Pagrehistro o pag-update sa voter record sa COMELEC. Official site: comelec.gov.ph",
      "home.svc.psa.title": "PSA Birth Certificate",
      "home.svc.psa.blurb": "Kopya sa birth, marriage, o CENOMAR gikan sa PSA. Walk-in sa outlet o mag-order online.",
      "home.svc.lto.title": "LTO Driver's License",
      "home.svc.lto.blurb": "Student permit, bag-ong lisensya, o renewal gikan sa LTO. Ang bayad gikan sa LTO Citizen's Charter.",
      "home.svc.sss.title": "SSS Number / UMID",
      "home.svc.sss.blurb": "Social Security number ug ID. Ang UMID kay MySSS Card na karon.",
      "home.svc.philhealth.title": "PhilHealth ID (PIN)",
      "home.svc.philhealth.blurb": "Health insurance membership ug imong PhilHealth number.",
      "home.svc.pagibig.title": "Pag-IBIG MID Number",
      "home.svc.pagibig.blurb": "Membership number sa Pag-IBIG Fund, online ang rehistro.",
      "home.svc.tin.title": "TIN (BIR)",
      "home.svc.tin.blurb": "Tax number gikan sa BIR. Libre para sa first-time jobseekers.",
      "home.svc.postal.title": "Postal ID",
      "home.svc.postal.blurb": "Government ID gikan sa PHLPost. ₱550 regular, ₱650 rush.",
      "home.svc.police.title": "Police Clearance",
      "home.svc.police.blurb": "National Police Clearance gikan sa PNP. ₱150 dugang ang convenience fee.",
      "home.svc.barangay.title": "Barangay Clearance",
      "home.svc.barangay.blurb": "Gikan sa imong barangay hall. Lahi-lahi ang bayad kada barangay.",
      "home.cat.ids": "Mga ID ug Dokumento",
      "home.cat.clear": "Mga Clearance",
      "home.cat.benefits": "Benepisyo ug Membership",
      "home.filter.label": "Pangitaa ang serbisyo",
      "home.filter.placeholder": "I-type aron mag-filter: birth certificate, lisensya, SSS...",
      "home.filter.none": "Walay motakdo. Sulayi ang lain nga pulong.",
      "bot.guideIntroNoKind": "Sige, ani ang giya para sa {label}, para sa {purpose}.",
      "home.servicesLabel": "Tanang serbisyo",
      "home.hint": "Pwede: Passport, National ID, Postal ID, Lisensya (LTO), PSA Birth Certificate, TIN, Voter Registration, NBI, Police o Barangay Clearance, SSS, PhilHealth, o Pag-IBIG. Kung duha ka transaksyon, adto sa Dungan.",
      "picker.close": "Padayon sa kasamtangang pinulongan"
    }
  };

  /* Taglish is the bot's default voice: Filipino + English, short and warm. */
  DICT.tgl = {};
  Object.keys(DICT.fil).forEach(function (k) { DICT.tgl[k] = DICT.fil[k]; });
  var TAGLISH = {
    "privacy.doctitle": "Privacy & Terms — Kumpleto PH",
    "privacy.title": "Privacy & Terms",
    "privacy.updated": "Last updated: December 13, 2026",
    "privacy.h.privacy": "Privacy notice",
    "privacy.h.who": "Sino kami",
    "privacy.who": "Ang Kumpleto PH ay unofficial student project ni Whinzen Ayhon (TIP QC, BSIT). Hindi ito affiliated sa kahit anong government agency.",
    "privacy.h.collect": "Ano ang kinokolekta namin",
    "privacy.collect": "Hindi kumokolekta ng personal data ang Kumpleto PH. Walang accounts, at walang tina-type ka na ipinapadala sa amin. Ginagawa ang chat answers sa browser mo (offline demo mode).",
    "privacy.h.device": "Ano ang nananatili sa device mo",
    "privacy.device.intro": "May sine-save ang site sa storage ng browser mo (localStorage) para nandoon pa rin kapag bumalik ka:",
    "privacy.device.lang": "Ang pinili mong language.",
    "privacy.device.chat": "Ang chat history mo: ang mga message na tina-type mo at ang mga sagot ng bot.",
    "privacy.device.choices": "Ang mga service na pinili mo, ang mga sagot mo (bago o renewal, at para saan), at ang city o barangay na pinili o tina-type mo.",
    "privacy.device.photos": "Mga photo ng documents na nilagay mo sa pahinang “Mga kopya ng documents” o sa chat, kung pinili mong i-save.",
    "privacy.device.session": "Para sa kasalukuyang browser tab lang, may naaalala rin itong maliliit na flags, tulad kung naipakita na ang demo note. Nabubura ang mga ito kapag isinara mo ang tab.",
    "privacy.device.clear": "Para burahin ito, i-delete ang site data ng site na ito sa browser settings mo (“Clear site data” o “Clear browsing data”). Kapag dinelete mo ang saved copy sa pahinang “Mga kopya ng documents”, mabubura ang photo na iyon.",
    "privacy.device.share": "Kapag nag-share ka ng guide link o QR code, kasama sa link ang mga service, language, at ang city at barangay na nilagay mo, kaya makikita ito ng taong magbubukas nito.",
    "privacy.h.location": "Location",
    "privacy.location": "Opsyonal ang “Use my location”. Ginagamit nito ang location permission ng browser mo, at kinukwenta ang city mo sa device mo gamit ang listahan na kasama sa site. Hindi kailanman ipinapadala o sine-save ang coordinates mo.",
    "privacy.h.third": "Third-party services",
    "privacy.third.intro": "Tulad ng karamihan sa websites, naglo-load ang site na ito ng ilang files mula sa ibang services. Maaaring matanggap ng mga service na ito ang IP address at browser info mo, gaya ng sa kahit anong website:",
    "privacy.third.github": "Naka-host ang site sa GitHub Pages.",
    "privacy.third.githubLink": "GitHub Privacy Statement",
    "privacy.third.fonts": "Nilo-load ng Google Fonts ang Poppins font.",
    "privacy.third.googleLink": "Google Privacy Policy",
    "privacy.third.cdnjs": "Nilo-load ng cdnjs (Cloudflare) ang mga library na gumagawa ng QR code at PDF.",
    "privacy.third.cfLink": "Cloudflare Privacy Policy",
    "privacy.third.links": "Kapag binuksan mo ang link papunta sa official website ng agency, ang privacy rules ng website na iyon ang masusunod.",
    "privacy.h.dpa": "Data Privacy Act",
    "privacy.dpa": "Sinusunod ng site na ito ang mga prinsipyo ng Data Privacy Act of 2012 (RA 10173): transparency, legitimate purpose, at proportionality. Kung may future version na kokolekta ng personal data, ia-update muna ang notice na ito bago iyon mangyari.",
    "privacy.h.contact": "Contact",
    "privacy.contact": "Para sa mga tanong tungkol sa privacy, mag-open ng issue sa",
    "privacy.h.terms": "Terms of use",
    "privacy.terms.guidance": "Para sa general guidance lang ang Kumpleto PH. Hindi ito legal o official na payo.",
    "privacy.terms.change": "Pwedeng magbago ang fees, requirements, at offices. Laging i-confirm sa official page ng agency (may mga link). Ipinapakita ng “info as of” dates kung kailan na-check ang impormasyon.",
    "privacy.terms.warranty": "Walang warranty ang site. Hangga't pinapayagan ng batas, hindi mananagot ang author sa anumang lugi mula sa pag-asa sa impormasyon.",
    "privacy.terms.nofees": "Walang bayad: hindi kailanman humihingi ng bayad ang Kumpleto PH. Hindi ito fixer o appointment service. Mag-ingat sa mga fixer.",
    "privacy.terms.credit": "Pag-aari ng kani-kanilang agencies ang government information. Galing ang location list sa PSA PSGC data sa pamamagitan ng open mirror (faeldon/philippines-json-maps); ang map boundaries nito ay mula sa NAMRIA at PSA via OCHA COD-AB (CC BY-IGO). Ang code ay gawa ng author.",
    "privacy.terms.changes": "Kapag nagbago ang mga terms na ito, magkakaroon ang page na ito ng bagong “Last updated” date.",
    "footer.privacy": "Privacy & Terms",
    "bot.demoNote": "Demo mode: ang sagot sa page na ito ay galing sa demo, hindi live na government chat. Fees at offices: i-check palagi sa official page.",
    "home.tagline": "Requirements bago pumila.",
    "brand.tagline": "Requirements bago pumila.",
    "guide.sheetTagline": "Requirements bago pumila.",
    "about.tagline": "Requirements bago pumila.",
    "home.askLabel": "Ano ang itatanong mo?",
    "home.placeholder": "Halimbawa: paano kumuha ng NBI clearance",
    "home.askBtn": "Itanong",
    "home.heroCta": "Magtanong",
    "home.videoTitle": "Tingnan kung paano ito gumagana (40s)",
    "home.videoAria": "Demo video ng Kumpleto PH, 40 segundo",
    "home.hint": "Pwede: Passport, National ID, Postal ID, Lisensya (LTO), PSA Birth Certificate, TIN, Voter Registration, NBI, Police o Barangay Clearance, SSS, PhilHealth, o Pag-IBIG. Para sa dalawa sabay, pumunta sa Sabay-sabay.",
    "home.servicesLabel": "Lahat ng serbisyo",
    "chat.tagline": "Tanong mo sa Taglish o sa sarili mong salita. Tatawag kami ng live sagot kung available; kung hindi, demo sagot ang gagamitin.",
    "chat.h1": "Usap",
    "chat.viewGuide": "Tingnan ang gabay",
    "chat.addCopy": "Maglagay ng kopya",
    "chat.hello": "Kumusta! Tanong lang, halimbawa: paano kumuha ng NBI clearance. Pwede ring sabay-sabay, halimbawa: NBI at passport sabay.",
    "chat.qNew": "New — bago pa lang",
    "chat.qRenewal": "Renewal — may dati na",
    "chat.qWork": "Para sa trabaho",
    "chat.qTravel": "Para sa travel",
    "chat.qSchool": "Para sa school",
    "chat.qOther": "Iba pa",
    "bot.header.checklist": "✅ Checklist:",
    "bot.header.fee": "💸 Fee:",
    "bot.header.office": "📍 Office:",
    "bot.header.tip": "💡 Tip:",
    "bot.header.source": "🔗 Source:",
    "bot.youCan": "Kaya mo ’yan!",
    "bot.offerGuide": "Gusto mo ng one-page gabay? Pindutin ang “Tingnan ang gabay”.",
    "bot.offerUpload": "May soft copy ka na ba? I-upload mo para may backup ka.",
    "bot.qualifyBundle": "Sige, sabay-sabay tayong maghanda para sa {names}.\n\nDalawang tanong lang (pwede mong sagutin sa isang mensahe, para sa bawat isa):\n1. New o renewal?\n2. Para saan — trabaho, travel, school, o iba pa?",
    "bot.qualifySingle": "Sige, {names}.\n\nDalawang tanong lang:\n1. New o renewal?\n2. Para saan — trabaho, travel, school, o iba pa?",
    "footer.disclaimer": "Ito ay unofficial student project — hindi affiliated sa kahit anong government agency.",
    "footer.check": "Laging i-check ang fees at offices sa official page.",
    "footer.official": "Official sources",
    "picker.close": "Ituloy ang current na language"
  };
  Object.keys(TAGLISH).forEach(function (k) { DICT.tgl[k] = TAGLISH[k]; });

  /* Localized section headers for the live AI and the offline card (bodies may stay Taglish). */
  var SECTION_HEADERS = {
    en: { checklist: "✅ Checklist:", fee: "💸 Fee:", office: "📍 Office:", tip: "💡 Tip:", source: "🔗 Source:" },
    fil: { checklist: "✅ Mga kailangan:", fee: "💸 Bayad:", office: "📍 Opisina:", tip: "💡 Payo:", source: "🔗 Source:" },
    tgl: { checklist: "✅ Checklist:", fee: "💸 Fee:", office: "📍 Office:", tip: "💡 Tip:", source: "🔗 Source:" },
    ceb: { checklist: "✅ Mga kinahanglan:", fee: "💸 Bayad:", office: "📍 Opisina:", tip: "💡 Tambag:", source: "🔗 Source:" }
  };

  var LANG_NAMES = { en: "English", tgl: "Taglish", fil: "Filipino (Tagalog)", ceb: "Bisaya (Cebuano)" };

  function readStored() {
    try {
      var v = localStorage.getItem(STORAGE_KEY);
      if (SUPPORTED.indexOf(v) !== -1) return v;
    } catch (e) {}
    return null;
  }

  var current = readStored();

  function applyQueryLang() {
    try {
      var params = new URLSearchParams(location.search);
      if (!params.has("lang")) return;
      var q = params.get("lang");
      if (SUPPORTED.indexOf(q) !== -1) {
        current = q;
        try { localStorage.setItem(STORAGE_KEY, q); } catch (e) {}
      } else if (!q || q === "pick") {
        current = null;
        try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
      }
    } catch (e) {}
  }
  applyQueryLang();

  function t(key, vars) {
    var lang = current || "tgl";
    var table = DICT[lang] || DICT.tgl || DICT.fil;
    var s = table[key];
    if (s == null && DICT.en) s = DICT.en[key];
    if (s == null) s = key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.split("{" + k + "}").join(vars[k] == null ? "" : String(vars[k]));
      });
    }
    return s;
  }

  function apply(root) {
    root = root || document;
    if (current) {
      document.documentElement.lang = HTML_LANG[current] || current;
    }
    root.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (!key) return;
      if (el.tagName === "TITLE") {
        document.title = t(key);
        el.textContent = t(key);
        return;
      }
      el.textContent = t(key);
    });
    root.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (key) el.innerHTML = t(key);
    });
    root.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (key) el.setAttribute("placeholder", t(key));
    });
    root.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (key) el.setAttribute("aria-label", t(key));
    });
    root.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-title");
      if (key) el.setAttribute("title", t(key));
    });
  }

  function buildPicker() {
    if (document.getElementById("lang-screen")) return;
    var wrap = document.createElement("div");
    wrap.id = "lang-screen";
    wrap.className = "lang-screen";
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.setAttribute("aria-labelledby", "lang-screen-title");
    wrap.hidden = true;
    wrap.innerHTML =
      '<div class="flag-bar" aria-hidden="true"><span class="b"></span><span class="r"></span><span class="y"></span></div>' +
      '<div class="lang-screen-inner">' +
      '<h1 id="lang-screen-title">Kumpleto PH</h1>' +
      '<div class="lang-greet">' +
      "<p>Welcome.</p>" +
      "<p>Maligayang pagdating.</p>" +
      "<p>Maayong pag-abot.</p>" +
      "</div>" +
      '<div class="lang-ask">' +
      "<p>What language do you prefer?</p>" +
      "<p>Anong wika ang gusto mo?</p>" +
      "<p>Unsa nga pinulongan ang imong gusto?</p>" +
      "</div>" +
      '<div class="lang-choices">' +
      '<button type="button" class="lang-choice" data-lang="en"><span class="lang-code">EN</span>English</button>' +
      '<button type="button" class="lang-choice is-recommended" data-lang="tgl"><span class="lang-code">TL</span>Taglish<span class="lang-sub">Tagalog + English</span><span class="lang-badge">Recommended · Rekomendado</span></button>' +
      '<button type="button" class="lang-choice" data-lang="fil"><span class="lang-code">FIL</span>Filipino <span class="lang-sub">(Tagalog)</span></button>' +
      '<button type="button" class="lang-choice" data-lang="ceb"><span class="lang-code">CEB</span>Bisaya <span class="lang-sub">(Cebuano)</span></button>' +
      "</div>" +
      "</div>";
    document.body.appendChild(wrap);
    wrap.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-lang]");
      if (!btn) return;
      setLang(btn.getAttribute("data-lang"));
    });
  }

  function showPicker(reopen) {
    buildPicker();
    var screen = document.getElementById("lang-screen");
    if (!screen) return;
    screen.hidden = false;
    document.body.classList.add("lang-picking");
    var inner = screen.querySelector(".lang-screen-inner");
    var close = document.getElementById("lang-close");
    if (reopen && current) {
      if (!close && inner) {
        close = document.createElement("button");
        close.type = "button";
        close.className = "btn lang-close";
        close.id = "lang-close";
        close.addEventListener("click", function () { hidePicker(); });
        inner.appendChild(close);
      }
      if (close) {
        close.textContent = t("picker.close");
        close.hidden = false;
      }
    } else if (close) {
      close.remove();
    }
    var first = screen.querySelector(".lang-choice.is-recommended") || screen.querySelector(".lang-choice");
    if (first) first.focus();
  }

  function hidePicker() {
    var screen = document.getElementById("lang-screen");
    if (screen) screen.hidden = true;
    document.body.classList.remove("lang-picking");
  }

  function setLang(code) {
    if (SUPPORTED.indexOf(code) === -1) return;
    current = code;
    try { localStorage.setItem(STORAGE_KEY, code); } catch (e) {}
    hidePicker();
    apply(document);
    window.dispatchEvent(new CustomEvent("rb:langchange", { detail: { lang: code } }));
  }

  function bindLangButton() {
    var btn = document.getElementById("btn-lang");
    if (!btn || btn.getAttribute("data-bound") === "1") return;
    btn.setAttribute("data-bound", "1");
    btn.addEventListener("click", function () { showPicker(true); });
  }

  function speechLang() {
    return SPEECH_LANG[current || "tgl"] || "fil-PH";
  }

  function speechFallback() {
    return SPEECH_FALLBACK[current || "tgl"] || "en-PH";
  }

  function languagePromptAddOn() {
    var lang = current || "fil";
    var headers = SECTION_HEADERS[lang] || SECTION_HEADERS.fil;
    var name = LANG_NAMES[lang];
    var speak =
      lang === "en"
        ? "Reply in simple, short English (not Taglish). Stay warm and brief, like a helpful attendant."
        : lang === "ceb"
        ? "Reply in simple, commonly understood Cebuano (Bisaya). Keep sentences short and warm. Official names may stay in English."
        : lang === "fil"
        ? "Reply in simple Filipino (Tagalog). Short and warm, like a helpful kuya or ate. Official names may stay in English. You may keep a little Taglish if the user writes that way, but prefer clear Filipino."
        : "Reply in short, warm Taglish (a natural mix of Tagalog and English), like a helpful kuya or ate who knows the process. You are the Kumpleto PH assistant. Official names may stay in English.";
    return (
      "\n\nLANGUAGE (required)\n" +
      "The user chose: " + name + ".\n" +
      speak + "\n" +
      "Do not invent fees, addresses, office hours, or requirements. Keep placeholders exactly as ₱___ (i-check sa official page) and “i-check sa official page” / “i-check sa official site”.\n" +
      "Use these section headers in your answers:\n" +
      "  " + headers.checklist + "\n" +
      "  " + headers.fee + "\n" +
      "  " + headers.office + "\n" +
      "  " + headers.tip + "\n" +
      "  " + headers.source + "\n"
    );
  }

  function init() {
    try {
      var params = new URLSearchParams(location.search);
      if (params.has("lang")) {
        var q = params.get("lang");
        if (SUPPORTED.indexOf(q) !== -1) {
          current = q;
          try { localStorage.setItem(STORAGE_KEY, q); } catch (e) {}
        } else if (!q || q === "pick") {
          current = null;
          try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
        }
      }
    } catch (e) {}
    buildPicker();
    bindLangButton();
    if (!current) {
      showPicker(false);
    } else {
      apply(document);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.I18N = {
    t: t,
    getLang: function () { return current; },
    hasLang: function () { return !!current; },
    setLang: setLang,
    apply: apply,
    showPicker: showPicker,
    hidePicker: hidePicker,
    speechLang: speechLang,
    speechFallback: speechFallback,
    languagePromptAddOn: languagePromptAddOn,
    sectionHeaders: function () { return SECTION_HEADERS[current || "fil"] || SECTION_HEADERS.fil; },
    langName: function () { return LANG_NAMES[current || "fil"]; },
    bindLangButton: bindLangButton,
    STORAGE_KEY: STORAGE_KEY
  };
})();
