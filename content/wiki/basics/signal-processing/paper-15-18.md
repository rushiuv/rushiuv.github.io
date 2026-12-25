{
  "title": "延迟起点不能只移阶跃",
  "description": "陆军工程大学 2021 · 第三题第2小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第2小题(1)

（1）求信号 \(f(t)=te^{2-t}u(t-1)\) 的拉普拉斯变换 \(F(s)\)。

（2）求象函数

\[
F(s)=\frac{s^2+s+5}{s(s^2+2s+5)}
\]

 的拉普拉斯反变换 \(f(t)\)。

**本题各问**　**延迟起点不能只移阶跃**　·　[常量与衰减正弦的分离](/wiki/basics/signal-processing/paper-15-19/)

## 解题过程

**本问**　延迟起点不能只移阶跃

求 \(te^{2-t}u(t-1)\) 的拉普拉斯变换。

**第 1 步**　先看支撑区间。对从零开始的右边普通函数，可用

\[
F(s)=\int_0^\infty f(t)e^{-st}dt
\]

若使用双边变换还要计入负时间部分。指数衰减条件决定结果适用的收敛半平面。

**第 2 步**　令 \(v=t-1\)，则 \(t=v+1\)，原函数成为 \(e(v+1)e^{-v}u(v)\)。

**第 3 步**　在新变量下分别变换常数与一次项，再乘延迟因子。

## 作答

\[
F=e^{1-s}\frac{s+2}{(s+1)^2},\quad\Re s>-1.
\]

 常数一来自平移后的时间因子，遗漏会少一个简单极点项。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-17/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-19/)
