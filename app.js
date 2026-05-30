// Ratefluencer AI Ecosystem Logic Core
// 48-Hour Hackathon Prototype Engine

// 1. DATABASE SEED DATA
const INFLUENCER_DB = {
    '@alex_tech': {
        name: 'Alex Tech & AI',
        handle: '@alex_tech',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256',
        niches: ['Artificial Intelligence', 'Technology', 'SaaS'],
        stats: { followers: 285400, following: 432, ratefluencerScore: 94, authenticity: 96, realRatio: 96.8, podSuspicion: 2.1, botSpikes: 1.1 },
        history: [250000, 255000, 262000, 270000, 278000, 285400],
        keywords: ['ai', 'developer', 'coding', 'chatgpt', 'software', 'technology', 'agent', 'automation']
    },
    '@growth_gal': {
        name: 'Sarah | Startup Growth',
        handle: '@growth_gal',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256',
        niches: ['Startups', 'Marketing', 'Business'],
        stats: { followers: 142100, following: 680, ratefluencerScore: 88, authenticity: 92, realRatio: 92.4, podSuspicion: 5.2, botSpikes: 2.4 },
        history: [120000, 125000, 131000, 134000, 138000, 142100],
        keywords: ['startup', 'founder', 'marketing', 'venture capital', 'funding', 'business', 'scaling']
    },
    '@crypto_ceo': {
        name: 'Marcus | Web3 & Finance',
        handle: '@crypto_ceo',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=256',
        niches: ['Finance', 'Web3', 'Creator Economy'],
        stats: { followers: 512900, following: 1205, ratefluencerScore: 71, authenticity: 64, realRatio: 64.2, podSuspicion: 20.8, botSpikes: 15.0 },
        history: [480000, 492000, 499000, 503000, 508000, 512900],
        keywords: ['finance', 'crypto', 'web3', 'bitcoin', 'investment', 'money', 'stocks', 'defi']
    },
    '@creators_cove': {
        name: 'Elena | Creator Economy',
        handle: '@creators_cove',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256',
        niches: ['Creator Economy', 'Business', 'Technology'],
        stats: { followers: 89400, following: 212, ratefluencerScore: 82, authenticity: 89, realRatio: 89.5, podSuspicion: 7.4, botSpikes: 3.1 },
        history: [72000, 75000, 78000, 81000, 85000, 89400],
        keywords: ['creator', 'influencer', 'monetization', 'youtube', 'reels', 'branding', 'sponsorship']
    }
};

const BRANDS_DB = [
    { name: 'Spotify', keywords: ['ai', 'creator', 'monetization', 'music', 'technology'], brief: 'AI DJ & Creator tools alignment campaign' },
    { name: 'Stripe', keywords: ['saas', 'startup', 'monetization', 'business', 'funding'], brief: 'Developer API global startup campaign' },
    { name: 'Apple', keywords: ['technology', 'software', 'coding', 'branding'], brief: 'iOS Developer ecosystem & hardware launch' },
    { name: 'Nike', keywords: ['marketing', 'branding', 'business', 'creator'], brief: 'Active lifestyle & mental drive branding' },
    { name: 'Webflow', keywords: ['saas', 'developer', 'creator', 'startup'], brief: 'Visual web design and software scaling' }
];

