{
  "title": "奇偶性如何消去积分",
  "description": "北京邮电大学 2021 年 · 第二题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

对实信号 \(x(t)\)，判断 \([x(t)+x(-t)]\sin(\Omega_0t)\) 在全实轴上的积分是否为零。

<div class="solve-flow" aria-label="推导顺序"><span>提取偶部</span><span>乘奇函数</span><span>两侧抵消</span></div>

## 原理与推导

括号内是偶分量的两倍，时间取反后两项交换，和不变。正弦取反时变号，因此乘积 \(g\) 为奇函数。

\[
\int_{-T}^Tg(t)dt=0
\]

## 结论与核对

在积分存在的条件下为真。若只知道对称截断结果，能保证的是主值为零，不能由实信号条件单独保证收敛。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-12/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-14/)
