{
  "title": "同相支路低通后剩下什么",
  "description": "海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 六2(b) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

实带通信号在 \(\pm\omega_0\) 附近，半宽 \(\omega_m\ll\omega_0\)。余弦混频后通过只保留基带的单位低通，求 \(G_I\)。

<div class="solve-flow" aria-label="推导顺序"><span>和频谱</span><span>去除两外带</span><span>基带取平均</span></div>

## 原理与推导

余弦混频产生正负方向平移的两份频谱。二倍载频附近的项全部被截去，只在 \(|\omega|\le\omega_m\) 内有

\[
G_I(\omega)=[F(\omega+\omega_0)+F(\omega-\omega_0)]/2
\]

## 结论与核对

带外为零。若正频带实值线性地由 0.5 升至 1，负频带为镜像，两项平均后得到高 0.75 的矩形。

---

海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 六2(b) · 条件重述。本卷参考解见答案册 PDF 第 58–61 页。

[← 上一问](/wiki/basics/signal-processing/paper-11-23/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-25/)