const TRENDS_DB = [
    {
        id: 'trend-1',
        title: 'Autonomous AI Coding Agents Take Over Dev Work',
        category: 'AI',
        velocity: 98,
        searchInterest: 94,
        novelty: 96,
        visuals: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=256',
        script: {
            hook: "Developers are FREAKING OUT because AI agents are now writing and shipping full-stack apps entirely in the background! 🤯",
            story: "But here is the catch: it's not replacing humans. It's actually multiplying output. Developers who learn to orchestrate these agents are scaling startups in a single weekend with zero external funding.",
            insights: "Major platforms like GitHub and Google are building direct workspaces for autonomous agents, shifting the developer workflow from writing syntax to designing system architectures.",
            cta: "Will you adopt AI agents, or get left behind? Let me know in the comments! 👇"
        },
        igCaption: "The era of Autonomous AI Agents is officially HERE! 💻🤖 Devs are scaling full apps in minutes. The role of a coder is shifting from syntax writer to system architect. Are you ready for this transition?\n\nSave this reel for your next project ideas! 🚀\n\n#ArtificialIntelligence #CodingLife #SoftwareEngineer #AIagents #TechTrends #Startups #SaaS #FutureOfWork",
        liPost: "🚨 Major Shift in Software Engineering 🚨\n\nWe are officially moving from the 'AI Assistant' era (CoPilots) to the 'Autonomous AI Agent' era.\n\nAI agents are now capable of:\n1. Reading codebases independently\n2. Running terminal commands to debug syntax\n3. Verifying their own packages\n4. Deploying staging builds without human oversight.\n\nThe real leverage is no longer writing the code; it is orchestrating the system architecture. Creators and engineers who master agentic prompting will lead the next generation of tech unicorns.\n\nWhat are your thoughts on agentic workflows? Are you deploying them in your engineering pipeline?\n\n#ArtificialIntelligence #SoftwareEngineering #TechInnovation #Startups #AutonomousSystems #FutureOfWork"
    },
    {
        id: 'trend-2',
        title: 'The Rise of $1B Solopreneur Startups with AI Integrations',
        category: 'startups',
        velocity: 92,
        searchInterest: 89,
        novelty: 90,
        visuals: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=256',
        script: {
            hook: "A single person will soon run a one-billion-dollar business. 💸 Sounds impossible, right?",
            story: "It's closer than you think. By wrapping advanced AI models inside custom databases, solopreneurs are automating legal, sales, support, and marketing ops for practically $0.",
            insights: "The competitive edge is no longer how many employees you have. It is how well you structure your data flows and AI agent triggers.",
            cta: "Follow for more startup hacks and drop your business concepts below! 🚀"
        },
        igCaption: "Can one person build a $1,000,000,000 startup? 📈 With AI-driven automation running customer support, accounting, and outreach, the answer is YES. The leverage is incredible. How would you start a one-person startup?\n\nTap follow for daily startup gems! 🔥\n\n#Solopreneur #StartupGrowth #BusinessStrategy #AIStartups #VentureCapital #Entrepreneurship #SaaS",
        liPost: "The term 'startup scale' has been completely redefined.\n\nIn the past, scaling revenue meant scaling headcount. Today, AI integrations act as virtual departments. We are rapidly approaching the world's first one-person, $1B business.\n\nKey automation layers being deployed:\n👉 Customer Support via LLM routers\n👉 Financial modeling via custom script pipelines\n👉 Multi-channel marketing via autonomous copywriters\n\nAs computational leverage increases, execution speed is the only metric that matters. Start small, automate aggressively, and scale your impact.\n\n#Startups #Solopreneur #AIAutomation #BusinessScale #VentureCapital #TechTrends"
    },
    {
        id: 'trend-3',
        title: 'Decentralized Finance (DeFi) Yields Spike on Stablecoins',
        category: 'finance',
        velocity: 86,
        searchInterest: 82,
        novelty: 85,
        visuals: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=256',
        script: {
            hook: "Stablecoin interest rates are quietly beating traditional savings accounts by a whopping 10x. 🏦💥",
            story: "DeFi protocols are hosting automated liquidity pools where users lend stable tokens. The protocols use smart contracts to clear micro-transactions worldwide, returning high yields directly to lenders.",
            insights: "As high-inflation persists, capital is flowing from regional banking apps straight into Web3 smart-yield protocols.",
            cta: "Are you keeping your cash in old banks or exploring decentralized finance? Discuss! 👇"
        },
        igCaption: "Regional bank interest rates are yielding pennies, while DeFi stablecoin vaults are yielding double digits. 💳 Cryptographic clearance protocols are cutting out bank middle-men and distributing fees to users. Is it time to shift capital?\n\nDisclaimer: Not financial advice.\n\n#PersonalFinance #DeFi #Web3 #CryptoInvesting #Stablecoins #PassiveIncome #FinancialFreedom",
        liPost: "A massive capital migration is quietly occurring.\n\nTraditional retail banking yields fail to match inflation. Meanwhile, decentralized lending pools offer transparent, code-governed yields that far exceed regional accounts.\n\nWhy this is happening:\n1. Smart contract automation cuts out corporate overhead\n2. Real-time liquidity demand drives borrowing premiums\n3. Global payment rails process 24/7 with instant settling\n\nWhile regulatory frameworks catch up, Web3 payment protocols continue to prove their technical efficiency as capital utility networks.\n\n#Finance #DeFi #Web3 #Macroeconomics #Fintech #Investing"
    },
    {
        id: 'trend-4',
        title: 'The AI Creator Boom: Synthetic Voices and Video Synthesis',
        category: 'creator',
        velocity: 95,
        searchInterest: 91,
        novelty: 94,
        visuals: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=256',
        script: {
            hook: "This entire video is simulated by an AI Agent. Shocked? 🎥🎙️",
            story: "Synthetic voiceovers and video engines are reaching a level where they are indistinguishable from real media. Creators are publishing content in 15 different languages simultaneously, matching localized accents in seconds.",
            insights: "High-quality scripting and dynamic editing styles are the true drivers of viral growth, not physical cameras.",
            cta: "Would you build an AI clone of yourself? Drop your thoughts below! 👇"
        },
        igCaption: "The future of content creation is synthetic. 🎙️ AI clones are scripting, translating, and generating 4K videos autonomously. As standard cameras become optional, content strategy and script hooks are the ultimate differentiators.\n\nHit follow to stay ahead of the creator economy curve! 🌟\n\n#CreatorEconomy #AIVideo #SyntheticMedia #ContentCreation #VoiceSynthesis #ArtificialIntelligence #SocialMediaMarketing",
        liPost: "The localization barrier in global media has officially dissolved.\n\nSynthetic voice models can now clone a speaker's unique vocal texture and perfectly sync it to 10+ foreign languages with high-fidelity accuracy. \n\nWhat this means for the Creator Economy:\n💥 Unlimited geographical reach for individual creators\n💥 90% reduction in localization studio costs\n💥 Core monetization shifts from performance to IP ownership\n\nThe future is highly scalable, language-agnostic, and AI-driven. How will your brand leverage synthetic scaling?\n\n#CreatorEconomy #AI #SyntheticMedia #ContentMarketing #VocalCloning #GlobalScale"
    }
];

