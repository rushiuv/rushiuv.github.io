{
  "title": "在积分核里识别两秒纯延时",
  "description": "中国石油大学 2021 · 第三题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题(1)

考虑一个 LTI 连续系统，其输入信号 \(f(t)\) 和零状态响应 \(y_{zs}(t)\) 间的关系由如下方程联系

\[
y_{zs}(t)=\int_{-\infty}^t e^{-(t-\tau)} f(\tau-2)d\tau
\]

（1）计算该系统的单位冲激响应 \(h(t)\)。

（2）计算当输入信号 \(f(t)\) 为如下图所示的信号时系统的零状态响应 \(y_{zs}(t)\)。

![题图](/images/signal819/diagrams/30-13.svg)

**本题各问**　**在积分核里识别两秒纯延时**　·　[矩形输入通过延迟一阶系统](/wiki/basics/signal-processing/paper-30-14/)

## 解题过程

**本问**　在积分核里识别两秒纯延时

系统

\[
y(t)=\int_{-\infty}^t e^{-(t-\tau)}f(\tau-2)d\tau
\]

求冲激响应。

**第 1 步**　零状态 LTI 系统对单位冲激的输出就是 \(h(t)\)。输入时移了两秒，抽取时刻由 \(\tau-2=0\) 决定，不能把冲激当成位于原点。

**第 2 步**　取输入为 \(\delta(t)\)，积分中出现 \(\delta(\tau-2)\)。

**第 3 步**　当上限尚未到 2，积分没有贡献。

**第 4 步**　超过 2 后，冲激把指数核在 \(\tau=2\) 的值挑出来。

## 作答

\[
h(t)=e^{-(t-2)}u(t-2)
\]

起始高度为 1，指数和阶跃必须一起后移。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-12/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-14/)
