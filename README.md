# Ratefluencer AI: Influencer Intelligence & Autonomous Content Ecosystem

### 🏆 Ratefluencer AI Hackathon 2026 - Winner Showcase Submission
An immersive, state-of-the-art Web Application combining advanced **Creator Vetting Models (Track 1)** and a **Viral Content Automation Agent (Track 2)** into a unified cyber-themed ecosystem.

---

## ⚡ Quick Start (No Complex Pipelines!)
This project was engineered to be highly optimized and immediately deployable without standard Node dependency nightmares or API key leaks. 

1. **Clone this repository** into your local folder.
2. **Open index.html** in any standard modern web browser (Google Chrome, Microsoft Edge, or Safari).
   - Alternatively, spin up a simple local server in this directory:
     ```bash
     npx http-server ./
     ```
     Or using Python:
     ```bash
     python -m http.server 8000
     ```
3. Enjoy the visual glassmorphic gradients, dynamic forecasts, interactive sliders, and autonomous autopiloting streams in real time!

---

## 🏗️ System Flow & Agent Architecture
The diagram below maps the multi-stage ingestion, vetting models, semantic NLP brand-alignment matrix, and synthetic video render loops that power the Ratefluencer Ecosystem:

```mermaid
flowchart TD
    %% Source Ingestion
    subgraph Data Ingestion
        A[Social Scrapers & Crawlers] -->|Audience demographic metrics| B[(Creator Profiles DB)]
        A -->|Real-time velocity feeds| C[(Social Trends Feed)]
    end

    %% Track 1 Logic
    subgraph Track 1: Creator Intelligence
        B --> D[XGBoost Ratefluencer Score Engine]
        B --> E[Authenticity Filter Pod/Bot detector]
        B --> F[Autoregressive Follower Forecasting]
        D & E & F --> G[Creator Vetting Panel]
    end

    %% Track 2 Logic
    subgraph Track 2: AI Reel Creator Agent
        C --> H[Velocity Trend Ranker]
        H --> I[LLM Hook & Scriptwriter]
        I --> J[Dynamic Copywriter IG & LI]
        I --> K[Synthesized voiceover & moving subtitles]
        J & K --> L[AI Video Workspace]
    end

    %% Brand Match RAG
    subgraph NLP Semantic Matchmaker
        G -->|Niche keywords vector| M[Semantic Similarity Matrix]
        L -->|Content context vector| M
        N[(Active Brand Portfolios)] --> M
        M -->|Vector alignment score| O[RAG Partnership Contracts]
    end

    %% Grand Challenge Autonomous Autopilot Loop
    subgraph Autopilot Control Room
        P[Autonomous Loop Toggle] -->|Step 1: Scrape| A
        P -->|Step 2: Rank & Select| H
        P -->|Step 3: Script & Copy| I
        P -->|Step 4: Voiceover Synthesis| K
        P -->|Step 5: Forecast Virality| Q[Neural Network Virality Predictor]
        P -->|Step 6: Auto-Publish| R[Live Broker Action Stream]
    end

    %% Stylings
    classDef source fill:#0f172a,stroke:#6366f1,stroke-width:2px,color:#f3f4f6;
    classDef t1 fill:#1e1b4b,stroke:#d946ef,stroke-width:2px,color:#f3f4f6;
    classDef t2 fill:#172554,stroke:#06b6d4,stroke-width:2px,color:#f3f4f6;
    classDef rag fill:#022c22,stroke:#10b981,stroke-width:2px,color:#f3f4f6;
    
    class A,B,C source;
    class D,E,F,G t1;
    class H,I,J,K,L t2;
    class M,N,O rag;
```

---

## 🛠️ Feature Walkthrough & Hackathon Requirements Met

### 📊 Track 1: AI Influencer Intelligence Engine
* **Ratefluencer Score™**: Predicts real business impact rather than vanity follower counts using a weighted multi-feature algorithm: `Score = (Engagement Rate * 0.4) + (Consistency * 0.2) + (Audience Quality * 0.3) + (Shares * 0.1)`.
* **Authenticity Vetting**: Displays live checks filtering real followers ratio, engagement pods, and suspicious bot pattern count spikes.
* **Growth Projection Engine**: Interactive Line charts rendered with **Chart.js** displaying 6 months of real historical follower values and a 6-month seasonal forecast.
* **NLP Brand Matching (RAG)**: A semantic matching algorithm comparing creator keywords with active brand briefs (Spotify, Stripe, Webflow, Apple, Nike) generating detailed partnership justification contexts.

### 🎥 Track 2: AI Viral Reel Creator Agent
* **Velocity-Ranked Trending Board**: Live scraped trends from tech, AI, startups, and creator economy filterable by niche.
* **AI Video Editing Workspace**: Separates video prompts into Hook, Narrative Story, Graphic Insights, and Call-to-Action.
* **Simulated Video Player**: Synthesizes a high-fidelity moving soundwave audio visualizer synced with moving frame visuals and speech overlay subtitles.
* **Dynamic Social Copywriters**: Automated copywriters generating customized captions and professional posts complete with engagement hooks and hashtags for Instagram & LinkedIn.
* **Virality Forecast**: Projects views, likes, and saves using a neural network scoring layout.

### 🤖 The Grand Challenge: Autonomous Autopilot Control Room
* **Autonomous Loop**: A toggle switch that sets off a continuous 6-stage AI process flow loop.
* **Glowing Bash Terminal**: Renders real-time retro logs mapping the agent's internal thoughts, prompt sequences, API calls, and status codes.
* **Live Feed Broker**: Automatically prepends published automated reels into the Home dashboard activity stream in real time.

### 📈 Embedded Hackathon Deliverables
* **Pitch Slide Deck**: A gorgeous interactive pitch slide presentation embedded directly in the navbar navigation.
* **System Architecture flows**: HTML/CSS stylized system flow charts mapping nodes, networks, and layers.
"# Ratefluencer-Hackathon-2k26" 
