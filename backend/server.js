const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Routes
const chatRoutes = require('./routes/chatRoutes');
const faqRoutes = require('./routes/faqRoutes');
const eligibilityRoutes = require('./routes/eligibilityRoutes');

app.use('/api/chat', chatRoutes);
app.use('/api/faq', faqRoutes);
app.use('/api/eligibility', eligibilityRoutes);

app.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'ElectionSmart AI Backend is running' });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
