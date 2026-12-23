{
  "title": "负反馈串接积分器",
  "description": "西北工业大学 2020 年 · 第二题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

前向由直通、满足 \(y_2'+y_2=f_2\) 的子系统及冲激响应 \(u(t)\) 的积分器串联，单位负反馈。求 \(H,h\)。

<div class="solve-flow" aria-label="推导顺序"><span>前向串联</span><span>闭环分母加一</span><span>阻尼振荡</span></div>

## 原理与推导

前向传函 \(G=1/[s(s+1)]\)，闭环满足 \(Y=G(F-Y)\)。因此 \(H=1/(s^2+s+1)\)。配平方后按因果衰减正弦反变换。

\[
h(t)=\frac2{\sqrt3}e^{-t/2}\sin(\sqrt3t/2)u(t)
\]

## 结论与核对

反馈使原积分极点移入左半平面。闭环直流增益一，与阶跃跟踪一致。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-11/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-13/)
