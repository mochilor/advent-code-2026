import * as fs from 'fs';
import * as path from 'path';

const day = process.env.npm_config_today;
const paddedDay = day.padStart(2, '0');

const destinationFolder = path.join(import.meta.dirname, '..', 'src', paddedDay);
const templatesFolder = path.join(import.meta.dirname, 'templates');
const destinationIndexFile = path.join(destinationFolder, 'index.ts');
const destinationTestFile = path.join(import.meta.dirname, '..', 'tests', `${paddedDay}.test.ts`);
const packageFile = path.join(import.meta.dirname, '..', 'package.json');
const puzzleDataFile = path.join(import.meta.dirname, '..', 'inputs', paddedDay);

console.log(`🔧 Preparing day ${day}...`);

// 1. Create new day folder
fs.mkdirSync(destinationFolder); 

// 2. Copy template files
fs.copyFileSync(
    path.join(templatesFolder, 'index'),
    path.join(destinationIndexFile),
);
fs.copyFileSync(
    path.join(templatesFolder, 'puzzle'),
    path.join(destinationFolder, 'puzzle1.ts'),
);
fs.copyFileSync(
    path.join(templatesFolder, 'puzzle'),
    path.join(destinationFolder, 'puzzle2.ts'),
);
fs.copyFileSync(
    path.join(templatesFolder, 'test'),
    path.join(destinationTestFile),
);

// 3. Adjust file contents
fs.readFile(destinationIndexFile, 'utf8', function (err, data) {
    if (err) throw err;

    const result = data.replace(/\$PADDED_DAY/g, paddedDay).replace(/\$DAY/g, day);
  
    fs.writeFile(destinationIndexFile, result, 'utf8', function (err) {
       if (err) throw err;
    });
});
fs.readFile(destinationTestFile, 'utf8', function (err, data) {
    if (err) throw err;

    const result = data.replace(/\$PADDED_DAY/g, paddedDay).replace(/\$DAY/g, day);
  
    fs.writeFile(destinationTestFile, result, 'utf8', function (err) {
       if (err) throw err;
    });
});
fs.readFile(packageFile, 'utf8', function (err, data) {
    if (err) throw err;

    const json = JSON.parse(data);
    
    json.scripts[`build${day}`] = `parcel build src/${paddedDay}/index.ts && cd dist && node index.js`;

    const result = JSON.stringify(json, null, 2);

    fs.writeFile(packageFile, result, 'utf8', function (err) {
        if (err) throw err;
     });
});

// 4. Create empty puzzle data file
fs.closeSync(fs.openSync(puzzleDataFile, 'w'));

// 5. Summary
console.log('Done! These files were created:');
console.log('');
console.log(` - ${destinationIndexFile}`);
console.log(` - ${path.join(destinationFolder, 'puzzle1.ts')}`);
console.log(` - ${path.join(destinationFolder, 'puzzle2.ts')}`);
console.log(` - ${destinationTestFile}`);
console.log('');
console.log('And package.json file was adjusted to include the new day!')
console.log(`You can run it with \`npm run build${day}\``)
console.log('');
console.log('Next steps:');
console.log(`- Get the puzzle data from https://adventofcode.com/2026/day/${day}/input`);
console.log(`- Paste it into the file ${puzzleDataFile}`);
console.log(`- Adjust the test file ${destinationTestFile}`)
console.log(`- Solve the puzzle! 🧩`)