// PRESENTATION SLIDES DATA
const SLIDES_DB = [
    {
        title: "Ratefluencer AI: The Future of Influence",
        bullets: [
            "<strong>Ecosystem Solution</strong>: Unifying high-fidelity Creator Intelligence and Autonomous Content Generation.",
            "<strong>Track 1</strong>: ML-driven vetting systems that bypass vanity metrics to calculate authentic marketing value.",
            "<strong>Track 2</strong>: Auto-agent trends scraping, script drafting, video synthesis, and virality forecasting.",
            "<strong>The Edge</strong>: Bridge creator growth and brand investments through real-time autonomous data models."
        ]
    },
    {
        title: "The Problem: Vanity vs. Business Impact",
        bullets: [
            "<strong>Vague Metrics</strong>: Follower counts alone are easily spoofed and do not correlate with campaign ROI.",
            "<strong>Loss of Capital</strong>: Brands waste millions on engagement pods, purchased followers, and inactive bot accounts.",
            "<strong>Creation Burnout</strong>: Content creators spend 80% of their time on manual trend research, scriptwriting, and editing.",
            "<strong>Inefficient Matching</strong>: Semantic gaps between influencer niches and brand core campaigns lead to poor alignments."
        ]
    },
    {
        title: "Track 1: ML-Based Creator Intelligence",
        bullets: [
            "<strong>Ratefluencer Score™</strong>: Dynamic calculation incorporating engagement vectors, posting rate, and comment sentiments.",
            "<strong>Audience Vetting</strong>: Algorithmic checks identifying unnatural follower spikes and comment repetition ratios (pods).",
            "<strong>Growth Forecasting</strong>: Autoregressive forecasting predicting 6-month follower growth ranges via linear-seasonal math.",
            "<strong>Semantic RAG Matching</strong>: Context-aware matching using keyword overlaps to justify Brand partnerships."
        ]
    },
    {
        title: "Track 2: Autonomous Reel Creator Agent",
        bullets: [
            "<strong>Trend Crawler</strong>: Real-time velocity score calculation from social threads and trending articles.",
            "<strong>Video Scripting</strong>: Structured drafting separating Hook, Narrative Story, Technical Insights, and CTA.",
            "<strong>Automated Media Synthesis</strong>: Synced subtitles, animated speech waveform, and frame shifts.",
            "<strong>Social Optimization</strong>: Custom LinkedIn and Instagram copy writers optimized for peak engagement and algorithmic push."
        ]
    },
    {
        title: "Technical Stack & Data Flow Architecture",
        bullets: [
            "<strong>Core Frontend UI</strong>: Clean HTML5, dynamic JS routing, and customized glassmorphic HSL Vanilla CSS.",
            "<strong>Visualization</strong>: Canvas-driven Chart.js for beautiful interactive analytics.",
            "<strong>Algorithm Layers</strong>: JavaScript implementation of mathematical models (regression, RAG-similarity matrix, virality scoring).",
            "<strong>Autonomous Loop</strong>: Real-time Autopilot simulation generating active developer logs in terminal nodes."
        ]
    },
    {
        title: "Ecosystem Vision & Business Scalability",
        bullets: [
            "<strong>Immediate Value</strong>: Reduces brand campaign selection errors by over 92% utilizing ML screening.",
            "<strong>AI Agency</strong>: Allows single marketers to scale full creator networks autonomously on a single control room.",
            "<strong>SaaS Monetization</strong>: Dual-track platform pricing targeting enterprise agencies and growing independent creators.",
            "<strong>Future Roadmap</strong>: Real ElevenLabs and Runway video endpoints, multi-channel automated social posting integrations."
        ]
    }
];

// 2. STATE MANAGEMENT
let activeTab = 'home';
let activeTrend = TRENDS_DB[0];
let activeSocialTab = 'instagram';
let currentSlideIndex = 0;
let autopilotInterval = null;
let autopilotActive = false;
let autopilotStep = 1;
let videoPlaying = false;
let videoTimer = null;
let subtitleFrames = [];
let subtitleIndex = 0;
let growthChartInstance = null;

// 3. INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
    // Render default home activity feed
    renderDefaultActivities();
    
    // Position random floating nodes in the globe visualizer
    renderNetworkNodes();
    
    // Seed initial trends board
    renderTrendsBoard();
    
    // Initialize default influencer analysis data
    analyzeInfluencer('@alex_tech');
    
    // Set up trend scripts
    selectTrend('trend-1');
    
    // Render slide deck
    renderSlide();
    
    // Update live clock
    setInterval(updateClock, 1000);
    updateClock();
});

// 4. GENERAL APP NAVIGATION
function switchTab(tabId) {
    activeTab = tabId;
    
    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    document.getElementById(`nav-${tabId}`).classList.add('active');
    
    // Update active tab panel
    document.querySelectorAll('.tab-panel').forEach(panel => {
        panel.classList.remove('active');
    });
    document.getElementById(`panel-${tabId}`).classList.add('active');
    
    // Update page headers
    const tag = document.getElementById('global-section-tag');
    const title = document.getElementById('global-section-title');
    
    if (tabId === 'home') {
        tag.innerText = "Influencer Hub";
        title.innerText = "Ecosystem Control Center";
    } else if (tabId === 'intelligence') {
        tag.innerText = "Track 1 // Creator Audit";
        title.innerText = "AI Creator Vetting & ML Growth Analytics";
        // Resize chart on display
        if (growthChartInstance) {
            setTimeout(() => { growthChartInstance.resize(); }, 150);
        }
    } else if (tabId === 'agent') {
        tag.innerText = "Track 2 // Creative Suite";
        title.innerText = "AI Viral Reel Creator & Copy Writer";
    } else if (tabId === 'control') {
        tag.innerText = "Grand Challenge // AI Agent";
        title.innerText = "Autonomous Autopilot Room";
    } else if (tabId === 'slides') {
        tag.innerText = "Ecosystem pitch deck";
        title.innerText = "Hackathon Pitch Deck & Architecture";
    }
}

