#!/usr/bin/env node

/**
 * Generate version information from git and package.json
 * This runs during the build process to create src/lib/version.json
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

function execGitCommand(command, fallback = 'unknown') {
  try {
    return execSync(command, { encoding: 'utf8' }).trim();
  } catch (error) {
    console.warn(`Git command failed: ${command}`);
    return fallback;
  }
}

function getVersionInfo() {
  // Read package.json version
  const packageJson = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), 'package.json'), 'utf8')
  );

  // Get git information
  const gitCommitHash = execGitCommand('git rev-parse --short HEAD', 'dev');
  const gitCommitHashFull = execGitCommand('git rev-parse HEAD', 'unknown');
  const gitBranch = execGitCommand('git rev-parse --abbrev-ref HEAD', 'main');
  const gitCommitDate = execGitCommand('git log -1 --format=%cd --date=iso', new Date().toISOString());
  const gitCommitMessage = execGitCommand('git log -1 --pretty=%B', 'Initial commit');
  const gitTag = execGitCommand('git describe --tags --abbrev=0 2>/dev/null', null);

  // Get build information
  const buildDate = new Date().toISOString();
  const buildTimestamp = Date.now();

  // Vercel environment variables (available in production)
  const vercelEnv = {
    commit: process.env.VERCEL_GIT_COMMIT_SHA || gitCommitHashFull,
    commitShort: process.env.VERCEL_GIT_COMMIT_SHA?.substring(0, 7) || gitCommitHash,
    branch: process.env.VERCEL_GIT_COMMIT_REF || gitBranch,
    commitMessage: process.env.VERCEL_GIT_COMMIT_MESSAGE || gitCommitMessage,
    commitAuthor: process.env.VERCEL_GIT_COMMIT_AUTHOR_NAME || execGitCommand('git log -1 --pretty=%an', 'Unknown'),
  };

  return {
    version: packageJson.version,
    name: packageJson.name,
    git: {
      commit: vercelEnv.commit,
      commitShort: vercelEnv.commitShort,
      branch: vercelEnv.branch,
      tag: gitTag,
      message: vercelEnv.commitMessage.split('\n')[0], // First line only
      author: vercelEnv.commitAuthor,
      date: gitCommitDate,
    },
    build: {
      date: buildDate,
      timestamp: buildTimestamp,
      environment: process.env.VERCEL_ENV || process.env.NODE_ENV || 'development',
    },
  };
}

// Generate and write version file
const versionInfo = getVersionInfo();
const outputPath = path.join(process.cwd(), 'src', 'lib', 'version.json');

// Ensure directory exists
fs.mkdirSync(path.dirname(outputPath), { recursive: true });

// Write version file
fs.writeFileSync(outputPath, JSON.stringify(versionInfo, null, 2));

console.log('✓ Version info generated:');
console.log(`  Version: ${versionInfo.version}`);
console.log(`  Commit: ${versionInfo.git.commitShort} (${versionInfo.git.branch})`);
console.log(`  Build: ${versionInfo.build.environment}`);
console.log(`  Output: ${outputPath}`);

module.exports = versionInfo;
