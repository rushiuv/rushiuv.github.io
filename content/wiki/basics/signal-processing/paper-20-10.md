{
  "title": "两个单位圆外极点怎样实现稳定",
  "description": "四川大学 2020 年 · 第一题第10小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

稳定离散系统 \(H(z)=1/(z^2-3z-10)\)，求单位样值响应。

<div class="solve-flow" aria-label="推导顺序"><span>定位极点</span><span>选内侧区域</span><span>向负时间展开</span></div>

## 原理与推导

两个极点是 5、−2。稳定性要求包含单位圆，故收敛域为 \(|z|<2\)。把 \(H\) 写成 \([1/(z-5)-1/(z+2)]/7\)，每项按 \(z/a\) 展开得到 \(-a^{n-1}u[-n]\)。

## 结论与核对

\[
h[n]=[(-2)^{n-1}-5^{n-1}]u[-n]/7
\]

第零项为 −0.1，与 \(H(0)\) 一致。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-09/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-11/)
