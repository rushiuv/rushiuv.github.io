{
  "title": "冲激列重复激发指数尾巴",
  "description": "清华大学 2022 · 第一题第11小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第11小题

\[
e^{-t}u(t)*\sum_{k=-\infty}^{+\infty}\delta(t-3k)=
\]

＿＿。（只需写出 \(0\le t\le3\) 的表达式）

## 解题过程

求 \(e^{-t}u(t)\) 与间隔三的双边单位冲激列的卷积，说明零至三的取值。

**第 1 步**　在 \(0\le t<3\) 内，未来的冲激尚无贡献，过去各次激励的响应依次为

\[
e^{-t},\quad e^{-t}e^{-3},\quad e^{-t}e^{-6},\ldots
\]

把共同因子提出后，等比级数从第零项开始。

**第 2 步**　在 \(0\le t<3\)，只有编号 \(k\le0\) 的冲激已发生。

**第 3 步**　累加可得

\[
y(t)=e^{-t}\sum_{m=0}^{\infty}e^{-3m}=\frac{e^{-t}}{1-e^{-3}}.
\]

## 作答

按右连续，\(y(3)=y(0)\)，三的左极限比该值小一。不能将半开区间公式不加说明地延伸到新冲激点。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-10/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-12/)
