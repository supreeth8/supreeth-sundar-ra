import './style.css';

const i18n = {
  en: {
    skip: 'Skip to content',
    'nav.coverage': 'Coverage',
    'nav.frameworks': 'Frameworks',
    'nav.memos': 'Memos',
    'nav.about': 'About',
    'nav.disclosures': 'Disclosures',
    'nav.clientAccess': 'Client Access',
    'status.reg': 'SEBI Reg. No: INH0000XXXXX',
    'hero.sub': 'Equity Research & Capital Allocation',
    'hero.micro': 'Primary fundamental research, built on forensic data',
    'hero.thesis.hi':
      'Independent equity research focused on capital structure, cash conversion, and forensic accounting signals.',
    'hero.thesis.lo':
      ' Coverage is published as memos—not tips—with a documented process from filing review to valuation framework.',
    'hero.coverageFocus': 'Coverage & Focus',
    'meta.universe': 'Universe',
    'meta.universeVal': 'Listed Indian equities — mid & large cap',
    'meta.methodology': 'Methodology',
    'meta.methodologyVal': 'Forensic data + fundamental model',
    'meta.horizon': 'Horizon',
    'meta.horizonVal': '12–36 month investment thesis',
    'meta.deliverables': 'Deliverables',
    'meta.deliverablesVal': 'Sector memos, frameworks, research notes',
    'meta.clientele': 'Clientele',
    'meta.clienteleVal': 'HNIs, family offices, discretionary managers',
    'meta.compliance': 'Compliance',
    'meta.complianceVal': 'SEBI RA — disclosures below',
    'coverage.title': 'Published Coverage',
    'coverage.read': 'Read memo ↗',
    'coverage.1.title': 'Banking — Credit Cost Cycle',
    'coverage.1.thesis': 'NPA resolution and fee income mix across private banks.',
    'coverage.2.title': 'IT Services — Deal Pipeline',
    'coverage.2.thesis': 'Large-deal conversion and margin structure in tier-1 IT.',
    'coverage.3.title': 'Pharma — US Generics Mix',
    'coverage.3.thesis': 'ANDAs, pricing pressure, and API backward integration.',
    'coverage.4.title': 'Cement — Capacity Discipline',
    'coverage.4.thesis': 'Regional pricing power and utilization across North & West.',
    'coverage.5.title': 'Auto OEMs — EV Transition Capex',
    'coverage.5.thesis': 'ICE cash flows funding platform spend and localization.',
    'coverage.6.title': 'NBFCs — Liability Franchise',
    'coverage.6.thesis': 'Funding cost, ALM gaps, and secured retail book quality.',
    'frameworks.title': 'Frameworks & Tools',
    'frameworks.sub': 'Open Artifacts',
    'frameworks.access': 'Access →',
    'frameworks.1': 'Earnings Quality Scorecard',
    'frameworks.2': 'Working Capital Forensic Map',
    'frameworks.3': 'Capital Allocation Tracker',
    'memos.title': 'Research Notes',
    'memos.sub': 'On Valuation & Market Structure',
    'memos.read': 'Read →',
    'memos.1': 'When Free Cash Flow Lies: Accruals and Capex Timing',
    'memos.2': 'Ownership Concentration and Minority Governance Risk',
    'memos.3': 'Terminal Value Sensitivity in Indian Mid Caps',
    'memos.4': 'Liquidity Premia Across Exchange Segments',
    'about.title': 'About',
    'about.body':
      'Supreeth Sundar is an independent Research Analyst focused on primary fundamental research for Indian listed equities. Work centres on forensic reading of filings, cash-flow quality, and capital allocation—published as structured memos rather than recommendations framed as tips. NISM certification and SEBI registration details are listed under Disclosures and will be updated with final credentials.',
    'disclosures.title': 'Mandatory Disclosures',
    'disclosures.registeredAs': 'Registered / Trade Name:',
    'disclosures.sebiReg': 'SEBI Registration No:',
    'disclosures.bse': 'BSE Enlistment No:',
    'disclosures.validity': 'Registration Validity:',
    'disclosures.office': 'Registered Office:',
    'disclosures.complianceOfficer': 'Compliance Officer:',
    'disclosures.grievanceOfficer': 'Grievance Officer:',
    'disclosures.links': 'Investor Links',
    'disclosures.charter': 'Investor Charter',
    'disclosures.grievance': 'Grievance Redressal',
    'disclosures.audit': 'Annual Compliance Audit Status',
    'disclosures.charterBody':
      'Full Investor Charter document to be linked here upon registration completion.',
    'disclosures.grievanceBody':
      'Escalation process and SCORES / SMART ODR references to be published with final registration details.',
    'disclosures.auditBody':
      'Audit status for the latest financial year will be disclosed here.',
    'disclosures.disclaimerLabel': 'Market Risk Disclaimer',
    'disclosures.hiNote': '',
  },
  hi: {
    skip: 'मुख्य सामग्री पर जाएँ',
    'nav.coverage': 'कवरेज',
    'nav.frameworks': 'फ्रेमवर्क',
    'nav.memos': 'मेमो',
    'nav.about': 'परिचय',
    'nav.disclosures': 'प्रकटीकरण',
    'nav.clientAccess': 'क्लाइंट एक्सेस',
    'status.reg': 'SEBI पंजीकरण सं.: INH0000XXXXX',
    'hero.sub': 'इक्विटी रिसर्च एवं पूंजी आवंटन',
    'hero.micro': 'प्राथमिक मौलिक शोध, फॉरेंसिक डेटा पर आधारित',
    'hero.thesis.hi':
      'स्वतंत्र इक्विटी शोध — पूंजी संरचना, नकद रूपांतरण और फॉरेंसिक लेखांकन संकेतों पर केंद्रित।',
    'hero.thesis.lo':
      ' कवरेज मेमो के रूप में प्रकाशित होती है—टिप्स नहीं—फाइलिंग समीक्षा से मूल्यांकन फ्रेमवर्क तक दस्तावेज़ी प्रक्रिया के साथ।',
    'hero.coverageFocus': 'कवरेज एवं फोकस',
    'meta.universe': 'यूनिवर्स',
    'meta.universeVal': 'सूचीबद्ध भारतीय इक्विटी — मिड व लार्ज कैप',
    'meta.methodology': 'पद्धति',
    'meta.methodologyVal': 'फॉरेंसिक डेटा + मौलिक मॉडल',
    'meta.horizon': 'क्षितिज',
    'meta.horizonVal': '१२–३६ माह निवेश थीसिस',
    'meta.deliverables': 'डिलिवरेबल्स',
    'meta.deliverablesVal': 'सेक्टर मेमो, फ्रेमवर्क, शोध नोट्स',
    'meta.clientele': 'क्लाइंटेल',
    'meta.clienteleVal': 'HNI, फैमिली ऑफिस, डिस्क्रीशनरी प्रबंधक',
    'meta.compliance': 'अनुपालन',
    'meta.complianceVal': 'SEBI RA — प्रकटीकरण नीचे',
    'coverage.title': 'प्रकाशित कवरेज',
    'coverage.read': 'मेमो पढ़ें ↗',
    'coverage.1.title': 'बैंकिंग — क्रेडिट कॉस्ट चक्र',
    'coverage.1.thesis': 'निजी बैंकों में NPA समाधान और शुल्क आय मिश्रण।',
    'coverage.2.title': 'आईटी सेवाएँ — डील पाइपलाइन',
    'coverage.2.thesis': 'टियर-१ आईटी में बड़े डील रूपांतरण और मार्जिन संरचना।',
    'coverage.3.title': 'फार्मा — अमेरिकी जेनेरिक मिश्रण',
    'coverage.3.thesis': 'ANDA, मूल्य दबाव और API बैकवर्ड इंटीग्रेशन।',
    'coverage.4.title': 'सीमेंट — क्षमता अनुशासन',
    'coverage.4.thesis': 'उत्तर व पश्चिम में क्षेत्रीय मूल्य शक्ति और उपयोग।',
    'coverage.5.title': 'ऑटो OEM — EV संक्रमण कैपेक्स',
    'coverage.5.thesis': 'ICE नकदी प्रवाह से प्लेटफ़ॉर्म खर्च और स्थानीयकरण।',
    'coverage.6.title': 'NBFC — देयता फ्रैंचाइज़',
    'coverage.6.thesis': 'फंडिंग लागत, ALM अंतराल और सुरक्षित रिटेल बुक गुणवत्ता।',
    'frameworks.title': 'फ्रेमवर्क एवं उपकरण',
    'frameworks.sub': 'खुले आर्टिफैक्ट',
    'frameworks.access': 'एक्सेस →',
    'frameworks.1': 'अर्निंग्स क्वालिटी स्कोरकार्ड',
    'frameworks.2': 'वर्किंग कैपिटल फॉरेंसिक मैप',
    'frameworks.3': 'कैपिटल एलोकेशन ट्रैकर',
    'memos.title': 'शोध नोट्स',
    'memos.sub': 'मूल्यांकन एवं बाज़ार संरचना पर',
    'memos.read': 'पढ़ें →',
    'memos.1': 'जब फ्री कैश फ्लो झूठ बोले: एक्रुअल्स और कैपेक्स समय',
    'memos.2': 'स्वामित्व एकाग्रता और अल्पसंख्यक शासन जोखिम',
    'memos.3': 'भारतीय मिड कैप में टर्मिनल वैल्यू संवेदनशीलता',
    'memos.4': 'एक्सचेंज खंडों में तरलता प्रीमिया',
    'about.title': 'परिचय',
    'about.body':
      'सुप्रीथ सुंदर एक स्वतंत्र रिसर्च एनालिस्ट हैं जो भारतीय सूचीबद्ध इक्विटी पर प्राथमिक मौलिक शोध करते हैं। कार्य फाइलिंग के फॉरेंसिक पठन, नकदी प्रवाह गुणवत्ता और पूंजी आवंटन पर केंद्रित है—संरचित मेमो के रूप में प्रकाशित, टिप्स के रूप में नहीं। NISM प्रमाणन और SEBI पंजीकरण विवरण प्रकटीकरण में सूचीबद्ध हैं और अंतिम क्रेडेंशियल के साथ अद्यतन होंगे।',
    'disclosures.title': 'अनिवार्य प्रकटीकरण',
    'disclosures.registeredAs': 'पंजीकृत / व्यापार नाम:',
    'disclosures.sebiReg': 'SEBI पंजीकरण संख्या:',
    'disclosures.bse': 'BSE एनलिस्टमेंट संख्या:',
    'disclosures.validity': 'पंजीकरण वैधता:',
    'disclosures.office': 'पंजीकृत कार्यालय:',
    'disclosures.complianceOfficer': 'अनुपालन अधिकारी:',
    'disclosures.grievanceOfficer': 'शिकायत अधिकारी:',
    'disclosures.links': 'निवेशक लिंक',
    'disclosures.charter': 'निवेशक चार्टर',
    'disclosures.grievance': 'शिकायत निवारण',
    'disclosures.audit': 'वार्षिक अनुपालन ऑडिट स्थिति',
    'disclosures.charterBody':
      'पंजीकरण पूर्ण होने पर पूर्ण निवेशक चार्टर दस्तावेज़ यहाँ लिंक किया जाएगा।',
    'disclosures.grievanceBody':
      'एस्केलेशन प्रक्रिया और SCORES / SMART ODR संदर्भ अंतिम पंजीकरण विवरण के साथ प्रकाशित होंगे।',
    'disclosures.auditBody': 'नवीनतम वित्तीय वर्ष की ऑडिट स्थिति यहाँ प्रकट की जाएगी।',
    'disclosures.disclaimerLabel': 'बाजार जोखिम अस्वीकरण',
    'disclosures.hiNote':
      'निवेश प्रतिभूति बाजार में बाजार जोखिमों के अधीन हैं। निवेश करने से पहले सभी संबंधित दस्तावेज़ ध्यान से पढ़ें।',
  },
};

