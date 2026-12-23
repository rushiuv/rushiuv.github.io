{
  "title": "负反馈传递函数还原微分方程",
  "description": "海南大学 2021 · 信号与系统 · 题册第 55 页 · 原题 八2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

前向通道 \(G=(s+4)/[(s+1)(s+2)]\)、反馈通道 \(B=1/(s+3)\)，求从输入 \(f\) 到前向输出 \(y_1\) 的微分方程。

<div class="solve-flow" aria-label="推导顺序"><span>列闭环比值</span><span>清除分母</span><span>还原微分算子</span></div>

## 原理与推导

负反馈给 \(Y_1/F=G/(1+GB)\)。分母为 \((s+1)(s+2)(s+3)+(s+4)\)，分子为 \((s+3)(s+4)\)。展开后依次用微分算子代替 \(s\)。

## 结论与核对

\[
y_1'''+6y_1''+12y_1'+10y_1=f''+7f'+12f
\]

最高阶相差 1，符合前向通道整体的相对阶次。

---

海南大学 2021 · 信号与系统 · 题册第 55 页 · 原题 八2 · 条件重述。本卷参考解见答案册 PDF 第 58–61 页。

[← 上一问](/wiki/basics/signal-processing/paper-11-30/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-32/)
