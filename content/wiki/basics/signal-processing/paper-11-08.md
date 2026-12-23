{
  "title": "稳定非因果的极点必须全在右半平面吗",
  "description": "海南大学 2021 年 · 第二题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断非因果且稳定的连续系统是否所有极点都在右半平面。

<div class="solve-flow" aria-label="推导顺序"><span>选双边指数</span><span>验证绝对可积</span><span>找两侧极点</span></div>

## 原理与推导

取双边响应 \(h(t)=e^{-|t|}\)，它在负时间不为零且绝对积分为 2。拉普拉斯变换为 \(2/(1-s^2)\)，收敛域为 \(-1<\Re s<1\)，包含虚轴。

## 结论与核对

断言错误。例中左右半平面各有一个极点。严格反因果且稳定的有理系统才对应全部极点在右侧的情况。

---

[← 上一问](/wiki/basics/signal-processing/paper-11-07/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-09/)
