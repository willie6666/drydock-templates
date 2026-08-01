import { describe, expect, it } from 'vitest'

import fabric from './minecraft-fabric.yaml?raw'
import forge from './minecraft-forge.yaml?raw'
import paper from './minecraft-paper.yaml?raw'
import vanilla from './minecraft-vanilla.yaml?raw'
import satisfactory from './satisfactory.yaml?raw'
import terraria from './terraria-vanilla.yaml?raw'

const templates = { fabric, forge, paper, vanilla }

describe('Minecraft Template examples', () => {
  it.each(Object.entries(templates))(
    '%s configures the game with the internal Container port',
    (_name, source) => {
      expect(source).toContain('version: 1.3.0')
      expect(source).toContain("SERVER_PORT: '{{allocation.primary.internal_port}}'")
      expect(source).toContain('auto_restart:')
      expect(source).toContain('delay_seconds: 5')
      expect(source).toContain('max_attempts: 3')
      expect(source).not.toContain("SERVER_PORT: '{{allocation.primary.port}}'")
    },
  )

  it.each(Object.entries(templates))('%s documents every Variable', (_name, source) => {
    const variableCount = source.match(/^ {2}- key:/gm)?.length ?? 0
    const descriptionCount = source.match(/^ {4}description:/gm)?.length ?? 0
    expect(descriptionCount).toBe(variableCount)
  })

  it('demonstrates typed access constraints and the safe implicit access default', () => {
    expect(paper).toContain('enum: [easy, normal, hard]')
    expect(paper).toContain('max_length: 120')
    expect(paper).toContain("pattern: '^[^\\r\\n]*$'")
    expect(paper).toContain('system_keys: [administrator]')
  })
})

describe('schema 2 compatibility examples', () => {
  it('covers Terraria Egg-compatible paths and graceful console stop', () => {
    expect(terraria).toContain('data_path: /mnt/server')
    expect(terraria).toContain('data_path: /home/container')
    expect(terraria).toContain('mode: command')
    expect(terraria).toContain('clean_version="${version//./}"')
    expect(terraria).toContain('terraria.wiki.gg/wiki/Server#Downloads')
    expect(terraria).toContain('-type d -name Linux')
    expect(terraria).not.toContain('${TERRARIA_VERSION%%-*}')
  })

  it('covers Satisfactory platform, port, updater, config, and readiness constraints', () => {
    expect(satisfactory).toContain('architectures: [amd64]')
    expect(satisfactory).toContain('version: 1.0.1')
    expect(satisfactory.match(/translation: forbidden/g)).toHaveLength(1)
    expect(satisfactory.match(/translation: allowed/g)).toHaveLength(1)
    expect(satisfactory).toContain("RELIABLE_EXTERNAL_PORT: '{{allocation.reliable.port}}'")
    expect(satisfactory).toContain('-ExternalReliablePort="$RELIABLE_EXTERNAL_PORT"')
    expect(satisfactory).toContain('/mnt/server/.steam/sdk32/steamclient.so')
    expect(satisfactory).toContain('/mnt/server/.steam/sdk64/steamclient.so')
    expect(satisfactory).toContain('test -e /mnt/server/.steam/sdk32/steamclient.so')
    expect(satisfactory).toContain('test -e /mnt/server/.steam/sdk64/steamclient.so')
    expect(satisfactory).toContain("-type f -name '*-Linux-Shipping' -print -quit")
    expect(satisfactory).toContain('chmod +x "$binary"')
    expect(satisfactory).toContain('test -x "$binary"')
    expect(satisfactory.match(/HOME: \/home\/container/g)).toHaveLength(2)
    expect(satisfactory).toContain('signal: SIGINT')
    expect(satisfactory).toContain('adapter: ini')
    expect(satisfactory).toContain('ready_patterns: [Engine Initialization]')
    expect(satisfactory.match(/for attempt in 1 2 3/g)).toHaveLength(2)
    expect(satisfactory).toContain('SteamCMD app update failed on attempt')
  })
})
