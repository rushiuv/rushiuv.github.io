{
  "title": "没有给收敛域也能判断因果吗",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 10 页 · 原题 18(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统函数为 \((z^3-2z^2+z)/(z^2+z/4+1/8)\)，不提供收敛域。能否确定因果性？

<div class="solve-flow" aria-label="推导顺序"><span>比较次数</span><span>发现正幂</span><span>出现超前</span><span>排除因果</span></div>

## 原理与推导

因果序列从零下标起，在无穷远附近的展开只能出现常数和负幂。这里分子次数比分母大一，长除第一项就留下 \(z\)。

\[
\lim_{z\to\infty}H(z)/z=1
\]

即使选最外层收敛区，也无法消除这个超前项。

## 结论与核对

能判断，系统非因果。用一个延迟去乘该分式会改变系统，不能在判断前随手补上。

---

北京工业大学 2021 · 信号与系统 · 题册第 10 页 · 原题 18(1) · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-18/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-20/)
