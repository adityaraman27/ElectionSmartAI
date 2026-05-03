const faqs = [
    {
        id: 1,
        question: "How do I register to vote?",
        answer: "You can register online, by mail, or in person at your local election office or DMV."
    },
    {
        id: 2,
        question: "Do I need to bring an ID to vote?",
        answer: "Voter ID laws vary by state. Some require photo ID, some accept non-photo ID, and some require no ID if you are already verified."
    },
    {
        id: 3,
        question: "Can I vote by mail?",
        answer: "Most states offer absentee or mail-in voting, though some require a valid excuse."
    }
];

exports.getFAQs = (req, res) => {
    res.json(faqs);
};

exports.searchFAQs = (req, res) => {
    const { q } = req.query;
    if (!q) {
        return res.json(faqs);
    }

    const lowerQ = q.toLowerCase();
    const filtered = faqs.filter(faq => 
        faq.question.toLowerCase().includes(lowerQ) || 
        faq.answer.toLowerCase().includes(lowerQ)
    );

    res.json(filtered);
};
