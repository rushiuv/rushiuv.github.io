{
  "title": "离散冲激的抽取",
  "description": "北京邮电大学 2021 · 第一题第3小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第3小题

对于离散信号，

\[
\delta(2n)=A\delta(n)
\]

则 \(A=\)＿＿。

## 解题过程

离散序列

\[
\delta[2n]=A\delta[n]
\]

求 \(A\)。

**第 1 步**　在零拍处直接代入。

\[
\delta[2\cdot0]=1=A\delta[0]=A
\]

再检验任意非零整数，等式两侧都为零。所以 \(A=1\)。

**第 2 步**　离散冲激只检验整数下标是否为零。

**第 3 步**　要使 \(2n=0\)，唯一的整数解是零，此处的值仍为一。

**第 4 步**　对任何非零整数，两边都取零。

**第 5 步**

\[
A=\delta[0]=1
\]

## 作答

连续冲激要在积分换元时保面积，才有二分之一的系数。离散抽取保留了零号样点，不存在积分尺度变化。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-02/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-04/)
