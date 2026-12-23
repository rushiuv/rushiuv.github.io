{
  "title": "二阶分母配方后读衰减振荡",
  "description": "西北工业大学 2020 年 · 第一题第11小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

按因果约定求 \(1/(s^2+s+1)\) 的时域函数。

<div class="solve-flow" aria-label="推导顺序"><span>配平方</span><span>确定阻尼</span><span>补足正弦系数</span></div>

## 原理与推导

分母配成 \((s+1/2)^2+3/4\)。对应频率 \(\sqrt3/2\) 的正弦及衰减率二分之一。正弦变换分子是角频率，因此还要除以它。

\[
x(t)=\frac2{\sqrt3}e^{-t/2}\sin(\sqrt3t/2)u(t)
\]

## 结论与核对

初始值零，初始右斜率为一。两极点实部均为负二分之一。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-10/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-12/)
