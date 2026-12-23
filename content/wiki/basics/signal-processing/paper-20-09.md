{
  "title": "由严格真分式求右初值",
  "description": "四川大学 2020 年 · 第一题第9小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(F(s)=(s+4)/(s^2+2s+5)\)，收敛域在 −1 右侧，求 \(f(0^+)\)。

<div class="solve-flow" aria-label="推导顺序"><span>检查右边信号</span><span>乘复频率</span><span>比较最高次</span></div>

## 原理与推导

收敛域包含右侧无穷远，且分子次数比分母低一，没有原点直接冲激。初值定理适用，乘 \(s\) 后取正实无穷极限。

## 结论与核对

\[
f(0^+)=\lim_{s\to+\infty}\frac{s^2+4s}{s^2+2s+5}=1
\]

极限只取决于最高次系数。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-08/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-10/)
