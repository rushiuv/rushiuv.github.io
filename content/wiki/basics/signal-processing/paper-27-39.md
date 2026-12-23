{
  "title": "零状态响应中的三种指数",
  "description": "长安大学 2021 年 · 第四题第5小题(2b)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统 \(H=(s+4)/[(s+2)(s+3)]\)，输入 \(e^{-t}u(t)\)，总初值和初斜率均为 2。求零状态分量。

<div class="solve-flow" aria-label="推导顺序"><span>输入变换</span><span>乘传递函数</span><span>三极点展开</span><span>核验初值</span></div>

## 原理与推导

只考虑输入激发的部分，\(Y_{zs}=H/(s+1)\)。在 \(-1,-2,-3\) 处分别去掉对应的一次因子并代入，得到留数 \(3/2,-2,1/2\)。

## 结论与核对

\[
y_{zs}=(1.5e^{-t}-2e^{-2t}+0.5e^{-3t})u(t)
\]

系数和为零，右导数为 1，与总响应的初值不同。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-38/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)
