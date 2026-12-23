{
  "title": "二阶系统的零输入初值匹配",
  "description": "南昌大学 2021 · 信号与系统 · 题册第 74 页 · 原题 17(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(H=(s+1)/(s^2+5s+6)\)，初始 \(y(0^-)=y'(0^-)=1\)，求零输入响应。

<div class="solve-flow" aria-label="推导顺序"><span>撤去输入</span><span>两个模态</span><span>匹配值与斜率</span></div>

## 原理与推导

输入置零，两个模态由分母根负二和负三决定。设输出为 \(Ae^{-2t}+Be^{-3t}\)，由初值连续性得 \(A+B=1\) 与 \(-2A-3B=1\)。

\[
y_{zi}=4e^{-2t}-3e^{-3t},\quad t\ge0
\]

## 结论与核对

在零时刻取值为一、斜率为一。尽管两项都衰减，负系数使合成波形初始短暂上升。

---

南昌大学 2021 · 信号与系统 · 题册第 74 页 · 原题 17(1) · 条件重述。本卷参考解见答案册 PDF 第 83–88 页。

[← 上一问](/wiki/basics/signal-processing/paper-16-20/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-22/)
