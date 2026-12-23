{
  "title": "指数输入激发的重极点",
  "description": "厦门大学 2020 年 · 第3题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入 \(e^{-t}u(t)\)，按题三参考支路 \(H=(1-s)/[(s+1)(s+2)]\) 求零状态响应，并比较末端取反馈的版本。

<div class="solve-flow" aria-label="推导顺序"><span>判断反馈</span><span>乘输入谱</span><span>按极点逆变换</span></div>

## 原理与推导

乘以输入变换 \(1/(s+1)\)，负一处变成二重极点。部分分式为 \(-3/(s+1)+2/(s+1)^2+3/(s+2)\)。

\[
y_{zs}=[(2t-3)e^{-t}+3e^{-2t}]u(t)
\]

## 结论与核对

若负二反馈接总输出，则 \(Y=1/(s+1)-(s+1)/(s^2+s+2)\)，令 \(b=\sqrt7/2\)，正时间响应为 \(e^{-t}-e^{-t/2}[\cos(bt)+\sin(bt)/\sqrt7]\)。两种接法的零时刻输出都为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-07b/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-09/)
