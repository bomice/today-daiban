# 今日待办（daily-todo）

一个纯前端的待办事项应用，提供网页版与 Electron 桌面便携版。数据保存在浏览器 localStorage 中；桌面便携版把数据放在 exe 同级的 `TodoData/` 目录，随程序一起携带。

## 功能

- 新增 / 勾选完成 / 删除待办，实时显示剩余数量
- 每条事项自动记录「开始时间」和「完成时间」
- `#标签` 自动解析，支持按标签筛选与搜索
- 按 ISO 周归档，支持手动归档、撤销与恢复
- 本地账号切换：不同账号的数据相互隔离
- 空输入提示、删除撤销、移动端适配

> 说明：本项目为本地存储实现，没有真实云端同步，数据只在当前浏览器或本机。

## 网页版

直接用浏览器打开 `web/index.html` 即可使用，无需安装依赖。

## 桌面便携版（Windows x64）

1. 把 `web/index.html` 复制为 `desktop/index.html`（两版界面完全一致）；
2. 在 `desktop/` 目录执行：

```bash
npm install
npm run dist
```

3. 产物为 `desktop/dist/今日待办-便携版.exe`。把 exe 与自动生成的 `TodoData/` 目录放在一起即可携带数据和程序。

依赖版本：Electron 38.8.6、electron-builder 26.18.0。

## 目录结构

```
web/index.html          网页版本体（单文件应用）
desktop/main.js         Electron 主进程
desktop/package.json    打包配置
```
