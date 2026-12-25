{
  "title": "用频率响应求稳态余弦",
  "description": "南昌大学 2021 · 第17题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第17题(2)

已知

\[
H(s)=\frac{s+1}{s^2+5s+6}
\]

\[
y(0_-)=y'(0_-)=1
\]

（1）求零输入 \(y_{zi}(t)\)。

（2）若输入信号 \(f(t)=5\cos t\,u(t)\)，求零状态 \(y_{zs}(t)\) 的稳定响应。

**本题各问**　[二阶系统的零输入初值匹配](/wiki/basics/signal-processing/paper-16-21/)　·　**用频率响应求稳态余弦**

## 解题过程

**本问**　用频率响应求稳态余弦

\(H=(s+1)/[(s+2)(s+3)]\)，输入 \(5\cos t\,u(t)\)，求零状态响应中的稳态部分。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　极点负二和负三带来的启动项最终衰减。

**第 3 步**　剩下的余弦只受角频率一处复增益影响。

**第 4 步**

\[
H(j)=\frac{1+j}{(2+j)(3+j)}=\frac15
\]

## 作答

稳态输出为 \(\cos t\)。相位不变，幅度缩为五分之一。完整零状态输出还包含 \(2e^{-2t}-3e^{-3t}\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-16-21/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-23/)
