{
  "title": "折线信号的频域能量",
  "description": "长安大学 2021 年 · 第四题第1小题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

信号在 \([-1,0]\) 和 \([2,3]\) 高为 2，中间过 \((0,2),(1,1),(2,2)\) 线性连接，其余为零。求全频段 \(|F(j\omega)|^2\) 的积分。

![折线信号的频域能量](/images/signal819/papers/paper-27-29.svg)

<div class="solve-flow" aria-label="推导顺序"><span>分成对称两半</span><span>平方后积分</span><span>换算角频率</span></div>

## 原理与推导

用帕塞瓦尔定理把频谱模方换成时域平方。两端给出 \(2\times 2^2=8\)，中间利用镜像对称只算一边再加倍，\(2\int_0^1(2-t)^2dt=14/3\)。

## 结论与核对

\[
\int_{-\infty}^\infty |F(j\omega)|^2d\omega=2\pi(8+14/3)=76\pi/3
\]

角频率积分比时域能量多一个 \(2\pi\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-28/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-30/)
