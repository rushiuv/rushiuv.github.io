{
  "title": "由严格真分式读取输入滞后",
  "description": "陆军工程大学 2021 · 第四题第7小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第7小题(2)

某二阶因果线性时不变离散系统，其系统函数的零极点分布如图 12 所示，已知 \(h(\infty)=3\)。

（1）写出系统函数 \(H(z)\) 的表达式。（2）写出该系统的差分方程。（3）求激励 \(x(n)=2(-0.5)^nu(n)\) 通过该系统所产生的零状态响应 \(y_{zs}(n)\)。

![题图](/images/signal819/diagrams/15-40.svg)

**本题各问**　[用零极点与终值确定系统增益](/wiki/basics/signal-processing/paper-15-40/)　·　**由严格真分式读取输入滞后**　·　[输入极点与系统零点相消](/wiki/basics/signal-processing/paper-15-42/)

## 解题过程

**本问**　由严格真分式读取输入滞后

给

\[
H=(z+1/2)/[(z-1)(z-1/2)]
\]

写差分方程。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　将分子与分母同时除以 \(z^2\)，得到分子 \(z^{-1}+z^{-2}/2\) 和分母

\[
1-1.5z^{-1}+0.5z^{-2}
\]

**第 3 步**　交叉相乘后逐项对应时移。

## 作答

\[
\begin{aligned}&y[n]-1.5y[n-1]+0.5y[n-2]\\&\quad =x[n-1]+0.5x[n-2].\end{aligned}
\]

 输入没有零拍项，故不存在瞬时通路。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-40/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-42/)
