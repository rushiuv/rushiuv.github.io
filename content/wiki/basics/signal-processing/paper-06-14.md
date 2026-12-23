{
  "title": "矩形输入如何复用阶跃测试",
  "description": "东北大学 2020 · 信号与系统 · 题册第 35 页 · 原题 三1(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

同一初态下，阶跃与双倍阶跃的响应在非负时间分别为 \(3e^{-t}+4e^{-2t}\) 和 \(5e^{-t}-3e^{-2t}\)。求输入 \(u(t-1)-u(t-3)\) 的全响应。

<div class="solve-flow" aria-label="推导顺序"><span>两次相减</span><span>提取阶跃核</span><span>两次平移相减</span><span>加回初态</span></div>

## 原理与推导

相减消去初态，得零状态阶跃响应 \(g=(2e^{-t}-7e^{-2t})u(t)\)。用第一组减去 \(g\) 得 \(a=(e^{-t}+11e^{-2t})u(t)\)。两条边沿分别触发一正一负的移位阶跃响应。

## 结论与核对

\[
y_3(t)=a(t)+g(t-1)-g(t-3).
\]

 启动前只剩自由响应。汇编把第一次全响应拿去平移，混入了额外初态。

---

东北大学 2020 · 信号与系统 · 题册第 35 页 · 原题 三1(2) · 条件重述。本卷参考解见答案册 PDF 第 30–35 页。

[← 上一问](/wiki/basics/signal-processing/paper-06-13/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-15/)
