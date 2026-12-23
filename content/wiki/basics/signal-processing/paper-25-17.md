{
  "title": "采样周期未知时怎样画输出谱",
  "description": "西北工业大学 2020 年 · 第四题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(f=\sin(\pi t/4)/(\pi t)\) 经周期 \(T\) 的冲激列采样，再通过截止 \(\pi/8\) 的理想单位低通，求输出谱。

<div class="solve-flow" aria-label="推导顺序"><span>周期复制</span><span>统计重叠</span><span>截取窄带</span></div>

## 原理与推导

记 \(G_a\) 为半宽 \(a\) 的单位矩形。采样后各谱复制到 \(2k\pi/T\) 并除以周期，低通只保留通带内叠加值。

\[
Y=\frac{G_{\pi/8}(\omega)}T\sum_kG_{\pi/4}(\omega-2k\pi/T)
\]

## 结论与核对

当 \(2\pi/T>\pi/4+\pi/8\) 时，画半宽 \(\pi/8\)、高 \(1/T\) 的矩形。否则逐段数重叠副本，题目未指定 \(T\)，不能一概画单矩形。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-16/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-18/)
