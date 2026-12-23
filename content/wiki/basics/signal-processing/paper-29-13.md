{
  "title": "截断斜坡的频谱为何含边缘项",
  "description": "中国科学院大学 2021 年 · 第二题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(f(t)=1/2+t/\tau\) 在 \(|t|<\tau/2\) 内成立，外部为零，\(\tau>0\)。求傅里叶变换。

<div class="solve-flow" aria-label="推导顺序"><span>斜坡求导</span><span>补右端负冲激</span><span>除微分因子</span></div>

## 原理与推导

波形左端从零连续起步，右端从 1 跳到零。求导得宽 \(\tau\)、高 \(1/\tau\) 的矩形，减去右端单位冲激。令 \(v=\omega\tau/2\)，导数谱为 \(\sin v/v-e^{-jv}\)。

## 结论与核对

\[
F(j\omega)=\frac{\sin v/v-e^{-jv}}{j\omega}
\]

零频处取极限 \(\tau/2\)，与三角形面积相同。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-12/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-14/)
