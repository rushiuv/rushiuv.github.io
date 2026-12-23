{
  "title": "从指数分母读阶梯函数",
  "description": "武汉理工大学 2021 年 · 第一题第4小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

按单边拉普拉斯变换求 \(F=1/[s(e^s-e^{-s})]\) 的原函数。

<div class="solve-flow" aria-label="推导顺序"><span>分离首个延迟</span><span>重复间隔二</span><span>阶跃累加</span></div>

## 原理与推导

分子分母同乘 \(e^{-s}\)，得到 \(e^{-s}/[s(1-e^{-2s})]\)。在右半平面把第二个因子展开为延迟间距二的几何级数。

\[
f(t)=\sum_{m=0}^\infty u(t-1-2m)
\]

## 结论与核对

第一次在一秒跳升，之后每逢正奇数秒增加一，阶梯只升不降。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-03/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-05/)
