{
  "title": "阶跃激励和交替响应",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 21 页 · 原题 三2(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统 \(3y[k]+4y[k-1]+y[k-2]=12x[k]+6x[k-1]\)，从静止输入单位阶跃，求零状态项。

<div class="solve-flow" aria-label="推导顺序"><span>阶跃变常数</span><span>求特解</span><span>补齐启动瞬态</span></div>

## 原理与推导

第零拍只有当前输入，得到 4。下一拍右侧为 18，故 \(y[1]=2/3\)。取常数特解 \(8C=18\)，再叠加特征根 \(-1,-1/3\) 对应的齐次解，由两拍定系数。

## 结论与核对

\[
y_{zs}[k]=\tfrac94+\tfrac32(-1)^k+\tfrac14(-1/3)^k,\ k\ge0.
\]

 常数特解只是振荡中心，不能当成最终极限。

---

北京交通大学 2017 · 信号与系统 · 题册第 21 页 · 原题 三2(2) · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-22/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-24/)
