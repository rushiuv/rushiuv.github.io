{
  "title": "输入极点与系统零点相消",
  "description": "陆军工程大学 2021 · 第四题第7小题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第7小题(3)

某二阶因果线性时不变离散系统，其系统函数的零极点分布如图 12 所示，已知 \(h(\infty)=3\)。

（1）写出系统函数 \(H(z)\) 的表达式。（2）写出该系统的差分方程。（3）求激励 \(x(n)=2(-0.5)^nu(n)\) 通过该系统所产生的零状态响应 \(y_{zs}(n)\)。

![题图](/images/signal819/diagrams/15-40.svg)

**本题各问**　[用零极点与终值确定系统增益](/wiki/basics/signal-processing/paper-15-40/)　·　[由严格真分式读取输入滞后](/wiki/basics/signal-processing/paper-15-41/)　·　**输入极点与系统零点相消**

## 解题过程

**本问**　输入极点与系统零点相消

因果

\[
H=(z+1/2)/[(z-1)(z-1/2)]
\]

输入 \(2(-1/2)^nu[n]\)，求零状态输出。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　输入谱为 \(2z/(z+1/2)\)，相乘后负半处因子消失。

**第 3 步**　余下 \(2z/[(z-1)(z-1/2)]\)，可拆为 \(4z/(z-1)-4z/(z-1/2)\)。

## 作答

\[
y_{zs}=4(1-2^{-n})u[n].
\]

 零拍为零，下一拍为二，符合输入延迟一拍才抵达的结构。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-41/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)
