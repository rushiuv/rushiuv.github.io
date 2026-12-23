{
  "title": "两个居中矩形串联的输出谱",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 59 页 · 原题 四5(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入与冲激响应均为 \([-1,1]\) 上的单位矩形，求第一段输出 \(F_2\)。

<div class="solve-flow" aria-label="推导顺序"><span>矩形变换</span><span>同谱相乘</span><span>平方抽样函数</span></div>

## 原理与推导

单个矩形变换为 \(\int_{-1}^1e^{-j\omega t}dt=2\sin\omega/\omega\)。时域卷积对应两份相同频谱相乘，故

\[
F_2=4(\sin\omega/\omega)^2.
\]

## 结论与核对

零频值四等于两矩形面积乘积。时域卷积为高二、底宽四的三角形，面积也为四。

---

华北电力大学 2021 · 信号与系统 · 题册第 59 页 · 原题 四5(1) · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-39/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-41/)
