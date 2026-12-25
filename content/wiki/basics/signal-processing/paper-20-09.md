{
  "title": "由严格真分式求右初值",
  "description": "四川大学 2020 · 第一题第9小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第9小题

已知

\[
F(s)=\frac{s+4}{s^2+2s+5}
\]

\[
\operatorname{Re}\{s\}>-1
\]

则对应信号的初值 \(f(0^+)=\)＿＿。

## 解题过程

\[
F(s)=(s+4)/(s^2+2s+5)
\]

收敛域在 −1 右侧，求 \(f(0^+)\)。

**第 1 步**　分子分母同除以 \(s^2\)。

\[
sF(s)=\frac{1+4/s}{1+2/s+5/s^2}
\]

沿正实轴令 \(s\) 趋于无穷大，各负幂项都趋于零。

**第 2 步**　收敛域包含右侧无穷远，且分子次数比分母低一，没有原点直接冲激。

**第 3 步**　初值定理适用，乘 \(s\) 后取正实无穷极限。

## 作答

\[
f(0^+)=\lim_{s\to+\infty}\frac{s^2+4s}{s^2+2s+5}=1
\]

极限只取决于最高次系数。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-08/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-10/)
