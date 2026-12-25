{
  "title": "零状态响应中的三种指数",
  "description": "长安大学 2021 · 第四题第5小题(2b) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第5小题(2b)

已知某 LTI 系统函数 \(H(s)\) 有如下关系

\[
H(s)=\frac{s+4}{s^2+5s+6}
\]

（1）画出该系统信号流图。

（2）当

\[
f(t)=e^{-t}\varepsilon(t)
\]

\[
y(0_+)=y'(0_+)=2
\]

 时，求系统的零输入响应和零状态响应。

**本题各问**　[从积分器反馈环消去状态](/wiki/basics/signal-processing/paper-27-37/)　·　[从总初值扣除受迫响应的初始斜率](/wiki/basics/signal-processing/paper-27-38/)　·　**零状态响应中的三种指数**

## 解题过程

**本问**　零状态响应中的三种指数

系统 \(H=(s+4)/[(s+2)(s+3)]\)，输入 \(e^{-t}u(t)\)，总初值和初斜率均为 2。求零状态分量。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　只考虑输入激发的部分，\(Y_{zs}=H/(s+1)\)。

**第 3 步**　在 \(-1,-2,-3\) 处分别去掉对应的一次因子并代入，得到留数 \(3/2,-2,1/2\)。

## 作答

\[
y_{zs}=(1.5e^{-t}-2e^{-2t}+0.5e^{-3t})u(t)
\]

系数和为零，右导数为 1，与总响应的初值不同。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-38/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)
