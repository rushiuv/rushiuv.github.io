{
  "title": "零频值是带符号面积",
  "description": "长安大学 2021 年 · 第四题第1小题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

信号在 \([-1,0]\) 和 \([2,3]\) 高为 2，中间折线依次过 \((0,2),(1,1),(2,2)\)，其余为零。求 \(F(0)\)。

![零频值是带符号面积](/images/signal819/papers/paper-27-28.svg)

<div class="solve-flow" aria-label="推导顺序"><span>两端矩形</span><span>中间梯形</span><span>相加得零频</span></div>

## 原理与推导

傅里叶积分在零频处的复指数恒为 1，每一小段直接贡献面积。两端矩形面积各为 2，中间两个梯形的平行边是 1 和 2，宽各为 1。

## 结论与核对

\[
F(0)=2+1.5+1.5+2=7
\]

这是有限信号的总积分，不能再除以宽度。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-27/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-29/)
