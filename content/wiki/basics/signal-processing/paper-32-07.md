{
  "title": "给了阶跃响应怎么求零状态输出",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 136 页 · 原题 6 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

离散 LTI 系统的阶跃响应 \(g[k]=0.5^ku[k]\)，输入 \(f[k]=0.25^ku[k]\)，求零状态输出。

<div class="solve-flow" aria-label="推导顺序"><span>阶跃响应</span><span>一阶差分</span><span>乘输入谱</span><span>拆回两支指数</span></div>

## 原理与推导

单位样值等于相邻阶跃之差，故要先把阶跃响应差分。令 \(q=z^{-1}\)，有 \(H=(1-q)/(1-0.5q)\)。乘上输入的变换再部分分解。

\[
Y=\frac{3}{1-0.25q}-\frac{2}{1-0.5q}
\]

## 结论与核对

\(y[k]=(3\cdot0.25^k-2\cdot0.5^k)u[k]\)。首拍为 1，第二拍为负 0.25。直接把阶跃响应当作冲激响应会丢掉差分因子。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 136 页 · 原题 6 · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-06/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-08/)
