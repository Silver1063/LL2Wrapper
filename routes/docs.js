import express from 'express';
import { db } from '../server.js';

const router = express.Router()

// the /docs endpoint implementation
router.get('/', async (req, res) => {
    const result = {
        "message": "Welcome to the Launch Library 2 Wrapper API",
        "version": "1.0.0",
        "documentation_url": "",
        "endpoints": {
            "Search the API": "/search?searchTerm=<Your Search Term>",
            "View id details": "/search/<item id>/details",
            "View id details (Optional disable caching)": "/search/<item id>/details?cacheDisabled=1",
            "View search History": "/history",
            "View Documentation": "/docs"
        }
    }

    res.json(result)
});

export default router;