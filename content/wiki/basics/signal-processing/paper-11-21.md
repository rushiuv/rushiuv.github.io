{
  "title": "正弦混频的差谱",
  "description": "海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 六1(a) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

实带通信号以 \(\pm\omega_0\) 为中心，半宽 \(\omega_m\ll\omega_0\)。正频幅度由 0.5 线性升至 1，负频镜像。求 \(f_Q=f\sin\omega_0t\) 的频谱。

<div class="solve-flow" aria-label="推导顺序"><span>正弦拆分</span><span>反号搬移</span><span>基带作差</span></div>

## 原理与推导

正弦拆成两支符号相反的复指数。正向搬移附带 \(1/(2j)\)，负向搬移附带其相反数。

\[
F_Q(\omega)=\frac{F(\omega-\omega_0)-F(\omega+\omega_0)}{2j}
\]

## 结论与核对

图中三块中心在 \(-2\omega_0,0,2\omega_0\)，两外块幅度减半。中央两份作复数差，只有幅度图时无法唯一确定中央幅度。

---

海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 六1(a) · 条件重述。本卷参考解见答案册 PDF 第 58–61 页。

[← 上一问](/wiki/basics/signal-processing/paper-11-20/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-22/)
