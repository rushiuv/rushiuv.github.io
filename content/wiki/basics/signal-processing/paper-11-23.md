{
  "title": "正交支路低通后剩下什么",
  "description": "海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 六2(a) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

实带通信号频谱 \(F\) 位于 \(\pm\omega_0\) 两侧，半宽 \(\omega_m\ll\omega_0\)。正弦混频后仅保留单位增益基带，求 \(G_Q\)。

<div class="solve-flow" aria-label="推导顺序"><span>差频谱</span><span>去除二倍频</span><span>保留正交支路</span></div>

## 原理与推导

低通删除中心位于 \(\pm2\omega_0\) 的两份谱。令 \(A=F(\omega+\omega_0),B=F(\omega-\omega_0)\)，则在 \(|\omega|\le\omega_m\) 内有 \(G_Q=(B-A)/(2j)\)，其余为零。

## 结论与核对

若正频带从 0.5 升至 1 且无相位，镜像相减后，虚部从 −0.25 经原点升至 0.25。非零相位时应按复差作图。

---

海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 六2(a) · 条件重述。本卷参考解见答案册 PDF 第 58–61 页。

[← 上一问](/wiki/basics/signal-processing/paper-11-22/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-24/)
