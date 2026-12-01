# YORO AI STUDIO · V1.1

以影像赋形，以艺术传情。精品AI影像创作工作室品牌网站。

## 本机预览

在项目文件夹中双击 index.html，用 Edge、Chrome 或 Safari 打开。点击“观看作品”，再点片名或“作品详情”进入独立页面。无需安装软件。另一台电脑克隆已推送的项目后，打开相同文件即可。

## 补充素材

将已获授权的发布素材放入对应目录，再在 media.js 中填写相对路径，例如 cover0 填 assets/covers/film-001.webp。0 对应《方寸之外》，1 对应《偶然的必然》。空值会保留当前占位。可按顺序在 still0、still1、design0、design1 的数组里填入多张图片路径。

| 目录 | 内容 | 配置项 |
| --- | --- | --- |
| assets/logo/ | 原版戴礼帽猴子品牌标识 | logo |
| assets/home/ | 首页电影背景与压缩宣传片 | hero、heroFilm |
| assets/covers/ | 两部影片的封面 | cover0、cover1 |
| assets/films/ | 仅供发布的压缩MP4 | film0、film1 |
| assets/stills/ | 从原片提取的授权高清剧照、AI制作帧 | still0、still1、craft5 |
| assets/scripts/ | 脱敏剧本节选图片 | craft0 |
| assets/characters/ | 人物三视图 | craft1 |
| assets/costumes/ | 服装造型 | craft2 |
| assets/scenes/ | 场景美术 | craft3 |
| assets/shots/ | 分镜及镜头设计图 | craft4 |
| assets/contact/ | 正式商务二维码 | qr；公开微信号、电话填 wechat、phone |

design0 和 design1 可引用相应影片在上述目录里的幕后图片。填入影片地址后会显示原生播放器，访客可播放、暂停、调整进度及使用设备支持的全屏功能。微信版本及系统会影响全屏表现。

## 上线与跨电脑交接

使用支持 HTTPS 的静态网站空间，以 index.html 为入口，仅部署三个 HTML 文件、style.css、site.js、media.js 和审核过的公开 assets/。视频空间须支持 MP4 类型及分段请求，可在配置里填写发布版视频的 HTTPS 地址。部署后在手机微信中打开实际网址验收，再对外分享。

Git 默认忽略视频和商务联系方式目录内文件；发布媒体需另行安全交付，跨电脑克隆不会带回被忽略的文件。个人照片、原始视频和密钥留在仓库外。只填写已同意公开的商务信息。开始工作先拉取，完成后检查文件和差异、更新文档、本地提交，经确认后推送。

## V1.1 手机素材与导航

quickNav 按数组顺序控制底部入口，可选 home、films、partnership；空数组关闭。hero 是静态封面；heroBackgroundVideo 是可选的静音循环背景，减少动画或节省流量时保留静态画面。heroFilm 继续用于可手动播放的宣传片。
about 用于创作手稿，可放在 assets/scripts/。优先为 craft0 至 craft5 选择同一部影片的素材。三视图完整显示，点击真实图片可看大图。确认成片后填写 film0 或 film1，首页才出现播放按钮；第二部定稿时请同时更新状态和片长。
assets/editorial/ 是 V1.1 自制意象插画，不代表真实电影剧照。保持该目录随网页部署。
