{
  "title": "把递推式改写成分式",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 60 页 · 原题 四6(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

给定 \(y[n]=x[n]-3x[n-2]+5y[n-1]-6y[n-2]\)，求系统函数。

<div class="solve-flow" aria-label="推导顺序"><span>清空延迟器</span><span>提取输出项</span><span>去掉负幂</span></div>

## 原理与推导

初态清零，延迟转化为 \(z^{-1}\)。把输出对应项提取后得到 \(Y(1-5z^{-1}+6z^{-2})=X(1-3z^{-2})\)。

## 结论与核对

\[
H=\frac{z^2-3}{z^2-5z+6}.
\]

 最高次系数之比为一，对应输入直达。

---

华北电力大学 2021 · 信号与系统 · 题册第 60 页 · 原题 四6(2) · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-45/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-47/)
