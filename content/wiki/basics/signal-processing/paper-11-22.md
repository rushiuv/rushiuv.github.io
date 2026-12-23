{
  "title": "余弦混频的和谱",
  "description": "海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 六1(b) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

实带通信号以 \(\pm\omega_0\) 为中心，半宽 \(\omega_m\ll\omega_0\)。正频幅度由 0.5 线性升至 1，负频镜像。求 \(f_I=f\cos\omega_0t\) 的频谱。

<div class="solve-flow" aria-label="推导顺序"><span>余弦拆分</span><span>同号搬移</span><span>基带求和</span></div>

## 原理与推导

余弦的两个复指数权重均为一半，所以

\[
F_I(\omega)=\frac{F(\omega-\omega_0)+F(\omega+\omega_0)}2
\]

三片分别位于零频与正负二倍载频，每片半宽均为 \(\omega_m\)。

## 结论与核对

若两侧原谱都实且非负，中央为高度 0.75 的矩形。一般只给幅度时，中央必须保留复谱相加表达式。

---

海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 六1(b) · 条件重述。本卷参考解见答案册 PDF 第 58–61 页。

[← 上一问](/wiki/basics/signal-processing/paper-11-21/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-23/)
