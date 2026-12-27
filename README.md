# 线代星球

面向初学者的线性代数互动复习站。入口：[GitHub Pages](https://lwj2006101.github.io/algebra-orbit/)。

- 五个章节、20 个三步图解、六个小实验和符号翻翻卡。
- 40 道基础题与 15 道试卷改编题，按选项反馈、错题重练和先修知识定位。
- 考情分析可切换学期、学年、去重等口径。只描述历史样本，不预测考试概率。
- 学习进度只存在当前浏览器里。点头像可以导入和导出 v6 格式的 JSON 备份。换设备前请先导出。
- [试听学习音效](https://lwj2006101.github.io/algebra-orbit/#sound)：点喇叭或按 M 静音，点旁边的下拉按钮调节音量、选择日常或专注模式。专注模式只保留答题与挑战结果。试听不会改变成绩。

## 使用

纯静态 HTML、CSS、JavaScript，无构建或服务端依赖。直接打开 index.html 或从仓库根目录运行 `python -m http.server 8080 --bind 127.0.0.1`。GitHub Pages 从 main 分支根目录发布，资源使用相对路径。课程图解支持左右方向键，答题时可按 1–4 选择。

公式排版使用本地 KaTeX 和字体，界面图标使用 Lucide。许可见 vendor/katex-LICENSE.txt 和 vendor/lucide-LICENSE.txt。

音效以原创短采样为素材，经剪辑、滤波和电平匹配后打包在 fx-bank.js 中，使用 Web Audio 在用户操作时播放。没有背景音乐或远程音频请求。偏好按浏览器单独保存，不包含在学习备份里。
