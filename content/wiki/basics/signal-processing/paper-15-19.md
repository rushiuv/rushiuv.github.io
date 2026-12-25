{
  "title": "常量与衰减正弦的分离",
  "description": "陆军工程大学 2021 · 第三题第2小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第2小题(2)

（1）求信号 \(f(t)=te^{2-t}u(t-1)\) 的拉普拉斯变换 \(F(s)\)。

（2）求象函数

\[
F(s)=\frac{s^2+s+5}{s(s^2+2s+5)}
\]

 的拉普拉斯反变换 \(f(t)\)。

**本题各问**　[延迟起点不能只移阶跃](/wiki/basics/signal-processing/paper-15-18/)　·　**常量与衰减正弦的分离**

## 解题过程

**本问**　常量与衰减正弦的分离

按右边信号求

\[
(s^2+s+5)/[s(s^2+2s+5)]
\]

 的拉氏逆变换。

**第 1 步**　先看支撑区间。对从零开始的右边普通函数，可用

\[
F(s)=\int_0^\infty f(t)e^{-st}dt
\]

若使用双边变换还要计入负时间部分。指数衰减条件决定结果适用的收敛半平面。

**第 2 步**　将分子写作 \(s^2+2s+5-s\)，得到 \(1/s-1/[(s+1)^2+4]\)。

**第 3 步**　第二项需要先把分子配成二才能使用频率二的正弦变换对。

## 作答

\[
f=(1-\tfrac12e^{-t}\sin2t)u(t).
\]

 起值和终值均为一，暂态给出衰减振荡。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-18/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-20/)
