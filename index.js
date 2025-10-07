const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Read the JSON file
const postsPath = path.join(__dirname, 'posts.json');
const posts = JSON.parse(fs.readFileSync(postsPath, 'utf8'));

// API endpoint to get all posts
app.get('/api/posts', (req, res) => {
    res.json(posts);
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});