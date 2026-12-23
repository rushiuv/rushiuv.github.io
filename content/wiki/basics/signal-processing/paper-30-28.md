{
  "title": "有限几何级数与滑动平均滤波器",
  "description": "中国石油大学 2021 年 · 第八题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求由当前及先前共 \(M\) 项等权平均构成的系统函数。

<div class="solve-flow" aria-label="推导顺序"><span>延迟化为幂</span><span>并联求和</span><span>消去中间项</span><span>复核直流</span></div>

## 原理与推导

每个延迟 \(r\) 拍的分支给出 \(z^{-r}\)。并联后相加并除以窗口长度，得到有限几何级数。把整式乘 \(1-z^{-1}\)，中间项两两抵消。

## 结论与核对

\[
H(z)=\frac1M\sum_{r=0}^{M-1}z^{-r}=\frac{1-z^{-M}}{M(1-z^{-1})}
\]

在 \(z=1\) 应回到有限和求值，直流增益为 1。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-27/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-29/)
