{
  "title": "斜坡指数信号的延时分解",
  "description": "西北工业大学 2020 年 · 第一题第10小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(te^{-(t-2)}u(t-1)\) 的拉普拉斯变换。

<div class="solve-flow" aria-label="推导顺序"><span>按开关换元</span><span>分离常数与斜坡</span><span>乘延时因子</span></div>

## 原理与推导

令 \(v=t-1\)，则 \(t=v+1\)，指数为 \(e\,e^{-v}\)。延迟前信号含一项斜坡乘指数及一项普通指数。

\[
F(s)=e^{1-s}\left[\frac1{(s+1)^2}+\frac1{s+1}\right]
\]

## 结论与核对

收敛域 \(\Re s>-1\)。开关在一秒，不能把指数中的二误当作延迟量。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-09b/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-11/)
