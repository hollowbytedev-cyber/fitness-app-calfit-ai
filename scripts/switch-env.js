const fs = require('fs');
const path = require('path');

const ENVIRONMENTS = {
  dev: '.env.development',
  prod: '.env.production'
};

function switchEnvironment(targetEnv) {
  const envFile = ENVIRONMENTS[targetEnv];
  
  if (!envFile) {
    console.error(`❌ Invalid environment: ${targetEnv}`);
    console.log(`Available environments: ${Object.keys(ENVIRONMENTS).join(', ')}`);
    process.exit(1);
  }

  const envFilePath = path.resolve(envFile);
  const localEnvPath = path.resolve('.env.local');

  if (!fs.existsSync(envFilePath)) {
    console.error(`❌ Environment file ${envFile} not found`);
    process.exit(1);
  }

  try {
    // Copy the target environment file to .env.local
    fs.copyFileSync(envFilePath, localEnvPath);
    console.log(`✅ Successfully switched to ${targetEnv} environment`);
    console.log(`📁 Using configuration from: ${envFile}`);
    
    // Show current environment variables (optional)
    if (process.argv.includes('--show-vars')) {
      const envContent = fs.readFileSync(envFilePath, 'utf8');
      console.log('\n📋 Current environment variables:');
      console.log(envContent);
    }
  } catch (error) {
    console.error(`❌ Failed to switch environment: ${error.message}`);
    process.exit(1);
  }
}

// Get the target environment from command line arguments
const targetEnv = process.argv[2];

if (!targetEnv) {
  console.error('❌ Please specify an environment');
  console.log('Usage: node scripts/switch-env.js <env>');
  console.log(`Available environments: ${Object.keys(ENVIRONMENTS).join(', ')}`);
  process.exit(1);
}

switchEnvironment(targetEnv);