{
  "title": "恒定输入对应的强迫项",
  "description": "武汉理工大学 2021 年 · 第五题(2)（3）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

初始松弛系统 \(H=2(s-1)/[(s+1)(s+2)]\)，输入单位阶跃，求强迫响应。

<div class="solve-flow" aria-label="推导顺序"><span>恒定激励</span><span>原点留数</span><span>负单位强迫项</span></div>

## 原理与推导

阶跃在正时间恒为一，带来位于原点的输入极点。系统在原点没有极点，故强迫项为常数。其系数由 \(H(s)/s\) 在原点的留数给出。

\[
H(0)=\frac{2(-1)}{1\cdot2}=-1
\]

## 结论与核对

因此强迫项为 \(-u(t)\)。启动时总响应还包含衰减项，不能把这个稳态常数当成全程输出。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-17b/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-18/)
