/**
 * IEEE SB JISCE - Automated Committee Update Utility
 * Quickly updates committee rosters across the JSON database, seed files, and client data stores.
 * 
 * Usage:
 *   node scripts/update-committee.cjs [path-to-members.json]
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DB_FILE = path.join(ROOT, 'server', 'data', 'db.json');
const SEED_FILE = path.join(ROOT, 'server', 'data', 'db.seed.json');
const DATA_JS_FILES = [
  path.join(ROOT, 'js', 'data.js'),
  path.join(ROOT, 'IEEE_JISCE_HTML', 'js', 'data.js'),
  path.join(ROOT, 'IEEE_XAMPP_READY', 'js', 'data.js'),
  path.join(ROOT, 'IEEE_JISCE_Production_Ready', 'IEEE_JISCE_HTML', 'js', 'data.js'),
  path.join(ROOT, 'IEEE_JISCE_Production_Ready', 'IEEE_XAMPP_READY', 'js', 'data.js')
];

function updateCommitteeRoster(newMembers) {
  if (!Array.isArray(newMembers) || newMembers.length === 0) {
    console.error('Error: newMembers must be a non-empty array of member objects.');
    return;
  }

  console.log(`Updating committee roster with ${newMembers.length} members...`);

  // 1. Update server db.json
  if (fs.existsSync(DB_FILE)) {
    const db = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
    db.team = newMembers;
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf8');
    console.log(`✅ Updated: ${DB_FILE}`);
  }

  // 2. Update server db.seed.json
  if (fs.existsSync(SEED_FILE)) {
    const seed = JSON.parse(fs.readFileSync(SEED_FILE, 'utf8'));
    seed.team = newMembers;
    fs.writeFileSync(SEED_FILE, JSON.stringify(seed, null, 2), 'utf8');
    console.log(`✅ Updated: ${SEED_FILE}`);
  }

  // 3. Update data.js files
  DATA_JS_FILES.forEach(filePath => {
    if (fs.existsSync(filePath)) {
      let content = fs.readFileSync(filePath, 'utf8');
      // Replace team array in DEFAULT_IEEE_DATA
      content = content.replace(/"team":\s*\[[\s\S]*?\n\s*\],/, `"team": ${JSON.stringify(newMembers, null, 2)},`);
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`✅ Updated: ${filePath}`);
    }
  });

  console.log('🎉 Successfully synchronized committee roster across all storage files!');
}

// CLI argument parsing
const inputArg = process.argv[2];
if (inputArg && fs.existsSync(inputArg)) {
  const fileData = JSON.parse(fs.readFileSync(inputArg, 'utf8'));
  const members = Array.isArray(fileData) ? fileData : (fileData.team || fileData.teamMembers);
  if (members) updateCommitteeRoster(members);
} else {
  module.exports = { updateCommitteeRoster };
}
