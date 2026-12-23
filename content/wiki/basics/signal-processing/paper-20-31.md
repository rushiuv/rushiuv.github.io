{
  "title": "接通余弦后的持续振荡",
  "description": "四川大学 2020 年 · 第五题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(H=2s/(s^2+2s+3)\)，输入 \(\cos(3t)u(t)\)，求稳态部分。

<div class="solve-flow" aria-label="推导顺序"><span>检查稳定</span><span>代入角频率</span><span>取复指数实部</span></div>

## 原理与推导

极点实部均为 −1，因接通而产生的自然模式会衰减。直接代入 \(s=j3\) 得 \(6j/(-6+6j)=(1-j)/2\)。取它与 \(e^{j3t}\) 乘积的实部。

## 结论与核对

\[
y_{st}(t)=\tfrac12(\cos3t+\sin3t)
\]

这是长期保留部分，不要求它在零时刻单独满足初始条件。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-30/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-32/)
