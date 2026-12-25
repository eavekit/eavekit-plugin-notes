<img src="docs/banner.svg" width="100%" alt="便签：最小的一间，照着它盖">

# 便签

记几条短便签。功能小，架子全，给新插件当样板。

## 做什么

- 写一条，列出来，字数和条数都有上限，超了会告诉你。
- 空的每小时自己清掉。
- 设置、权限、接口、数据表、定时任务、前端、页面、测试各有一份最小的写法，照着改就是新插件。

不做的：分类、附件、分享。

## 安装和开关

```bash
pip install vendor/*.whl
```

```python
kit = Kit(Site(), [Notes()])
```

页面用现成的：`import notes from 'eavekit-notes-web/page.js'`，把 `notes(host)` 放进 `createKit` 的 `plugins`。装了插件管理的站点，在后台装上就有。

要协议 0.1，SQLite 或 PostgreSQL 都行，不用参数。

不要它：从清单里去掉，重启。

## 依赖

没有。

## 设置

| 键 | 名字 | 默认 | 说明 |
|---|---|---|---|
| `notes_max` | 最多几条 | 100 | 到了就不能再写，0 到 10000 |

## 权限

| 键 | 能做什么 | 建议给谁 |
|---|---|---|
| `notes:edit` | 写便签 | 普通成员 |

## 接口

| 接口 | 谁能调 | 做什么 |
|---|---|---|
| `GET /notes` | 登录 | 列出来 |
| `POST /notes` | `notes:edit` | 写一条，内容放在请求体的 `text`，最多 200 字，满了回 409 |

## 数据表

| 表 | 存什么 | 有没有个人信息 |
|---|---|---|
| `notes_items` | 内容、谁写的 | 有，内容是人写的 |

每小时清掉空的。

## 停用和移除

去掉插件后表还在，重新装上照常用。不再要了，先备份，再删 `notes_items` 表。

## 升级记录

### 0.2.2

最多几条只收 0 到 10000。设置不合范围的当没填。没有升级步骤，能直接退回 0.2.1。

### 0.2.1

能在后台安装，带一页现成的页面 `page.js`。要框架 0.1.5。没有升级步骤，能直接退回 0.2.0。

### 0.2.0

写便签的内容改成放在请求体 `{"text": …}` 里，不再写在网址上，免得留在访问日志里。超过 200 字回 422，不再悄悄截断。自己写页面的，后端和前端要一起升。表没变，能直接退回 0.1.1。

### 0.1.1

加图标；框架要 0.1.1 以上。没有升级步骤。

### 0.1.0

第一版，没有升级步骤。

## 动手改

```bash
pip install vendor/*.whl
pip install --find-links vendor -e '.[dev]'
pytest && (cd web && node --test)
```

[怎么测](https://github.com/eavekit/eavekit/blob/main/docs/test-a-plugin.md) · [怎么发版](https://github.com/eavekit/eavekit/blob/main/docs/release.md)
