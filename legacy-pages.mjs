import {readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {selectRelease} from './release.mjs';

const folder = process.argv[2];
assert.ok(folder && folder !== '.', 'Pass the staged site directory');
const feed = readFileSync(join(folder, 'downloads.json'));
assert.ok(feed.equals(readFileSync('downloads.json')));
const update = selectRelease(JSON.parse(feed));
assert.ok(update.installer, 'Missing valid Workbench installer');
assert.match(update.installer.digest, /^sha256:[a-fA-F0-9]{64}$/);

// Keep all non-HTML paths intact, in particular the legacy update feed.
for (const path of ['index.html','manual/index.html','manual/en.html','credits.html','assets/tutorial/index.html']) {
 const target = 'https://baozi-pei.github.io/Orbis/' + (path === 'index.html' ? '' : path);
 writeFileSync(join(folder,path), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Orbis</title>
<link rel="canonical" href="${target}">
<script>location.replace("${target}" + location.search + location.hash)</script>
<meta http-equiv="refresh" content="0;url=${target}">
<style>body{background:#090a0c;font:18px system-ui;display:grid;min-height:95vh;place-items:center}a{color:#fff}</style>
</head>
<body><a href="${target}">Continue to Orbis · 前往 Orbis</a></body>
</html>
`);
}
