{
  "title": "冲激列采样的频谱系数",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 21 页 · 原题 二10 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

给定 \(x(t)\) 的谱 \(X(j\omega)\)，用间隔 \(T\) 的单位面积冲激列采样，求结果的谱。

<div class="solve-flow" aria-label="推导顺序"><span>单位冲激列</span><span>频域卷积</span><span>等间距复制</span></div>

## 原理与推导

冲激列在频域的间距与权重均为 \(\omega_0=2\pi/T\)。时域乘法引入频域卷积系数 \(1/(2\pi)\)，每个冲激复制一份原谱。

\[
X_s(j\omega)=\frac1T\sum_{n\in\mathbb Z} X(j(\omega-n\omega_0)).
\]

## 结论与核对

复制间距是角频率，幅度系数却是 \(1/T\)。两者相差 \(2\pi\)。

---

北京交通大学 2017 · 信号与系统 · 题册第 21 页 · 原题 二10 · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-18/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-20/)
