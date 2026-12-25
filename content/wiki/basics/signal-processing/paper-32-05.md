{
  "title": "左边指数为何从二次幂开始",
  "description": "重庆邮电大学 2021 · 第4题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第4题

已知序列

\[
x(k)=(-\frac13)^k\varepsilon(-k-2)
\]

求该序列的 z 变换，注明收敛域。

## 解题过程

已知 \(x[k]=(-1/3)^ku[-k-2]\)，求 Z 变换与收敛域。

**第 1 步**　令 \(m=-k\)，阶跃限定 \(m\ge2\)。

\[
X(z)=\sum_{m=2}^\infty(-3z)^m=\frac{9z^2}{1+3z}
\]

首项是 \(9z^2\)，在零拍与负一拍都没有样值。

**第 2 步**　阶跃限制 \(k\le-2\)。

**第 3 步**　用 \(m=-k\) 递增求和，最靠近原点的样值对应 \(m=2\)，公比是 \(-3z\)。

**第 4 步**

\[
X(z)=\sum_{m=2}^\infty(-3z)^m=\frac{9z^2}{1+3z}
\]

## 作答

收敛条件 \(|z|<1/3\)。展开首项为 \(9z^2\)，正是负二拍的样值 9。若从一次幂求和就多算了一拍。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-04/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-06/)
