{
  "title": "时乘与微分的次序差",
  "description": "中南大学 2021 年 · 第二题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

虚线框上路将输入 \(f\) 先微分再乘 \(t\)，下路先乘 \(t\) 再微分并取负，两路相加，求等效冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>两路交换顺序</span><span>展开乘积导数</span><span>仅剩负输入</span></div>

## 原理与推导

上路为 \(tf'\)，下路的微分同时作用在时间因子与输入上。乘积求导得 \((tf)'=f+tf'\)，故两路的导数项完全抵消。

\[
tf'-(tf)'=-f,\qquad h=-\delta(t)
\]

## 结论与核对

虽然单独乘时间因子是时变运算，合成后却等价于固定负单位增益。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-04b/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-06/)
