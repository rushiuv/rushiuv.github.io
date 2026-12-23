{
  "title": "三反馈环的末端传递函数",
  "description": "天津大学 2021 年 · 第二题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

前向增益依次为 \(H_1,H_2,H_3\)，第二段后为 \(Y_2\)，末端 \(Y_1\)。\(Y_2\) 经负 \(G_1\) 回输入，\(Y_1\) 经负 \(G_2\) 回第一段后、负 \(G_3\) 回第三段前。求 \(Y_1/X\)。

<div class="solve-flow" aria-label="推导顺序"><span>写末端节点</span><span>写中间节点</span><span>消去中间量</span></div>

## 原理与推导

列节点式 \(Y_1=H_3(Y_2-G_3Y_1)\)，\(Y_2=H_2[H_1(X-G_1Y_2)-G_2Y_1]\)。消去 \(Y_2\)，令 \(D=(1+H_1H_2G_1)(1+H_3G_3)+H_2H_3G_2\)。

## 结论与核对

\[
Y_1/X=H_1H_2H_3/D.
\]

 两个互不接触的局部环路要保留乘积项。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-37/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-39/)
