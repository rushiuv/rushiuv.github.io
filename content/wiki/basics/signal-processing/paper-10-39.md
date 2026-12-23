{
  "title": "一阶递推的信号流图",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 51 页 · 原题 六1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统 \(y[n]-ay[n-1]=x[n]\)，\(a\) 为实数。求系统函数并描述流图。

![一阶递推的信号流图](/images/signal819/papers/paper-10-39.svg)

<div class="solve-flow" aria-label="推导顺序"><span>加法器</span><span>输出分支</span><span>一拍延时</span><span>乘系数回送</span></div>

## 原理与推导

在零初态下，上一个输出对应 \(z^{-1}Y\)。移项后 \(Y=X+az^{-1}Y\)，所以

\[
H(z)=\frac1{1-az^{-1}}
\]

对 \(a\ne0\) 取 \(|z|>|a|\)。

## 结论与核对

把输入送入加法器，输出接一拍延时，乘 \(a\) 后回到加法器正端。\(a=0\) 时为直通。

---

国防科技大学 2021 · 信号与系统 · 题册第 51 页 · 原题 六1 · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-38/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-40/)
