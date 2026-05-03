// App core logic

const translations = {
    en: {
        appTitle: "ElectionSmart AI",
        navHome: "Home", navGuide: "Process Guide", navEligibility: "Eligibility Check", navTimeline: "Timeline", navMap: "Find Polling Place", navChat: "AI Assistant", navChecklist: "Document Checklist",
        modeGeneral: "General Citizen", modeFirst: "First-Time Voter", modeStudent: "Student", modeSenior: "Senior Citizen", btnContrast: "Toggle Contrast",
        homeTitle: "Welcome to Your Smart Election Assistant", homeDesc: "Empowering citizens with clear, accessible election information.",
        cardGuideTitle: "How to Vote", cardGuideDesc: "Step-by-step guide to the voting process.", cardEligTitle: "Am I Eligible?", cardEligDesc: "Check your voting eligibility instantly.", cardMapTitle: "Polling Places", cardMapDesc: "Find voting booths near your city.", cardChatTitle: "Ask the AI", cardChatDesc: "Have questions? Chat with our smart assistant.",
        guideHeader: "Election Process Guide", eligHeader: "Eligibility Checker", lblAge: "Age", lblCitizenship: "Citizenship", optCitizen: "Citizen", optNonCitizen: "Non-Citizen", btnCheckStatus: "Check Status",
        timelineHeader: "Election Timeline", mapHeader: "Find Polling Places", mapDesc: "Enter your city to find nearby voting booths.", mapInputPlaceholder: "Enter city name...", btnSearchMap: "Search", mapEmptyState: "Search for a city to load the map.", chatHeader: "AI Assistant", chatGreeting: "Hello! I am your Smart Election Assistant. How can I help you today?", chatPlaceholder: "Type your question here...", btnSend: "Send",
        checkHeader: "Document Checklist Generator", checkDesc: "Based on your profile, here is what you need to bring.", btnGenChecklist: "Generate My Checklist",
        // Dynamic Content Translations
        guideStep1: "Step 1: Registration", guideDesc1: "Ensure you are registered to vote before the deadline in your area.",
        guideStep2: "Step 2: Find Your Polling Place", guideDesc2: "Check where you need to go to cast your ballot if voting in person.",
        guideStep3: "Step 3: What to Bring", guideDesc3: "Gather your necessary ID and any required documents.",
        guideStep4: "Step 4: Cast Your Vote", guideDesc4: "Head to the polls or mail your ballot safely and on time.",
        timeDate1: "September 1st", timeDesc1: "Registration opens for new voters across all districts.",
        timeDate2: "October 15th", timeDesc2: "Deadline to request an absentee ballot. Do not miss this!",
        timeDate3: "October 20th", timeDesc3: "Early voting begins at select locations.",
        timeDate4: "November 5th", timeDesc4: "Election Day - Polls are open from 7 AM to 8 PM. Cast your vote!"
    },
    hi: {
        appTitle: "चुनाव स्मार्ट एआई",
        navHome: "मुख्य पृष्ठ", navGuide: "प्रक्रिया गाइड", navEligibility: "पात्रता जांच", navTimeline: "समयरेखा", navMap: "मतदान केंद्र खोजें", navChat: "एआई सहायक", navChecklist: "दस्तावेज़ चेकलिस्ट",
        modeGeneral: "सामान्य नागरिक", modeFirst: "पहली बार मतदाता", modeStudent: "छात्र", modeSenior: "वरिष्ठ नागरिक", btnContrast: "कंट्रास्ट बदलें",
        homeTitle: "आपके स्मार्ट चुनाव सहायक में आपका स्वागत है", homeDesc: "स्पष्ट, सुलभ चुनाव जानकारी के साथ नागरिकों को सशक्त बनाना।",
        cardGuideTitle: "वोट कैसे करें", cardGuideDesc: "मतदान प्रक्रिया के लिए चरण-दर-चरण मार्गदर्शिका।", cardEligTitle: "क्या मैं पात्र हूँ?", cardEligDesc: "अपनी मतदान पात्रता की तुरंत जांच करें।", cardMapTitle: "मतदान केंद्र", cardMapDesc: "अपने शहर के पास मतदान केंद्र खोजें।", cardChatTitle: "एआई से पूछें", cardChatDesc: "प्रश्न हैं? हमारे स्मार्ट सहायक से चैट करें।",
        guideHeader: "चुनाव प्रक्रिया गाइड", eligHeader: "पात्रता चेकर", lblAge: "आयु", lblCitizenship: "नागरिकता", optCitizen: "नागरिक", optNonCitizen: "गैर-नागरिक", btnCheckStatus: "स्थिति जांचें",
        timelineHeader: "चुनाव समयरेखा", mapHeader: "मतदान केंद्र खोजें", mapDesc: "पास के मतदान बूथ खोजने के लिए अपना शहर दर्ज करें।", mapInputPlaceholder: "शहर का नाम दर्ज करें...", btnSearchMap: "खोजें", mapEmptyState: "मानचित्र लोड करने के लिए एक शहर खोजें।", chatHeader: "एआई सहायक", chatGreeting: "नमस्ते! मैं आपका स्मार्ट चुनाव सहायक हूँ। आपकी कैसे मदद कर सकता हूँ?", chatPlaceholder: "अपना प्रश्न यहाँ टाइप करें...", btnSend: "भेजें",
        checkHeader: "दस्तावेज़ चेकलिस्ट जनरेटर", checkDesc: "आपकी प्रोफ़ाइल के आधार पर, यहाँ आपको क्या लाना है।", btnGenChecklist: "मेरी चेकलिस्ट जनरेट करें",
        // Dynamic Content Translations
        guideStep1: "चरण 1: पंजीकरण", guideDesc1: "सुनिश्चित करें कि आप अपने क्षेत्र में समय सीमा से पहले मतदान करने के लिए पंजीकृत हैं।",
        guideStep2: "चरण 2: अपना मतदान केंद्र खोजें", guideDesc2: "जांचें कि यदि आप व्यक्तिगत रूप से मतदान कर रहे हैं तो आपको अपना वोट डालने के लिए कहां जाना होगा।",
        guideStep3: "चरण 3: क्या लाना है", guideDesc3: "अपनी आवश्यक आईडी और कोई भी आवश्यक दस्तावेज़ इकट्ठा करें।",
        guideStep4: "चरण 4: अपना वोट डालें", guideDesc4: "मतदान केंद्र पर जाएं या सुरक्षित और समय पर अपना मतपत्र मेल करें।",
        timeDate1: "1 सितंबर", timeDesc1: "सभी जिलों में नए मतदाताओं के लिए पंजीकरण खुला है।",
        timeDate2: "15 अक्टूबर", timeDesc2: "अनुपस्थित मतपत्र का अनुरोध करने की समय सीमा। इसे न चूकें!",
        timeDate3: "20 अक्टूबर", timeDesc3: "चुनिंदा स्थानों पर प्रारंभिक मतदान शुरू होता है।",
        timeDate4: "5 नवंबर", timeDesc4: "चुनाव दिवस - मतदान सुबह 7 बजे से रात 8 बजे तक खुले हैं। अपना वोट डालें!"
    }
};

