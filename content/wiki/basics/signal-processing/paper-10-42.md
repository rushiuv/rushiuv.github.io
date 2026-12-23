{
  "title": "第二个脉冲怎样终止自然尾项",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 52 页 · 原题 六4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果递推 \(y[n]-ay[n-1]=x[n]\)，初始静止，\(x[n]=\delta[n]-a^4\delta[n-4]\)，求零状态响应并判断自然分量。

<div class="solve-flow" aria-label="推导顺序"><span>首拍激发</span><span>四个样点</span><span>第四号抵消</span><span>后续为零</span></div>

## 原理与推导

第一拍开始产生 \(1,a,a^2,a^3\)。第四号样点原应出现 \(a^4\)，被第二个冲激精确抵消，以后反馈也为零。令 \(q=az^{-1}\)，则

\[
Y(z)=\frac{1-q^4}{1-q}=1+q+q^2+q^3
\]

## 结论与核对

\(y[n]=\sum_{k=0}^3a^k\delta[n-k]\)。按未抵消系统极点判断，无持续自然尾项。两次激励之间仍有短时的齐次递推过程。

---

国防科技大学 2021 · 信号与系统 · 题册第 52 页 · 原题 六4 · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-41/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)
