{
  "title": "上边带调制为何要补两倍增益",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 22 页 · 原题 三6(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

原谱为底边 \([-100,100]\)、峰值一的对称三角形。目标只保留 \(1000\) 到 \(1100\) 的下降半边及负频镜像，峰值仍为一。设计并验证。

<div class="solve-flow" aria-label="推导顺序"><span>二倍余弦混频</span><span>两份三角谱</span><span>带通切去内半边</span></div>

## 原理与推导

先把输入乘以 \(2\cos(1000t)\)。由指数分解，乘后谱是 

\[
X(j(\omega-1000))+X(j(\omega+1000)).
\]

 再用单位增益带通仅通过 \(1000\le|\omega|\le1100\)。正侧留下 \(1-(\omega-1000)/100\)，负侧恰为镜像。

## 结论与核对

输出峰值一，带宽每侧 100 rad/s。只乘单位余弦会使幅度减半，只取正侧会失去实信号的共轭对称。

---

北京交通大学 2017 · 信号与系统 · 题册第 22 页 · 原题 三6(2) · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-33/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-35/)
