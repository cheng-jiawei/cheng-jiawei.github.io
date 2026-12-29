# 从自己的 GitHub 仓库重建个人网站

`website-source` 保存本人的中英文内容、组件、图片、构建配置和 Windows x64 依赖快照。网站使用 PRISM 模板，原始许可见 LICENSE。`main` 保存 GitHub Pages 发布文件。

在 Windows x64 上安装 Node.js（验证版本为 24.19.0，包含 npm），然后从自己的仓库取得源码。

```powershell
git clone --branch website-source --single-branch https://github.com/cheng-jiawei/cheng-jiawei.github.io.git
cd cheng-jiawei.github.io
.\build-offline.ps1
```

取得源码后，上述构建脚本直接校验并解包仓库中的依赖，生成 `out/`。以后在同一目录编辑 `content/`、`content_zh/`、`public/` 或 `src/`，执行 `npm run build` 即可。发布时将 `out/` 的内容放入 `main` 根目录，保留其 `.nojekyll` 文件。

其他支持的平台可使用 Node.js 22 或以上版本，在源码目录运行 `npm ci` 和 `npm run build`，由 npm 按锁文件获取当前平台的依赖。
