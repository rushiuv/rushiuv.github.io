{
  "title": "截断斜坡的频谱为何含边缘项",
  "description": "中国科学院大学 2021 · 第二题第3小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第3小题

信号

\[
f(t)=\begin{cases}\frac12+\frac t\tau,&-\frac\tau2<t<\frac\tau2\\0,&|t|>\frac\tau2\end{cases}
\]

其中 \(\tau>0\)，求傅里叶变换 \(F(j\omega)\)（　）。

## 解题过程

\(f(t)=1/2+t/\tau\) 在 \(|t|<\tau/2\) 内成立，外部为零，\(\tau>0\)。求傅里叶变换。

**第 1 步**　先明确变换中的指数符号和频率单位。对普通连续时间信号，正变换写为

\[
X(j\omega)=\int_{-\infty}^{\infty}x(t)e^{-j\omega t}dt
\]

可先处理各个简单分量，再按线性关系合成。若存在周期项，需另用冲激谱表示。

**第 2 步**　波形左端从零连续起步，右端从 1 跳到零。

**第 3 步**　求导得宽 \(\tau\)、高 \(1/\tau\) 的矩形，减去右端单位冲激。

**第 4 步**　令 \(v=\omega\tau/2\)，导数谱为 \(\sin v/v-e^{-jv}\)。

## 作答

\[
F(j\omega)=\frac{\sin v/v-e^{-jv}}{j\omega}
\]

零频处取极限 \(\tau/2\)，与三角形面积相同。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-12/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-14/)
