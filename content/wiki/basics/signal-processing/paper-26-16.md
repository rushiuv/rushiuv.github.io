{
  "title": "同频正交项的平均功率",
  "description": "西南交通大学 2021 年 · 第三题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(-1+2\cos2t-3\sin2t+\sin3t\) 的平均功率。

<div class="solve-flow" aria-label="推导顺序"><span>确定周期</span><span>消去交叉项</span><span>累加各项功率</span></div>

## 原理与推导

在 \(2\pi\) 内，直流和各正余弦交叉项都积为零。同频率的正弦与余弦也正交。常数功率为幅度平方，非零谐波功率为幅度平方的一半。

## 结论与核对

\[
P=1+(4+9+1)/2=8
\]

不能把同频率的两个带符号振幅直接相加。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-15/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-17/)
