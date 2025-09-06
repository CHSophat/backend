const { Author } = require('../models/Author');
const handleError = (error, res) => {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
};

// Create Author
exports.createAuthor = async (req, res) => {
    try {
        const author = await Author.create(req.body);
        res.status(201).json({ success: true, data: author });
    } catch (error) {
        handleError(error, res);
    }
};

// Get all Authors
exports.getAllAuthors = async (req, res) => {
    try {
        const authors = await Author.findAll();
        res.json({ success: true, data: authors });
    } catch (error) {
        handleError(error, res);
    }
};

// Get Author by ID
exports.getAuthorById = async (req, res) => {
    try {
        const { id } = req.params;
        const author = await Author.findByPk(id);
        if (!author) return res.status(404).json({ success: false, message: 'Author not found' });
        res.json({ success: true, data: author });
    } catch (error) {
        handleError(error, res);
    }
};

// Update Author (PUT/PATCH)
exports.updateAuthor = async (req, res) => {
    try {
        const { id } = req.params;
        const author = await Author.findByPk(id);
        if (!author) return res.status(404).json({ success: false, message: 'Author not found' });
        await author.update(req.body);
        res.json({ success: true, data: author });
    } catch (error) {
        handleError(error, res);
    }
};

// Delete Author
exports.deleteAuthor = async (req, res) => {
    try {
        const { id } = req.params;
        const author = await Author.findByPk(id);
        if (!author) return res.status(404).json({ success: false, message: 'Author not found' });
        await author.destroy();
        res.json({ success: true, message: 'Author deleted successfully' });
    } catch (error) {
        handleError(error, res);
    }
};
