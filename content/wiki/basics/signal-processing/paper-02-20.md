{
  "title": "从滑动时间窗读出冲激响应",
  "description": "北京航空航天大学 2021 · 第五题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题第2小题

已知线性时不变系统的输入输出关系为

\[
r(t)=\int_{t-4}^t e^{3(t-\tau)}e(\tau)\,d\tau
\]

其中 \(r(t)\) 为输出，\(e(t)\) 为输入。试求该系统的单位冲激响应 \(h(t)\)。

## 解题过程

某线性时不变系统的输出是

\[
r(t)=\int_{t-4}^{t} e^{3(t-\tau)}e(\tau)\,d\tau
\]

其中 \(e(\tau)\) 表示输入。求单位冲激响应。

**第 1 步**　先把积分凑成标准卷积

\[
r(t)=\int h(v)e(t-v)\,dv
\]

在此式中，输入取样的时刻是 \(t-v\)，所以延迟量应取当前时刻减去积分变量。

**第 2 步**　令延迟 \(v=t-\tau\)，调换积分限后得到

\[
r(t)=\int_0^4 e^{3v}e(t-v)\,dv
\]

对照卷积，延迟在 0 到 4 之间的输入才参与叠加，而且越早的样本权重越大。

**第 3 步**　令输入为冲激也能直接看出，窗口必须覆盖原点。

## 作答

按题面正指数，

\[
h(t)=e^{3t}[u(t)-u(t-4)]
\]

汇编解答按负指数计算，只有原式改为 \(e^{-3(t-\tau)}\) 才对应衰减窗。有限窗截断后，两种符号都给出绝对可积的响应。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-19/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-21/)
