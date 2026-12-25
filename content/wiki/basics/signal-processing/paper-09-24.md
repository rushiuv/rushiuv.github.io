{
  "title": "非零初态下的全响应映射",
  "description": "广州大学 2021 · 第三题第4小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第三题第4小题

线性时不变系统的响应，下列说法错误的是＿＿。

**A.** 零状态响应是线性时不变的

**B.** 零输入响应是线性时不变的

**C.** 全响应是线性时不变的

**D.** 强迫响应是线性时不变的

## 解题过程

题目要求从零状态、零输入、全响应、强迫响应的线性时不变说法中辨别错误项。

**第 1 步**　固定一个非零初态，把全响应写成输入的函数。

\[
T[x]=y_{\rm zi}+h*x,\qquad T[0]=y_{\rm zi}
\]

若零输入响应非零，这个映射就不满足齐次性。应区分系统方程的时不变性与从固定起点观察到的全响应。

**第 2 步**　按汇编意图考查固定非零初态时的全响应。

**第 3 步**　它作为输入映射为 \(S[x]=h*x+y_{zi}\)，若 \(y_{zi}\ne0\)，则 \(S[0]\ne0\)，不满足线性。

## 作答

汇编选 C。严格说需注明自变量，零输入项是对初态的线性响应，不能把固定非零的零输入项也说成对外部输入的线性映射。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-23/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-25/)
