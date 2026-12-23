{
  "title": "负反馈后的阻尼振荡",
  "description": "西北工业大学 2020 年 · 第二题(1)（2）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

前向传函 \(1/[s(s+1)]\) 配单位负反馈，求闭环冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>闭环函数</span><span>分母配方</span><span>衰减正弦</span></div>

## 原理与推导

闭环函数为 \(1/(s^2+s+1)\)。将分母配成 \((s+1/2)^2+3/4\)，得到衰减率二分之一与振荡角频率 \(\sqrt3/2\)。按正弦变换对，需要把分子补足为该角频率。

\[
h(t)=\frac2{\sqrt3}e^{-t/2}\sin(\sqrt3t/2)u(t)
\]

## 结论与核对

零时刻值为零、右斜率为一。两极点均在左半平面，振荡随时间衰减。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-12/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-13/)
