{
  "title": "绝对值拐点与指数加权的 Z 变换",
  "description": "四川大学 2020 · 第四题第5小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第5小题

计算 \(f(n)=3^n|n-5|u(n)\) 的 Z 变换 \(F(z)\)。

## 解题过程

求 \(3^n|n-5|u[n]\) 的 Z 变换。

**第 1 步**　令 \(q=3/z\)，以第五拍为界处理绝对值。

\[
F=\sum_{n=0}^4(5-n)q^n+q^5\sum_{m=1}^\infty m q^m
\]

后一项由几何级数求导再乘 \(q\) 得到。

**第 2 步**　前五项依次为 5、12、27、54、81，第 5 拍为零。

**第 3 步**　从第 6 拍起按 \(m=n-5\) 重编号，设 \(q=3/z\)，尾和是

\[
q^5\sum_{m\ge1}mq^m=q^6/(1-q)^2
\]

## 作答

\[
\begin{aligned}&F=5+4q+3q^2+2q^3+q^4+\frac{q^6}{(1-q)^2},\\&\quad |z|>3\end{aligned}
\]

按 \(z^{-1}\) 展开第一项尾系数为 729，核对移位指数尤为重要。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-25/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-27/)
