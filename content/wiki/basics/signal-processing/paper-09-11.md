{
  "title": "冲激相乘的抽取关系",
  "description": "广州大学 2021 · 第二题第1小题(1) · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第1小题(1)

任一信号 \(f(t)\) 与单位冲激信号 \(\delta(t)\) 的关系为＿＿，单位阶跃信号 \(u(t)\) 与单位冲激信号 \(\delta(t)\) 的关系为 \(u(t)=\)＿＿。

**本题各问**　**冲激相乘的抽取关系**　·　[从冲激累积出阶跃](/wiki/basics/signal-processing/paper-09-12/)

## 解题过程

**本问**　冲激相乘的抽取关系

给定在原点连续的信号 \(f(t)\)，写它与单位冲激相乘的关系。

**第 1 步**　把冲激作用在任意光滑测试函数 \(\varphi\) 上。

\[
\int f(t)\delta(t)\varphi(t)dt=f(0)\varphi(0)
\]

这说明相乘时只保留零点值。若改为累积积分，则须看积分上限是否已跨过零点。

**第 2 步**　对任意测试函数 \(g\)。

**第 3 步**　积分

\[
\int f(t)g(t)\delta(t)dt
\]

 只得到 \(f(0)g(0)\)，因此

\[
f(t)\delta(t)=f(0)\delta(t).
\]

## 作答

结果仍是冲激，面积变成原点函数值。只有再积分才得到一个标量。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-10/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-12/)
