const fs = require('fs');
const files = ['src/components/HeroSection.tsx', 'src/components/MediaAndInstaSection.tsx', 'src/data/ecellData.ts'];
for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/\/assets\/[^'"]+/g, (match) => match.replace(/ /g, '_'));
  fs.writeFileSync(file, content);
}
console.log('Fixed paths!');
