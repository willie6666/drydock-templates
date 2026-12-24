// Text checks that need no dependencies. Run with `node --test`.
// `./validate.sh` checks the same files with the real Panel parser.
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { basename } from 'node:path'
import { test } from 'node:test'

const read = (name) => readFileSync(new URL(name, import.meta.url), 'utf8')
// Templates live in one folder per game: <category>/<id>.yaml
const files = readdirSync(new URL('.', import.meta.url), { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.'))
  .flatMap((folder) =>
    readdirSync(new URL(`${folder.name}/`, import.meta.url))
      .filter((name) => name.endsWith('.yaml'))
      .map((name) => `${folder.name}/${name}`),
  )
const count = (source, pattern) => source.match(pattern)?.length ?? 0

function includes(source, ...parts) {
  for (const part of parts) assert.ok(source.includes(part), `missing: ${part}`)
}

function excludes(source, ...parts) {
  for (const part of parts) assert.ok(!source.includes(part), `unexpected: ${part}`)
}

test('every Template sits in a category folder', () => {
  assert.ok(files.length > 0)
  const root = readdirSync(new URL('.', import.meta.url))
  assert.deepEqual(
    root.filter((name) => /\.ya?ml$/.test(name)),
    [],
  )
})

for (const file of files) {
  test(`${file} has a matching id, a version, and documented Variables`, () => {
    const source = read(file)
    assert.equal(source.match(/^id: (.+)$/m)?.[1], basename(file, '.yaml'))
    assert.match(source, /^version: \d+\.\d+\.\d+$/m)
    assert.equal(count(source, /^ {4}description:/gm), count(source, /^ {2}- key:/gm))
  })
}

for (const name of ['fabric', 'forge', 'paper', 'vanilla']) {
  test(`minecraft-${name} uses the internal port, Java variants, and safe backups`, () => {
    const source = read(`minecraft/minecraft-${name}.yaml`)
    includes(
      source,
      "SERVER_PORT: '{{allocation.primary.internal_port}}'",
      `image: itzg/minecraft-server:java${name === 'paper' ? 25 : 21}\n`,
      'image_variable: java_version',
      'auto_restart:',
      'delay_seconds: 5',
      'max_attempts: 3',
      'save-off',
      'save-all flush',
      'save-on',
    )
    assert.equal(count(source, /^ {4}'\d+': itzg\/minecraft-server:java\d+$/gm), 3)
    excludes(source, "SERVER_PORT: '{{allocation.primary.port}}'")
  })
}

test('minecraft-paper shows typed access constraints', () => {
  includes(
    read('minecraft/minecraft-paper.yaml'),
    'enum: [easy, normal, hard]',
    'max_length: 120',
    "pattern: '^[^\\r\\n]*$'",
    'system_keys: [administrator]',
  )
})

test('terraria-vanilla covers Egg-compatible paths and a graceful console stop', () => {
  const source = read('terraria/terraria-vanilla.yaml')
  includes(
    source,
    'data_path: /mnt/server',
    'data_path: /home/container',
    'mode: command',
    'clean_version="${version//./}"',
    'terraria.wiki.gg/wiki/Server#Downloads',
    '-type d -name Linux',
  )
  excludes(source, '${TERRARIA_VERSION%%-*}')
})

test('satisfactory covers platform, port, updater, config, and readiness constraints', () => {
  const source = read('satisfactory/satisfactory.yaml')
  includes(
    source,
    'architectures: [amd64]',
    "RELIABLE_EXTERNAL_PORT: '{{allocation.reliable.port}}'",
    '-ExternalReliablePort="$RELIABLE_EXTERNAL_PORT"',
    'test -e /mnt/server/.steam/sdk32/steamclient.so',
    'test -e /mnt/server/.steam/sdk64/steamclient.so',
    "-type f -name '*-Linux-Shipping' -print -quit",
    'chmod +x "$binary"',
    'test -x "$binary"',
    'signal: SIGINT',
    'adapter: ini',
    'ready_patterns: [Engine Initialization]',
    'SteamCMD app update failed on attempt',
  )
  assert.equal(count(source, /translation: forbidden/g), 1)
  assert.equal(count(source, /translation: allowed/g), 1)
  assert.equal(count(source, /HOME: \/home\/container/g), 2)
  assert.equal(count(source, /for attempt in 1 2 3/g), 2)
})
