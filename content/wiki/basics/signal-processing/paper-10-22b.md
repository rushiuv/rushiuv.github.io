{
  "title": "有限长序列的收敛域",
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

**本题各问**　[十项截断指数的 Z 变换](/wiki/basics/signal-processing/paper-10-22/)　·　**有限长序列的收敛域**

## 解题过程

**本问**　有限长序列的收敛域

求 \(2^{-n}(u[n]-u[n-10])\) 的 Z 变换收敛域。

**第 1 步**　先列出不含分式的有限和。

\[
X(z)=1+(2z)^{-1}+\cdots+(2z)^{-9}
\]

零拍到第九拍共有十项。因此非零的有限复数处均有定义，几何级数化简后出现的表面奇点要检查是否可去。

**第 2 步**　原变换只有十项，

\[
X=1+z^{-1}/2+\cdots+z^{-9}/512
\]

**第 3 步**　任意非零有限 \(z\) 都能逐项代入，唯一的发散位置是原点。

**第 4 步**

\[
0<|z|\le\infty
\]

## 作答

无穷远处首项为一。将有限和写成商后，\(z=1/2\) 表面上使分母为零，但分子同为零，原和为十，所以不应排除这个点。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-22/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-23/)
