{
  "title": "压缩信号叠加后的采样上限",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 20 页 · 原题 二4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

若 \(x(t)\) 的最高角频率为 \(\omega_m\)，求采样 \(x(t)+x(5t)\) 时避免混叠的最大间隔。

<div class="solve-flow" aria-label="推导顺序"><span>时间缩短</span><span>频带扩大五倍</span><span>采样间隔缩小</span></div>

## 原理与推导

时间压缩五倍让频谱扩展五倍，幅度因子 \(1/5\) 不改变支撑。复制间距至少要覆盖正负两侧总宽度，故 

\[
2\pi/T_s\ge10\omega_m.
\]

## 结论与核对

理论上限 \(\pi/(5\omega_m)\) 秒。若边缘有谱线要严格小于上限，防止正负谱线重合。

---

北京交通大学 2017 · 信号与系统 · 题册第 20 页 · 原题 二4 · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-11/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-13/)
