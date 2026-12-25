{
  "title": "逆向恢复门函数与冲激",
  "description": "华北电力大学 2021 · 第四题第1小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第1小题(1)

某信号

\[
x(5-2t)=g_1(t-2)+\delta(t-3.5)
\]

（1）画出 \(x(t)\) 的波形图。

（2）画出

\[
\int_{-\infty}^t x(\tau)d\tau
\]

 的波形。

（3）求出

\[
y(t)=x(t)*[\delta(t-2)+\varepsilon(t)]
\]

**本题各问**　**逆向恢复门函数与冲激**　·　[冲激和门函数的累积图](/wiki/basics/signal-processing/paper-12-30/)　·　[移位与累积并联的卷积](/wiki/basics/signal-processing/paper-12-31/)

## 解题过程

**本问**　逆向恢复门函数与冲激

已知

\[
x(5-2t)=g_1(t-2)+\delta(t-3.5)
\]

其中 \(g_1\) 为居中单位宽、单位高门函数，画原波形。

**第 1 步**　令原自变量为 \(v=5-2t\)，反解得 \(t=(5-v)/2\)。居中门的端点 1.5 与 2.5 分别变为 2 与 0，冲激中心 3.5 变为负二。

\[
\delta((5-v)/2-3.5)=2\delta(v+2)
\]

因此原信号包含面积为 2 的冲激与面积为 2 的矩形。

**第 2 步**　令 \(v=5-2t\)。

**第 3 步**　矩形的两端 \(1.5,2.5\) 对应 \(v=2,0\)。

**第 4 步**　冲激变为

\[
\delta(-(v+2)/2)=2\delta(v+2)
\]

![逆向恢复门函数与冲激](/images/signal819/papers/paper-12-29.svg)

## 作答

\[
x(t)=u(t)-u(t-2)+2\delta(t+2).
\]

 在负二处标面积二的箭头，零至二画高一矩形。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-28/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-30/)
