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
      expect(source).toContain("SERVER_PORT: '{{allocation.primary.internal_port}}'")
      expect(source).not.toContain("SERVER_PORT: '{{allocation.primary.port}}'")
    },
  )
})
