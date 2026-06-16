# Repair Supervision

维修审批与施工监督验收网页版原型。

## 功能

- AI 三方案选择
- 选定方案后生成施工监督与验收任务书
- 桌面后台执行面板
- 移动现场打卡清单
- 隐蔽工程强制拍照阻塞
- 时间地点水印模拟
- 电子签名门禁
- 维修工程验收单预览与打印
- PWA 基础配置，支持手机浏览器添加到主屏幕

## 本地运行

```powershell
cd prototype
npm.cmd run dev
```

电脑访问：

```text
http://localhost:4173
```

手机访问：手机和电脑连接同一个 Wi-Fi 后，打开：

```text
http://电脑局域网IP:4173
```

## GitHub Pages

上传到 GitHub 后，可在仓库 `Settings -> Pages` 中选择：

- Source: `Deploy from a branch`
- Branch: `main`
- Folder: `/ (root)`

保存后，GitHub Pages 根地址会自动跳转到 `prototype/index.html`。
