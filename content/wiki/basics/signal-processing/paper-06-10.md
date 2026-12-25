{
  "title": "左序列为何带负号",
  "description": "东北大学 2020 · 第二题第5小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第二题第5小题

这道题列在原卷选择题组内，现存资料未列完整选项，按可见条件直接作答。

已知

\[
x(n)=\begin{cases}\tfrac14 a^n&n\ge0\\\tfrac23 b^n&n<0\end{cases}
\]

且 \(a<b\)，求 \(X(z)=\)＿＿。

## 解题过程

序列在 \(n\ge0\) 为 \(a^n/4\)，在 \(n<0\) 为 \(2b^n/3\)，给 \(a<b\)，求双边 Z 变换。

**第 1 步**　拆成非负下标和负下标两部分。

\[
X(z)=\tfrac14\sum_{n=0}^{\infty}(a/z)^n+\tfrac23\sum_{m=1}^{\infty}(z/b)^m
\]

第一串首项为 1，第二串首项是 \(z/b\)。原卷虽放在选择题组，扫描页没有列备选式，故直接算出结果。

**第 2 步**　正侧是公比 \(a/z\) 的级数。

**第 3 步**　负侧令 \(m=-n\)，从一开始累加 \((z/b)^m\)，因而和为 \(z/(b-z)\)。

**第 4 步**

\[
X(z)=\frac{1/4}{1-az^{-1}}-\frac{2/3}{1-bz^{-1}}.
\]

## 作答

须有 \(|a|<|z|<|b|\)。若只知实数大小，不能保证交集存在，例如

\[
a=-3,b=2
\]

负侧要求 \(b\ne0\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-06-09/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-11/)
