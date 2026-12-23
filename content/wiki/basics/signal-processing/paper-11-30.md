{
  "title": "含直通项的状态方程",
  "description": "海南大学 2021 · 信号与系统 · 题册第 55 页 · 原题 八1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

负反馈框图中 \(y_2=f-x_3\)，依次通过 \(1/(s+1),(s+4)/(s+2),1/(s+3)\) 得到 \(x_1,x_2,x_3\)，且 \(y_1=x_2\)。列状态及输出方程。

<div class="solve-flow" aria-label="推导顺序"><span>首级状态</span><span>中间直通项</span><span>消除状态导数</span><span>两路输出</span></div>

## 原理与推导

首尾两段给 \(\dot x_1=f-x_3-x_1\)、\(\dot x_3=x_2-3x_3\)。中间段不能丢掉分子的 \(s\)，故 \(\dot x_2+2x_2=\dot x_1+4x_1\)。代入首式得

\[
\dot x_2=3x_1-2x_2-x_3+f
\]

## 结论与核对

输出为 \(y_1=x_2,y_2=f-x_3\)。第二路有输入直通，因此输入跳变时它可以立刻跳变。

---

海南大学 2021 · 信号与系统 · 题册第 55 页 · 原题 八1 · 条件重述。本卷参考解见答案册 PDF 第 58–61 页。

[← 上一问](/wiki/basics/signal-processing/paper-11-29/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-31/)
