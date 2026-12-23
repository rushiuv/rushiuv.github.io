{
  "title": "两个平移信号相乘后的采样率",
  "description": "昆明理工大学 2021 · 信号与系统 · 题册第 66 页 · 原题 一10 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

两低通信号各自的奈奎斯特角采样频率为 \(\omega_1,\omega_2\)，求 \(f_1(t+2)f_2(t+1)\) 对应要求。

<div class="solve-flow" aria-label="推导顺序"><span>消除平移影响</span><span>两带宽相加</span><span>乘二</span></div>

## 原理与推导

平移只改相位。两个信号的最高角频率是各自奈奎斯特率的一半。时域相乘变成频域卷积，最远频率为两者上限之和。

## 结论与核对

选 D，按带宽上界

\[
\omega_s=\omega_1+\omega_2
\]

不能把两个频率相乘，量纲也不符合。

---

昆明理工大学 2021 · 信号与系统 · 题册第 66 页 · 原题 一10 · 条件重述。本卷参考解见答案册 PDF 第 75–79 页。

[← 上一问](/wiki/basics/signal-processing/paper-14-09/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-11/)
