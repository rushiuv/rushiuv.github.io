{
  "title": "稳定系统对全时正负交替输入的响应",
  "description": "西南交通大学 2021 年 · 第六题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

阶跃响应 \([8(0.5)^n-4]u[n]\)，输入 \(\cos(\pi n)\) 存在于整个时间轴，求输出。

<div class="solve-flow" aria-label="推导顺序"><span>阶跃差分</span><span>单位圆负实点</span><span>实增益缩放</span></div>

## 原理与推导

差分阶跃响应得到系统函数 \(H=4(z-1.5)/(z-0.5)\)。输入等于 \(e^{j\pi n}\)，稳定系统在单位圆上有定义，所以直接取 \(z=-1\) 处增益。

## 结论与核对

\[
H(-1)=20/3,\quad y[n]=\tfrac{20}3\cos(\pi n)
\]

全时激励没有接通暂态，不应另乘阶跃。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-32/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)
