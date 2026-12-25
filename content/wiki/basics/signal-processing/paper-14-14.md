{
  "title": "余弦的能量与平均功率",
  "description": "昆明理工大学 2021 · 第二题第4小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第4小题

信号 \(\cos(t)\) 是＿＿信号（能量或功率或非能量非功率），该信号的能量为＿＿，功率为＿＿。

## 解题过程

判断 \(\cos t\) 的信号类型，求能量和平均功率。

**第 1 步**　按平均功率定义，把幅度模平方后取时间平均。对周期波形只需计算一个周期。

\[
P=\frac1T\int_{t_0}^{t_0+T}|x(t)|^2dt
\]

直流项直接平方，不同谐波的交叉项在整周期上相消。

**第 2 步**　平方后 \(\cos^2t=(1+\cos2t)/2\)，一周期内余弦项积分为零，留下常数项。

**第 3 步**　每一周期都增加同样的正能量，在整个时间轴累加会发散。

## 作答

功率信号，

\[
E=\infty,P=1/2
\]

汇编作答把平均功率写成零，混淆了信号均值与平方均值。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-13/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-15/)
