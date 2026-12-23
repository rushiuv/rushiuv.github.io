{
  "title": "递归系统的有限长逆系统",
  "description": "华南理工大学 2021 · 信号与系统 · 题册第 63 页 · 原题 八(3) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

原系统 \(H(z)=1/(1-3z^{-1}/4+z^{-2}/8)\)，求逆系统差分方程。

<div class="solve-flow" aria-label="推导顺序"><span>取倒数</span><span>三个抽头</span><span>恢复原输入</span></div>

## 原理与推导

串接逆系统后整体传递函数须为一，故逆函数为原分母多项式。用 \(v\) 表示送入逆系统的序列，\(w\) 表示恢复值。

\[
w[n]=v[n]-\tfrac34v[n-1]+\tfrac18v[n-2]
\]

## 结论与核对

只需两级输入延迟，不用输出反馈。代回原系统递推关系，可见反馈痕迹被逐项消除。

---

华南理工大学 2021 · 信号与系统 · 题册第 63 页 · 原题 八(3) · 条件重述。本卷参考解见答案册 PDF 第 69–74 页。

[← 上一问](/wiki/basics/signal-processing/paper-13-19/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-21/)
