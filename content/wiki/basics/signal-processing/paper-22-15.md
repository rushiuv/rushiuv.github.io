{
  "title": "宽度不同的矩形串联",
  "description": "武汉理工大学 2021 年 · 第四题(b)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(h_1=u(t-1)-u(t-3)\)，\(h_2=u(t)-u(t-1)\)，求串联冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>一秒进入</span><span>二至三秒平台</span><span>四秒退出</span></div>

## 原理与推导

卷积值为 \([1,3]\) 与 \([t-1,t]\) 的重叠长度。依次经历刚接触、完全覆盖短窗、退出。令 \(p(t)=tu(t)\)。

\[
h_b=p(t-1)-p(t-2)-p(t-3)+p(t-4)
\]

## 结论与核对

折点为 \((1,0),(2,1),(3,1),(4,0)\)，其余为零。梯形面积二等于两矩形面积的乘积。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-14/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-16/)
