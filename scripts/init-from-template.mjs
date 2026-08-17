#!/usr/bin/env node

import { initFromTemplate } from './lib/template-init/index.js';
import { GITHUB_PRIVATE_MANIFEST } from './lib/template-init/manifests/github-private.js';
import { printHelp } from './lib/template-init/parse-args.js';
import { brandHeader, error as printError } from './lib/template-init/terminal.js';

const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h')) {
  brandHeader('.github-private org meta-repository template');
  printHelp('.github-private-template');
  process.exit(0);
}

initFromTemplate({
  manifest: GITHUB_PRIVATE_MANIFEST,
  includePackageName: false,
  includeAuthorStep: true,
  includeBundler: true,
  defaultBundler: 'none',
  fixedRepoName: '.github-private',
  includeOrgProfile: true,
  templateLabel: '.github-private org meta-repository template',
  authorStep: {
    stepTitle: 'maintainer (Git owner)',
    selectMessage: 'How should we set the repository maintainer?',
    acceptLabel: 'Accept detected Git owner',
  },
  scriptsCleanup: 'all',
  nextSteps:
    'review git diff, push to .github-private (private), then edit profile/README.md (from templates/profile/README.md)',
}).catch((err) => {
  printError(`Init failed: ${err.message}`);
  process.exit(1);
});
