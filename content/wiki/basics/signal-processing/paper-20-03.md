{
  "title": "每隔六秒复制信号的级数系数",
  "description": "四川大学 2020 年 · 第一题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(F(j\omega)=e^{-j2\omega}\sin(2\omega)/\omega\)，将原信号按周期 6 叠加，求指数傅里叶系数。

<div class="solve-flow" aria-label="推导顺序"><span>周期定频率</span><span>连续谱取样</span><span>除以六</span></div>

## 原理与推导

各副本的一周期积分拼成原函数全轴积分，因此系数为 \(F(jk\pi/3)/6\)。取 \(\operatorname{Sa}(v)=\sin v/v\)，把比例因子 2 提出来。

## 结论与核对

\[
a_k=\tfrac13\operatorname{Sa}(2k\pi/3)e^{-j2k\pi/3}
\]

零阶取极限为三分之一，等于原信号面积除以周期。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-02/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-04/)
