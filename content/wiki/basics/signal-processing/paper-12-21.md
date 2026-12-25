{
  "title": "纯延迟系统的冲激响应",
  "description": "华北电力大学 2021 · 第二题第10小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第10小题

如果一线性时不变系统的输入为 \(f(t)\)，零状态响应为 \(y_{zs}(t)=2f(t-t_0)\)，则该系统的单位冲激响应 \(h(t)\) 为＿＿。

## 解题过程

LTI 系统零状态输出 \(2f(t-t_0)\)，求单位冲激响应。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　令输入直接等于 \(\delta(t)\)，输出便给出 \(h\)。

**第 3 步**　也可将任意信号与移位冲激卷积，冲激抽取 \(f(t-t_0)\)，外部增益保留。

## 作答

\[
h(t)=2\delta(t-t_0).
\]

 延迟量决定位置，倍率决定面积。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-20/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-22/)
