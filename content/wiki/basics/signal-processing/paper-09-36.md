{
  "title": "既非因果又不稳定的收敛域",
  "description": "广州大学 2021 · 信号与系统 · 题册第 45 页 · 原题 四2(2c) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

给 \(H=1/[(s-2)(s+1)]\)，系统既不稳定也非因果，求 \(h\)。

<div class="solve-flow" aria-label="推导顺序"><span>排除右域</span><span>排除中间域</span><span>两项均向左</span></div>

## 原理与推导

去掉因果外侧域和含虚轴的稳定条带，只剩 \(\Re s<-1\)。两个分式都用 \(1/(s-a)\leftrightarrow-e^{at}u(-t)\) 展开，分别乘原留数。

## 结论与核对

\[
h=\tfrac13(e^{-t}-e^{2t})u(-t).
\]

 负时间有响应，且向负无穷时第一项发散，同时验证两项约束。

---

广州大学 2021 · 信号与系统 · 题册第 45 页 · 原题 四2(2c) · 条件重述。本卷参考解见答案册 PDF 第 45–52 页。

[← 上一问](/wiki/basics/signal-processing/paper-09-35/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-37/)
