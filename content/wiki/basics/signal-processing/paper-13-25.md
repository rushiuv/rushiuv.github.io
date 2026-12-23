{
  "title": "共享一个延时的前馈与反馈",
  "description": "华南理工大学 2021 · 信号与系统 · 题册第 64 页 · 原题 十(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

令中间节点 \(v[n]=x[n]-kv[n-1]/3\)，输出 \(y[n]=v[n]-kv[n-1]/4\)。求系统函数。

<div class="solve-flow" aria-label="推导顺序"><span>共享延时</span><span>反馈形成分母</span><span>前馈形成分子</span></div>

## 原理与推导

先看反馈节点，\(V/X=1/(1+kz^{-1}/3)\)。再看输出端，\(Y/V=1-kz^{-1}/4\)。两者相乘消去内部变量。

\[
H(z)=\frac{1-kz^{-1}/4}{1+kz^{-1}/3}
\]

## 结论与核对

两个负权重分别出现在分子与分母，反馈项移到左侧后改变符号。

---

华南理工大学 2021 · 信号与系统 · 题册第 64 页 · 原题 十(1) · 条件重述。本卷参考解见答案册 PDF 第 69–74 页。

[← 上一问](/wiki/basics/signal-processing/paper-13-24/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-26/)
