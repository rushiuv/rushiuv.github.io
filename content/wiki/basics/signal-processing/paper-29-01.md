{
  "title": "指数包络正弦按时间怎样分类",
  "description": "中国科学院大学 2021 · 第一题第1小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第1小题

已知

\[
f(t)=e^{-\alpha t}\sin\beta t
\]

\(\alpha\)、\(\beta\) 为常数，该信号是（　）。

**A.** 连续信号

**B.** 离散信号

**C.** 数字信号

**D.** 都不是

## 解题过程

给定

\[
f(t)=e^{-\alpha t}\sin(\beta t)
\]

\(\alpha,\beta\) 为实常数，判断其时间类型。

**第 1 步**　判断的是时间轴而非幅度。取任意两个相邻整数之间的非整数时刻，原表达式仍可直接计算，不需要另作插值或取整。

**第 2 步**　独立变量 \(t\) 可以取任意实数，每个实数时刻都可计算指数与正弦的乘积。

**第 3 步**　包络是否增长只影响振幅和能量，不会把时间轴限制成整数点。

## 作答

选 A，连续时间信号。采样才会得到离散时间表示，量化还会进一步限制幅值。

---

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-02/)
