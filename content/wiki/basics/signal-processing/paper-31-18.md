{
  "title": "半衰输入为何激起增长项",
  "description": "中南大学 2021 年 · 第六题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(H=z(z-2)/[(z-1)(z-3)]\)，因果系统输入 \((1/2)^ku[k]\)，求零状态响应。

<div class="solve-flow" aria-label="推导顺序"><span>加入输入极点</span><span>分离三个模态</span><span>发现增长项</span></div>

## 原理与推导

令 \(q=z^{-1}\)，将 \(H\) 乘 \(1/(1-q/2)\)。分别在三个简单因子处求部分分式系数，得到一、五分之三和负五分之三。

\[
y_{zs}[k]=[1+\tfrac35 3^k-\tfrac35(1/2)^k]u[k]
\]

## 结论与核对

零拍一，一拍二点五。输入本身衰减，但系统有增长模态，故响应并不随之衰减。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-17/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-19/)
