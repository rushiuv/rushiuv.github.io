{
  "title": "希尔伯特变换的符号",
  "description": "国防科技大学 2021 · 第二题第2小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第2小题

已知某连续时间线性时不变系统的频率响应

\[
H(j\omega)=-j\operatorname{sgn}(\omega)
\]

则该系统对信号

\[
x(t)=2\cos\omega_0t+3\sin\omega_0t
\]

（\(\omega_0>0\)）的响应 \(y(t)=\)＿＿。

## 解题过程

系统

\[
H(j\omega)=-j\,\mathrm{sgn}(\omega)
\]

输入

\[
2\cos\omega_0t+3\sin\omega_0t
\]

\(\omega_0>0\)，求输出。

**第 1 步**　对正频率复指数乘负虚单位，对负频率复指数乘正虚单位。于是正频率余弦滞后四分之一周期变成正弦，正弦同样滞后变为负余弦。

\[
y=2\sin(\omega_0t)-3\cos(\omega_0t)
\]

**第 2 步**　正频率乘负虚数单位，相位减九十度。

**第 3 步**　负频率取相反相移，维持实信号所需的共轭对称性。

**第 4 步**　因此余弦变成正弦，正弦变成负余弦。

**第 5 步**

\[
y(t)=2\sin\omega_0t-3\cos\omega_0t
\]

## 作答

两路振幅均保持，合成幅度仍是

\[
\sqrt{13}
\]

---

[← 上一问](/wiki/basics/signal-processing/paper-10-16b/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-18/)