const toastEl = document.querySelector('.toast');
let toastTimer;

function showToast(message = 'Copied') {
  if (!toastEl) return;
  toastEl.hidden = false;
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('is-visible');
    setTimeout(() => {
      toastEl.hidden = true;
    }, 160);
  }, 1600);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast('Copied');
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand('copy');
      showToast('Copied');
    } catch {
      showToast('Copy failed');
    }
    document.body.removeChild(area);
  }
}

function applyLang(lang) {
  const dict = i18n[lang] || i18n.en;
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (!key || !(key in dict)) return;
    if (el.hasAttribute('data-lang-only')) {
      const only = el.getAttribute('data-lang-only');
      const show = only === lang && Boolean(dict[key]);
      el.hidden = !show;
      el.classList.toggle('hidden', !show);
      if (show) el.textContent = dict[key];
      return;
    }
    el.textContent = dict[key];
  });

  document.querySelectorAll('[data-lang]').forEach((btn) => {
    const active = btn.getAttribute('data-lang') === lang;
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  try {
    localStorage.setItem('ra-lang', lang);
  } catch {
    /* ignore */
  }
}

function initCopy() {
  document.querySelectorAll('[data-copy]').forEach((el) => {
    el.addEventListener('click', () => {
      const value = el.getAttribute('data-copy');
      if (value) copyText(value);
    });
  });
}

function initAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const id = link.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (!target.hasAttribute('tabindex')) {
        target.setAttribute('tabindex', '-1');
      }
      target.focus({ preventScroll: true });
      history.pushState(null, '', id);
    });
  });
}

function initLang() {
  let initial = 'en';
  try {
    const saved = localStorage.getItem('ra-lang');
    if (saved === 'hi' || saved === 'en') initial = saved;
  } catch {
    /* ignore */
  }

  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLang(btn.getAttribute('data-lang') || 'en');
    });
  });

  applyLang(initial);
}

function initYear() {
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
}

initCopy();
initAnchors();
initLang();
initYear();
