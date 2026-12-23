{
  "title": "等阶离散传递函数的直接项",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 60 页 · 原题 四6(3) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果 \(H=(z^2-3)/[(z-2)(z-3)]\)，求单位样值响应。

<div class="solve-flow" aria-label="推导顺序"><span>按标准型拆分</span><span>固定零拍项</span><span>合并两指数</span></div>

## 原理与推导

采用 \(z/(z-a)\) 为基本型，拆成 \(-1/2-z/[2(z-2)]+2z/(z-3)\)。常数项对应单位脉冲，两极点按外侧域展开。

## 结论与核对

\[
h[n]=-\tfrac12\delta[n]+(2\cdot3^n-2^n/2)u[n].
\]

 零拍为一，下一拍五。若遗漏常数项，零拍会成一点五。

---

华北电力大学 2021 · 信号与系统 · 题册第 60 页 · 原题 四6(3) · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-46/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-48/)
