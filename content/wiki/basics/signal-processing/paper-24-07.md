{
  "title": "拉氏终值的极点检验",
  "description": "西安邮电大学 2021 · 第一题第7小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第7小题

已知信号 \(f(t)\) 的拉氏变换为

\[
\frac{s+3}{(s+1)(s+5)}
\]

则 \(f(\infty)=\)＿＿。

## 解题过程

给 \(F=(s+3)/[(s+1)(s+5)]\)，按单边拉氏求长期值。

**第 1 步**　先检查 \(sF(s)\) 的极点为负一和负五，均在开左半平面。再令 \(s\) 趋于零，分子含一个 \(s\)，分母趋于 5，故终值为零。

**第 2 步**　先查 \(sF\) 的极点，负一和负五均严格居左，终值定理适用。

**第 3 步**　令 \(s\) 趋近零时，分母趋五，分子 \(s(s+3)\) 趋零。

## 作答

\[
f(\infty)=\lim_{s\to0}sF(s)=0.
\]

 直接代 \(F(0)\) 得到的是时间积分，不是终值。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-06/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-08/)
