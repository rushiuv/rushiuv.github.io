{
  "title": "因果递推系统的稳定性",
  "description": "中国石油大学 2021 年 · 第一题第8小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果 LTI 系统 \(y[k]=2y[k-1]+3y[k-2]+f[k-1]\) 是否稳定？

<div class="solve-flow" aria-label="推导顺序"><span>移项</span><span>因式分解</span><span>选因果收敛域</span><span>检查单位圆</span></div>

## 原理与推导

零初态取 Z 变换，把反馈项移到左侧并同乘 \(z^2\)，得 \(H=z/[(z-3)(z+1)]\)。两个极点都未被分子消去。因果性让收敛域落在最外极点之外。

## 结论与核对

\(|z|>3\) 不含单位圆，系统不稳定。即使只看极点 3，它也会产生随时间增长的响应。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-08/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-10/)
