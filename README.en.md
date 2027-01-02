<img src="docs/banner.svg" width="100%" alt="Notes: the smallest room, and a pattern to build from">

# Notes

[简体中文](README.md) | English

[![Version](https://img.shields.io/github/v/release/eavekit/eavekit-plugin-notes?label=Version)](https://github.com/eavekit/eavekit-plugin-notes/releases/latest)
[![Tests](https://img.shields.io/github/actions/workflow/status/eavekit/eavekit-plugin-notes/check.yml?event=pull_request&label=Tests)](https://github.com/eavekit/eavekit-plugin-notes/actions/workflows/check.yml)
[![Framework](https://img.shields.io/badge/dynamic/regex?url=https%3A%2F%2Fraw.githubusercontent.com%2Feavekit%2Feavekit-plugin-notes%2Fmain%2Fpyproject.toml&search=eavekit%3E%3D%28%5B0-9.%5D%2B%29&replace=%E2%89%A5%20$1&label=Framework&color=blue)](https://github.com/eavekit/eavekit/releases)
[![Python](https://img.shields.io/python/required-version-toml?tomlFilePath=https%3A%2F%2Fraw.githubusercontent.com%2Feavekit%2Feavekit-plugin-notes%2Fmain%2Fpyproject.toml&label=Python)](https://www.python.org/downloads/)
[![License](https://img.shields.io/github/license/eavekit/eavekit-plugin-notes?label=License)](LICENSE)

Write short notes.

## What it does

- Add and view notes. Length and number are limited, and you're told when you go over.
- Empty notes are cleaned up every hour.
- Includes the smallest working version of a setting, a permission, routes, a table, a scheduled task, front-end code, a page and tests, which you can turn into a new plugin.
- Available in Simplified Chinese and English.

It doesn't support categories, attachments or sharing.

## Install and turn on

Requires protocol 0.1 and framework 0.1.32. Supports SQLite, PostgreSQL, MySQL and MariaDB. Creating the plugin takes no arguments.

```bash
pip install vendor/*.whl
```

```python
kit = Kit(Site(), [Notes()])
```

On a site with Plugin Manager, install it from the admin panel and it's ready to use. To add the page yourself:

```js
import notes from 'eavekit-notes-web/page.js'
```

Put `notes(host)` in the `plugins` of `createKit`.

To stop using it, remove the plugin from the list and restart.

## Dependencies

None.

## Settings

| Key | Name | Default | Description |
|---|---|---|---|
| `notes_max` | Maximum notes | 100 | You can't add more after reaching this limit. 0 to 10,000 |

## Permissions

| Key | What it allows | Suggested for |
|---|---|---|
| `notes:edit` | Edit notes | Regular members |

## API

| Route | Who can call it | What it does |
|---|---|---|
| `GET /notes` | Anyone signed in | Lists notes |
| `POST /notes` | `notes:edit` | Adds a note. Put the content in `text` in the request body, up to 200 characters. Returns 409 when the limit is reached |

## Tables

| Table | What it stores | Personal data |
|---|---|---|
| `notes_items` | Each note's content and author | Yes, people write the content themselves |

Empty notes are cleaned up every hour.

## Disable and remove

The table is kept after you disable the plugin, and works as before when you install it again. If you no longer need it, back up first, then drop the `notes_items` table.

## Upgrade notes

For what changed in each version, how to upgrade and whether you can roll back, see [CHANGELOG.md](CHANGELOG.md) (Chinese).

## Development

```bash
pip install vendor/*.whl
pip install --find-links vendor -e '.[dev]'
pytest && (cd web && node --test)
```

[Testing](https://github.com/eavekit/eavekit/blob/main/docs/en/test-a-plugin.md) · [Releasing](https://github.com/eavekit/eavekit/blob/main/docs/release.md) (Chinese)

## License

[Apache-2.0](LICENSE)
