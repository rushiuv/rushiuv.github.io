{
  "title": "已知前两拍全响应怎样分离零输入项",
  "description": "南京大学 2021 年 · 第十题第4小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统满足 \(y[n]+0.75y[n-1]+0.125y[n-2]=x[n]-0.5x[n-1]\)，输入为阶跃，全响应 \(y[0]=2,y[1]=-1\)。求非负时间零输入响应。

<div class="solve-flow" aria-label="推导顺序"><span>计算零状态首项</span><span>全响应相减</span><span>匹配齐次模式</span></div>

## 原理与推导

从静止计算阶跃响应，头两拍为 1 和 \(0.5-0.75=-0.25\)。由全响应相减得到零输入头两拍 1、−0.75。齐次根为 −0.5 和 −0.25，匹配得系数 2 和 −1。

## 结论与核对

\[
y_{zi}[n]=2(-1/2)^n-(-1/4)^n,\quad n\ge0
\]

第二拍为 −0.75，与阶跃贡献相加确为 −1。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-33/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)
