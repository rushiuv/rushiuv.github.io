{
  "title": "累加到上一拍如何转成系统函数",
  "description": "中国科学院大学 2021 · 第二题第2小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第2小题

因果序列 \(x(n)\)，

\[
nu(n)*(-1)^nu(n)=\sum_{k=0}^{n-1}x(k)
\]

则 \(x(n)\) 的 \(z\) 变换为（　）。

## 解题过程

因果序列满足

\[
nu[n]*((-1)^nu[n])=\sum_{k=0}^{n-1}x[k]
\]

求 \(X(z)\)。

**第 1 步**　令 \(q=z^{-1}\)。左端两个因子分别变换为 \(q/(1-q)^2\) 与 \(1/(1+q)\)。右端比通常的运行和迟一拍，故

\[
\frac{q}{(1-q)^2(1+q)}=\frac{qX}{1-q}
\]

约去共同因子再整理。

**第 2 步**　令 \(q=z^{-1}\)，左侧变换为 \(q/[(1-q)^2(1+q)]\)。

**第 3 步**　右侧只累加到上一拍，相当于与 \(u[n-1]\) 卷积，故为 \(qX/(1-q)\)。

## 作答

\[
X=\frac1{1-q^2},\qquad |z|>1
\]

对应从原点开始的偶数拍单位脉冲列。遗漏一拍延迟会使非零样值错位。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-11/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-13/)
