{
  "title": "两拍矩形输入经过并联再延迟",
  "description": "西安理工大学 2020 · 第8题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第8题

如图 6 所示的复合系统由 3 个子系统组成。已知各子系统的单位序列响应及系统函数分别为

\[
h_1(k)=\varepsilon(k)
\]

\[
H_2(z)=\frac z{z+1}
\]

\(H_3(z)=\frac1z\)。求输入

\[
f(k)=\varepsilon(k)-\varepsilon(k-2)
\]

 时的零状态响应 \(y_{zs}(k)\)。

![题图](/images/signal819/diagrams/23-13.svg)

## 解题过程

\(h_1[k]=u[k]\)，\(H_2=z/(z+1)\)，两者并联求和后过 \(H_3=1/z\)。输入 \(u[k]-u[k-2]\)，求零状态输出。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　令 \(q=z^{-1}\)，并联系统为

\[
1/(1-q)+1/(1+q)=2/(1-q^2)
\]

**第 3 步**　输入只有两拍非零，变换是 \(1+q\)，正好约去交替因子。

**第 4 步**　最后再乘一级延迟 \(q\)。

## 作答

\[
Y=2q/(1-q),\qquad y[k]=2u[k-1]
\]

首拍尚未传到输出，下一拍起恒为 2。

---

[← 上一问](/wiki/basics/signal-processing/paper-23-12/)　[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)
