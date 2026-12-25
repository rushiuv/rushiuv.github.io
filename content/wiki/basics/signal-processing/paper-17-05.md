{
  "title": "有直接冲激时怎样求普通初值",
  "description": "南京大学 2021 · 第一题第4小题(a) · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第4小题(a)

右边时间信号 \(f(t)\) 的拉氏变换

\[
F(s)=\frac{s^2+2s-3}{2s^2+2s-3}
\]

则 \(f(t)\) 的初值 \(f(0^+)=\)＿＿，终值 \(f(\infty)=\)＿＿。

**本题各问**　**有直接冲激时怎样求普通初值**　·　[终值定理为何会失效](/wiki/basics/signal-processing/paper-17-06/)

## 解题过程

**本问**　有直接冲激时怎样求普通初值

右边信号

\[
F(s)=(s^2+2s-3)/(2s^2+2s-3)
\]

求 \(f(0^+)\)。

**第 1 步**　先检查高频极限。

\[
\lim_{s\to+\infty}F(s)=\frac12
\]

直接项对应的冲激没有普通函数意义下的初值，待求右极限只取自严格真分式。

**第 2 步**　分子分母同次，先长除得到常数 \(1/2\) 与余项 \((s-3/2)/(2s^2+2s-3)\)。

**第 3 步**　常数代表原点冲激，正时间不再出现。

**第 4 步**　对余项再用初值定理。

## 作答

普通部分的右极限为 \(1/2\)。不要直接对整个变换取 \(sF(s)\) 的无穷远极限。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-04/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-06/)
