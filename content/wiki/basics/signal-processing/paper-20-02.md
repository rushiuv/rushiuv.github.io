{
  "title": "卷积之后微分的频谱",
  "description": "四川大学 2020 · 第一题第2小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第2小题

已知

\[
f(t)=\frac d{dt}[\frac{\sin2t}{\pi t}*u(t-1)]
\]

其傅里叶变换 \(F(j\omega)\) 为＿＿。

## 解题过程

求

\[
\frac d{dt}[\frac{\sin2t}{\pi t}*u(t-1)]
\]

 的频谱。

**第 1 步**　将微分运算移到阶跃一侧。

\[
\frac d{dt}[g*u(t-1)]=g*\delta(t-1)=g(t-1)
\]

因此只需在原低通频谱上乘一秒延迟的相位因子。

**第 2 步**　将导数移到阶跃因子，得到延迟一秒的冲激。

**第 3 步**　与它卷积只会使理想低通核整体延迟，矩形通带宽度保持不变。

## 作答

\[
F(j\omega)=e^{-j\omega}[u(\omega+2)-u(\omega-2)]
\]

带内只多出线性相位。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-01/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-03/)
