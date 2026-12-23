{
  "title": "由全响应识别反馈系数",
  "description": "西南交通大学 2021 年 · 第五题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

入口等于 \(f\) 加两级积分输出分别乘 \(a,b\)，最终输出取入口加二级的三倍。\(f=e^{-2t}u(t)\) 时全响应为 \((3e^{-t}-7e^{-2t}+7e^{-3t})u(t)\)，求 \(a,b\)。

<div class="solve-flow" aria-label="推导顺序"><span>取出输入模式</span><span>识别自然模式</span><span>展开特征式</span></div>

## 原理与推导

框图给分母 \(s^2-as-b\)。输入只有 −2 对应的指数，输出中额外出现 −1、−3 两个自然模式，因此系统二阶特征式必为 \((s+1)(s+3)\)。初态不明时不能直接用全响应除输入。

## 结论与核对

比较 \(s^2+4s+3\) 得 \(a=-4,b=-3\)。两个反馈支路画为相加，负号由系数本身提供。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-27/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-29/)
