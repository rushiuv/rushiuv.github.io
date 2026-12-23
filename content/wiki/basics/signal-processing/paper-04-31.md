{
  "title": "并联结构的三个积分支路",
  "description": "北京邮电大学 2021 年 · 第十一题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

为 \(H(s)=(s+4)/(s^3+6s^2+11s+6)\) 设计并联信号流图。

![并联结构的三个积分支路](/images/signal819/papers/paper-04-31.svg)

<div class="solve-flow" aria-label="推导顺序"><span>输入分三路</span><span>各乘留数</span><span>负反馈积分</span><span>输出求和</span></div>

## 原理与推导

分母因式为 \((s+1)(s+2)(s+3)\)。逐一遮去因子后代入对应极点，得留数 \(3/2,-2,1/2\)。

\[
H(s)=\frac{3/2}{s+1}-\frac2{s+2}+\frac{1/2}{s+3}
\]

## 结论与核对

输入分成三路，各乘相应留数，在积分器前加入该路输出乘 \(-1,-2,-3\) 的反馈，三路积分结果直接相加。留数和为零，符合原式分母比分子高两阶。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-30/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-32/)
