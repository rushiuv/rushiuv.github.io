{
  "title": "阶跃驱动二阶系统的零状态项",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 四2(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

设 \(y''+3y'+2y=f'+4f\)，输入 \(f=u\)，求零状态部分。

<div class="solve-flow" aria-label="推导顺序"><span>清零储能</span><span>乘阶跃谱</span><span>三个留数</span></div>

## 原理与推导

仅保留输入，零初态系统函数为 \((s+4)/[(s+1)(s+2)]\)。再乘阶跃谱 \(1/s\)，分别在零、负一、负二处取留数。

\[
Y_{zs}=\frac2s-\frac3{s+1}+\frac1{s+2}.
\]

## 结论与核对

\[
y_{zs}=(2-3e^{-t}+e^{-2t})u(t).
\]

 初值为零，右导数一，稳态值二，恰好与直流增益吻合。

---

华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 四2(2) · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-32/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-34/)
