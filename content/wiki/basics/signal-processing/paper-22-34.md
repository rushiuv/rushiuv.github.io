{
  "title": "直接读取第二积分器输出",
  "description": "武汉理工大学 2021 年 · 第十题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统的两个积分器状态依次为 \(x_1,x_2\)，输出线从第二个积分器之后引出，求输出方程。

<div class="solve-flow" aria-label="推导顺序"><span>第一状态进积分器</span><span>读取第二状态</span><span>无输入直通</span></div>

## 原理与推导

末端没有额外加法或比例运算，输出即第二状态。第一状态通过第二积分器影响未来输出，当前读数中没有独立权重。

\[
r=[0\quad1]x,\quad D=0
\]

## 结论与核对

状态与输出同维度关系可核对为一行两列乘两行一列，得到一个标量。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-33/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)
