{
  "title": "从零时刻接通交替序列的暂态",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 18 页 · 原题 七3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

零初始因果系统 

\[
H(z)=\frac{1-z^{-1}}{(1+0.5z^{-1})(1-0.2z^{-1})}
\]

输入 \((-1)^nu[n]\)，求输出。

<div class="solve-flow" aria-label="推导顺序"><span>接通输入</span><span>增加一个极点</span><span>分离两项暂态</span><span>留下交替稳态</span></div>

## 原理与推导

输入由零时刻开始，几何级数给出 \(X(z)=1/(1+z^{-1})\)。乘以系统函数后有三个极点 −0.5、0.2、−1。对每个极点，乘去相应分母再代入该点，依次得系数 \(-15/7,-4/21,10/3\)。收敛域在单位圆外，三项均取右边序列。

## 结论与核对

\[
y[n]=\left[-\tfrac{15}7(-0.5)^n-\tfrac4{21}(0.2)^n+\tfrac{10}3(-1)^n\right]u[n]
\]

第一拍三项相加为 1。前两项会衰减，保留它们才满足接通瞬间的初值。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 18 页 · 原题 七3 · 条件重述。本卷参考解见答案册 PDF 第 8–10 页。

[← 上一问](/wiki/basics/signal-processing/paper-02-28/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-30/)
