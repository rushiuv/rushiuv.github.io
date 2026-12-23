{
  "title": "数字频率为什么只需一圈",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 7 页 · 原题 4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

离散序列的 DTFT 需要保留多宽的数字角频率区间，才能完整表示频谱？

<div class="solve-flow" aria-label="推导顺序"><span>整数采样</span><span>相位多转整圈</span><span>指数不变</span><span>截取一个周期</span></div>

## 原理与推导

第 \(n\) 个样点对频谱的贡献含旋转因子。频率增加一整圈后，整数序号使新增相位恰好是整圈的整数倍。

\[
e^{-j(\omega+2\pi)n}=e^{-j\omega n}
\]

因此对所有样点求和后仍会重复。连续时间里时间变量可取任意实数，不能使用这个整数条件。

## 结论与核对

选 D 的周期含义。严格取 \([-\pi,\pi)\) 或 \([0,2\pi)\)，保留一个端点即可。只取半圈需要额外的共轭对称条件。

---

北京工业大学 2021 · 信号与系统 · 题册第 7 页 · 原题 4 · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-03/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-05/)
