{
  "title": "有直接冲激时怎样求普通初值",
  "description": "南京大学 2021 年 · 第一题第4小题(a)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

右边信号 \(F(s)=(s^2+2s-3)/(2s^2+2s-3)\)，求 \(f(0^+)\)。

<div class="solve-flow" aria-label="推导顺序"><span>长除</span><span>去掉冲激</span><span>求右极限</span></div>

## 原理与推导

分子分母同次，先长除得到常数 \(1/2\) 与余项 \((s-3/2)/(2s^2+2s-3)\)。常数代表原点冲激，正时间不再出现。对余项再用初值定理。

## 结论与核对

普通部分的右极限为 \(1/2\)。不要直接对整个变换取 \(sF(s)\) 的无穷远极限。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-04/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-06/)