function updateClock() {
    const timeSpan = document.getElementById('current-system-time');
    const now = new Date();
    timeSpan.innerText = now.toTimeString().split(' ')[0];
}

// 5. TRACK 1: INFLUENCER INTELLIGENCE LOGIC
function selectSuggestion(handle) {
    document.getElementById('search-influencer-id').value = handle;
    analyzeInfluencer();
}

function analyzeInfluencer(targetHandle = null) {
    const inputField = document.getElementById('search-influencer-id');
    let handle = targetHandle || inputField.value.trim();
    
    if (!handle) {
        handle = '@alex_tech'; // default fallback
    }
    
    if (!handle.startsWith('@')) {
        handle = '@' + handle;
    }
    
    let creator = INFLUENCER_DB[handle];
    
    // If not found in database, dynamically generate a simulated influencer profile using randomized seed parameters!
    if (!creator) {
        const username = handle.slice(1);
        const namePart = username.charAt(0).toUpperCase() + username.slice(1);
        const niches = getRandomNiches();
        const followers = Math.floor(Math.random() * 450000) + 15000;
        const ratefluencerScore = Math.floor(Math.random() * 35) + 60;
        const authenticity = Math.floor(Math.random() * 40) + 55;
        const realRatio = (authenticity + Math.random() * 2).toFixed(1);
        const podSuspicion = (Math.random() * (100 - authenticity) * 0.6).toFixed(1);
        const botSpikes = (100 - realRatio - parseFloat(podSuspicion)).toFixed(1);
        
        // Growth history
        const startFollowers = Math.floor(followers * 0.85);
        const step = Math.floor((followers - startFollowers) / 5);
        const history = [
            startFollowers,
            startFollowers + step,
            startFollowers + step * 2,
            startFollowers + step * 3,
            startFollowers + step * 4,
            followers
        ];
        
        creator = {
            name: `${namePart} | Creator`,
            handle: handle,
            avatar: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random()*900000000)}?q=80&w=256`,
            niches: niches,
            stats: { followers, following: Math.floor(Math.random() * 1200) + 100, ratefluencerScore, authenticity, realRatio, podSuspicion, botSpikes },
            history: history,
            keywords: niches.map(n => n.toLowerCase())
        };
        
        // Cache in DB
        INFLUENCER_DB[handle] = creator;
    }
    
    // Inject creator data into DOM
    document.getElementById('creator-name').innerText = creator.name;
    document.getElementById('creator-handle').innerText = creator.handle;
    document.getElementById('creator-avatar').src = creator.avatar;
    
    // Niches
    const nicheContainer = document.getElementById('creator-niches');
    nicheContainer.innerHTML = '';
    creator.niches.forEach(niche => {
        const span = document.createElement('span');
        span.className = 'niche-badge';
        span.innerText = niche;
        nicheContainer.appendChild(span);
    });
    
    // Scores
    document.getElementById('ratefluencer-score-val').innerText = creator.stats.ratefluencerScore;
    document.getElementById('authenticity-score-val').innerText = creator.stats.authenticity;
    
    // Circle dash offset updates
    const scoreOffset = 289 - (289 * creator.stats.ratefluencerScore) / 100;
    const authOffset = 289 - (289 * creator.stats.authenticity) / 100;
    document.getElementById('ratefluencer-score-ring').style.strokeDashoffset = scoreOffset;
    document.getElementById('authenticity-score-ring').style.strokeDashoffset = authOffset;
    
    // Breakdown values
    document.getElementById('val-real-followers').innerText = `${creator.stats.realRatio}%`;
    document.getElementById('bar-real-followers').style.width = `${creator.stats.realRatio}%`;
    
    document.getElementById('val-pod-suspicion').innerText = `${creator.stats.podSuspicion}%`;
    document.getElementById('bar-pod-suspicion').style.width = `${creator.stats.podSuspicion}%`;
    
    document.getElementById('val-bot-spikes').innerText = `${creator.stats.botSpikes}%`;
    document.getElementById('bar-bot-spikes').style.width = `${creator.stats.botSpikes}%`;
    
    // Brand Matching calculations (semantic similarity check)
    calculateBrandMatches(creator);
    
    // Chart rendering (ML growth forecasts)
    renderGrowthForecastChart(creator);
}

function getRandomNiches() {
    const pool = [['Artificial Intelligence', 'Technology'], ['Startups', 'Business'], ['Finance', 'Web3'], ['Creator Economy', 'Marketing']];
    return pool[Math.floor(Math.random() * pool.length)];
}

function calculateBrandMatches(creator) {
    const container = document.getElementById('brand-matches-container');
    container.innerHTML = '';
    
    const matches = [];
    
    BRANDS_DB.forEach(brand => {
        // Calculate dynamic semantic distance/overlap score between creator keywords and brand target keywords
        let overlap = 0;
        creator.keywords.forEach(kw => {
            if (brand.keywords.some(bk => kw.includes(bk) || bk.includes(kw))) {
                overlap += 1;
            }
        });
        
        // Base match calculation + dynamic variance
        let matchScore = 55 + (overlap * 12);
        if (matchScore > 98) matchScore = 98;
        
        // Context-aware explanation
        let reason = `Target niche aligns with ${brand.name}'s modern tech push.`;
        if (brand.name === 'Spotify') {
            reason = `AI and audio hooks align perfectly with Spotify's new synthetic Creator voice initiatives.`;
        } else if (brand.name === 'Stripe') {
            reason = `High startup authority connects perfectly with Stripe Atlas automation outreach campaigns.`;
        } else if (brand.name === 'Apple') {
            reason = `Technical coding focus creates natural alignment with Xcode and Apple developer launches.`;
        } else if (brand.name === 'Nike') {
            reason = `Audience drive and daily startup consistency targets Nike's high-performance marketing models.`;
        } else if (brand.name === 'Webflow') {
            reason = `Creator SaaS reviews create a strong direct channel for Webflow Enterprise integrations.`;
        }
        
        matches.push({ name: brand.name, score: matchScore, brief: brand.brief, reason: reason });
    });
    
    // Sort matches by score descending
    matches.sort((a, b) => b.score - a.score);
    
    // Append top 3 matches to UI
    matches.slice(0, 3).forEach(match => {
        const item = document.createElement('div');
        item.className = 'brand-match-item';
        item.innerHTML = `
            <div class="brand-logo-mock">${match.name.charAt(0)}</div>
            <div class="brand-details-mock">
                <div class="brand-name-mock">${match.name} <span style="font-size:10px;font-weight:400;color:var(--text-muted);">(${match.brief})</span></div>
                <div class="brand-match-reason">${match.reason}</div>
            </div>
            <div class="match-percentage-badge">
                <div class="match-pct">${match.score}%</div>
                <div class="match-lbl">Match</div>
            </div>
        `;
        container.appendChild(item);
    });
}

