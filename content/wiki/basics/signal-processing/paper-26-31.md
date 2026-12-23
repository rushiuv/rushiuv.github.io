{
  "title": "从阶跃响应确定极零点和收敛域",
  "description": "西南交通大学 2021 年 · 第六题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

稳定系统阶跃响应为 \([8(0.5)^n-4]u[n]\)，求系统函数并画极零图。

![从阶跃响应确定极零点和收敛域](/images/signal819/papers/paper-26-31.svg)

<div class="solve-flow" aria-label="推导顺序"><span>阶跃变换</span><span>一阶差分</span><span>标实轴极零点</span></div>

## 原理与推导

分别变换右边指数和阶跃，再乘 \(1-z^{-1}\) 消掉测试输入。

\[
H=(1-z^{-1})\left(\frac8{1-0.5z^{-1}}-\frac4{1-z^{-1}}\right)=\frac{4(z-1.5)}{z-0.5}
\]

## 结论与核对

在正实轴 0.5 画极点，1.5 画零点，收敛域 \(|z|>0.5\)。零点在圆外不妨碍系统本身稳定。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-30/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-32/)
