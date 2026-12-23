{
  "title": "用两级共享延时实现二阶滤波器",
  "description": "北京航空航天大学 2021 年 · 第七题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

要求用最少延时器实现

\[
H(z)=\frac{1-z^{-1}}{1+0.3z^{-1}-0.1z^{-2}}
\]

画出框图。

![用两级共享延时实现二阶滤波器](/images/signal819/papers/paper-02-28.svg)

<div class="solve-flow" aria-label="推导顺序"><span>输入加反馈</span><span>当前内部值</span><span>一级延时</span><span>二级延时</span></div>

## 原理与推导

先实现分母，再用同一条延时链完成分子。令内部节点为 \(w[n]\)，输入加法器汇合原输入与两个反馈支路。

\[
w[n]=x[n]-0.3w[n-1]+0.1w[n-2]
\]

接线时从当前节点串联两个单位延时，第一级抽头乘 −0.3、第二级乘 0.1 回到输入加法器。

## 结论与核对

输出加法器取当前值减第一级抽头，即 \(y[n]=w[n]-w[n-1]\)。分子分母没有公因子，两个独立极点需要两级状态，不能压至一级。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-27/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-29/)