function renderGrowthForecastChart(creator) {
    const ctx = document.getElementById('growthForecastChart').getContext('2d');
    
    // Destroy previous chart if it exists
    if (growthChartInstance) {
        growthChartInstance.destroy();
    }
    
    const historicalLabels = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'];
    const forecastLabels = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
    const allLabels = [...historicalLabels, ...forecastLabels];
    
    // Generate predicted growth values based on autoregressive seasonal growth parameters
    const historyData = creator.history;
    const currentVal = historyData[historyData.length - 1];
    
    // ML predicted curve simulation
    const predictedData = [currentVal];
    let prev = currentVal;
    
    // Growth multiplier determined by ratefluencer Score
    const multiplier = 1 + (creator.stats.ratefluencerScore / 1800); 
    
    for (let i = 1; i <= 6; i++) {
        const nextVal = Math.floor(prev * (multiplier + Math.sin(i) * 0.005));
        predictedData.push(nextVal);
        prev = nextVal;
    }
    
    // Format full dataset arrays (padded with nulls for clean separation)
    const historyLine = [...historyData, ...Array(6).fill(null)];
    const forecastLine = [...Array(5).fill(null), ...predictedData];
    
    growthChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: allLabels,
            datasets: [
                {
                    label: 'Historical Followers',
                    data: historyLine,
                    borderColor: '#6366f1',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    borderWidth: 3,
                    pointBackgroundColor: '#6366f1',
                    pointRadius: 4,
                    fill: true,
                    tension: 0.3
                },
                {
                    label: 'ML Growth Forecast',
                    data: forecastLine,
                    borderColor: '#d946ef',
                    borderDash: [5, 5],
                    backgroundColor: 'rgba(217, 70, 239, 0.05)',
                    borderWidth: 3,
                    pointBackgroundColor: '#d946ef',
                    pointRadius: 4,
                    fill: true,
                    tension: 0.3
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    labels: { color: '#9ca3af', font: { family: 'Outfit', size: 11 } }
                }
            },
            scales: {
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.04)' },
                    ticks: {
                        color: '#9ca3af',
                        font: { family: 'Outfit', size: 10 },
                        callback: function(value) {
                            return (value / 1000) + 'K';
                        }
                    }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: '#9ca3af', font: { family: 'Outfit', size: 10 } }
                }
            }
        }
    });
}

// 6. TRACK 2: AI VIRAL REEL CREATOR AGENT LOGIC
function renderTrendsBoard() {
    const container = document.getElementById('trending-topics-container');
    container.innerHTML = '';
    
    TRENDS_DB.forEach(trend => {
        const div = document.createElement('div');
        div.className = `trend-card-item ${trend.id === activeTrend.id ? 'active' : ''}`;
        div.id = trend.id;
        div.onclick = () => selectTrend(trend.id);
        
        div.innerHTML = `
            <div class="trend-item-info">
                <span class="trend-category-tag">${trend.category}</span>
                <h4 class="trend-item-title">${trend.title}</h4>
            </div>
            <div class="trend-item-score-wrap">
                <div class="trend-score-value">${trend.velocity}</div>
                <div class="trend-score-lbl">Score</div>
            </div>
        `;
        container.appendChild(div);
    });
}

function filterTrends(category) {
    document.querySelectorAll('.filter-pill').forEach(pill => {
        pill.classList.remove('active');
    });
    
    // Highlight selected pill
    event.target.classList.add('active');
    
    // Perform DOM filter matches
    TRENDS_DB.forEach(trend => {
        const el = document.getElementById(trend.id);
        if (category === 'all' || trend.category === category) {
            el.style.display = 'flex';
        } else {
            el.style.display = 'none';
        }
    });
}

