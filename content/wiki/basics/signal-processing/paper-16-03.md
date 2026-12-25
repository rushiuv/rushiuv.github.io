{
  "title": "复指数的谱峰在哪里",
  "description": "南昌大学 2021 · 第一题第3小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第3小题

已知

\[
f(t)=e^{-(2+j2)t}u(t)
\]

则 \(F(j\omega)=\)＿＿。

## 解题过程

求 \(e^{-(2+j2)t}u(t)\) 的傅里叶变换。

**第 1 步**　先明确变换中的指数符号和频率单位。对普通连续时间信号，正变换写为

\[
X(j\omega)=\int_{-\infty}^{\infty}x(t)e^{-j\omega t}dt
\]

可先处理各个简单分量，再按线性关系合成。若存在周期项，需另用冲激谱表示。

**第 2 步**　实指数提供收敛衰减，虚指数 \(e^{-j2t}\) 将频谱向负频率移动二。

**第 3 步**　代入傅里叶积分有

\[
F(j\omega)=\int_0^\infty e^{-[2+j(\omega+2)]t}dt=\frac1{2+j(\omega+2)}
\]

## 作答

幅度最大值在 \(\omega=-2\)，此时只剩衰减指数面积二分之一。

---

[← 上一问](/wiki/basics/signal-processing/paper-16-02/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-04/)
