{
  "title": "非因果稳定的左右指数",
  "description": "长安大学 2021 年 · 第一题第10小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知非因果稳定 \(H=2.5z/(z^2+1.5z-1)\)，求脉冲响应。

<div class="solve-flow" aria-label="推导顺序"><span>收敛域含单位圆</span><span>内根向右</span><span>外根向左</span></div>

## 原理与推导

分式为 \(z/(z-0.5)-z/(z+2)\)。稳定要求 \(0.5<|z|<2\)，第一项右边展开，第二项因左边展开再反号。

## 结论与核对

选 D，

\[
h[k]=0.5^ku[k]+(-2)^ku[-k-1].
\]

 负拍指数底数虽大，向负无穷仍衰减。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-09/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-11/)
