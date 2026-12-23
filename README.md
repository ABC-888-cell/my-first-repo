# my-first-repo

一个零依赖的静态站点起始页，只用 HTML / CSS / JavaScript 三个文件写成。

## 本地预览

直接双击 `index.html` 即可，或者起一个本地服务器：

```bash
python -m http.server 8000
```

然后打开 http://localhost:8000 。

## 目录结构

| 文件 | 作用 |
| --- | --- |
| `index.html` | 页面结构：导航、Hero、特性卡片、时钟面板 |
| `styles.css` | 深/浅两套主题变量 + 响应式网格布局 |
| `script.js` | 主题切换（localStorage 记忆）、计数按钮、实时时钟 |

## 已实现的功能

- 深色 / 浅色主题一键切换，选择会被记住，首次访问跟随系统偏好
- 实时时钟，每秒更新，等宽数字不跳动
- 点击计数按钮，10 / 25 / 50 次各有一句彩蛋文案
- 卡片入场动画，纯 CSS 实现，尊重 `prefers-reduced-motion`
- 移动端自适应，网格自动换行，无需额外断点

## 下一步可以做的

- 加一个 `favicon.svg`
- 开启 GitHub Pages：仓库 Settings → Pages → Source 选 `main` 分支根目录
- 把三张卡片换成你自己的项目介绍
