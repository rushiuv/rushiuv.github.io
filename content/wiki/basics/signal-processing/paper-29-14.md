{
  "title": "对数型拉普拉斯变换的逆变换",
  "description": "中国科学院大学 2021 年 · 第二题第4小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\ln[s/(s+9)]\) 的右边拉普拉斯逆变换。

<div class="solve-flow" aria-label="推导顺序"><span>对数求导</span><span>分式反演</span><span>除以负时间</span></div>

## 原理与推导

对 \(s\) 求导把对数变成分式 \(1/s-1/(s+9)\)。对应时域为 \(-tf(t)\)，反演后一项是阶跃，一项为衰减指数。原函数在正实无穷趋零，排除额外常数项。

## 结论与核对

\[
f(t)=\frac{e^{-9t}-1}{t}u(t)
\]

右极限为 −9，除以时间并没有真的造成原点发散。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-13/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-15/)
