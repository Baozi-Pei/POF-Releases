# POF Workbench · Legacy updates

**[Orbis website](https://baozi-pei.github.io/Orbis/) · [Orbis repository](https://github.com/Baozi-Pei/Orbis) · [Workbench releases](https://github.com/Baozi-Pei/POF-Releases/releases)**

POF Workbench is now Orbis. Use the Orbis repository for documentation and new releases. This repository keeps existing downloads and automatic updates available for installed copies of POF Workbench.

POF Workbench 已更名为 Orbis。请访问 [Orbis 官网](https://baozi-pei.github.io/Orbis/) 查看使用手册、工作台预览和下载说明。此仓库保留历史版本及旧版软件的更新服务。

## Compatibility

Keep the repository name, historical release assets and `/POF-Releases/downloads.json` stable. Old clients check the installer URL, size and SHA-256 digest. For the transition release, publish the same verified installer here as `POF-Workbench-Setup.exe`. Keep the final bridge release available to users who update later. See the [migration checklist](https://github.com/Baozi-Pei/Orbis/blob/main/docs/releasing.md).

The Pages workflow redirects browser entry points to Orbis and leaves the machine-readable update feed and offline downloads intact.
