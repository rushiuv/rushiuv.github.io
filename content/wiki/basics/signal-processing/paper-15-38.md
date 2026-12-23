{
  "title": "相同初态下相减提取阶跃响应",
  "description": "陆军工程大学 2021 年 · 第四题第6小题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

同初态下，单位和双倍阶跃对应全响应 \((2^n+2\cdot3^n)u[n]\)、\((2^n+3^{n+1})u[n]\)。求单位阶跃零状态响应。

<div class="solve-flow" aria-label="推导顺序"><span>同初态两实验</span><span>后者减前者</span><span>保留一次阶跃</span></div>

## 原理与推导

将两次实验分别写成 \(a+g\) 和 \(a+2g\)，初态产生的 \(a\) 相同。第二次减第一次恰好保留一个单位激励的结果。

## 结论与核对

\[
g[n]=3^nu[n].
\]

 在零拍，全响应从三变四，差为一，与结果吻合。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-37/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-39/)