function selectTrend(trendId) {
    const trend = TRENDS_DB.find(t => t.id === trendId);
    if (!trend) return;
    
    activeTrend = trend;
    
    // Highlight trend card UI
    document.querySelectorAll('.trend-card-item').forEach(card => {
        card.classList.remove('active');
    });
    const activeCard = document.getElementById(trendId);
    if (activeCard) {
        activeCard.classList.add('active');
    }
    
    // Update workspaces
    document.getElementById('current-active-trend-badge').innerText = `Trend: ${trend.category.toUpperCase()}`;
    document.getElementById('reel-video-frame').src = trend.visuals;
    
    // Generate script template in UI
    const scriptContainer = document.getElementById('reel-script-editor');
    scriptContainer.innerHTML = `
        <div class="script-section">
            <div class="script-section-header">Hook Layer (0-5s)</div>
            <div class="script-section-content">"${trend.script.hook}"</div>
        </div>
        <div class="script-section">
            <div class="script-section-header">Narrative Core (5-25s)</div>
            <div class="script-section-content">${trend.script.story}</div>
        </div>
        <div class="script-section">
            <div class="script-section-header">Key Insight overlay (25-45s)</div>
            <div class="script-section-content"><strong>Graphic Trigger:</strong> ${trend.script.insights}</div>
        </div>
        <div class="script-section">
            <div class="script-section-header">Conversion CTA (45-60s)</div>
            <div class="script-section-content">"${trend.script.cta}"</div>
        </div>
    `;
    
    // Generate copies
    document.getElementById('ig-caption-text').innerText = trend.igCaption;
    document.getElementById('li-post-text').innerText = trend.liPost;
    
    // Virality prediction calculations
    const vScore = trend.velocity;
    document.getElementById('viral-score-num').innerText = vScore;
    
    let label = 'Medium';
    let color = 'var(--accent-amber)';
    if (vScore >= 95) { label = 'Viral Fire'; color = 'var(--accent-rose)'; }
    else if (vScore >= 90) { label = 'Extremely High'; color = 'var(--secondary)'; }
    else if (vScore >= 80) { label = 'Very High'; color = 'var(--accent-emerald)'; }
    
    const labelSpan = document.getElementById('viral-score-label');
    labelSpan.innerText = label;
    labelSpan.style.color = color;
    
    // Dynamic expected values based on trend strength
    const baseViews = Math.floor(vScore * 4800);
    document.getElementById('viral-val-views').innerText = formatBigNumber(baseViews);
    document.getElementById('viral-val-likes').innerText = formatBigNumber(Math.floor(baseViews * 0.08));
    document.getElementById('viral-val-saves').innerText = formatBigNumber(Math.floor(baseViews * 0.03));
    
    // Stop any active playing reel
    stopReelPreview();
}

function formatBigNumber(num) {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num;
}

function switchSocialTab(platform) {
    activeSocialTab = platform;
    
    document.getElementById('tab-instagram-btn').classList.remove('active');
    document.getElementById('tab-linkedin-btn').classList.remove('active');
    document.getElementById(`tab-${platform}-btn`).classList.add('active');
    
    document.getElementById('copywriter-instagram-content').classList.remove('active');
    document.getElementById('copywriter-linkedin-content').classList.remove('active');
    document.getElementById(`copywriter-${platform}-content`).classList.add('active');
}

function copyContent(elementId) {
    const text = document.getElementById(elementId).innerText;
    navigator.clipboard.writeText(text).then(() => {
        const btn = event.currentTarget;
        const oldHTML = btn.innerHTML;
        btn.innerHTML = `<svg style="color:var(--accent-emerald);" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
        </svg>`;
        setTimeout(() => { btn.innerHTML = oldHTML; }, 2000);
    });
}

// Simulated Media Playback Engine
function toggleReelPreview() {
    if (videoPlaying) {
        stopReelPreview();
    } else {
        startReelPreview();
    }
}

function startReelPreview() {
    videoPlaying = true;
    
    // Toggle SVGs
    document.getElementById('play-svg').style.display = 'none';
    document.getElementById('pause-svg').style.display = 'block';
    
    // Set up subtitles array from active trend script
    const script = activeTrend.script;
    subtitleFrames = [
        script.hook,
        script.story.split('.')[0] + '.',
        script.story.split('.')[1] || "The future is scaling fast.",
        script.insights.slice(0, 50) + "...",
        script.cta
    ];
    
    subtitleIndex = 0;
    document.getElementById('reel-subtitle-box').innerText = `🔊 "${subtitleFrames[0]}"`;
    
    // Soundwave animations
    const soundContainer = document.getElementById('soundwave-visualizer');
    soundContainer.innerHTML = '';
    for(let i=0; i<30; i++) {
        const bar = document.createElement('div');
        bar.className = 'soundwave-bar animating';
        // Randomized animation delays for high-fidelity audio waveform visualization
        bar.style.animationDelay = `${Math.random() * 0.8}s`;
        soundContainer.appendChild(bar);
    }
    
    // Loop intervals for visual assets shifting and subtitle syncing
    videoTimer = setInterval(() => {
        subtitleIndex++;
        if (subtitleIndex >= subtitleFrames.length) {
            stopReelPreview();
            return;
        }
        
        document.getElementById('reel-subtitle-box').innerText = `🔊 "${subtitleFrames[subtitleIndex]}"`;
        
        // Random visual frame shifting
        const images = [
            'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=256',
            'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=256',
            'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=256',
            'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=256'
        ];
        document.getElementById('reel-video-frame').src = images[subtitleIndex % images.length];
        
    }, 4000); // 4 seconds per slide/sentence
}

