{
  "title": "有限长序列的收敛域",
  "description": "国防科技大学 2021 年 · 第二题第7小题（2）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(2^{-n}(u[n]-u[n-10])\) 的 Z 变换收敛域。

<div class="solve-flow" aria-label="推导顺序"><span>展开有限和</span><span>找负幂发散处</span><span>保留可去点</span></div>

## 原理与推导

原变换只有十项，\(X=1+z^{-1}/2+\cdots+z^{-9}/512\)。任意非零有限 \(z\) 都能逐项代入，唯一的发散位置是原点。

\[
0<|z|\le\infty
\]

## 结论与核对

无穷远处首项为一。将有限和写成商后，\(z=1/2\) 表面上使分母为零，但分子同为零，原和为十，所以不应排除这个点。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-22/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-23/)
