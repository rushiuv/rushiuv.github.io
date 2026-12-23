{
  "title": "用能量等式计算有理积分",
  "description": "电子科技大学 2021 · 信号与系统 · 题册第 32 页 · 原题 二2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(A=\int_{-\infty}^\infty t^2/(1+t^2)^2\,dt\)。

<div class="solve-flow" aria-label="推导顺序"><span>识别模平方</span><span>找双边指数</span><span>时域求能量</span><span>返回积分</span></div>

## 原理与推导

选 \(x(t)=e^{-|t|}\operatorname{sgn}t\)，两侧指数积分给 \(X(j\omega)=-2j\omega/(1+\omega^2)\)。频谱模方恰好是被积函数的四倍。时域能量为 \(2\int_0^\infty e^{-2t}dt=1\)。

## 结论与核对

按角频率形式的帕塞瓦尔等式，

\[
1=\frac{4A}{2\pi},\qquad A=\pi/2
\]

频域积分变量名字不影响结果，注意变换约定带来的比例。

---

电子科技大学 2021 · 信号与系统 · 题册第 32 页 · 原题 二2 · 条件重述。本卷参考解见答案册 PDF 第 26–29 页。

[← 上一问](/wiki/basics/signal-processing/paper-05-11/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-13/)
