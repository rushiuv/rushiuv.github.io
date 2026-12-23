{
  "title": "梯形波的频谱为何有两个抽样因子",
  "description": "中国科学院大学 2021 年 · 第六题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

中心对称梯形高 \(E\)、底宽 \(T\)、顶宽 \(\tau\)，\(0<\tau<T\)。求频谱。

<div class="solve-flow" aria-label="推导顺序"><span>顶底宽反解</span><span>矩形卷积</span><span>校正峰高</span><span>频谱相乘</span></div>

## 原理与推导

宽度 \(a=(T+\tau)/2,b=(T-\tau)/2\) 的两只单位矩形卷积，底宽为和、顶宽为差、峰高为 \(b\)。乘 \(E/b\) 后正确归一。令 \(\operatorname{Sa}(v)=\sin v/v\)。

## 结论与核对

\[
F_0=Ea\operatorname{Sa}(\omega a/2)\operatorname{Sa}(\omega b/2)
\]

在零点得到 \(E(T+\tau)/2\)，正是梯形面积。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-26/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-28/)
