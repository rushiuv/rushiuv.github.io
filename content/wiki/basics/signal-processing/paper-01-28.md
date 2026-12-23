{
  "title": "纯虚频谱也有正能量",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 11 页 · 原题 22(b1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

在 \(0<\omega<1\) 频谱为 \(j\sqrt\pi\)，在 \(-1<\omega<0\) 为 \(-j\sqrt\pi\)，其余为零。求能量。

![纯虚频谱也有正能量](/images/signal819/papers/paper-01-28.svg)

<div class="solve-flow" aria-label="推导顺序"><span>两侧相反相位</span><span>取模平方</span><span>合并宽度</span><span>能量为一</span></div>

## 原理与推导

能量使用共轭乘积，两个区间的 \(X X^*\) 都等于 \(\pi\)。频谱本身的面积虽然相互抵消，模平方却没有正负之分。

\[
E=\frac1{2\pi}\int_{-1}^1\pi\,d\omega=1
\]

## 结论与核对

结果为 1。若算出负值，通常是直接用了 \(X^2\)。谱面积为零只说明原点的信号值为零。

---

北京工业大学 2021 · 信号与系统 · 题册第 11 页 · 原题 22(b1) · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-27/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-29/)