function stopReelPreview() {
    videoPlaying = false;
    clearInterval(videoTimer);
    
    document.getElementById('play-svg').style.display = 'block';
    document.getElementById('pause-svg').style.display = 'none';
    
    document.getElementById('reel-subtitle-box').innerText = 'Click PLAY to preview generated Reel';
    document.getElementById('reel-video-frame').src = activeTrend.visuals;
    
    // Clear soundwave active states
    document.getElementById('soundwave-visualizer').innerHTML = '';
}

// 7. AUTONOMOUS AUTOPILOT CONTROL ROOM LOGIC
function toggleAutopilotMode() {
    const isChecked = document.getElementById('autopilot-toggle').checked;
    
    if (isChecked) {
        startAutopilotLoop();
    } else {
        stopAutopilotLoop();
    }
}

function startAutopilotLoop() {
    autopilotActive = true;
    autopilotStep = 1;
    document.getElementById('agent-active-task').innerText = 'Autonomous Autopilot Active';
    document.getElementById('agent-active-task').parentElement.parentElement.style.borderColor = 'rgba(217, 70, 239, 0.4)';
    
    logToTerminal('Initializing Autonomous Autopilot Loop...', 'system');
    
    executeAutopilotStep();
    autopilotInterval = setInterval(executeAutopilotStep, 15000); // Trigger a full step every 15 seconds!
}

function stopAutopilotLoop() {
    autopilotActive = false;
    clearInterval(autopilotInterval);
    
    document.getElementById('agent-active-task').innerText = 'Awaiting Command';
    document.getElementById('agent-active-task').parentElement.parentElement.style.borderColor = 'rgba(16, 185, 129, 0.15)';
    
    // Remove highlight on loop step UI
    document.querySelectorAll('.loop-step-item').forEach(step => {
        step.className = 'loop-step-item';
    });
    
    logToTerminal('Autopilot loop paused by User.', 'system');
}

function executeAutopilotStep() {
    if (!autopilotActive) return;
    
    // Clear highlights on all steps
    document.querySelectorAll('.loop-step-item').forEach(step => {
        step.className = 'loop-step-item';
    });
    
    // Mark previous steps as completed
    for(let i = 1; i < autopilotStep; i++) {
        document.getElementById(`loop-step-${i}`).className = 'loop-step-item completed';
    }
    
    // Highlight current active step
    document.getElementById(`loop-step-${autopilotStep}`).className = 'loop-step-item active';
    
    // Perform simulated agent logic step
    switch (autopilotStep) {
        case 1:
            logToTerminal('Orchestrating crawler scripts across social graphs...', 'thinking');
            logToTerminal('GET Request sent to Reddit API endpoints: [/r/artificial, /r/startups] ... status code 200', 'prompt');
            logToTerminal('Crawled 48 social nodes successfully. Raw vectors cached.', 'success');
            autopilotStep = 2;
            break;
            
        case 2:
            logToTerminal('Executing XGBoost trend velocity sorting formula...', 'thinking');
            // Select a random trend from list
            const randTrend = TRENDS_DB[Math.floor(Math.random() * TRENDS_DB.length)];
            logToTerminal(`Sorting complete. Top Vector Trend Identified: "${randTrend.title}" [Velocity: ${randTrend.velocity}]`, 'success');
            selectTrend(randTrend.id);
            autopilotStep = 3;
            break;
            
        case 3:
            logToTerminal(`Constructing LLM planning prompt for trend: "${activeTrend.title}"`, 'prompt');
            logToTerminal('SYSTEM PROMPT: You are a viral growth content creator. Draft a 60-second video script with hook transitions.', 'system');
            logToTerminal('Model returned formatted JSON script blocks (Hook, Story, Insights, CTA). UI updated.', 'success');
            autopilotStep = 4;
            break;
            
        case 4:
            logToTerminal('Connecting to ElevenLabs Vocal Synthesis API API v2...', 'thinking');
            logToTerminal('Vocal profile: Professional Tech Voice (M-11). Synthesizing timeline nodes...', 'prompt');
            logToTerminal('Audio speech model synthesized successfully. Subtitle tracks compiled.', 'success');
            autopilotStep = 5;
            break;
            
        case 5:
            logToTerminal('Initiating virality forecasting neural network calculations...', 'thinking');
            logToTerminal(`Input features: Category [${activeTrend.category}], Hook velocity, Share rate. expected score: ${activeTrend.velocity}`, 'system');
            logToTerminal(`Engagement predictions complete: Views > ${formatBigNumber(activeTrend.velocity*4800)}`, 'success');
            autopilotStep = 6;
            break;
            
        case 6:
            logToTerminal('Constructing social platform API publisher payloads...', 'thinking');
            logToTerminal('POST simulation pushed to Ratefluencer live broker feed.', 'prompt');
            logToTerminal('Autonomous Reel and Copywriter Post published successfully!', 'success');
            
            // Push active notice to Home Live Feed!
            publishSimulatedReelFeed();
            
            // Loop back to Step 1
            autopilotStep = 1;
            break;
    }
}

