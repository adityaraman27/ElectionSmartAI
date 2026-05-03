// Simple mock controller for Chat/AI

exports.handleChat = async (req, res) => {
    try {
        const { message, mode } = req.body;
        
        if (!message) {
            return res.status(400).json({ error: 'Message is required' });
        }

        // Mock AI logic based on keywords
        let reply = "I am currently running in offline mock mode. I can answer basic questions about registration, voting, and eligibility.";
        const lowerMsg = message.toLowerCase();

        if (lowerMsg.includes('register')) {
            reply = "You can register to vote online, by mail, or in person. Deadlines vary by state.";
        } else if (lowerMsg.includes('where') || lowerMsg.includes('polling')) {
            reply = "You can find your polling place by visiting your local election office website or using a voter lookup tool.";
        } else if (lowerMsg.includes('eligible') || lowerMsg.includes('who can vote')) {
            reply = "Generally, you must be a U.S. citizen, meet your state's residency requirements, and be 18 years old on or before Election Day.";
        }

        // Handle user modes
        if (mode === 'student') {
            reply += " As a student, you often have the choice to register at your home address or your campus address, depending on state laws.";
        } else if (mode === 'first-time') {
            reply += " Since this is your first time, make sure to bring a valid ID, as it is required in many states for first-time voters.";
        }

        res.json({ reply });
    } catch (error) {
        console.error('Chat Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
