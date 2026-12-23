{
  "title": "偏移三角脉冲调制时的相位",
  "description": "清华大学 2022 年 · 第一题第8小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

三角脉冲从零到 \(\tau\)，中心峰高 \(E\)。求乘 \(\cos\omega_0t\) 后的谱。

<div class="solve-flow" aria-label="推导顺序"><span>两门卷积</span><span>平移到正时间</span><span>余弦搬移</span></div>

## 原理与推导

两个宽 \(\tau/2\) 的单位门卷积产生居中三角，乘 \(2E/\tau\) 后再平移半个脉宽。记 \(\mathrm{Sa}(v)=\sin v/v\)，则

\[
F(\omega)=\tfrac{E\tau}2\mathrm{Sa}^2(\omega\tau/4)e^{-j\omega\tau/2}.
\]

## 结论与核对

\[
Y=[F(\omega-\omega_0)+F(\omega+\omega_0)]/2.
\]

 要把完整复谱搬移，相位中的频率也需平移。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-07/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-09/)
