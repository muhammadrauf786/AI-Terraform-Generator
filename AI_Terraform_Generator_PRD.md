# Product Requirements Document (PRD)

**Project Title:** AI Terraform Generator
**Category:** Full Stack Cloud & DevOps
**Target Audience:** Infrastructure Engineers.

## 1. Executive Summary & Objective
Writing Infrastructure as Code (IaC) is tedious and error-prone. The "AI Terraform Generator" is a React web app. A user draws an architecture on a canvas or types "I need a VPC with 2 public subnets, 2 private subnets, and an RDS instance." The Node.js backend uses the LLM to generate valid `.tf` files (HCL syntax) with standard AWS security group configurations, providing a downloadable zip.

## 2. Core Features & Capabilities
- **Text-to-HCL:** The LLM is specifically prompted to output HashiCorp Configuration Language (HCL) syntax.
- **Syntax Highlighting:** Uses `react-syntax-highlighter` to display the generated Terraform code.
- **Zip Archiving:** The Node.js backend uses `archiver` to bundle `main.tf`, `variables.tf`, and `outputs.tf` into a zip file for the user to download.

## 3. Technical Specifications & Architecture
- **Language/Framework:** Node.js (Express) + React.
- **Paradigm:** Code Generation SaaS.
- **Dependencies:** `openai`, `archiver`, `express`.

### 3.1 Required Directory Structure
```text
AI_Terraform_Generator/
├── AI_Terraform_Generator_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── src/
│   ├── index.js
│   ├── tf_generator.js
│   └── zip_service.js
└── tests/
    └── generator.test.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "DevOps Utility" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Setup AI Terraform Generator backend`.
  - **Commit 2:** Message: `Add LLM HCL generation logic`.
  - **Commit 3:** Message: `Integrate Zip Archiver for multi-file downloads`.

## 5. Security & Edge Cases
- **Hardcoded Secrets:** The AI might accidentally generate a `main.tf` that includes hardcoded AWS Access Keys. The prompt MUST strictly forbid this and instruct the AI to use `var.aws_access_key` instead.
