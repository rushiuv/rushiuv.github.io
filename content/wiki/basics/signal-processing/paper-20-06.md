{
  "title": "反转后收敛域怎样变化",
  "description": "四川大学 2020 · 第一题第6小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第6小题

因果信号 \(f(n)\) 的 Z 变换为 \(F(z)\)，\(|z|>5\)，则 \(f(-n)\) 的 Z 变换为＿＿。

## 解题过程

因果序列 \(f[n]\) 的变换 \(F(z)\) 收敛于 \(|z|>5\)，求 \(f[-n]\) 的变换。

**第 1 步**　在双边求和式中令 \(m=-n\)。

\[
\sum_n f[-n]z^{-n}=\sum_m f[m](1/z)^{-m}
\]

变换式和收敛条件里的变量都要换成倒数。

**第 2 步**　令 \(m=-n\) 后，变换和中的权重成为 \(z^m=(1/z)^{-m}\)。

**第 3 步**　原变换的收敛条件也要代入同一个新变量。

## 作答

\[
F(1/z),\qquad |z|<1/5
\]

反转后的左边序列在原点用极限补值。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-05/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-07/)
