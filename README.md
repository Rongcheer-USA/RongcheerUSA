# Rongcheer USA website

Mobile-first, swipe-through single-page site for Rongcheer USA (Rongcheer LLC).

- `index.html` — the whole site: 7 full-screen pages, inline CSS and a few lines of JS, no external fonts or libraries
- `assets/` — logo mark, favicon and one compressed machine image (WebP)
- `og.jpg` — preview image used when the link is shared on LinkedIn, WeChat, etc.

Total page weight is about 90 KB, so it loads quickly from any country.

## 网站管理员说明

- 整站就是 `index.html` 一个文件 + `assets` 文件夹，上传到任何网站主机的根目录即可上线。
- 不依赖外部字体或 CDN（Google 字体等在中国打不开），各国访问速度一致。
- 正式上线到 rongcheerusa.com 时，把 `index.html` 里 `og:image` 和 `og:url` 两处地址改成 `https://www.rongcheerusa.com/`。
- 联系按钮直接打开邮件发到 Sales@rongcheerusa.com 和 Recruit@rongcheerusa.com。

## 版本与回退

每个版本的更改见 [CHANGELOG.md](CHANGELOG.md)。版本号同时写在 `package.json` 里，并有对应的 Git 标签（如 `v2.1.0`）。

### 发布新版本

1. 平时每次更改，都在 `CHANGELOG.md` 的“未发布”下加一行说明。
2. 发布时，把“未发布”的内容移到新版本号和日期下面，并把 `package.json` 的 `version` 改成同一个版本号。
3. 合并到 `main`（网站随之自动更新），然后打标签（`2.1.1` 换成实际版本号）：

   ```bash
   git checkout main && git pull
   git tag -a v2.1.1 -m "v2.1.1"
   git push origin v2.1.1
   ```

### 回退到旧版本

以回退到 `v2.0.2` 为例。这会新增一次提交，把网站文件恢复成旧版本；历史不会丢失，更新日志、说明和域名文件也会保留。

```bash
git checkout main && git pull
git restore --source=v2.0.2 --staged --worktree -- . ':!CHANGELOG.md' ':!README.md' ':!package.json' ':!CNAME'
git commit -m "Roll back site to v2.0.2"
git push origin main
```

如果提示找不到标签，把 `--source=` 后面的版本号换成 `CHANGELOG.md` 中该版本旁边的提交编号即可（如 `47bc394`）。

回退也算一次发布：请使用新的版本号，并在更新日志里写明原因。

注意：旧版本会带回当时的全部内容，包括后来特意移除的文件和联系方式。回退到早于 `v2.0.2` 的版本时，推送前请先用 `git show --stat` 检查。
