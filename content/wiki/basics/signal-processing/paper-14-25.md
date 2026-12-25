{
  "title": "带一秒延迟的并串联系统",
  "description": "昆明理工大学 2021 · 第四题第3小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第3小题

如下图所示 LTI 系统，试求复合系统的单位冲激响应 \(h(t)\)。已知

\[
h_1(t)=\varepsilon(t)
\]

\[
h_2(t)=e^{-2t}\varepsilon(t)
\]

\(h_3(t)=\delta(t-1)\)，

\[
h_4(t)=2e^{-3t}\varepsilon(t)
\]

![题图](/images/signal819/diagrams/14-25.svg)

## 解题过程

上支路 \(u(t)\)，下支路 \(e^{-2t}u(t)\) 串联 \(\delta(t-1)\)，两路相加再过 \(2e^{-3t}u(t)\)。求总冲激响应。

**第 1 步**　上支路和延迟支路分别乘最后一段的系统函数。

\[
H=\frac2{s(s+3)}+\frac{2e^{-s}}{(s+2)(s+3)}
\]

第一项的系数为正负三分之二，第二项的系数为正负二。只有第二项从一秒开始。

**第 2 步**　上支路末端是指数积分。

**第 3 步**　下支路先将两个不同衰减率的指数卷积，得到

\[
2(e^{-2t}-e^{-3t})u(t)
\]

再整体延迟一秒。

**第 4 步**　令 \(v=t-1\)。

## 作答

\[
h(t)=\tfrac23(1-e^{-3t})u(t)+2(e^{-2v}-e^{-3v})u(v)
\]

在第一秒内下支路尚未到达，延迟项的阶跃不可漏。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-24/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-26/)
