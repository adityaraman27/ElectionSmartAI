# Smart Election Assistant

## Problem Statement
Understanding the election process, verifying eligibility, and finding necessary resources can be confusing and overwhelming, especially for first-time voters, students, and the elderly. Misinformation further complicates the democratic process.

## Chosen Vertical
Civic / Election Assistant

## Features
- **Conversational AI Assistant**: Context-aware chat interface to answer election queries.
- **Election Process Guide**: Interactive, step-by-step guide from registration to results.
- **Smart Eligibility Checker**: Determine voting eligibility based on user profile.
- **Timeline Visualizer**: Track important election phases and deadlines.
- **Personalized User Modes**: Tailored guidance for first-time voters, students, and seniors.
- **Multilingual Support**: Information accessible in multiple languages.
- **Document Checklist Generator**: Dynamic list of required documents for registration/voting.
- **Myth vs Fact Section**: Combats common election misinformation.

## Tech Stack
- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES6 Modules)
- **Backend**: Node.js, Express.js
- **Database**: Firebase Firestore (Mocked in simple setup)
- **Integrations**: Dialogflow/Gemini API (Conversational AI), Google Maps API (Mocked Polling Stations)

## Architecture Diagram
```
[ User (Browser) ]
      |
      v (HTTP/REST)
[ Node.js/Express Backend ] ---> [ Firebase Firestore ]
      |
      v (API Calls)
[ Gemini AI / Google Maps ]
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- NPM (Node Package Manager)

### Installation
1. **Clone the repository:**
   ```bash
   git clone https://github.com/adityaraman27/ElectionSmartAI.git
   cd ElectionSmartAI
   ```

2. **Backend Setup:**
   ```bash
   cd backend
   npm install
   # Create a .env file and add your API keys:
   # GEMINI_API_KEY=your_key_here
   npm start
   ```

3. **Frontend Setup:**
   - The frontend is built with simple HTML/CSS/JS.
   - Simply open `frontend/index.html` in your web browser or use a local server like Live Server.

## Future Improvements
- **Voice Interaction**: Add speech-to-text and text-to-speech.
- **Real-time Notifications**: SMS or email reminders for election dates.
- **Location-Aware Polling**: Actual integration with civic APIs to find exact polling locations.
- **Gamification**: Badges for completing learning modules.
