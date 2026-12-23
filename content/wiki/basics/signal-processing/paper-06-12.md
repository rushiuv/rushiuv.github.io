{
  "title": "二阶离散系统怎样限定参数",
  "description": "东北大学 2020 年 · 第二题第7小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

给 \(H(z)=(3z+1)/(2z^2-(K-1)z+1)\)，按因果实现求稳定的实数 \(K\)。

<div class="solve-flow" aria-label="推导顺序"><span>比较首尾系数</span><span>检查正负一</span><span>取严格交集</span></div>

## 原理与推导

分母记为 \(P\)。二阶 Jury 判据要求尾系数绝对值小于首系数，且实轴两端代入均为正。这里 \(1<2\)，另有

\[
P(1)=4-K>0,\quad P(-1)=K+2>0.
\]

## 结论与核对

选 A，\(-2<K<4\)。端点分别在单位圆上产生极点。若未约定因果，须另给收敛域才能仅据极点位置断定稳定。

---

[← 上一问](/wiki/basics/signal-processing/paper-06-11/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-13/)
