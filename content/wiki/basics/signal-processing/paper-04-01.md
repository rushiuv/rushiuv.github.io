{
  "title": "单边变换为何多出衰减",
  "description": "北京邮电大学 2021 · 第一题第1小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第1小题

信号 \(e^{-3t}u(t-1)\) 的单边拉普拉斯变换为＿＿。

## 解题过程

求 \(e^{-3t}u(t-1)\) 的单边拉普拉斯变换。

**第 1 步**　先看支撑区间。对从零开始的右边普通函数，可用

\[
F(s)=\int_0^\infty f(t)e^{-st}dt
\]

若使用双边变换还要计入负时间部分。指数衰减条件决定结果适用的收敛半平面。

**第 2 步**　单边积分从零前开始，但阶跃把第一秒全部挡住。

**第 3 步**　指数在开门时已经衰减至 \(e^{-3}\)，所以不能只给原变换乘一个延时因子。

**第 4 步**

\[
X(s)=\int_1^\infty e^{-(s+3)t}dt=\frac{e^{-(s+3)}}{s+3}
\]

## 作答

收敛要求 \(\Re s>-3\)。代入零频得到面积 \(e^{-3}/3\)，正好是完整指数面积的 \(e^{-3}\) 倍。

---

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-02/)
