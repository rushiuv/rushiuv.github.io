{
  "title": "用绝对面积判断两极点系统的稳定性",
  "description": "中南大学 2021 年 · 第八题(3)（2）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果 \(H=1/[(s+2)(s+3)]\)，判断 BIBO 稳定性。

<div class="solve-flow" aria-label="推导顺序"><span>负实极点</span><span>核非负</span><span>总面积有限</span></div>

## 原理与推导

两极点均为负实数，因果收敛域包含虚轴。还可用冲激响应 \(h=(e^{-2t}-e^{-3t})u(t)\) 检查。正时间第一项始终不少于第二项，绝对积分等于面积。

\[
\int|h(t)|dt=1/2-1/3=1/6
\]

## 结论与核对

系统稳定。若输入幅度不超过一，则卷积输出的绝对值不会超过六分之一。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-26/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-27/)
