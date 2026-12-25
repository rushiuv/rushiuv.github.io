{
  "title": "因果 Z 变换的初值",
  "description": "陆军工程大学 2021 · 第二题第8小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第8小题

已知因果序列 \(x(n)\) 的 \(z\) 变换

\[
X(z)=\frac12\frac{z^2+3}{(z-4)(z+2)}
\]

则 \(x(n)\) 的初值 \(x(0)=\)＿＿。

## 解题过程

已知因果

\[
X(z)=(z^2+3)/[2(z-4)(z+2)]
\]

求 \(x[0]\)。

**第 1 步**　写出外域中按延迟幂展开的前几项。

\[
X(z)=x[0]+x[1]z^{-1}+x[2]z^{-2}+\cdots
\]

取无穷远极限只留下第一项，若有负时间样值，这一步就不能直接使用。

**第 2 步**　因果序列的展开从常数项开始，负幂随 \(z\) 趋向无穷而消失。

**第 3 步**　分子分母同阶，极限为首项系数比。

## 作答

\[
x[0]=\lim_{z\to\infty}X(z)=1/2.
\]

 初值定理无需系统稳定，右边域包含无穷远附近即可。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-14/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-16/)
