{
  "title": "全响应中的持续振荡",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 21 页 · 原题 三2(3) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

对 \(3y[k]+4y[k-1]+y[k-2]=12x[k]+6x[k-1]\)，给 \(x=u,y[-1]=2,y[-2]=1\)，求全响应。

<div class="solve-flow" aria-label="推导顺序"><span>历史与阶跃并存</span><span>初始两拍</span><span>奇偶极限不同</span></div>

## 原理与推导

直接连同历史递推，先得 \(3y[0]=12-8-1=3\)，再得 \(3y[1]=18-4-2=12\)。从第一拍起右端恒为 18，通解由 \(9/4\) 与两根 \(-1,-1/3\) 组成。以 1、4 确定两系数。

## 结论与核对

\[
y[k]=\tfrac94-2(-1)^k+\tfrac34(-1/3)^k,\ k\ge0.
\]

 长期偶数拍趋向 \(1/4\)，奇数拍趋向 \(17/4\)。

---

北京交通大学 2017 · 信号与系统 · 题册第 21 页 · 原题 三2(3) · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-23/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-25/)
