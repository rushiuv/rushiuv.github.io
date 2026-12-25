{
  "title": "压缩冲激的权重",
  "description": "福州大学 2021 · 第一题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第一题第1小题

计算

\[
\int_{-\infty}^{+\infty}\cos(\pi t)\delta(3t-3)dt
\]

## 解题过程

求

\[
\int_{-\infty}^\infty\cos(\pi t)\delta(3t-3)dt
\]

**第 1 步**　解抽取方程 \(3t-3=0\)，得 \(t=1\)。

\[
\delta(3t-3)=\tfrac13\delta(t-1)
\]

代入余弦得负一，再除以 3。

**第 2 步**　先令冲激自变量为零，得到取样点一。

**第 3 步**　再将 \(3(t-1)\) 作为积分变量，微元要除以三，因此冲激保留的面积只有三分之一。

**第 4 步**

\[
I=\tfrac13\cos\pi=-\tfrac13
\]

## 作答

符号由余弦在取样点的值决定，幅度由自变量斜率的绝对值决定。

---

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-02/)
