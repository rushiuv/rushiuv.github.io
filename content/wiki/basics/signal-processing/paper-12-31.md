{
  "title": "移位与累积并联的卷积",
  "description": "华北电力大学 2021 · 第四题第1小题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第1小题(3)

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

**本题各问**　[逆向恢复门函数与冲激](/wiki/basics/signal-processing/paper-12-29/)　·　[冲激和门函数的累积图](/wiki/basics/signal-processing/paper-12-30/)　·　**移位与累积并联的卷积**

## 解题过程

**本问**　移位与累积并联的卷积

已知

\[
x(5-2t)=g_1(t-2)+\delta(t-3.5)
\]

\(g_1\) 为居中单位门。求 \(x*[\delta(t-2)+u(t)]\)。

**第 1 步**　令原自变量为 \(v=5-2t\)，反解得 \(t=(5-v)/2\)。居中门的端点 1.5 与 2.5 分别变为 2 与 0，冲激中心 3.5 变为负二。

\[
\delta((5-v)/2-3.5)=2\delta(v+2)
\]

因此原信号包含面积为 2 的冲激与面积为 2 的矩形。

**第 2 步**　还原原信号为

\[
2\delta(t+2)+u(t)-u(t-2)
\]

**第 3 步**　延迟支路将冲激移至零、门移至二至四。

**第 4 步**　阶跃支路给出累积面积，令 \(r=tu(t)\)，有

\[
I=2u(t+2)+r(t)-r(t-2)
\]

## 作答

\[
y=2\delta(t)+u(t-2)-u(t-4)+I(t).
\]

 四秒后只剩累积值四，可用来检查支路系数。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-30/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-32/)
