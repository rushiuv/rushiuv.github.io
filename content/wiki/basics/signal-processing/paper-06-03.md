{
  "title": "零状态线性的准确含义",
  "description": "东北大学 2020 · 第一题第3小题 · 基本概念题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 基本概念题 · 第一题第3小题

零状态线性是＿＿。

## 解题过程

如何定义系统的零状态线性？

**第 1 步**　令系统在同一零初始状态下分别接受 \(x_1,x_2\)，输出为 \(y_1,y_2\)。检验式为

\[
T_0[ax_1+bx_2]=ay_1+by_2
\]

先取一个系数为零检验齐次性，再令两个系数均为 1 检验可加性。

**第 2 步**　每次实验都将初始储能清零，记此时的输入输出映射为 \(S_0\)。

**第 3 步**　任意两输入和常系数都应满足

\[
S_0[af+bg]=aS_0[f]+bS_0[g].
\]

 这同时检验可加性和齐次性。

## 作答

要求的是零状态响应随输入线性变化。若保留相同非零初态，把两次全响应相加会重复计入自由响应。

---

[← 上一问](/wiki/basics/signal-processing/paper-06-02/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-04/)
