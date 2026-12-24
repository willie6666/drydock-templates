# Drydock Templates

Game server Templates for [Drydock Panel](https://github.com/willie6666/drydock-panel), sorted into one folder per
game.

| Category                       | Template               | Version | Schema |
| ------------------------------ | ---------------------- | ------- | ------ |
| [`minecraft`](minecraft)       | `minecraft-vanilla`    | `1.3.0` | 1      |
|                                | `minecraft-paper`      | `1.3.0` | 1      |
|                                | `minecraft-fabric`     | `1.3.0` | 1      |
|                                | `minecraft-forge`      | `1.3.0` | 1      |
| [`terraria`](terraria)         | `terraria-vanilla`     | `1.0.0` | 2      |
| [`satisfactory`](satisfactory) | `satisfactory` (amd64) | `1.0.1` | 2      |

## Use these Templates

Add the whole repository to the Panel:

1. Open **Templates** and select **Add repository**.
2. Enter `https://github.com/willie6666/drydock-templates`.
3. If the repository is private, add a GitHub fine-grained access token with read-only **Contents** access.

The Panel imports and publishes every Template. Select **Sync now** later to get new Templates and newer versions.
Existing Servers keep the version they were created with.

To use a single Template instead, download its YAML file and choose **Import Template**.

## Add or change a Template

- Save it as `<category>/<id>.yaml`. The folder name is the category shown in the Panel.
- Raise `version` with every change. Published versions are immutable, so the Panel only accepts a higher one.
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
