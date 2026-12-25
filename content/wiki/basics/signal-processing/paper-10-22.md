{
  "title": "十项截断指数的 Z 变换",
  "description": "国防科技大学 2021 · 第二题第7小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第7小题

序列

\[
(\frac12)^n[u(n)-u(n-10)]
\]

 的 \(z\) 变换为＿＿，其收敛域为＿＿。

**本题各问**　**十项截断指数的 Z 变换**　·　[有限长序列的收敛域](/wiki/basics/signal-processing/paper-10-22b/)

## 解题过程

**本问**　十项截断指数的 Z 变换

求 \(2^{-n}(u[n]-u[n-10])\) 的 Z 变换。

**第 1 步**　先列出不含分式的有限和。

\[
X(z)=1+(2z)^{-1}+\cdots+(2z)^{-9}
\]

零拍到第九拍共有十项。因此非零的有限复数处均有定义，几何级数化简后出现的表面奇点要检查是否可去。

**第 2 步**　阶跃差仅保留零到九号样点。

**第 3 步**　设 \(q=z^{-1}/2\)，十项等比和乘以 \(1-q\) 后中间各项抵消，留下首项一和末端负十次幂项。

**第 4 步**

\[
X(z)=\sum_{n=0}^9q^n=\frac{1-q^{10}}{1-q}
\]

## 作答

当 \(q=1\) 时回到原和得十。末项的下标是九，但分子里的最高次数是十。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-21b/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-22b/)
