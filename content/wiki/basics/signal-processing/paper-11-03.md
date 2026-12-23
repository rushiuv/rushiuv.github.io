{
  "title": "两个理想低通核卷积",
  "description": "海南大学 2021 · 信号与系统 · 题册第 53 页 · 原题 一3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\sin(\pi t)/(\pi t)\) 与 \(\sin(3\pi t)/(\pi t)\) 的卷积。

<div class="solve-flow" aria-label="推导顺序"><span>两个矩形谱</span><span>取交集</span><span>还原窄低通</span></div>

## 原理与推导

第一项的频谱是截止角频率 \(\pi\) 的单位矩形，第二项截止在 \(3\pi\)。时域卷积对应频谱逐点相乘。窄矩形全部位于宽矩形内部，因此乘积只保留窄矩形。

## 结论与核对

\[
y(t)=\frac{\sin(\pi t)}{\pi t}
\]

相当于把已经带限的信号再通过更宽的理想低通，频谱不变。

---

海南大学 2021 · 信号与系统 · 题册第 53 页 · 原题 一3 · 条件重述。本卷参考解见答案册 PDF 第 58–61 页。

[← 上一问](/wiki/basics/signal-processing/paper-11-02/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-04/)
