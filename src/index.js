require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { generateTerraformFiles } = require('./tf_generator');
const { createZipArchive } = require('./zip_service');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.post('/api/generate', async (req, res) => {
    try {
        const { prompt } = req.body;
        if (!prompt) return res.status(400).json({ error: 'Prompt is required' });

        const files = await generateTerraformFiles(prompt);
        res.json(files);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/generate/zip', async (req, res) => {
    try {
        const { prompt } = req.body;
        if (!prompt) return res.status(400).json({ error: 'Prompt is required' });

        const files = await generateTerraformFiles(prompt);
        
        res.setHeader('Content-Type', 'application/zip');
        res.setHeader('Content-Disposition', 'attachment; filename=terraform_infra.zip');
        
        await createZipArchive(files, res);
    } catch (error) {
        if (!res.headersSent) {
            res.status(500).json({ error: error.message });
        }
    }
});

app.listen(PORT, () => {
    console.log(\`🚀 AI Terraform Generator API running on port \${PORT}\`);
});
