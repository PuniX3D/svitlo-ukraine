import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {resolve, join} from 'node:path';

const [, , directory, channel = 'stable'] = process.argv;
if (!directory || !['stable', 'candidate'].includes(channel)) {
    throw Error('Usage: node .github/scripts/package-release.mjs OUTPUT_DIRECTORY [stable|candidate]');
}

const source = readFileSync(new URL('../../Svitlo.js', import.meta.url), 'utf8');
const changelog = readFileSync(new URL('../../CHANGELOG.md', import.meta.url), 'utf8');
const version = /^const VERSION = '(\d+\.\d+\.\d+)';$/m.exec(source)?.[1];
if (!version || !source.startsWith('// Світло ' + version + ' ') || !source.includes('Script.complete()')) {
    throw Error('Svitlo.js has an invalid version or entry point');
}
const entry = changelog.split(/^## /m).find(section => section.startsWith(version + '\n'));
if (!entry) throw Error('No changelog entry for ' + version);
const notes = entry.slice(entry.indexOf('\n') + 1).trim();
if (!notes) throw Error('The changelog entry is empty');

const tag = 'v' + version + (channel === 'candidate' ? '-rc.19' : '');
const name = 'Svitlo-' + tag;
const build = channel === 'candidate'
    ? source.replace('// Світло ' + version + ' ', '// Світло ' + tag.slice(1) + ' ')
        .replace("const VERSION = '" + version + "';", "const VERSION = '" + tag.slice(1) + "';")
    : source;
const output = resolve(directory);
mkdirSync(output, {recursive: true});
for (const extension of ['js', 'txt']) {
    writeFileSync(join(output, name + '.' + extension), build);
}
// Clients released before versioned filenames look for this asset to update.
writeFileSync(join(output, 'Svitlo.js'), build);
writeFileSync(join(output, name + '.scriptable'), JSON.stringify({
    always_run_in_app: false,
    icon: {color: 'deep-blue', glyph: 'bolt'},
    name: 'Світло',
    script: build,
    share_sheet_inputs: []
}, null, 2) + '\n');
writeFileSync(join(output, 'release-notes.md'), notes + '\n\n' +
    'Install from the Assets section. Import `' + name + '.scriptable` from the Files share sheet, or copy `' + name + '.txt` into Scriptable. ' +
    'When replacing an existing script, keep its name so the assigned widgets can still find it.\n');
console.log(tag);
