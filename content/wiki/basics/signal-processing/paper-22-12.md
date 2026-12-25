{
  "title": "延迟相减的冲激响应",
  "description": "武汉理工大学 2021 · 第三题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题(1)

已知

\[
g(t)=\varepsilon(t)-\varepsilon(t-1)
\]

求（1）其单位冲激响应 \(h(t)\)。

（2）在激励

\[
e(t)=\int_{t-5}^{t-1}\delta(\tau)d\tau
\]

 的零状态响应，并画出系统框图。

**本题各问**　**延迟相减的冲激响应**　·　[移动积分窗经过一秒差分](/wiki/basics/signal-processing/paper-22-13/)

## 解题过程

**本问**　延迟相减的冲激响应

系统 \(g(t)=e(t)-e(t-1)\)，求单位冲激响应。

**第 1 步**　把输入取成单位冲激。第一项出现在零时刻，第二项在一秒后出现且前面有负号。用一般输入卷积检验时，两项分别恢复当前值与一秒前的值。

**第 2 步**　令输入为 \(\delta(t)\)，直通支路在原点产生单位冲激，减法器使延迟一秒的脉冲变成负权重。

**第 3 步**

\[
h(t)=\delta(t)-\delta(t-1)
\]

## 作答

总面积零，因此输入恒定时两路会完全抵消。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-11/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-13/)
