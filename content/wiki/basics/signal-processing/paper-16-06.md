{
  "title": "时间乘冲激导数的结果",
  "description": "南昌大学 2021 · 第一题第6小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第6小题

求

\[
f(t)=2t\frac d{dt}[\sin(2t-\frac\pi6)\delta(t)]
\]

 的傅里叶变换＿＿。

## 解题过程

求

\[
2t\,\frac d{dt}[\sin(2t-\pi/6)\delta(t)]
\]

 的傅里叶变换。

**第 1 步**　先明确变换中的指数符号和频率单位。对普通连续时间信号，正变换写为

\[
X(j\omega)=\int_{-\infty}^{\infty}x(t)e^{-j\omega t}dt
\]

可先处理各个简单分量，再按线性关系合成。若存在周期项，需另用冲激谱表示。

**第 2 步**　先抽取原点正弦值，方括号化成 \(-\delta(t)/2\)。

**第 3 步**　求导再乘外因子得到 \(-t\delta'(t)\)。

**第 4 步**　对恒等式 \(t\delta(t)=0\) 求导，得到 \(\delta+t\delta'=0\)。

**第 5 步**

\[
f(t)=\delta(t),\quad F(j\omega)=1
\]

## 作答

先完成方括号内的乘法再微分，若把 \(t\) 先与冲激相乘就改变了运算次序。

---

[← 上一问](/wiki/basics/signal-processing/paper-16-05/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-07/)
