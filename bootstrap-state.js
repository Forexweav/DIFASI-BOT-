const fs = require('node:fs');
const path = require('node:path');

// Operational owner/chat state stays untracked. Create fresh defaults once;
// never replace a returning operator's saved data.
module.exports = function initializeState(baseDir = __dirname) {
  const templateDir = path.join(baseDir, '.state-templates');
  const dataDir = path.join(baseDir, 'data');
  fs.mkdirSync(dataDir, { recursive: true });
  for (const file of fs.readdirSync(templateDir)) {
    if (!file.endsWith('.json')) continue;
    try {
      fs.copyFileSync(path.join(templateDir, file), path.join(dataDir, file), fs.constants.COPYFILE_EXCL);
    } catch (error) {
      if (error?.code !== 'EEXIST') throw error;
    }
  }
};