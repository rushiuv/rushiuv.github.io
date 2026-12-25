{
  "title": "正幂对应负时间",
  "description": "陆军工程大学 2021 · 第二题第7小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第7小题

已知

\[
X(z)=2z^{-2}+1-0.5z+2z^3
\]

则原序列 \(x(n)=\)＿＿。

## 解题过程

求

\[
X(z)=2z^{-2}+1-0.5z+2z^3
\]

 的原序列。

**第 1 步**　用 \(x[n]z^{-n}\) 逐项配对。

\[
\begin{aligned}&z^{-2}\to n=2,\\&\quad z^0\to n=0,\qquad z^3\to n=-3\end{aligned}
\]

没有出现的幂次，其样值补零，最后按时间从小到大排序。

**第 2 步**　定义 \(X=\sum_nx[n]z^{-n}\)，故幂次应先取负再作为下标。

**第 3 步**　\(z^3\) 对应负三拍，\(z\) 对应负一拍，常数对应零拍，负二次幂对应正二拍。

## 作答

从负三至正二依次为 \(2,0,-0.5,1,0,2\)。原点位于第四个数，缺幂必须补零。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-13/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-15/)
