import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {createReadStream} from 'node:fs';
import {copyFile, lstat, mkdir, mkdtemp, readFile, realpath, rename, rm, writeFile} from 'node:fs/promises';
import {dirname, join, relative, resolve, sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {buildAssetCatalog, buildSequencerDatabase} from '../scripts/animations/catalog.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const parent = join(root, 'assets');
const output = join(parent, 'animated-spell-effects');
const lock = JSON.parse(await readFile(join(parent, 'sources.json'), 'utf8'));

function git(cwd, args) {
    return execFileSync('git', ['-C', cwd, ...args], {encoding: 'utf8', maxBuffer: 8 * 1024 * 1024});
}

async function blobHash(path) {
    const stat = await lstat(path);
    if (!stat.isFile() || stat.isSymbolicLink()) throw new Error('Not a regular asset: ' + path);
    const hash = createHash('sha1').update('blob ' + stat.size + '\0');
    for await (const chunk of createReadStream(path)) hash.update(chunk);
    return {sha: hash.digest('hex'), size: stat.size};
}

async function copyVerified(source, target, sha, checkout) {
    const sourcePath = await realpath(source);
    if (!sourcePath.startsWith(checkout + sep)) throw new Error('Asset escapes upstream checkout: ' + source);
    if (!(await lstat(source)).isFile()) throw new Error('Not a regular asset: ' + source);
    await mkdir(dirname(target), {recursive: true});
    await copyFile(source, target);
    const result = await blobHash(target);
    if (result.sha !== sha) throw new Error('Asset differs from pinned Git blob: ' + source);
    return result.size;
}

async function writeGitNotice(checkout, commit, file, target, expectedSha) {
    // Read exact Git bytes, even if core.autocrlf changed the checkout's text files.
    const bytes = execFileSync('git', ['-C', checkout, 'cat-file', 'blob', commit + ':' + file]);
    const sha = createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex');
    if (sha !== expectedSha) throw new Error('Notice differs from pinned Git blob: ' + file);
    await writeFile(target, bytes);
}

async function stageSource(spec, temp, entries) {
    const checkout = await realpath(resolve(root, spec.checkout)).catch(() => {
        throw new Error('Missing submodule: ' + spec.checkout + '. Run git submodule update --init first.');
    });
    if (git(checkout, ['rev-parse', 'HEAD']).trim() !== spec.commit ||
        await realpath(git(checkout, ['rev-parse', '--show-toplevel']).trim()) !== checkout) {
        throw new Error('Submodule is not checked out at the pinned commit: ' + spec.checkout);
    }

    const dest = join(temp, spec.id);
    await mkdir(dest, {recursive: true});
    await writeGitNotice(checkout, spec.commit, 'LICENSE', join(dest, 'LICENSE'), spec.licenseBlob);
    // Keep upstream notices and the precise source reference with the distribution.
    for (const file of ['README.md', 'CHANGELOG.md']) {
        const sha = git(checkout, ['rev-parse', spec.commit + ':' + file]).trim();
        await writeGitNotice(checkout, spec.commit, file, join(dest, file), sha);
    }
    await writeFile(join(dest, 'SOURCE.json'), JSON.stringify(spec, null, 2) + '\n');

    const records = git(checkout, ['ls-tree', '-r', '-z', spec.commit, '--', 'spell-effects', 'sound-fx']).split('\0').filter(Boolean);
    let videos = 0;
    let audios = 0;
    let bytes = 0;
    for (const record of records) {
        const match = /^100644 blob ([a-f0-9]{40})\t([^\n]+)$/.exec(record);
        if (!match) throw new Error('Unexpected upstream tree entry: ' + record);
        const [, sha, path] = match;
        const isVideo = /^spell-effects\/.+\.webm$/i.test(path);
        const isAudio = spec.id === 'cartoon' && /^sound-fx\/.+\.ogg$/i.test(path);
        if (!isVideo && !isAudio) continue;
        // Reuse the browser's path validation before writing anything.
        buildAssetCatalog({schemaVersion: 1, entries: [{library: spec.id, path}]});
        const target = resolve(dest, path);
        if (relative(dest, target).startsWith('..' + sep) || target === dest) {
            throw new Error('Unsafe asset destination: ' + path);
        }
        bytes += await copyVerified(join(checkout, path), target, sha, checkout);
        entries.push({library: spec.id, path});
        if (isVideo) videos++;
        else audios++;
    }
    if (videos !== spec.videoCount || audios !== spec.audioCount || bytes !== spec.bytes) {
        throw new Error('Asset counts or sizes differ from pinned source: ' + spec.id);
    }
    console.log(spec.id + ': ' + videos + ' WebM, ' + audios + ' OGG, ' + bytes + ' bytes verified.');
}

await mkdir(parent, {recursive: true});
try {
    await lstat(output);
    throw new Error('Asset output already exists. Move it aside before preparing again: ' + output);
} catch (error) {
    if (error.code !== 'ENOENT') throw error;
}

const temp = await mkdtemp(join(parent, '.ase-stage-'));
try {
    const entries = [];
    for (const spec of lock.sources) await stageSource(spec, temp, entries);
    const index = {schemaVersion: 1, sources: lock.sources, entries};
    buildSequencerDatabase(buildAssetCatalog(index));
    await writeFile(join(temp, 'index.json'), JSON.stringify(index, null, 2) + '\n');
    await copyFile(join(root, 'THIRD_PARTY_NOTICES.md'), join(temp, 'THIRD_PARTY_NOTICES.md'));
    await rename(temp, output);
    console.log('Prepared ' + entries.length + ' animation and sound assets in ' + output);
} catch (error) {
    await rm(temp, {recursive: true, force: true});
    throw error;
}
