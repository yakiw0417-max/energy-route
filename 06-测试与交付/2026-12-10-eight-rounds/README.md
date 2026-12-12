# 能源航线 · 八回合 Cloudflare 交付

源版本为 2026-12-10 21:20 的 Cloudflare Pages v2 重打包，2026-12-12 共享。

[下载完整部署 ZIP](energy-route-cloudflare-v2.zip)。ZIP 根目录是 `index.html`，其余内容在 `assets/`，共 12 个文件，包括 HTML、CSS、JavaScript 和 9 张 JPEG 场景图。

[完整源码和离线试玩说明](../../05-游戏开发/玩法Demo/2026-12-10-eight-rounds/README.md)位于游戏开发分类。

## 上传步骤

1. 在 Cloudflare Pages 中选择目标项目。有现成项目和网址时，继续进入原项目。
2. 创建 Production 部署并上传此 ZIP，或上传对应拆分版 `site/` 的全部内容。
3. 核对部署根目录直接包含 `index.html` 和 `assets/`。
4. 部署后检查首页、八回合流程、指标、资金、订单和结算，并记录正式网址及验证日期。

当前只确认本地交付包的完整性，线上部署结果尚待核实。

## 校验

`manifest.json` 记录 14 个原始备份文件的仓库相对路径、大小和 SHA-256，包含单文件 HTML、拆分版 12 个文件及 ZIP。辅助 README 和校验文件本身不计入该数量。

下载后可用 PowerShell `Get-FileHash -Algorithm SHA256` 对照清单。在有 `sha256sum` 的环境中，从仓库根目录运行以下命令。

```sh
sha256sum -c 06-测试与交付/2026-12-10-eight-rounds/SHA256SUMS.txt
```

这批文件与个人备份中的同版文件已按 SHA-256 核对一致。后续交付应建立新的日期版本目录，以便追溯和恢复。
