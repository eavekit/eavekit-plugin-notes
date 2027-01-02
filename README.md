<img src="docs/banner.svg" width="100%" alt="便签：最小的一间，照着它盖">

# 便签

简体中文 | [English](README.en.md)

[![版本](https://img.shields.io/github/v/release/eavekit/eavekit-plugin-notes?label=%E7%89%88%E6%9C%AC)](https://github.com/eavekit/eavekit-plugin-notes/releases/latest)
[![测试](https://img.shields.io/github/actions/workflow/status/eavekit/eavekit-plugin-notes/check.yml?event=pull_request&label=%E6%B5%8B%E8%AF%95)](https://github.com/eavekit/eavekit-plugin-notes/actions/workflows/check.yml)
[![框架](https://img.shields.io/badge/dynamic/regex?url=https%3A%2F%2Fraw.githubusercontent.com%2Feavekit%2Feavekit-plugin-notes%2Fmain%2Fpyproject.toml&search=eavekit%3E%3D%28%5B0-9.%5D%2B%29&replace=%E2%89%A5%20$1&label=%E6%A1%86%E6%9E%B6&color=blue)](https://github.com/eavekit/eavekit/releases)
[![Python](https://img.shields.io/python/required-version-toml?tomlFilePath=https%3A%2F%2Fraw.githubusercontent.com%2Feavekit%2Feavekit-plugin-notes%2Fmain%2Fpyproject.toml&label=Python)](https://www.python.org/downloads/)
[![许可证](https://img.shields.io/github/license/eavekit/eavekit-plugin-notes?label=%E8%AE%B8%E5%8F%AF%E8%AF%81)](LICENSE)

记录简短便签。

## 做什么

- 添加和查看便签，字数和条数有上限，超出时提示。
- 每小时自动清理空便签。
- 设置、权限、接口、数据表、定时任务、前端、页面和测试各有一份最小的写法，可在此基础上修改成新插件。
- 界面支持简体中文和英文。

不支持：分类、附件、分享。

## 安装和开关

需要协议 0.1、框架 0.1.32，支持 SQLite、PostgreSQL、MySQL 和 MariaDB，创建插件时无需参数。

```bash
pip install vendor/*.whl
```

```python
kit = Kit(Site(), [Notes()])
```

安装了插件管理的站点，在后台安装后即可使用。自行接入页面时：

```js
import notes from 'eavekit-notes-web/page.js'
```

将 `notes(host)` 放进 `createKit` 的 `plugins`。

停用：从清单中移除插件，然后重启。

## 依赖

没有。

## 设置

| 键 | 名称 | 默认 | 说明 |
|---|---|---|---|
| `notes_max` | 便签数量上限 | 100 | 达到上限后无法新增，0 到 10000 |

## 权限

| 键 | 能做什么 | 建议给谁 |
|---|---|---|
| `notes:edit` | 编辑便签 | 普通成员 |

## 接口

| 接口 | 谁能调 | 做什么 |
|---|---|---|
| `GET /notes` | 登录 | 列出便签 |
| `POST /notes` | `notes:edit` | 添加便签，内容放在请求体的 `text` 中，最多 200 字。达到数量上限时返回 409 |

## 数据表

| 表 | 存什么 | 有没有个人信息 |
|---|---|---|
| `notes_items` | 便签内容和作者 | 有，内容由用户填写 |

每小时清理空便签。

## 停用和移除

停用后数据表保留，重新安装后照常使用。不再使用时，先备份，再删除 `notes_items` 表。

## 升级记录

### 0.2.8

各版本的更新内容、升级方法和能否回退，见 [CHANGELOG.md](CHANGELOG.md)。

## 开发

```bash
pip install vendor/*.whl
pip install --find-links vendor -e '.[dev]'
pytest && (cd web && node --test)
```

[测试方法](https://github.com/eavekit/eavekit/blob/main/docs/test-a-plugin.md) · [发版方法](https://github.com/eavekit/eavekit/blob/main/docs/release.md)

## 许可证

[Apache-2.0](LICENSE)
