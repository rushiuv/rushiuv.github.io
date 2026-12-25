{
  "title": "单侧矩形谱的变量辨析",
  "description": "南昌大学 2021 · 第一题第9小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第9小题

已知

\[
F(j\omega)=[u(\omega)-u(\omega-2)]e^{-j2t}
\]

求 \(f(t)=\)＿＿。

## 解题过程

给定

\[
F(j\omega)=[u(\omega)-u(\omega-2)]e^{-j2t}
\]

求时域信号。末因子按频率变量 \(e^{-j2\omega}\) 解读。

**第 1 步**　采用角频率表示时，连续傅里叶逆变换为

\[
x(t)=\frac1{2\pi}\int_{-\infty}^{\infty}X(j\omega)e^{j\omega t}d\omega
\]

分段谱按非零区间分别积分，冲激谱线则按面积直接抽取对应复指数。

**第 2 步**　原式把时间写进了单变量频谱，需先说明假设。

**第 3 步**　矩形中心一，半宽一。

**第 4 步**　将 \(v=\omega-1\) 代入逆变换，积分核为 \(e^{j(v+1)(t-2)}\)。

**第 5 步**

\[
f(t)=\frac{e^{j(t-2)}}{\pi}\frac{\sin(t-2)}{t-2}
\]

## 作答

在 \(t=2\) 处连续延拓为 \(1/\pi\)。若末因子本意是常数相位，则只能整体乘该常数，不能推断延迟。

---

[← 上一问](/wiki/basics/signal-processing/paper-16-08/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-10/)
