exports.checkEligibility = (req, res) => {
    const { age, citizenship, residency } = req.body;

    if (!age || !citizenship) {
        return res.status(400).json({ error: 'Age and citizenship are required.' });
    }

    let isEligible = false;
    let message = '';
    let missingRequirements = [];

    if (citizenship !== 'citizen') {
        missingRequirements.push('Must be a citizen.');
    }
    
    if (age < 18) {
        missingRequirements.push(`Must be 18 years old (currently ${age}).`);
    }

    if (missingRequirements.length === 0) {
        isEligible = true;
        message = 'You appear to be eligible to vote! Ensure you are registered in your local jurisdiction.';
    } else {
        message = 'You are currently not eligible to vote in federal elections based on the provided information.';
    }

    res.json({
        isEligible,
        message,
        missingRequirements
    });
};
