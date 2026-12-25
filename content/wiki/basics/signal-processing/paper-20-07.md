{
  "title": "六拍余弦的平均功率",
  "description": "四川大学 2020 · 第一题第7小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第7小题

离散信号

\[
f(n)=\cos\frac{\pi n}3
\]

其平均功率为＿＿。

## 解题过程

求 \(\cos(\pi n/3)\) 的平均功率。

**第 1 步**　按平均功率定义，把幅度模平方后取时间平均。对周期波形只需计算一个周期。

\[
P=\frac1T\int_{t_0}^{t_0+T}|x(t)|^2dt
\]

直流项直接平方，不同谐波的交叉项在整周期上相消。

**第 2 步**　一个周期有六拍，样值为 1、0.5、−0.5、−1、−0.5、0.5。

**第 3 步**　功率按样值的模平方取周期平均，负号不会造成相消。

## 作答

\[
P=(2+4/4)/6=1/2
\]

直接平均原样值会得到零，那是直流分量。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-06/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-08/)
