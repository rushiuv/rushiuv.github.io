{
  "title": "冲激和门函数的累积图",
  "description": "华北电力大学 2021 · 第四题第1小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第1小题(2)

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

**本题各问**　[逆向恢复门函数与冲激](/wiki/basics/signal-processing/paper-12-29/)　·　**冲激和门函数的累积图**　·　[移位与累积并联的卷积](/wiki/basics/signal-processing/paper-12-31/)

## 解题过程

**本问**　冲激和门函数的累积图

给

\[
x(5-2t)=g_1(t-2)+\delta(t-3.5)
\]

\(g_1\) 为居中单位门。画从负无穷到当前的积分。

**第 1 步**　令原自变量为 \(v=5-2t\)，反解得 \(t=(5-v)/2\)。居中门的端点 1.5 与 2.5 分别变为 2 与 0，冲激中心 3.5 变为负二。

\[
\delta((5-v)/2-3.5)=2\delta(v+2)
\]

因此原信号包含面积为 2 的冲激与面积为 2 的矩形。

**第 2 步**　还原得负二处面积二的冲激和零至二的单位矩形。

**第 3 步**　冲激使积分一次跳高二，矩形使积分以单位斜率再上升二。

**第 4 步**　记 \(r(t)=tu(t)\)。

![冲激和门函数的累积图](/images/signal819/papers/paper-12-30.svg)

## 作答

\[
I=2u(t+2)+r(t)-r(t-2).
\]

 负二以前为零，负二至零保持二，零至二升至四，之后保持四。负时间初值不能擅自减去二。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-29/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-31/)
