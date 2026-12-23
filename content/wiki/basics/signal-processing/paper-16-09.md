{
  "title": "单侧矩形谱的变量辨析",
  "description": "南昌大学 2021 · 信号与系统 · 题册第 73 页 · 原题 一9 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

给定 \(F(j\omega)=[u(\omega)-u(\omega-2)]e^{-j2t}\)，求时域信号。末因子按频率变量 \(e^{-j2\omega}\) 解读。

<div class="solve-flow" aria-label="推导顺序"><span>核对变量</span><span>搬移矩形</span><span>整体延迟</span></div>

## 原理与推导

原式把时间写进了单变量频谱，需先说明假设。矩形中心一，半宽一。将 \(v=\omega-1\) 代入逆变换，积分核为 \(e^{j(v+1)(t-2)}\)。

\[
f(t)=\frac{e^{j(t-2)}}{\pi}\frac{\sin(t-2)}{t-2}
\]

## 结论与核对

在 \(t=2\) 处连续延拓为 \(1/\pi\)。若末因子本意是常数相位，则只能整体乘该常数，不能推断延迟。

---

南昌大学 2021 · 信号与系统 · 题册第 73 页 · 原题 一9 · 条件重述。本卷参考解见答案册 PDF 第 83–88 页。

[← 上一问](/wiki/basics/signal-processing/paper-16-08/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-10/)
