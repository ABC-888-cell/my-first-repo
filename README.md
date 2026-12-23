# my-first-repo

一个零依赖的静态站点，只用 HTML / CSS / JavaScript 写成，包含一个起始页和一个 Canvas 小游戏。

## 本地预览

直接双击 `index.html` 即可，或者起一个本地服务器：

```bash
python -m http.server 8000
```

然后打开 http://localhost:8000 。

## 目录结构

| 文件 | 作用 |
| --- | --- |
| `index.html` | 起始页：导航、Hero、特性卡片、时钟面板 |
| `styles.css` | 深/浅两套主题变量 + 响应式网格布局 |
| `script.js` | 主题切换（localStorage 记忆）、计数按钮、实时时钟 |
| `game.html` | 弹弹珠小游戏：Canvas + 原生 JS，单文件自包含 |

## 起始页功能

- 深色 / 浅色主题一键切换，选择会被记住，首次访问跟随系统偏好
- 实时时钟，每秒更新，等宽数字不跳动
- 点击计数按钮，10 / 25 / 50 次各有一句彩蛋文案
- 卡片入场动画，纯 CSS 实现，尊重 `prefers-reduced-motion`

## 弹弹珠小游戏

8 × 4 的砖块阵，挡住小球把砖块全部打碎即可过关。

- 操作：鼠标 / 手指拖动挡板，或用 `←` `→`（`A` `D`）；`空格` 发球或暂停；`R` 重开
- 打中挡板不同位置会改变反弹角度，越靠边角度越大
- 三条命，每清一关砖块重建、球速提升
- 计分 +10 / 砖，最高分存在 localStorage；击碎时有粒子特效
- 移动端可直接触摸操作，画布随屏幕宽度自适应并处理了高分屏模糊

## 下一步可以做的

- 加一个 `favicon.svg`
- 开启 GitHub Pages：仓库 Settings → Pages → Source 选 `main` 分支根目录
- 给游戏加音效（Web Audio API）或道具（加长挡板、多球）
