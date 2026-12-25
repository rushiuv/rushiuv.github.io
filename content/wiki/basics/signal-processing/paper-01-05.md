{
  "title": "平方和卷积的带宽为何不同",
  "description": "北京工业大学 2021 · 822 信号与系统 · 选择题 · 第 5 题（2 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第 5 题（2 分）

从下列四个备选答案中选出正确答案。

限带信号 \(f(t)\) 的最高频率为 100 Hz。分别对以下三个信号进行时域采样，按顺序求奈奎斯特采样频率。

\[
f^2(t),\qquad f(t)*f(2t),\qquad f(t)+f^2(t)
\]

**A.** 400 Hz，200 Hz，400 Hz

**B.** 400 Hz，400 Hz，400 Hz

**C.** 400 Hz，400 Hz，200 Hz

**D.** 200 Hz，200 Hz，400 Hz

## 解题过程

**第 1 步**　设频率变量为 \(\nu\)，单位为 Hz。时域平方对应频域卷积，两份带宽上界相加。

\[
\mathcal F\{f^2(t)\}=(F*F)(\nu)
\]

\[
B_1=100+100=200\ \mathrm{Hz}
\]

**第 2 步**　时间压缩两倍，频带扩展到 200 Hz。但这里两个函数在时域做卷积，频域相乘，只有重叠频带能留下。

\[
\mathcal F\{f(t)*f(2t)\}=\tfrac12 F(\nu)F(\nu/2)
\]

\[
B_2=\min(100,200)=100\ \mathrm{Hz}
\]

**第 3 步**　时域相加对应频谱相加，取较宽的频带。

\[
B_3=\max(100,200)=200\ \mathrm{Hz}
\]

**第 4 步**　按题意取带宽上界的两倍。

\[
2(B_1,B_2,B_3)=(400,200,400)\ \mathrm{Hz}
\]

## 作答

答 A。答案册中间一处把第二项写成 200 Hz，与后文矛盾。按频域交集计算，第二项的最高频率上界是 100 Hz。

---

[← 上一题](/wiki/basics/signal-processing/paper-01-04/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一题 →](/wiki/basics/signal-processing/paper-01-06/)
