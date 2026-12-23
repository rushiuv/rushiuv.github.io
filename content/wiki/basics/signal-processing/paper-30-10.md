{
  "title": "低通滤波时先统一频率单位",
  "description": "中国石油大学 2021 年 · 第一题第9小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

理想低通截止 75 Hz，通带增益为 1 且相位为零。输入 \(1+\cos100\pi t+\cos200\pi t\)，求零状态输出。

<div class="solve-flow" aria-label="推导顺序"><span>统一为赫兹</span><span>筛选谱线</span><span>叠加通带分量</span></div>

## 原理与推导

常数是直流，两个余弦的角频率分别除以 \(2\pi\) 可得 50 Hz 和 100 Hz。低通只截掉最后一项，保留项的幅度和相位都不变。

## 结论与核对

\[
y=1+\cos100\pi t
\]

不能将角频率数值直接与 75 Hz 比较。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-09/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-11/)
