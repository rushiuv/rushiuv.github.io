{
  "title": "反折再共轭的 Z 变换",
  "description": "北京邮电大学 2021 · 第十三题第3小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第十三题第3小题

已知 \(h(n)\) 的 \(z\) 变换为 \(H(z)\)，则 \(h^*(-n)\) 的 \(z\) 变换为＿＿。

## 解题过程

已知 \(h[n]\) 的双边 Z 变换为 \(H(z)\)，求 \(h^*[-n]\) 的变换。

**第 1 步**　在双边级数中令 \(m=-n\)，再把共轭移到求和号外。

\[
\begin{aligned}&\sum_n h^*[-n]z^{-n}=\sum_m h^*[m]z^m\\&\quad =\left[\sum_m h[m](z^*)^m\right]^*\end{aligned}
\]

最后把正幂改写成倒数的负幂。

**第 2 步**　把求和下标改成 \(m=-n\)，得到 \(\sum_m h^*[m]z^m\)。

**第 3 步**　若把共轭移到求和符号之外，括号里面的 \(z\) 也必须先取共轭。

**第 4 步**

\[
G(z)=[H(1/z^*)]^*
\]

## 作答

原收敛环 \(r_1<|z|<r_2\) 变成 \(1/r_2<|z|<1/r_1\)。在单位圆上，结果正好是原频响的复共轭。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-37/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-39/)
