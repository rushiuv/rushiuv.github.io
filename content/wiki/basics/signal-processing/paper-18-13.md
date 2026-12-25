{
  "title": "全频复指数的广义积分",
  "description": "清华大学 2022 · 第一题第13小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第13小题

\[
\int_{-\infty}^{\infty}e^{j\omega t}d\omega=
\]

＿＿。

## 解题过程

求

\[
\int_{-\infty}^\infty e^{j\omega t}d\omega
\]

**第 1 步**　由单位冲激的傅里叶变换为 1，写出对应逆变换。

\[
\delta(t)=\frac1{2\pi}\int_{-\infty}^\infty e^{j\omega t}d\omega
\]

两边乘 \(2\pi\)。这不是普通函数的逐点收敛积分。

**第 2 步**　单位冲激的傅里叶变换为一，按角频率逆变换有

\[
\delta(t)=\frac1{2\pi}\int e^{j\omega t}d\omega
\]

**第 3 步**　将归一因子移项即可。

## 作答

广义函数意义为 \(2\pi\delta(t)\)。普通截断积分是 \(2\sin(Wt)/t\)，不能宣称逐点极限处处存在。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-12/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-14/)
