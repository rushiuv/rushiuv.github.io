{
  "title": "时间压缩和平移分别改变什么",
  "description": "广州大学 2021 · 第三题第6小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第三题第6小题

已知 \(f(t)\) 的频带宽度为 \(\Delta\omega\)，则 \(f(2t-4)\) 的频带宽度为＿＿。

**A.** \(2\Delta\omega\)

**B.** \(\frac12\Delta\omega\)

**C.** \(2(\Delta\omega-4)\)

**D.** \(2(\Delta\omega-2)\)

## 解题过程

信号 \(f(t)\) 带宽 \(\Delta\omega\)，求 \(f(2t-4)\) 的带宽。

**第 1 步**　把自变量中的系数先提出。

\[
2t-1=2(t-1/2)
\]

线性相位的模恒为 1，所以平移不改频带。时间轴压缩一半，频带变成两倍。

**第 2 步**　写成 \(f(2(t-2))\)，先压缩一半再延迟两秒。

**第 3 步**　频谱变为

\[
\tfrac12 e^{-j2\omega}F(j\omega/2).
\]

 相位因子不移动频率边界，频率变量除二使谱展开。

## 作答

选 A，带宽 \(2\Delta\omega\)。平移量四不能与频带宽度相减，量纲也不一致。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-25/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-27/)