const App = {
    init() {
        this.bindEvents();
        // Load initial view
        this.navigate('home');
        this.translate('en');
    },

    bindEvents() {
        // Navigation clicks
        document.querySelectorAll('.nav-links li').forEach(item => {
            item.addEventListener('click', (e) => {
                const view = e.target.getAttribute('data-view');
                if (view) {
                    this.navigate(view);
                }
            });
        });

        // Eligibility Form
        const eligibilityForm = document.getElementById('eligibility-form');
        if (eligibilityForm) {
            eligibilityForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.checkEligibility();
            });
        }

        // Chat Input
        const sendChatBtn = document.getElementById('send-chat');
        const chatInput = document.getElementById('chat-input');
        
        if (sendChatBtn && chatInput) {
            const sendMessage = () => {
                const text = chatInput.value.trim();
                if (text) {
                    this.handleChat(text);
                    chatInput.value = '';
                }
            };
            
            sendChatBtn.addEventListener('click', sendMessage);
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    sendMessage();
                }
            });
        }

        // Language Switcher
        const langSelect = document.getElementById('language-select');
        if(langSelect) {
            langSelect.addEventListener('change', (e) => {
                this.translate(e.target.value);
            });
        }

        // Scroll Progress Bar
        const mainContent = document.querySelector('.main-content');
        const progressBar = document.getElementById('progress-bar');
        if (mainContent && progressBar) {
            mainContent.addEventListener('scroll', () => {
                const scrollTop = mainContent.scrollTop;
                const scrollHeight = mainContent.scrollHeight - mainContent.clientHeight;
                const scrollPercent = (scrollTop / scrollHeight) * 100;
                progressBar.style.width = scrollPercent + '%';
            });
        }

        // Map Search Binding
        const mapBtn = document.getElementById('search-map-btn');
        const cityInput = document.getElementById('city-input');
        if (mapBtn && cityInput) {
            const executeSearch = () => {
                const city = cityInput.value.trim();
                if (city) {
                    const mapContainer = document.getElementById('map-container');
                    // "voting booth" or "polling station" + city centers better on the map
                    const query = encodeURIComponent(`${city} voting booth polling station`);
                    mapContainer.innerHTML = `<iframe 
                        width="100%" 
                        height="100%" 
                        frameborder="0" 
                        style="border:0;" 
                        src="https://maps.google.com/maps?q=${query}&t=&z=13&ie=UTF8&iwloc=&output=embed" 
                        allowfullscreen>
                    </iframe>`;
                }
            };

            mapBtn.addEventListener('click', executeSearch);
            cityInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    executeSearch();
                }
            });
        }
    },

    translate(lang) {
        const dict = translations[lang] || translations['en'];
        
        // Translate text content
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) {
                el.textContent = dict[key];
            }
        });

        // Translate placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (dict[key]) {
                el.placeholder = dict[key];
            }
        });
    },

    navigate(viewId) {
        // Update nav UI
        document.querySelectorAll('.nav-links li').forEach(li => li.classList.remove('active'));
        const navItem = document.querySelector(`.nav-links li[data-view="${viewId}"]`);
        if(navItem) navItem.classList.add('active');

        // Hide all views
        document.querySelectorAll('.view').forEach(view => view.classList.add('hidden'));
        
        // Show target view
        const targetView = document.getElementById(`view-${viewId}`);
        if(targetView) {
            targetView.classList.remove('hidden');
            targetView.classList.add('active-view');
        }
        
        // Lazy load modules if needed
        if(viewId === 'guide' && !this.guideLoaded) {
            this.loadGuide();
        } else if (viewId === 'timeline' && !this.timelineLoaded) {
            this.loadTimeline();
        }
    },

    checkEligibility() {
        const age = parseInt(document.getElementById('age-input').value);
        const citizenship = document.getElementById('citizenship-input').value;
        const resultBox = document.getElementById('eligibility-result');
        
        resultBox.classList.remove('hidden', 'success', 'error');

        if (isNaN(age)) {
            resultBox.textContent = "Please enter a valid age.";
            resultBox.classList.add('error');
            return;
        }

        if (age >= 18 && citizenship === 'citizen') {
            resultBox.textContent = "✅ You are eligible to vote!";
            resultBox.classList.add('success');
            // Fire Confetti
            if (typeof confetti === 'function') {
                confetti({
                    particleCount: 150,
                    spread: 70,
                    origin: { y: 0.6 },
                    colors: ['#4f46e5', '#10b981', '#ffffff']
                });
            }
        } else if (citizenship !== 'citizen') {
            resultBox.textContent = "❌ You must be a citizen to vote in federal/state elections.";
            resultBox.classList.add('error');
        } else {
            resultBox.textContent = `❌ You must be 18 or older to vote. You have ${18 - age} year(s) left!`;
            resultBox.classList.add('error');
        }
    },

    async handleChat(message) {
        const chatMessages = document.getElementById('chat-messages');
        
        // Add user message
        const userMsgDiv = document.createElement('div');
        userMsgDiv.className = 'message user-message';
        userMsgDiv.textContent = message;
        chatMessages.appendChild(userMsgDiv);
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Create AI message placeholder
        const aiMsgDiv = document.createElement('div');
        aiMsgDiv.className = 'message ai-message';
        aiMsgDiv.innerHTML = '<span class="typing-indicator">Thinking...</span>';
        chatMessages.appendChild(aiMsgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        try {
            const reply = await this.callGeminiAPI(message);
            aiMsgDiv.innerHTML = '';
            await this.typeText(aiMsgDiv, reply);
        } catch (error) {
            aiMsgDiv.textContent = `Error: ${error.message}`;
            console.error(error);
        }
        chatMessages.scrollTop = chatMessages.scrollHeight;
    },

    async typeText(element, text) {
        let i = 0;
        return new Promise(resolve => {
            const timer = setInterval(() => {
                if (i < text.length) {
                    element.innerHTML += text.charAt(i);
                    i++;
                    const chatMessages = document.getElementById('chat-messages');
                    if (chatMessages) chatMessages.scrollTop = chatMessages.scrollHeight;
                } else {
                    clearInterval(timer);
                    resolve();
                }
            }, 15); // Speed of typing effect
        });
    },

    async callGeminiAPI(message) {
        const apiKey = "AIzaSyCQ0rp2HhjqG9-kwIJgBtf4KaxM7PeFBL8";
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
        
        const mode = document.getElementById('user-mode-select') ? document.getElementById('user-mode-select').value : 'general';
        const prompt = `You are a helpful, neutral Smart Election Assistant. Provide a short, direct answer in a friendly tone. Do not use Markdown formatting. The user profile is: ${mode}. Their question is: ${message}`;
        
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }]
            })
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            const errMsg = errorData.error?.message || response.statusText || "Unknown error occurred";
            throw new Error(`API Request Failed (${response.status}): ${errMsg}`);
        }
        const data = await response.json();
        return data.candidates[0].content.parts[0].text;
    },

    loadGuide() {
        const container = document.getElementById('guide-container');
        container.innerHTML = `
            <div class="guide-steps">
                <div class="card">
                    <h3 data-i18n="guideStep1">Step 1: Registration</h3>
                    <p data-i18n="guideDesc1">Ensure you are registered to vote before the deadline in your area.</p>
                </div>
                <div class="card" style="margin-top:1rem;">
                    <h3 data-i18n="guideStep2">Step 2: Find Your Polling Place</h3>
                    <p data-i18n="guideDesc2">Check where you need to go to cast your ballot if voting in person.</p>
                </div>
                <div class="card" style="margin-top:1rem;">
                    <h3 data-i18n="guideStep3">Step 3: What to Bring</h3>
                    <p data-i18n="guideDesc3">Gather your necessary ID and any required documents.</p>
                </div>
                <div class="card" style="margin-top:1rem;">
                    <h3 data-i18n="guideStep4">Step 4: Cast Your Vote</h3>
                    <p data-i18n="guideDesc4">Head to the polls or mail your ballot safely and on time.</p>
                </div>
            </div>
        `;
        this.guideLoaded = true;
        const currentLang = document.getElementById('language-select') ? document.getElementById('language-select').value : 'en';
        this.translate(currentLang);
    },

    loadTimeline() {
        const container = document.getElementById('timeline-container');
        container.innerHTML = `
            <div class="timeline-wrapper">
                <div class="timeline-node left">
                    <div class="timeline-content">
                        <h3 data-i18n="timeDate1">September 1st</h3>
                        <p data-i18n="timeDesc1">Registration opens for new voters across all districts.</p>
                    </div>
                </div>
                <div class="timeline-node right">
                    <div class="timeline-content">
                        <h3 data-i18n="timeDate2">October 15th</h3>
                        <p data-i18n="timeDesc2">Deadline to request an absentee ballot. Do not miss this!</p>
                    </div>
                </div>
                <div class="timeline-node left">
                    <div class="timeline-content">
                        <h3 data-i18n="timeDate3">October 20th</h3>
                        <p data-i18n="timeDesc3">Early voting begins at select locations.</p>
                    </div>
                </div>
                <div class="timeline-node right">
                    <div class="timeline-content" style="border: 2px solid var(--primary-color);">
                        <h3 data-i18n="timeDate4">November 5th</h3>
                        <p data-i18n="timeDesc4">Election Day - Polls are open from 7 AM to 8 PM. Cast your vote!</p>
                    </div>
                </div>
            </div>
        `;
        this.timelineLoaded = true;
        const currentLang = document.getElementById('language-select') ? document.getElementById('language-select').value : 'en';
        this.translate(currentLang);
    },

    generateChecklist() {
        const mode = document.getElementById('user-mode-select').value;
        const container = document.getElementById('checklist-container');
        
        let checklistHTML = '';
        
        if (mode === 'first-time') {
            checklistHTML += `
                <div class="card">
                    <h3>First-Time Voter Checklist</h3>
                    <div class="checklist-item"><input type="checkbox" id="item1"><label for="item1">Valid Photo ID (Driver's License, State ID, Passport)</label></div>
                    <div class="checklist-item"><input type="checkbox" id="item2"><label for="item2">Proof of Residence (Utility bill, bank statement)</label></div>
                    <div class="checklist-item"><input type="checkbox" id="item3"><label for="item3">Voter Registration Card (if received)</label></div>
                </div>`;
        } else if (mode === 'student') {
            checklistHTML += `
                <div class="card">
                    <h3>Student Voter Checklist</h3>
                    <div class="checklist-item"><input type="checkbox" id="item1"><label for="item1">Student ID Card (if accepted in your state)</label></div>
                    <div class="checklist-item"><input type="checkbox" id="item2"><label for="item2">Proof of Campus Residence (Dorm assignment, utility bill)</label></div>
                    <div class="checklist-item"><input type="checkbox" id="item3"><label for="item3">Know your polling location (Campus or Home?)</label></div>
                </div>`;
        } else {
            checklistHTML += `
                <div class="card">
                    <h3>General Voter Checklist</h3>
                    <div class="checklist-item"><input type="checkbox" id="item1"><label for="item1">Valid ID (Check state specific requirements)</label></div>
                    <div class="checklist-item"><input type="checkbox" id="item2"><label for="item2">Sample Ballot (Optional, but helpful)</label></div>
                </div>`;
        }
        
        container.innerHTML = checklistHTML;
    }
};

// Toggle high contrast mode
document.getElementById('btn-contrast').addEventListener('click', () => {
    document.body.classList.toggle('high-contrast');
    if (document.body.classList.contains('high-contrast')) {
        document.documentElement.style.setProperty('--bg-color', '#000000');
        document.documentElement.style.setProperty('--text-primary', '#ffffff');
        document.documentElement.style.setProperty('--card-bg', '#222222');
        document.documentElement.style.setProperty('--sidebar-bg', '#111111');
    } else {
        // Reset to light or dark theme (simplification: reset to light)
        document.documentElement.style.removeProperty('--bg-color');
        document.documentElement.style.removeProperty('--text-primary');
        document.documentElement.style.removeProperty('--card-bg');
        document.documentElement.style.removeProperty('--sidebar-bg');
    }
});

// Bind generate checklist button
const genChecklistBtn = document.getElementById('generate-checklist');
if(genChecklistBtn) {
    genChecklistBtn.addEventListener('click', () => app.generateChecklist());
}

// Expose app to global scope for inline onclick handlers (though event delegation is preferred)
window.app = App;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
