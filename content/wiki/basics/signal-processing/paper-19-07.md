{
  "title": "二级积分器的反馈取点辨析",
  "description": "厦门大学 2020 年 · 第3题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

两串联积分器输出记为 \(v,w\)。输出 \(y=w-v\)。首节点输入含 \(f-3v\) 及图中标负二的回送，求 \(H,h\)。

<div class="solve-flow" aria-label="推导顺序"><span>标记积分节点</span><span>核对反馈起点</span><span>消去中间量</span></div>

## 原理与推导

假定负二支路取第二积分器输出 \(w\)，则 \(sv=f-3v-2w,sw=v\)。消元得 \(H=(1-s)/[(s+1)(s+2)]\)，故

\[
h=(2e^{-t}-3e^{-2t})u(t)
\]

## 结论与核对

图中回线画在末加法器下端。若取实际输出 \(y\) 回送，须改成 \(sv=f-3v-2y\)，此时 \(H=(1-s)/(s^2+s+2)\)。令 \(b=\sqrt7/2\)，对应 \(h=e^{-t/2}[-\cos(bt)+3\sin(bt)/\sqrt7]u(t)\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-06/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-08/)
