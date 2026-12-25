{
  "title": "变换延迟作用于整段信号",
  "description": "国防科技大学 2021 · 第一题第8小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第8小题

单边拉氏变换

\[
X(s)=\frac{se^{-s}}{s^2+1}
\]

 的原函数 \(x(t)\) 为（　）。

**A.** \(\cos(t-1)u(t-1)\)

**B.** \(\cos(t-1)u(t)\)

**C.** \(\sin(t-1)u(t-1)\)

**D.** \(\sin(t-1)u(t)\)

## 解题过程

求单边拉普拉斯变换 \(se^{-s}/(s^2+1)\) 的原函数。

**第 1 步**　把变换式看成两个因子相乘。

\[
\frac{s}{s^2+1}\longleftrightarrow\cos t\,u(t)
\]

指数因子表示整体延迟一秒，起始时刻和余弦相位同时改变。

**第 2 步**　先去掉 \(e^{-s}\)，剩下 \(s/(s^2+1)\)，对应从零开始的余弦。

**第 3 步**　乘回延迟因子后，波形和开关同时右移一个单位。

**第 4 步**

\[
x(t)=\cos(t-1)u(t-1)
\]

## 作答

选 A。在第一秒以前信号为零，刚开启时为一，排除正弦和未延迟的阶跃。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-07/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-09/)
