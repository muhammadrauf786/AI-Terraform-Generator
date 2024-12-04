const { generateTerraformFiles } = require('../src/tf_generator');

describe('TF Generator', () => {
    it('should return mock files containing main, variables, and outputs', async () => {
        process.env.OPENAI_API_KEY = 'mock'; // Force mock
        
        const files = await generateTerraformFiles("A simple VPC");
        
        expect(files).toHaveProperty('main.tf');
        expect(files).toHaveProperty('variables.tf');
        expect(files).toHaveProperty('outputs.tf');
        expect(files['main.tf']).toContain('aws_s3_bucket');
    });
});
