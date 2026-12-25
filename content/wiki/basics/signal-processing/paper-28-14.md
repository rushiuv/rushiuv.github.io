{
  "title": "三角形谱初次上变频",
  "description": "中国海洋大学 2021 · 第七题(1) · 作图与分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 作图与分析题 · 第七题(1)

图 3a 所示系统输入为 \(x(t)\)，输出为 \(y(t)\)。系统函数 \(H_1(j\omega)\) 与 \(H_2(j\omega)\) 如图 3b 所示。输入信号的傅里叶变换 \(X(j\omega)\) 如图 3c 所示，确定并画出 \(x_p(t)\)、\(g(t)\)、\(g_p(t)\)、\(y(t)\) 的频谱图。

![题图](/images/signal819/diagrams/28-14.svg)

**本题各问**　**三角形谱初次上变频**　·　[带通截取内侧半边](/wiki/basics/signal-processing/paper-28-15/)　·　[第二次搬移生成四个斜边](/wiki/basics/signal-processing/paper-28-16/)　·　[末级低通后形成谷形谱](/wiki/basics/signal-processing/paper-28-17/)

## 解题过程

**本问**　三角形谱初次上变频

输入三角谱以零为中心、峰高一、两端在 \(\pm2w\)。乘以 \(\cos(5wt)\)，画 \(X_p\)。

**第 1 步**　余弦拆为两个复指数，每个系数为二分之一。正向平移后的边界为 \(5w-2w=3w\) 和 \(5w+2w=7w\)，负向一份关于零频对称。判断带通输出时，应把这两段分别与通带求交。

**第 2 步**　余弦由两列等幅复指数构成，每支将频谱搬移五个基准频率，乘数为半。

**第 3 步**

\[
X_p(\omega)=[X(\omega-5w)+X(\omega+5w)]/2
\]

![三角形谱初次上变频](/images/signal819/papers/paper-28-14.svg)

## 作答

正侧从 \(3w\) 到 \(7w\)，峰在 \(5w\) 高二分之一。负侧以零频为轴镜像，两个三角形不重叠。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-13/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-15/)
