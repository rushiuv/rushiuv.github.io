{
  "title": "带初态的冲激全响应",
  "description": "东北大学 2020 · 信号与系统 · 题册第 36 页 · 原题 四1(2b) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统 \(H=(s^2+s)/(s^2+2s+5)\)，有 \(y(0^-)=0,y'(0^-)=-2\)，输入单位冲激，求全响应。

<div class="solve-flow" aria-label="推导顺序"><span>求自由项</span><span>加入冲激响应</span><span>合并同频项</span></div>

## 原理与推导

保留初态但去掉输入时，齐次响应为 \(-e^{-t}\sin2t\)。初态清零时，冲激激励直接产生 \(h\)。将传递函数拆成 \(1-(s+5)/[(s+1)^2+4]\)，对应直达冲激与负的衰减振荡。

## 结论与核对

\[
y=\delta(t)-e^{-t}(\cos2t+3\sin2t)u(t).
\]

 只有正弦系数被初态改变。给定的是零时刻左侧状态，不能强令冲激过后状态连续。

---

东北大学 2020 · 信号与系统 · 题册第 36 页 · 原题 四1(2b) · 条件重述。本卷参考解见答案册 PDF 第 30–35 页。

[← 上一问](/wiki/basics/signal-processing/paper-06-21/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-23/)
