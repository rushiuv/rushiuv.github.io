{
  "title": "如何恢复交替符号采样的信号",
  "description": "厦门大学 2020 年 · 第6题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(f_p=\sum_n(-1)^nf(nT_s)\delta(t-nT_s)\)，原带宽 \(\omega_m\)，\(a=\pi/T_s>2\omega_m\)。设计恢复系统。

<div class="solve-flow" aria-label="推导顺序"><span>交替抽样</span><span>同步反号</span><span>低通恢复</span></div>

## 原理与推导

用 \(\cos(at)\) 点乘冲激列，落点处本振值为 \((-1)^n\)，与已有符号相乘恢复正权。普通采样谱中心回到零，最近副本中心为 \(2a\)。

\[
\omega_m\le\omega_c<2a-\omega_m
\]

## 结论与核对

随后低通，通带增益取 \(T_s\) 抵消采样谱高度因子。此处本振不用乘二，因为每个冲激正好落在正负峰。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-12/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-14/)
