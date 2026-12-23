{
  "title": "自由响应为何含输入启动的模态",
  "description": "厦门大学 2020 年 · 第2题(4)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(y''+6y'+5y=f'+5f\)，\(f=e^{-3t}u(t)\)，\(y(0^-)=0,y'(0^-)=1\)。求自由响应。

<div class="solve-flow" aria-label="推导顺序"><span>识别齐次根</span><span>收齐所有同根项</span><span>验证齐次方程</span></div>

## 原理与推导

自由项按齐次方程的特征根选择，根为负一和负五。零输入项提供两种指数，零状态启动还贡献 \(e^{-t}/2\)，也属于自然模态。

\[
y_h=\tfrac34e^{-t}-\tfrac14e^{-5t},\quad t\ge0
\]

## 结论与核对

自由响应与零输入响应的划分依据不同。将此式代回左侧微分算子，在正时间得到零。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-04/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-06/)
