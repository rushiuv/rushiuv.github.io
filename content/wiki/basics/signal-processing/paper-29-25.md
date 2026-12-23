{
  "title": "全响应怎样验算阶跃引起的跳变",
  "description": "中国科学院大学 2021 年 · 第五题第1小题(c)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(r''+3r'+2r=e'+3e\)，输入单位阶跃，初值 \(r(0^-)=1,r'(0^-)=2\)。求完全响应。

<div class="solve-flow" aria-label="推导顺序"><span>保留初值</span><span>加入激励</span><span>合并同极点</span><span>检查跳变量</span></div>

## 原理与推导

初值贡献为 \((s+5)/[(s+1)(s+2)]\)，输入贡献为 \((s+3)/[s(s+1)(s+2)]\)。分解后对应的两个衰减模式各自合并，稳态常数保持。

## 结论与核对

对 \(t\ge0\)，

\[
r(t)=1.5+2e^{-t}-2.5e^{-2t}
\]

起点为 1，右导数为 3。左导数为 2，差值 1 正是阶跃导数的冲激面积。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-24/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-26/)
