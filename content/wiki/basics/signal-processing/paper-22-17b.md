{
  "title": "初始松弛时为何仍有自由项",
  "description": "武汉理工大学 2021 年 · 第五题(2)（2）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统 \(H=2(s-1)/[(s+1)(s+2)]\)，初态为零，送入单位阶跃。求响应中的自由部分。

<div class="solve-flow" aria-label="推导顺序"><span>找系统极点</span><span>求对应留数</span><span>齐次项衰减</span></div>

## 原理与推导

自由项由系统特征根决定，分别为负一和负二。阶跃输出变换 \(H/s\) 在这两个极点的留数分别为四与负三。

\[
r_h=(4e^{-t}-3e^{-2t})u(t)
\]

## 结论与核对

自由项在正时间满足齐次方程并逐渐衰减。零初态排除了零输入响应，却不能阻止阶跃开启激励系统的自然模态。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-17/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-17c/)
