{
  "title": "低通中的线性相位",
  "description": "华北电力大学 2021 · 第一题第5小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第5小题

已知理想低通滤波器的系统函数

\[
H(j\omega)=2[\varepsilon(\omega+\pi)-\varepsilon(\omega-\pi)]e^{-3j\omega}
\]

输入 \(x(t)\) 经该系统得到 \(y(t)\)。若 \(x(t)=\sin2t+2\sin6t\)，则 \(y(t)=\)（　）。

**A.**

\[
2\mathrm{Sa}[\pi(t-3)]
\]

**B.** \(2\sin2(t-3)\)

**C.** \(\sin^2(t-3)\)

**D.** \(\sin(t-3)\)

## 解题过程

低通在 \(|\omega|<\pi\) 有 \(H=2e^{-3j\omega}\)，带外为零。输入为 \(\sin2t+2\sin6t\)，求输出。

**第 1 步**　将通带内系数分成幅度和时间延迟。

\[
2e^{-3j\omega}\cdot X(j\omega)\longleftrightarrow 2x(t-3)
\]

该式只适用于保留下来的频率分量，带外分量要先剔除。

**第 2 步**　两个正弦的角频率分别为二和六，只有二小于截止值。

**第 3 步**　通带增益二，负线性相位等效于将整个信号向右移三秒。

## 作答

选 B，

\[
y(t)=2\sin(2(t-3)).
\]

 二弧度每秒乘三秒后相位差为六弧度。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-04/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-06/)
