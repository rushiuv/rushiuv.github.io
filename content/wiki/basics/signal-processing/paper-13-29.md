{
  "title": "双边指数是系统的特征序列",
  "description": "华南理工大学 2021 · 信号与系统 · 题册第 64 页 · 原题 十(5) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(H=(1-kz^{-1}/4)/(1+kz^{-1}/3)\)，输入 \(x[n]=(2/3)^n\) 未乘阶跃，求因果实现的卷积输出。

<div class="solve-flow" aria-label="推导顺序"><span>检查底数</span><span>提出指数</span><span>代入系统函数</span></div>

## 原理与推导

若底数落在收敛域，卷积每一项都能提出 \((2/3)^n\)，余和等于 \(H(2/3)\)。代入得

\[
y[n]=\frac{1-3k/8}{1+k/2}(2/3)^n
\]

## 结论与核对

要求 \(|k|<2\)。沿用上一问 \(k=1\) 时系数为 \(5/12\)。若改成右边指数，起始瞬间还会有暂态，不能直接套用。

---

华南理工大学 2021 · 信号与系统 · 题册第 64 页 · 原题 十(5) · 条件重述。本卷参考解见答案册 PDF 第 69–74 页。

[← 上一问](/wiki/basics/signal-processing/paper-13-28/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)
