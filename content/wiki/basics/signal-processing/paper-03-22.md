{
  "title": "两拍历史如何激发自然模态",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 21 页 · 原题 三2(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

给定 \(3y[k]+4y[k-1]+y[k-2]=12x[k]+6x[k-1]\)，历史值 \(y[-1]=2,y[-2]=1\)，求零输入项。

<div class="solve-flow" aria-label="推导顺序"><span>历史两拍</span><span>递推零拍和首拍</span><span>匹配特征根</span></div>

## 原理与推导

去掉右侧后前两拍为 \(y[0]=-3,y[1]=10/3\)。代入试探解 \(r^k\) 得 \((3r+1)(r+1)=0\)。用前两拍配出权重，得到 

\[
y_{zi}[k]=\tfrac12(-1/3)^k-\tfrac72(-1)^k,\quad k\ge0.
\]

## 结论与核对

第一项逐拍衰减，第二项持续交替。两根均为负，漏掉负号会使首拍校验失败。

---

北京交通大学 2017 · 信号与系统 · 题册第 21 页 · 原题 三2(1) · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-21/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-23/)
