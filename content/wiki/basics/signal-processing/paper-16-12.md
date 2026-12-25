{
  "title": "按题面负极点求因果序列",
  "description": "南昌大学 2021 · 第一题第12小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第12小题

已知 \(F(n)\) 的 \(z\) 变换

\[
F(z)=\frac{z^2}{(z+1)(z+2)}
\]

\(f(n)\) 是因果序列，则 \(f(n)\) 序列为＿＿。

## 解题过程

\(F=z^2/[(z+1)(z+2)]\)，已知序列因果，求 \(f[n]\)。

**第 1 步**　比较分式的两个系数。

\[
\frac{z^2}{(z+1)(z+2)}=-\frac z{z+1}+2\frac z{z+2}
\]

右边展开要保留两根的负号，因而样值符号逐拍交替。

**第 2 步**　两极点分别在负一和负二。

**第 3 步**　对 \(F/z\) 作部分分式，留数为负一和二。

**第 4 步**　因果性选取 \(|z|>2\)。

**第 5 步**

\[
f[n]=[2(-2)^n-(-1)^n]u[n]
\]

## 作答

首两项为一、负三。参考解把第二个因子写成 \(z-2\)，对应不同系统，按本卷题面应保留负二极点。

---

[← 上一问](/wiki/basics/signal-processing/paper-16-11/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-13/)
