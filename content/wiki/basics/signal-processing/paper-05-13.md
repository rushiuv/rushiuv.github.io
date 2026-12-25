{
  "title": "两只不同宽度矩形的卷积梯形",
  "description": "电子科技大学 2021 · 第三题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题

已知 \(x(t)=u(t+2)-u(t-2)\)，

\[
y(t)=x(2-2t)*x(\frac t2+1)
\]

计算 \(y(t)\) 的解析表达式，并画出 \(y(t)\) 的波形。

## 解题过程

\(x(t)=u(t+2)-u(t-2)\)，求 \(x(2-2t)*x(t/2+1)\) 的波形和解析式。

**第 1 步**　解两个矩形的非零条件。

\[
-2\le2-2t<2,\qquad -2\le t/2+1<2
\]

忽略孤立端点，两段分别在 0 到 2、负六到二内。端点两两相加得负六、负四、二、四，决定梯形的四个拐点。

**第 2 步**　解两个矩形的非零条件得区间 \([0,2]\) 与 \([-6,2]\)。

**第 3 步**　卷积就是第一个区间与 \([t-2,t+6]\) 的重叠长度。

**第 4 步**　初触在 −6，至 −4 时短矩形被完全覆盖，至 2 时开始离开，4 时完全分离。

![两只不同宽度矩形的卷积梯形](/images/signal819/papers/paper-05-13.svg)

## 作答

依次连接

\[
(-6,0),(-4,2),(2,2),(4,0)
\]

三段函数依次为 \(t+6,2,4-t\)，其余为零。面积为 16，与两矩形面积之积一致。

---

[← 上一问](/wiki/basics/signal-processing/paper-05-12/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-14/)
