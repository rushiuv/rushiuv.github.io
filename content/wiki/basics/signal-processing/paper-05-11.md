{
  "title": "双边衰减奇函数的频谱",
  "description": "电子科技大学 2021 · 信号与系统 · 题册第 31 页 · 原题 二1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(e^{-|t|}\operatorname{sgn}(t)\) 的傅里叶变换。

<div class="solve-flow" aria-label="推导顺序"><span>按零点分段</span><span>两侧分别积分</span><span>实部抵消</span></div>

## 原理与推导

在正半轴信号为 \(e^{-t}\)，负半轴为 \(-e^t\)。分段积分后两项分别给出 \(1/(1+j\omega)\) 和 \(-1/(1-j\omega)\)。合并时常数项抵消，虚部相加。

## 结论与核对

\[
X(j\omega)=\frac{-2j\omega}{1+\omega^2}
\]

实奇信号对应虚奇频谱，原点为零。负半轴若写成 \(-e^{-t}\) 会发散。

---

电子科技大学 2021 · 信号与系统 · 题册第 31 页 · 原题 二1 · 条件重述。本卷参考解见答案册 PDF 第 26–29 页。

[← 上一问](/wiki/basics/signal-processing/paper-05-10/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-12/)
