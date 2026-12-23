{
  "title": "为什么同相减去虚数倍正交支路",
  "description": "海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 六3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

两支路分别乘余弦和正弦再单位低通。输入正频带在 \(\omega_0\pm\omega_m\) 之间从 0.5 升到 1。求 \(g=g_I-jg_Q\) 的谱。

<div class="solve-flow" aria-label="推导顺序"><span>两路基带</span><span>正交乘负虚数</span><span>消除镜像</span><span>留下正频带</span></div>

## 原理与推导

在基带内记正频搬移为 \(A=F(\omega+\omega_0)\)，负频搬移为 \(B=F(\omega-\omega_0)\)。同相支路是 \((A+B)/2\)，正交支路是 \((B-A)/(2j)\)，两式相减恰好消去 \(B\)。

## 结论与核对

\[
G(\omega)=F(\omega+\omega_0),\quad|\omega|\le\omega_m
\]

带外为零。幅度图从 \((-\omega_m,0.5)\) 连到 \((\omega_m,1)\)，复信号的幅度无需左右对称。

---

海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 六3 · 条件重述。本卷参考解见答案册 PDF 第 58–61 页。

[← 上一问](/wiki/basics/signal-processing/paper-11-24/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-26/)
