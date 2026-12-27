# AI Terraform Generator: Text to HCL Sketch

Node.js and Express sketch for turning a natural language infrastructure request into Terraform files and a downloadable zip.

Full write-up: https://muhammadrauf.com/ai-terraform-generator-text-to-hcl-validate/

## Honest scope, read first

Checked on 2026-12-27 by static trace and Node syntax checks. The Express entry point and generator module contain escaped template literals and cannot load as committed. Only the zip service and test file parse, and the test imports the broken generator. The package test script runs a Jest style test directly with Node instead of Jest. There is no lockfile, and the entry point requires a dotenv package that is not declared. Dependencies, the model, Terraform, and tests were not run.

This is not a working secure by default Terraform generator yet. The requirements describe a React canvas app with syntax highlighting, but no frontend files exist. Without a model key, every prompt returns the same fixed S3 bucket with no mock label in the response, files, or zip. The mock omits provider pinning, backend guidance, encryption, versioning, public access block, logging, lifecycle, and tags. Live mode prompts the model for three JSON file keys and forbids hardcoded secrets, then trusts the parsed JSON without schema validation, file allowlist, HCL parsing, terraform fmt, terraform validate, tflint, Checkov, secret scanning, cost estimation, plan review, or apply boundary. Extra or traversal style file names can reach the zip service, values are not type or size checked, and archive errors after headers are sent are swallowed. Endpoints allow any CORS origin, have no authentication or rate limiting, do not validate prompt type, return provider error messages, and can trigger paid model calls.

## What exists

- Express JSON and zip generation endpoint sketch
- Fixed mock S3 Terraform files
- Model prompt requesting main, variables, and outputs files
- Archiver based zip streaming
- Jest style mock shape test

## Installation

```bash
git clone https://github.com/muhammadrauf786/AI-Terraform-Generator.git
cd AI-Terraform-Generator
npm install
npm start
```

Node.js 18 or newer is the intended baseline. The documented start command will fail until source syntax and the missing dotenv dependency are repaired, and deterministic Terraform validation still needs implementation.

## Safer workflow

1. Repair syntax, dependency declarations, test runner, and lockfile. Label mock output everywhere.
2. Constrain generation with Terraform and provider versions, naming, tagging, environment, and approved modules.
3. Validate exactly the allowlisted files, string values, size limits, and safe archive names.
4. Run format, validate, tflint, policy scan, and secret scan in a sandbox. Show the report with the code.
5. Require human review of terraform plan against real state before apply.
6. Authenticate endpoints, rate limit generation, redact prompts, and return safe errors.
7. Package a README, versions file, variable examples without secrets, and validation report in the zip.

## Testing

Needed coverage: clean startup, Jest runner, mock labelling, response schema, file allowlist, archive names, HCL validation fixtures, policy scan failures, endpoint authentication, and provider error handling.

## Limitations

- Entry point and generator cannot load, wrong test runner, no lockfile, undeclared dotenv
- No React canvas frontend or syntax highlighting
- Fixed mock bucket for every prompt, unlabelled, weak secure defaults
- Prompt only secret rule, no schema, HCL, policy, secret, cost, or plan validation
- Arbitrary model file names reach zip, values unbounded
- Any origin CORS, no authentication, unauthenticated paid model endpoint

## Contributing

See CONTRIBUTING.md. Synthetic infrastructure prompts only.

## License

MIT License. See the `LICENSE` file for details. Copyright holder Muhammad Rauf as stated in that file.

Maintainer: Muhammad Rauf. Related AI automation work: https://muhammadrauf.com/ai-solutions/
