{
  "title": "相干解调后基带为何只剩一半",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 12 页 · 原题 24(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

用同相单位余弦解调 \(A_c A_0\cos\omega_0t\cos\omega_ct\)。求低通前输出。

![相干解调后基带为何只剩一半](/images/signal819/papers/paper-01-32.svg)

<div class="solve-flow" aria-label="推导顺序"><span>已调信号</span><span>同相再乘</span><span>平方余弦</span><span>基带与高频</span></div>

## 原理与推导

本振与发送载波频率和相位一致，相乘形成一个平方余弦。平方余弦的平均值是一半，另外一半以两倍载频振荡。令 \(K=A_c A_0\)。

\[
v(t)=\tfrac K2\cos\omega_0t(1+\cos2\omega_ct)
\]

继续用积化和差，两个高频余弦的幅度各为 \(K/4\)。

## 结论与核对

基带幅度为 \(K/2\)。代入零时刻，三支幅度相加应恢复 \(K\)。若本振有相差，基带还会乘相差的余弦。

---

北京工业大学 2021 · 信号与系统 · 题册第 12 页 · 原题 24(2) · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-31/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-33/)
