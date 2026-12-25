{
  "title": "先平方再调制的三个比例因子",
  "description": "北京工业大学 2021 · 822 信号与系统 · 填空题 · 第 15 题（3 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第 15 题（3 分）

若连续时间函数 \(f_1(t)\) 的频谱密度函数为 \(F_1(\omega)\)，求下式的频谱密度函数 \(F_2(\omega)\)。

\[
f_2(t)=\tfrac12 f_1^2(t)\cos(\omega_0t)
\]

## 解题过程

**第 1 步**　先处理平方。令 \(G=F_1*F_1\)，采用正变换不带系数的角频率约定。

\[
\mathcal F\{f_1^2(t)\}=\frac{G(\omega)}{2\pi}
\]

**第 2 步**　把余弦分成正负两个复指数。

\[
\cos(\omega_0t)=\tfrac12(e^{j\omega_0t}+e^{-j\omega_0t})
\]

**第 3 步**　两份频谱分别向右、向左平移，再乘上题设的二分之一。总系数为

\[
\tfrac12\cdot\tfrac12\cdot\frac1{2\pi}=\frac1{8\pi}
\]

## 作答

填

\[
F_2(\omega)=\frac{G(\omega-\omega_0)+G(\omega+\omega_0)}{8\pi}
\]

---

[← 上一题](/wiki/basics/signal-processing/paper-01-14/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一题 →](/wiki/basics/signal-processing/paper-01-16/)
