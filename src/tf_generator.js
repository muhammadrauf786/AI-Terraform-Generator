const OpenAI = require('openai');

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock',
});

async function generateTerraformFiles(userPrompt) {
    if (process.env.OPENAI_API_KEY === 'mock' || !process.env.OPENAI_API_KEY) {
        return {
            "main.tf": "provider \\"aws\\" {\\n  region = var.region\\n}\\n\\nresource \\"aws_s3_bucket\\" \\"b\\" {\\n  bucket = \\"mock-bucket\\"\\n}",
            "variables.tf": "variable \\"region\\" {\\n  default = \\"us-east-1\\"\\n}",
            "outputs.tf": "output \\"bucket_name\\" {\\n  value = aws_s3_bucket.b.id\\n}"
        };
    }

    const systemPrompt = \`You are an Expert DevOps Engineer.
    The user will describe their desired cloud infrastructure.
    You must generate valid Terraform (HCL) code.
    
    CRITICAL SECURITY RULE: NEVER hardcode AWS Access Keys, Secret Keys, or Passwords. Always use variables (e.g. var.db_password).
    
    Output MUST be a strict JSON object with exactly three keys:
    {
      "main.tf": "...",
      "variables.tf": "...",
      "outputs.tf": "..."
    }\`;

    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            response_format: { type: "json_object" },
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: userPrompt }
            ],
            temperature: 0.1,
        });

        const content = response.choices[0].message.content || "{}";
        return JSON.parse(content);
    } catch (error) {
        throw new Error(\`AI TF Generation Failed: \${error.message}\`);
    }
}

module.exports = { generateTerraformFiles };
