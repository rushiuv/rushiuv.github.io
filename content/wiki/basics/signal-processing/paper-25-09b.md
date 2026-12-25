{
  "title": "一拍前馈如何改变指数权重",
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

**本题各问**　[二阶差分式的传递函数](/wiki/basics/signal-processing/paper-25-09/)　·　**一拍前馈如何改变指数权重**

## 解题过程

**本问**　一拍前馈如何改变指数权重

\[
\begin{aligned}&y[k]-3y[k-1]/4+y[k-2]/8\\&\quad =f[k]+f[k-1]/3\end{aligned}
\]

求因果系统的冲激响应。

**第 1 步**　先令初态为零，写出输入与输出两侧的延迟多项式。

\[
(1-q/2)(1-q/4)Y=(1+q/3)F
\]

其中 \(q\) 表示单位延迟。若只求齐次解，右边置零，两根分别是 \(1/2\) 和 \(1/4\)。

**第 2 步**　令 \(q=z^{-1}\)，分母分解为 \((1-q/2)(1-q/4)\)，分子为 \(1+q/3\)。

**第 3 步**　按两个一阶分式通分，比较常数项和一次项，得系数 \(10/3,-7/3\)。

**第 4 步**

\[
h[k]=[10(1/2)^k-7(1/4)^k]u[k]/3
\]

## 作答

零号为一，一号为 \(13/12\)，与代入原差分式得到的 \(3/4+1/3\) 一致。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-09/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-10/)
