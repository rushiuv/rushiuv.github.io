{
  "title": "公共积分器后的两条支路",
  "description": "华北电力大学 2021 · 第二题第7小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第7小题

某线性时不变系统如图，已知其子系统分别为

\[
h_1(t)=\varepsilon(t)
\]

、\(h_2(t)=2\delta(t-2)\)、

\[
h_3(t)=e^{-2t}\varepsilon(t)
\]

则该系统的单位冲激响应 \(h(t)\) 为＿＿。

![题图](/images/signal819/diagrams/12-18.svg)

## 解题过程

公共冲激响应 \(u(t)\) 之后，一路直达，另一路串联 \(2\delta(t-2)\) 和 \(e^{-2t}u(t)\)，两路相加，求总响应。

**第 1 步**　先写公共积分器后的并联结构。

\[
H(s)=\frac1s\left(1+\frac{2e^{-2s}}{s+2}\right)
\]

利用

\[
2/[s(s+2)]=1/s-1/(s+2)
\]

仅将第二条支路的结果延迟两秒。

**第 2 步**　直达支路给阶跃。

**第 3 步**　另一路先对衰减指数从零积分得到 \((1-e^{-2t})/2\)，再延迟两秒并乘二。

## 作答

\[
h=u(t)+(1-e^{-2(t-2)})u(t-2).
\]

 开始两秒输出为一，最后趋向二，支路不能漏掉公共积分器。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-17/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-19/)
