import { describe, expect, it } from 'vitest'

import fabric from './minecraft-fabric.yaml?raw'
import forge from './minecraft-forge.yaml?raw'
import paper from './minecraft-paper.yaml?raw'
import vanilla from './minecraft-vanilla.yaml?raw'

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
