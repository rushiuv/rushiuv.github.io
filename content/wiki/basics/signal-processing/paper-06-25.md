{
  "title": "差分式怎样变成系统函数",
  "description": "东北大学 2020 · 信号与系统 · 题册第 36 页 · 原题 四3(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(y[n]=x[n]+x[n-1]/3+3y[n-1]/4-y[n-2]/8\)，求因果系统函数。

<div class="solve-flow" aria-label="推导顺序"><span>延迟换负幂</span><span>输出提公因子</span><span>分母因式分解</span></div>

## 原理与推导

零初态下每拍延迟等效乘 \(r=z^{-1}\)。先收集输出项 \(Y(1-3r/4+r^2/8)=X(1+r/3)\)，再将二次项分解。

## 结论与核对

\[
H(z)=\frac{1+r/3}{(1-r/2)(1-r/4)}.
\]

 令 \(r=0\) 得一，符合当前输入直达。因果收敛域为 \(|z|>1/2\)。

---

东北大学 2020 · 信号与系统 · 题册第 36 页 · 原题 四3(2) · 条件重述。本卷参考解见答案册 PDF 第 30–35 页。

[← 上一问](/wiki/basics/signal-processing/paper-06-24/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-26/)
