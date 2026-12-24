# Drydock Templates

Game server Templates for [Drydock Panel](https://github.com/willie6666/drydock-panel).

| File                     | Game                    | Version | Schema |
| ------------------------ | ----------------------- | ------- | ------ |
| `minecraft-vanilla.yaml` | Minecraft Java, Vanilla | `1.3.0` | 1      |
| `minecraft-paper.yaml`   | Minecraft Java, Paper   | `1.3.0` | 1      |
| `minecraft-fabric.yaml`  | Minecraft Java, Fabric  | `1.3.0` | 1      |
| `minecraft-forge.yaml`   | Minecraft Java, Forge   | `1.3.0` | 1      |
| `terraria-vanilla.yaml`  | Terraria, Vanilla       | `1.0.0` | 2      |
| `satisfactory.yaml`      | Satisfactory (amd64)    | `1.0.1` | 2      |

## Use a Template

1. Download the YAML file.
2. In the Panel, open **Templates**, choose the file, and select **Validate**.
3. Review the image, variables, and any game EULA, then select **Create Template**.

The Panel pins the image digests and publishes the version right away.

## Change a Template

- Raise `version` with every change. Published versions are immutable, so the Panel only accepts a higher one.
- Keep the file name the same as `id`.
- Give every Variable a `description`.
- The format is documented in `docs/specs/TEMPLATE.md` in the drydock-panel repository.

Check your changes before pushing:

```bash
node --test
```

```bash
./validate.sh
```

`node --test` checks the text and also runs in CI. `validate.sh` uses the real Panel parser. It needs Go and a
drydock-panel checkout next to this folder, or its path as the first argument.

## License

[Apache License 2.0](LICENSE)
