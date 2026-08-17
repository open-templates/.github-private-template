import { COMMON_MANIFEST } from './common.js';

/**
 * Adopter manifest for `.github-private` org meta-repositories.
 * Copies `templates/profile/README.md` → `profile/README.md` (member org homepage).
 *
 * @type {[string, string][]}
 */
export const GITHUB_PRIVATE_MANIFEST = [
  ...COMMON_MANIFEST,
  ['README.md', 'README.md'],
  ['profile/README.md', 'profile/README.md'],
];
