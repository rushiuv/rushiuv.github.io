{
  "title": "取中间节点时局部闭环留在分子",
  "description": "天津大学 2021 年 · 第二题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(Y_1=H_3(Y_2-G_3Y_1)\)、\(Y_2=H_2[H_1(X-G_1Y_2)-G_2Y_1]\)，求 \(Y_2/X\)。

<div class="solve-flow" aria-label="推导顺序"><span>末级先闭合</span><span>代入中间节点</span><span>求比值</span></div>

## 原理与推导

末级先闭合成 \(K=H_3/(1+H_3G_3)\)。代 \(Y_1=KY_2\)，得到 \(Y_2(1+H_1H_2G_1+H_2G_2K)=H_1H_2X\)。

## 结论与核对

\[
Y_2/X=\frac{H_1H_2}{1+H_1H_2G_1+H_2G_2K}.
\]

 令 \(G_2=0\)，中间输出应与末级无关。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-38/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-40/)
