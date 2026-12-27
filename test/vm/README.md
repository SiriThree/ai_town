# 虚拟机联机测试
实测环境为 Apple Silicon macOS 26，Swift 6.3、Go 1.26、Node.js 26、OpenSSL、Python 3、gzip 和 cpio。需系统支持 Apple Virtualization、可用的 NAT 网络与本地签名。与主机独立的 Linux 内核、网络接口和 Go 客户端在临时虚拟机内运行，未使用真实第二台物理设备。

1. 在仓库根目录先完成 src 的依赖安装和构建。将 Alpine v3.22 aarch64 netboot 的 vmlinuz-virt、initramfs-virt 放到本地镜像目录。原始测试使用 https://mirrors.tuna.tsinghua.edu.cn/alpine/v3.22/releases/aarch64/netboot/ 下 6.12.115-0-virt 版本。镜像不随包分发。virtual.mjs 固定本次文件摘要，不匹配时停止。镜像若更新请先核对来源和版本。
2. 执行 node test/virtual.mjs /绝对路径/镜像目录 。脚本临时构建 Linux 客户端，签名本地 VZ 启动程序，注入客户端和公开证书，不复制私钥。只在发现预期 Apple NAT 网关 192.168.64.1 时绑定该地址的 18238 端口。若本机虚拟网关不同，须核对实际地址和网络隔离再调整测试配置。
3. Linux 虚拟机为 2 vCPU、512 MiB。测试结束自动关机并清理临时目录。test/virtual.json 记录不同来源加入、消息回执、朝向、重连和报名断言。未测试物理 Wi-Fi、移动浏览器和跨设备审批。重复运行将更新来源地址和记录时间。
