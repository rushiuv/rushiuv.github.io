{
  "title": "用矩形谱证明狄利克雷积分",
  "description": "西北工业大学 2020 · 第一题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第一题第1小题

证明

\[
\int_{-\infty}^{+\infty}\frac{\sin t}{t}\,dt=\pi
\]

## 解题过程

证明全实轴上 \(\sin t/t\) 的积分为 \(\pi\)。

**第 1 步**　采用角频率表示时，连续傅里叶逆变换为

\[
x(t)=\frac1{2\pi}\int_{-\infty}^{\infty}X(j\omega)e^{j\omega t}d\omega
\]

分段谱按非零区间分别积分，冲激谱线则按面积直接抽取对应复指数。

**第 2 步**　取频带 \(|\omega|<1\) 内高度为 \(\pi\) 的矩形谱，直接作逆变换。

**第 3 步**

\[
x(t)=\tfrac12\int_{-1}^1e^{j\omega t}d\omega=\frac{\sin t}{t}
\]

正变换在零频处的指数因子恒等于一，所以所求积分正是矩形谱中央的值。

## 作答

积分为 \(\pi\)。该积分条件收敛，不能将正负振荡的抵消理解成绝对可积。

---

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-02/)
