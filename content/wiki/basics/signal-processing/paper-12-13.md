{
  "title": "时间压缩叠加指数加权",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 57 页 · 原题 二3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

给单边 \(F(s)=5/(s+1)\)，求 \(3e^{-2t}f(3t)\) 的单边拉氏变换。

<div class="solve-flow" aria-label="推导顺序"><span>还原指数</span><span>衰减率相加</span><span>幅值乘三</span></div>

## 原理与推导

对非负时间有 \(f(t)=5e^{-t}\)。压缩后衰减率变三，再乘 \(e^{-2t}\) 得衰减率五，外部常数使初值变为十五。

## 结论与核对

\[
Y(s)=\frac{15}{s+5}.
\]

 也可由 \(3\cdot F((s+2)/3)/3\) 验证尺度因子。

---

华北电力大学 2021 · 信号与系统 · 题册第 57 页 · 原题 二3 · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-12/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-14/)
