{
  "title": "两个实极点怎样组合成单位样值响应",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 17 页 · 原题 七1(b) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统的系统函数为 

\[
H(z)=\frac{1-z^{-1}}{(1+0.5z^{-1})(1-0.2z^{-1})}
\]

求单位样值响应。

<div class="solve-flow" aria-label="推导顺序"><span>两个实极点</span><span>配分式系数</span><span>右边序列</span><span>检查首两拍</span></div>

## 原理与推导

令两项分子为 \(A,B\)，分别对应极点 −0.5 和 0.2。通分后比较常数项与一次项得 \(A+B=1\)、\(-0.2A+0.5B=-1\)。解得 \(A=15/7,B=-8/7\)。因果性使两个几何序列都从零时刻开始。

## 结论与核对

\[
h[n]=\left[\tfrac{15}7(-0.5)^n-\tfrac87(0.2)^n\right]u[n]
\]

检查 \(h[0]=1\)，再代入下一拍得 \(h[1]=-1.3\)，符合单位脉冲激励下的原递推。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 17 页 · 原题 七1(b) · 条件重述。本卷参考解见答案册 PDF 第 8–10 页。

[← 上一问](/wiki/basics/signal-processing/paper-02-26/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-28/)