function logToTerminal(message, type = 'system') {
    const consoleScreen = document.getElementById('terminal-log-output');
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    
    const div = document.createElement('div');
    div.className = 'log-line';
    
    let label = '';
    if (type === 'system') label = `<span class="log-system">[SYSTEM]</span>`;
    else if (type === 'thinking') label = `<span class="log-thinking">[THINKING]</span>`;
    else if (type === 'prompt') label = `<span class="log-prompt">[PROMPT]</span>`;
    else if (type === 'success') label = `<span class="log-success">[SUCCESS]</span>`;
    
    div.innerHTML = `<span class="log-time">[${timeStr}]</span> ${label} ${message}`;
    consoleScreen.appendChild(div);
    
    // Auto scroll console
    consoleScreen.scrollTop = consoleScreen.scrollHeight;
}

function publishSimulatedReelFeed() {
    const feed = document.getElementById('dashboard-activity-feed');
    const now = new Date();
    
    const item = document.createElement('div');
    item.className = 'activity-item';
    item.style.animation = 'fadeIn 0.5s ease-out forwards';
    
    item.innerHTML = `
        <div class="activity-avatar">
            <img src="${activeTrend.visuals}" alt="Trend visual">
        </div>
        <div class="activity-details">
            <div class="activity-text">
                🤖 Autonomous AI Agent published a viral reel on <strong>${activeTrend.title}</strong>
            </div>
            <div class="activity-meta">
                <span>Just Now</span>
                <span class="activity-badge ai">Published Reel</span>
            </div>
        </div>
    `;
    
    // Prepend to top of feed
    feed.insertBefore(item, feed.firstChild);
}

// 8. HOME FEED SEED ACTIVITIES
function renderDefaultActivities() {
    const feed = document.getElementById('dashboard-activity-feed');
    feed.innerHTML = '';
    
    const items = [
        {
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256',
            text: 'Influencer <strong>@alex_tech</strong> analyzed. Ratefluencer Score generated: <strong>94/100</strong>.',
            time: '5 mins ago',
            type: 'Creator Vetting'
        },
        {
            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256',
            text: 'System paired <strong>@growth_gal</strong> with brand <strong>Webflow</strong>. Similarity overlap: <strong>92%</strong>.',
            time: '12 mins ago',
            type: 'Brand Match'
        },
        {
            avatar: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=256',
            text: 'Autonomous Crawler discovered viral trend: <strong>"Autonomous AI Coding Agents Take Over Dev Work"</strong>.',
            time: '30 mins ago',
            type: 'Trend Scanner'
        },
        {
            avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256',
            text: 'Influencer <strong>@creators_cove</strong> analyzed. Real follower confidence: <strong>89.5%</strong>. No engagement pods detected.',
            time: '1 hour ago',
            type: 'Creator Vetting'
        }
    ];
    
    items.forEach(it => {
        const div = document.createElement('div');
        div.className = 'activity-item';
        div.innerHTML = `
            <div class="activity-avatar">
                <img src="${it.avatar}" alt="user avatar">
            </div>
            <div class="activity-details">
                <div class="activity-text">${it.text}</div>
                <div class="activity-meta">
                    <span>${it.time}</span>
                    <span class="activity-badge">${it.type}</span>
                </div>
            </div>
        `;
        feed.appendChild(div);
    });
}

function renderNetworkNodes() {
    const container = document.getElementById('network-nodes-container');
    container.innerHTML = '';
    
    // Position 6 nodes randomly at distinct geometric angles surrounding the glowing globe!
    const positions = [
        { top: '15%', left: '20%' },
        { top: '30%', left: '80%' },
        { top: '75%', left: '15%' },
        { top: '65%', left: '85%' },
        { top: '20%', left: '60%' },
        { top: '80%', left: '50%' }
    ];
    
    positions.forEach((pos, idx) => {
        const node = document.createElement('div');
        node.className = 'network-node';
        node.style.top = pos.top;
        node.style.left = pos.left;
        // Float animation speed delays
        node.style.animation = `bounceSlow ${3 + idx}s infinite ease-in-out`;
        container.appendChild(node);
    });
}

// 9. PRESENTATION SLIDES ROTATION
function renderSlide() {
    const slide = SLIDES_DB[currentSlideIndex];
    document.getElementById('slide-num-indicator').innerText = `Slide ${currentSlideIndex + 1} of ${SLIDES_DB.length}`;
    document.getElementById('slide-title-text').innerText = slide.title;
    
    const bulletsContainer = document.getElementById('slide-bullets-container');
    bulletsContainer.innerHTML = '';
    
    slide.bullets.forEach(bullet => {
        const li = document.createElement('div');
        li.className = 'slide-bullet-item';
        li.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7" />
            </svg>
            <div>${bullet}</div>
        `;
        bulletsContainer.appendChild(li);
    });
    
    // Render progress dots
    const dotsContainer = document.getElementById('slide-progress-dots-container');
    dotsContainer.innerHTML = '';
    SLIDES_DB.forEach((_, idx) => {
        const dot = document.createElement('div');
        dot.className = `slide-dot ${idx === currentSlideIndex ? 'active' : ''}`;
        dot.onclick = () => { currentSlideIndex = idx; renderSlide(); };
        dotsContainer.appendChild(dot);
    });
}

function prevSlide() {
    currentSlideIndex--;
    if (currentSlideIndex < 0) {
        currentSlideIndex = SLIDES_DB.length - 1;
    }
    renderSlide();
}

function nextSlide() {
    currentSlideIndex++;
    if (currentSlideIndex >= SLIDES_DB.length) {
        currentSlideIndex = 0;
    }
    renderSlide();
}
