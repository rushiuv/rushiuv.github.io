{
  "title": "两级积分反馈的系统函数",
  "description": "厦门大学 2020 年 · 第3题(1)（1）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

两积分器输出依次为 \(v,w\)，末端 \(y=w-v\)，首节点由输入、负三倍第一状态及负二反馈相加，求 \(H\)。

<div class="solve-flow" aria-label="推导顺序"><span>标出两积分节点</span><span>辨认回送位置</span><span>消去中间量</span></div>

## 原理与推导

假定负二支路取第二积分器输出 \(w\)。此时 \(sV=F-3V-2W\)，\(sW=V\)。用 \(V=sW\) 消元，输出为 \((1-s)W\)。

\[
H=\frac{1-s}{s^2+3s+2}
\]

## 结论与核对

原图回线画在末加法器下方，若取总输出 \(y\) 反馈，应改成 \(sV=F-3V-2Y\)，得到 \((1-s)/(s^2+s+2)\)。反馈取点决定一次项系数。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-06/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-07b/)
