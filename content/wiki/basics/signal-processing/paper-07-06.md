{
  "title": "二阶有理式的逆变换",
  "description": "福州大学 2021 · 第一题第6小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第一题第6小题

求逆 Z 变换

\[
\mathcal Z^{-1}[\frac1{1-3z^{-1}+2z^{-2}}]
\]

## 解题过程

求

\[
1/(1-3z^{-1}+2z^{-2})
\]

 的逆 Z 变换。

**第 1 步**　先把分母按延迟因子分解。

\[
X(z)=\frac{-1}{1-z^{-1}}+\frac2{1-2z^{-1}}
\]

半径 1 与 2 分出内域、环域和外域。在每个区域中按对应极点内外关系决定展开方向。

**第 2 步**　拆成

\[
2/(1-2z^{-1})-1/(1-z^{-1})
\]

**第 3 步**　在极点外侧展开用右边序列，在内侧展开用带负号的左边序列。

**第 4 步**　按因果约定取 \(|z|>2\) 得

\[
x[n]=(2^{n+1}-1)u[n]
\]

## 作答

未指定收敛域时，\(1<|z|<2\) 得 \(-2^{n+1}u[-n-1]-u[n]\)，\(|z|<1\) 得 \((1-2^{n+1})u[-n-1]\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-07-05/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-07/)
