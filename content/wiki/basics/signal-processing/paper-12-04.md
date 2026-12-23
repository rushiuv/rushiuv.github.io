{
  "title": "虚轴与收敛域的位置",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 56 页 · 原题 一4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

右边信号的拉氏变换依次为 \(1/s,1,1/(s+2),1/(s-2)\)，哪项不存在傅里叶变换？

<div class="solve-flow" aria-label="推导顺序"><span>标出右边域</span><span>检查虚轴</span><span>排除指数增长</span></div>

## 原理与推导

最后一项对应 \(e^{2t}u(t)\)，收敛域 \(\Re s>2\)，虚轴在外，信号指数增长。其余三项对应阶跃、冲激和衰减指数，前两者可按广义函数处理。

## 结论与核对

按广义傅里叶变换选 D。仅按普通绝对收敛积分，阶跃也不满足条件，必须说明所用约定。

---

华北电力大学 2021 · 信号与系统 · 题册第 56 页 · 原题 一4 · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-03/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-05/)
