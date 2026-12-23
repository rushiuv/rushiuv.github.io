{
  "title": "解调低通应当滤掉什么",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 12 页 · 原题 24(3) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

单频消息角频率为 \(\omega_0\)，抑制载波调制后再用同相本振 \(\cos\omega_ct\) 相乘，\(\omega_c\gg\omega_0\)。低通应去掉哪些分量？

![解调低通应当滤掉什么](/images/signal819/papers/paper-01-33.svg)

<div class="solve-flow" aria-label="推导顺序"><span>识别基带</span><span>定位最近镜像</span><span>选取过渡区</span><span>保留消息</span></div>

## 原理与推导

第二次混频会把载频附近的两条正频率边带往下搬到基带，也会往上搬到两倍载频附近。负频率一侧还有对称的镜像。选择理想截止角频率 \(\Omega_L\)，满足

\[
\omega_0<\Omega_L<2\omega_c-\omega_0
\]

## 结论与核对

去掉 \(\pm(2\omega_c-\omega_0)\) 和 \(\pm(2\omega_c+\omega_0)\)，保留 \(\pm\omega_0\)。把截止选在基带以内会把需要的消息一起滤掉。

---

北京工业大学 2021 · 信号与系统 · 题册第 12 页 · 原题 24(3) · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-32/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-34/)
