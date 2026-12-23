{
  "title": "时间乘冲激导数的结果",
  "description": "南昌大学 2021 · 信号与系统 · 题册第 73 页 · 原题 一6 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(2t\,\frac d{dt}[\sin(2t-\pi/6)\delta(t)]\) 的傅里叶变换。

<div class="solve-flow" aria-label="推导顺序"><span>抽取正弦</span><span>求导</span><span>消去时间因子</span></div>

## 原理与推导

先抽取原点正弦值，方括号化成 \(-\delta(t)/2\)。求导再乘外因子得到 \(-t\delta'(t)\)。对恒等式 \(t\delta(t)=0\) 求导，得到 \(\delta+t\delta'=0\)。

\[
f(t)=\delta(t),\quad F(j\omega)=1
\]

## 结论与核对

先完成方括号内的乘法再微分，若把 \(t\) 先与冲激相乘就改变了运算次序。

---

南昌大学 2021 · 信号与系统 · 题册第 73 页 · 原题 一6 · 条件重述。本卷参考解见答案册 PDF 第 83–88 页。

[← 上一问](/wiki/basics/signal-processing/paper-16-05/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-07/)
