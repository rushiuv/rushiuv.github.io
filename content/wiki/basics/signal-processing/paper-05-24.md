{
  "title": "识别低通核的导数",
  "description": "电子科技大学 2021 · 信号与系统 · 题册第 33 页 · 原题 八2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(h(t)=(4\pi t\cos4\pi t-\sin4\pi t)/(\pi t^2)\) 的频率响应。

<div class="solve-flow" aria-label="推导顺序"><span>识别商导数</span><span>矩形通带</span><span>乘微分因子</span></div>

## 原理与推导

分子的结构来自商求导。写成 \(h(t)=d[\sin(4\pi t)/(\pi t)]/dt\) 后，方括号对应截止角频率 \(4\pi\) 的单位高度矩形低通。微分在频域相当于乘 \(j\omega\)。

## 结论与核对

\[
H(j\omega)=j\omega[u(\omega+4\pi)-u(\omega-4\pi)]
\]

带内表现为微分器，带外为零。直流增益为零，与冲激响应为奇函数相符。

---

电子科技大学 2021 · 信号与系统 · 题册第 33 页 · 原题 八2 · 条件重述。本卷参考解见答案册 PDF 第 26–29 页。

[← 上一问](/wiki/basics/signal-processing/paper-05-23/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-25/)
