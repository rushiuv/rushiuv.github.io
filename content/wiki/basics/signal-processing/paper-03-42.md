{
  "title": "从线性和时不变性推出卷积",
  "description": "北京交通大学 2017 · 第四题第3小题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第四题第3小题(2)

已知某连续时间 LTI 系统的输入信号为 \(x(t)\)，系统的单位冲激响应为 \(h(t)\)。

（1）试写出利用单位冲激信号 \(\delta(t)\) 的加权叠加表示信号 \(x(t)\) 的表达式。

（2）利用信号表示和系统的线性非时变特性，由时域推导输入 \(x(t)\)、系统冲激响应 \(h(t)\) 和零状态响应 \(y(t)\) 三者之间的关系。

**本题各问**　[把任意波形拆成冲激](/wiki/basics/signal-processing/paper-03-41/)　·　**从线性和时不变性推出卷积**

## 解题过程

**本问**　从线性和时不变性推出卷积

连续时间 LTI 系统的单位冲激响应为 \(h(t)\)。从时域说明输入 \(x(t)\) 与零状态输出的关系。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　将输入写成移位冲激的加权积分。

**第 3 步**　时不变性保证 \(\delta(t-\tau)\) 的响应为 \(h(t-\tau)\)，线性使每份权重原封不动保留，满足交换条件时将所有响应相加。

**第 4 步**

\[
y(t)=\int_{-\infty}^{\infty}x(\tau)h(t-\tau)d\tau.
\]

## 作答

这就是 \(x*h\)。若系统因果，晚于 \(t\) 的输入不参与当前输出。非零初态产生的自由响应还应单独加入。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-41/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)
