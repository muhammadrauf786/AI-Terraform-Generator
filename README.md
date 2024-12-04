# AI Terraform Generator

A DevOps utility to rapidly generate secure, modular Terraform (.tf) code using AI.

## Features
- **Text-to-HCL:** Translates natural language requirements (e.g., "VPC with 2 public subnets") into valid HashiCorp Configuration Language.
- **Secure by Default:** Prompts explicitly forbid hardcoding AWS keys, ensuring \`var.aws_access_key\` is used.
- **Zip Downloads:** The Express backend packages \`main.tf\`, \`variables.tf\`, and \`outputs.tf\` into a downloadable ZIP archive.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Set Environment Variables:
   ```
   OPENAI_API_KEY=...
   ```
3. Run the API:
   ```bash
   npm start
   ```
4. Test the API:
   ```bash
   curl -X POST -H "Content-Type: application/json" -d '{"prompt":"A simple S3 bucket"}' http://localhost:3000/api/generate/zip -o terraform.zip
   ```

**Author:** Muhammad Rauf
