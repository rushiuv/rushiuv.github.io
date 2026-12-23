{
  "title": "从负时间的两个样值推零输入响应",
  "description": "广东工业大学 2021 · 信号与系统 · 题册第 41 页 · 原题 三3(a) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(y[k]-y[k-1]-2y[k-2]=f[k]\)，已知 \(y[-1]=-1,y[-2]=1/4\)。求零输入响应。

<div class="solve-flow" aria-label="推导顺序"><span>去掉外部激励</span><span>推算首两拍</span><span>匹配特征根</span></div>

## 原理与推导

令外部输入为零，递推得到 \(y[0]=-1/2,y[1]=-5/2\)。特征多项式分解为 \((r-2)(r+1)\)，故设 \(A2^k+B(-1)^k\)，代入刚得到的两项解出 \(A=-1,B=1/2\)。

## 结论与核对

对 \(k\ge0\)，

\[
y_{zi}[k]=(-1)^k/2-2^k
\]

增长项由初值激发，外部输入为零并不意味着输出为零。

---

广东工业大学 2021 · 信号与系统 · 题册第 41 页 · 原题 三3(a) · 条件重述。本卷参考解见答案册 PDF 第 41–44 页。

[← 上一问](/wiki/basics/signal-processing/paper-08-14/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-16/)
