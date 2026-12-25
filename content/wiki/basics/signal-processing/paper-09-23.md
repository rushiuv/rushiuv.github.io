{
  "title": "零初态能消除哪一部分响应",
  "description": "广州大学 2021 · 第三题第3小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第三题第3小题

线性系统响应满足以下规律＿＿。

**A.** 若起始状态为零，则零输入响应为零

**B.** 若起始状态为零，则零状态响应为零

**C.** 若系统的零状态响应为零，则强迫响应也为零

**D.** 若系统的起始状态为零，则系统的自由响应为零

## 解题过程

线性系统初态为零时，零输入、零状态、自由响应中哪一项一定为零？

**第 1 步**　令初始状态向量为零，状态方程中的自由演化项随之为零。

\[
y(t)=Ce^{At}x(0)+y_{\rm zs}(t)
\]

第一项为零不要求第二项为零。反过来，外加激励为零也不表示原储能消失。

**第 2 步**　零输入响应只由初态引起，初态归零且无输入，线性保证输出为零。

**第 3 步**　阶跃驱动静止一阶系统可得到 \(1-e^{-t}\)，既有非零零状态响应，又含自然模态。

## 作答

选 A。初态为零不能排除输入启动激发的自然模态。零状态响应若恒零，也不能只凭此否定非零初态的作用。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-22/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-24/)
