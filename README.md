# SJTU WORLD

上海交通大学闵行校区主题的三维 Web 校园。玩家能在同一房间中漫游、与 AI 同学对话、报名活动和提交请假申请。系统使用独立游戏账号，所有演示均采用虚构数据。

**课程演示版 0.23.1**　Node.js 26、Three.js、WebSocket、SQLite。旧版晨露村保留在 [009f1ce](https://github.com/SiriThree/ai_town/tree/009f1ceaa4b94d811f05f9bfddb8c4bcaa2dd7b8)。两个版本的运行环境与数据库不互通。

## 从下载到第一次登录

安装 Node.js 26 后，在仓库根目录执行以下命令。无需外部数据库、学校账号或模型密钥。

```sh
cd release
node SJTU-v23.1-server.cjs
```

浏览器打开 [本机校园](http://127.0.0.1:8230/?online=1)，注册新游戏账号。首次管理员授权见下文。只想参观可直接用浏览器打开 release/SJTU-v23.1.html，不含联机业务。

## 课程验收入口

| 内容 | 位置 |
|---|---|
| 运行包与演示脚本 | [release](release/) |
| 前端、会话、角色授权、世界模拟 | [src](src/) |
| SRS、SDD、STRIDE、编码、测试、部署与 AI 说明 | [28 页课程技术报告](docs/SJTU-WORLD-课程技术报告.pdf) |
| 安全需求与测试对应 | [追踪矩阵](docs/TRACE.md) |
| 核查清单和运维证据 | [发布检查](docs/RELEASE.md) |
| UML 及演示用图 | [PlantUML](docs/)、[SVG 图源](docs/figures/) |
| 测试脚本和记录 | [test](test/) |

![系统架构](docs/figures/architecture.svg)

## macOS 预置账号演示

安装 Node.js 26。使用已构建包可直接双击 macOS 的 答辩演示.command。若从源码构建，在仓库根目录执行下方命令，然后进入 src/dist。每次演示生成独立临时库。请勿填写真实身份、学校口令或真实请假事由。
端口 8235 仅供本机，选择「已有账号 · 登录」，三个模拟账号本次共用终端显示的随机口令，另开标签页或浏览器切换登录。
1.「校园摄影师」登录后点社团事务，查看名册和公告。「小林同学」查看自己的请假单。
2. 负责人在「活动请假」批准，学生刷新。「社务老师」查看审计日志的 approve。
3. 重走流程可进入社团房间，对小思说“明天中午12点一起去七餐吧”。报名后申请。可撤回或由他人审批。按 Ctrl+C 结束演示并清理临时数据。重开演示可重置。
## 重新构建

```sh
cd src
npm ci --ignore-scripts
bash build.sh
cp *.command local-model.mjs backup.mjs dist/
```

## 持续世界
双击 本机试玩.command 端口 8231，或运行 node SJTU-v23.1-server.cjs 后打开 http://127.0.0.1:8230/?online=1 。注册游戏账号，本机用程序目录 campus23.sqlite.secret 的一次性内容在「社团事务 → 账号」验证管理员。文件随后删除。在社团成员页建社，按玩家编号添加成员、任命负责人。新版本不自动迁移旧库。
启动本地模型.command 可下载依赖和模型，没有模型时规则回复仍然可用。
## 验证
源码根目录运行 bash test/run-all.sh 。若端口 8221 的本机模型已运行，可用 REQUIRE_MODEL=1 bash test/run-all.sh 强制验证生成回复。需要 Node.js 26、npm 和 openssl。复跑会覆盖 test 中的结果，原始结果可从 Git 提取。源代码使用的 Three.js 和 ws 许可见 src 内的 LICENSE 文本。

## 0.23.1 复核与复现
- 本机课程包独立游戏账号。请在仅本人可写的目录运行。数据库名限 .sqlite、.sqlite3、.db，不使用链接文件。服务端固定读取同目录的 SJTU-v23.1.html，不再接受 PAGE 覆盖。生产证书使用 PEM，私钥设 0600，正式部署前由主机管理员核对路径和权限。
- test/static-023.json 为上版六文件原始结果，test/review.csv 逐条映射。test/static.json 为本次八文件复扫，storage23.mjs 的三条路径提示见报告 4.3。独立评审签名仍待小组确认。
- 执行 bash test/run-all.sh 后，在仓库根目录运行 node test/capacity.mjs。仅访问专用临时本机服务 18237，约四分钟。关闭模型，四档各 20 秒，结果写入 test/capacity.json。保留一次实测的原始时间与指标，复跑后请重新核对报告和幻灯片，不要沿用旧数字。
- 虚拟联机运行方式和限制见 test/vm/README.md。普通演示不需要虚拟机。若有真实第二台设备，使用受信任的局域网证书及匹配域名启动局域网模式。可设置 LAN_BIND 指向指定本机 IPv4；限定网卡时请用匹配的地址访问。核对同房名单、聊天、不同房间、活动报名、断线恢复和两端审批结果。勿跳过证书告警。

## 使用范围

项目使用 Codex 辅助编程、测试和材料整理。可选本地模型只生成对话，不裁定审批。演示材料中的概念图已标注。实名课程汇报、贡献记录与个人总结随课程材料单独交付。仓库公开不等于在线部署，浏览器需要 WebGL 支持。请勿提交运行数据库、授权文件、私钥或真实个人资料。
