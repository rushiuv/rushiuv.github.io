{
  "title": "终值定理为何会失效",
  "description": "南京大学 2021 · 第一题第4小题(b) · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第4小题(b)

右边时间信号 \(f(t)\) 的拉氏变换

\[
F(s)=\frac{s^2+2s-3}{2s^2+2s-3}
\]

则 \(f(t)\) 的初值 \(f(0^+)=\)＿＿，终值 \(f(\infty)=\)＿＿。

**本题各问**　[有直接冲激时怎样求普通初值](/wiki/basics/signal-processing/paper-17-05/)　·　**终值定理为何会失效**

## 解题过程

**本问**　终值定理为何会失效

右边信号

\[
F(s)=(s^2+2s-3)/(2s^2+2s-3)
\]

判断终值。

**第 1 步**　先区分起始值和长时间极限。对没有原点冲激的普通因果响应，初值从高频极限读取。

\[
y(0^+)=\lim_{s\to+\infty}sY(s)
\]

终值则需先确认 \(sY(s)\) 的极点均在开左半平面。

**第 2 步**　分母根为 \((-1\pm\sqrt7)/2\)，正根与分子零点 1、−3 不重合。

**第 3 步**　右边信号必含对应的增长指数，不能满足终值定理的极点条件。

## 作答

没有有限终值。直接在 \(sF(s)\) 中代零会给 0，这个数不代表实际长期趋势。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-05/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-07/)
