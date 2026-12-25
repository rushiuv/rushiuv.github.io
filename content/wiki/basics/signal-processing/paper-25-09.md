{
  "title": "二阶差分式的传递函数",
  "description": "西北工业大学 2020 · 第一题第9小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第一题第9小题

已知

\[
\begin{aligned}&y(k)-\frac34y(k-1)+\frac18y(k-2)\\&\quad =f(k)+\frac13f(k-1)\end{aligned}
\]

求 \(H(z)\)、\(h(k)\)。

**本题各问**　**二阶差分式的传递函数**　·　[一拍前馈如何改变指数权重](/wiki/basics/signal-processing/paper-25-09b/)

## 解题过程

**本问**　二阶差分式的传递函数

\[
\begin{aligned}&y[k]-3y[k-1]/4+y[k-2]/8\\&\quad =f[k]+f[k-1]/3\end{aligned}
\]

求因果 \(H\)。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　令 \(q=z^{-1}\)，零状态下每延迟一拍对应乘一个 \(q\)。

**第 3 步**　输出与输入的多项式分别是 \(1-3q/4+q^2/8\) 与 \(1+q/3\)，故

\[
H=\frac{1+q/3}{(1-q/2)(1-q/4)}
\]

## 作答

两极点位于正实轴二分之一和四分之一，因果域为 \(|z|>1/2\)。输入端的一拍延迟影响分子。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-08/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-09b/)
