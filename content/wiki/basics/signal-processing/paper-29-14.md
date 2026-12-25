{
  "title": "对数型拉普拉斯变换的逆变换",
  "description": "中国科学院大学 2021 · 第二题第4小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第4小题

求

\[
\ln(\frac{s}{s+9})
\]

 拉普拉斯逆变换（　）。

## 解题过程

求 \(\ln[s/(s+9)]\) 的右边拉普拉斯逆变换。

**第 1 步**　先看支撑区间。对从零开始的右边普通函数，可用

\[
F(s)=\int_0^\infty f(t)e^{-st}dt
\]

若使用双边变换还要计入负时间部分。指数衰减条件决定结果适用的收敛半平面。

**第 2 步**　对 \(s\) 求导把对数变成分式 \(1/s-1/(s+9)\)。

**第 3 步**　对应时域为 \(-tf(t)\)，反演后一项是阶跃，一项为衰减指数。

**第 4 步**　原函数在正实无穷趋零，排除额外常数项。

## 作答

\[
f(t)=\frac{e^{-9t}-1}{t}u(t)
\]

右极限为 −9，除以时间并没有真的造成原点发散。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-13/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-15/)
