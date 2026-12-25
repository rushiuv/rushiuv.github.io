{
  "title": "给了阶跃响应怎么求零状态输出",
  "description": "重庆邮电大学 2021 · 第6题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第6题

已知某离散 LTI 系统的单位阶跃响应

\[
g(k)=(0.5)^k\varepsilon(k)
\]

求当激励

\[
f(k)=(0.25)^k\varepsilon(k)
\]

 时，系统的零状态响应。

## 解题过程

离散 LTI 系统的阶跃响应 \(g[k]=0.5^ku[k]\)，输入 \(f[k]=0.25^ku[k]\)，求零状态输出。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　单位样值等于相邻阶跃之差，故要先把阶跃响应差分。

**第 3 步**　令 \(q=z^{-1}\)，有 \(H=(1-q)/(1-0.5q)\)。

**第 4 步**　乘上输入的变换再部分分解。

**第 5 步**

\[
Y=\frac{3}{1-0.25q}-\frac{2}{1-0.5q}
\]

## 作答

\[
y[k]=(3\cdot0.25^k-2\cdot0.5^k)u[k]
\]

首拍为 1，第二拍为负 0.25。直接把阶跃响应当作冲激响应会丢掉差分因子。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-06/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-08/)
