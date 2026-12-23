{
  "title": "初速度激发的衰减振荡",
  "description": "东北大学 2020 · 信号与系统 · 题册第 36 页 · 原题 四1(2a) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统分母为 \(s^2+2s+5\)，初值 \(y(0^-)=0,y'(0^-)=-2\)，求零输入响应。

<div class="solve-flow" aria-label="推导顺序"><span>复根配对</span><span>位移定余弦</span><span>速度定正弦</span></div>

## 原理与推导

关掉输入，特征根 \(-1\pm2j\) 给出 \(e^{-t}(A\cos2t+B\sin2t)\)。初值为零故 \(A=0\)。求导后零点斜率为 \(2B=-2\)。

## 结论与核对

\[
y_{zi}=-e^{-t}\sin2t,\quad t\ge0.
\]

 初始位移为零不表示储能为零，还要看初速度。

---

东北大学 2020 · 信号与系统 · 题册第 36 页 · 原题 四1(2a) · 条件重述。本卷参考解见答案册 PDF 第 30–35 页。

[← 上一问](/wiki/basics/signal-processing/paper-06-20/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-22/)
