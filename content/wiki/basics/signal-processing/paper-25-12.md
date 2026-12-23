{
  "title": "积分器串接一阶系统后的闭环传函",
  "description": "西北工业大学 2020 年 · 第二题(1)（1）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

前向由直通、满足 \(y_2'+y_2=f_2\) 的子系统及冲激响应 \(u(t)\) 的积分器串联，单位负反馈。求闭环函数。

<div class="solve-flow" aria-label="推导顺序"><span>前向串联</span><span>写减法器关系</span><span>闭环分母加一</span></div>

## 原理与推导

前向传函为 \(G=1/[s(s+1)]\)。输入经减法器后是 \(F-Y\)，因此 \(Y=G(F-Y)\)，移项得

\[
H=\frac{G}{1+G}=\frac1{s^2+s+1}
\]

## 结论与核对

闭环直流增益一。前向积分器的原点极点已被反馈移走，不能直接把前向分母当成闭环分母。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-11/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-12b/)
