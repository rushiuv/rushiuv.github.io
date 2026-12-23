{
  "title": "三角形谱初次上变频",
  "description": "中国海洋大学 2021 年 · 第七题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入三角谱以零为中心、峰高一、两端在 \(\pm2w\)。乘以 \(\cos(5wt)\)，画 \(X_p\)。

![三角形谱初次上变频](/images/signal819/papers/paper-28-14.svg)

<div class="solve-flow" aria-label="推导顺序"><span>基带三角形</span><span>双向移五格</span><span>峰高减半</span></div>

## 原理与推导

余弦由两列等幅复指数构成，每支将频谱搬移五个基准频率，乘数为半。

\[
X_p(\omega)=[X(\omega-5w)+X(\omega+5w)]/2
\]

## 结论与核对

正侧从 \(3w\) 到 \(7w\)，峰在 \(5w\) 高二分之一。负侧以零频为轴镜像，两个三角形不重叠。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-13/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-15/)
