{
  "title": "以并联支路输出为状态",
  "description": "北京邮电大学 2021 年 · 第十一题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(H(s)=(s+4)/[(s+1)(s+2)(s+3)]\)，各路增益 \(3/2,-2,1/2\) 放在积分前，写状态与输出方程。

![以并联支路输出为状态](/images/signal819/papers/paper-04-32.svg)

<div class="solve-flow" aria-label="推导顺序"><span>输入驱动</span><span>独立状态</span><span>输出求和</span></div>

## 原理与推导

取各路积分器输出为 \(x_i\)，输入为 \(f\)。一阶支路 \(b/(s+a)\) 相当于 \((s+a)X=bF\)，故每路状态导数由本路衰减和外部驱动相加。

\[
\dot x_1=-x_1+3f/2,\quad\dot x_2=-2x_2-2f
\]



\[
\dot x_3=-3x_3+f/2
\]

## 结论与核对

输出 \(y=x_1+x_2+x_3\)。各状态间没有交叉项，输出端无需再次乘留数。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-31/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-33/)
