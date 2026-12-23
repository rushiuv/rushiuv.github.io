{
  "title": "一次反射如何写成双抽头系统",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 140 页 · 原题 20(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

直达信号与增益 \(\alpha\)、延时一拍的反射信号相加，求系统函数。

<div class="solve-flow" aria-label="推导顺序"><span>一路直达</span><span>一路乘增益</span><span>延迟一拍</span><span>合并</span></div>

## 原理与推导

输入样点一份直接到达，另一份存一拍再到达。输出为 \(x[k]+\alpha x[k-1]\)，延迟在 Z 域中只引入一阶负幂。

\[
H(z)=1+\alpha z^{-1}
\]

## 结论与核对

送入单位样值，只会在第零拍和第一拍分别读到 1 和 \(\alpha\)。没有反馈，后面不会连续出现反射。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 140 页 · 原题 20(1) · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-32/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-34/)
