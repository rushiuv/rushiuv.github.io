{
  "title": "平方律调制器的通带与增益",
  "description": "电子科技大学 2021 · 信号与系统 · 题册第 32 页 · 原题 四1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

将带宽 \(\omega_m\) 的 \(x(t)\) 与 \(\cos\omega_ct\) 相加、平方、带通，目标为 \(x(t)\cos\omega_ct\)。求增益及正频率通带范围。

<div class="solve-flow" aria-label="推导顺序"><span>平方展开</span><span>区分三片频带</span><span>保留载频附近</span><span>增益减半</span></div>

## 原理与推导

展开平方得到基带平方项、两倍目标项、直流及二倍载频项。平方项频谱为自卷积，最高到 \(2\omega_m\)。应保留 \(\omega_c\pm\omega_m\) 间的全部信号，同时排除两边杂项。

## 结论与核对

增益为 \(1/2\)。

\[
2\omega_m<\omega_L\le\omega_c-\omega_m
\]

同时

\[
\omega_c+\omega_m\le\omega_H<2\omega_c
\]

负频率镜像。若边界不含杂散谱线，亦可按理想极限取相接边界。

---

电子科技大学 2021 · 信号与系统 · 题册第 32 页 · 原题 四1 · 条件重述。本卷参考解见答案册 PDF 第 26–29 页。

[← 上一问](/wiki/basics/signal-processing/paper-05-13/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-15/)
