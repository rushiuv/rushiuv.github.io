{
  "title": "由绝对可和排除左边序列",
  "description": "国防科技大学 2021 · 第一题第15小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第15小题

已知 \(x(n)\) 是一个绝对可和的序列，且其 \(z\) 变换 \(X(z)\) 是有理函数，如果已知 \(X(z)\) 在 \(z=1/5\) 处有一个极点，则 \(x(n)\) 不可能是（　）。

**A.** 无限长序列

**B.** 双边序列

**C.** 右边序列

**D.** 左边序列

## 解题过程

绝对可和序列的有理 Z 变换在 \(1/5\) 有极点，判断无限长、双边、右边和左边中不可能的类型。

**第 1 步**　绝对可和等价于单位圆上绝对收敛。

\[
\sum_n|x[n]e^{-j\omega n}|=\sum_n|x[n]|
\]

左边序列必须在最小极点半径内收敛。已知有半径 0.2 的极点，内圆就不可能容纳单位圆。

**第 2 步**　绝对可和保证单位圆属于收敛域。

**第 3 步**　若序列为左边，则只能在最内极点以内收敛。

**第 4 步**　已知一个极点半径为 \(0.2\)，因此该内域至多延伸到 \(0.2\)。

**第 5 步**

\[
|z|<0.2\quad\Longrightarrow\quad |z|\ne1
\]

## 作答

选 D，不能是左边序列。若还存在单位圆外的极点，双边序列仍然可能。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-14/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-16/)
