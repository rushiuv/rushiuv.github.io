{
  "title": "阶跃响应中的自由与强迫项",
  "description": "武汉理工大学 2021 年 · 第五题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

初始松弛系统 \(H=2(s-1)/[(s+1)(s+2)]\)，输入单位阶跃，求零状态、自由和强迫响应。

<div class="solve-flow" aria-label="推导顺序"><span>加入阶跃极点</span><span>分离留数</span><span>按来源分类</span></div>

## 原理与推导

将系统函数乘 \(1/s\)，分别在零、负一、负二处求留数得负一、四、负三。

\[
r_{zs}=(-1+4e^{-t}-3e^{-2t})u(t)
\]

## 结论与核对

自由响应为 \((4e^{-t}-3e^{-2t})u(t)\)，强迫响应为 \(-u(t)\)。初始值零、终值负一，均符合系统约束。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-16/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-18/)
