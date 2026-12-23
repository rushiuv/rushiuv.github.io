{
  "title": "由阶跃谱求零状态部分",
  "description": "天津大学 2021 年 · 第四题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(y''+3y'+2y=2f'+6f\)，输入单位阶跃，求零状态响应。

<div class="solve-flow" aria-label="推导顺序"><span>系统函数</span><span>乘阶跃谱</span><span>三项反变换</span></div>

## 原理与推导

把初态清零后，\(Y=(2s+6)/[s(s+1)(s+2)]\)。在零、负一、负二极点分别取留数得到三、负四、一。

## 结论与核对

\[
y_{zs}=(3-4e^{-t}+e^{-2t})u(t).
\]

 初值零，右导数二，末值三。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-42/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-44/)
