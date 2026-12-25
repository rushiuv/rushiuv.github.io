{
  "title": "零状态启动时的导数跳变",
  "description": "厦门大学 2020 · 第2题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第2题(2)

已知系统微分方程为

\[
y''(t)+6y'(t)+5y(t)=f'(t)+5f(t)
\]

初始状态 \(y'(0_-)=1\)、\(y(0_-)=0\)，输入信号 \(f(t)=e^{-3t}u(t)\)，用时域方法求系统的零输入响应、零状态响应、全响应、自由响应和强迫响应。

**本题各问**　[零输入时的两种衰减](/wiki/basics/signal-processing/paper-19-02/)　·　**零状态启动时的导数跳变**　·　[叠加初始状态与外部激励](/wiki/basics/signal-processing/paper-19-04/)　·　[自由响应为何含输入启动的模态](/wiki/basics/signal-processing/paper-19-05/)　·　[用待定系数求强迫项](/wiki/basics/signal-processing/paper-19-06/)

## 解题过程

**本问**　零状态启动时的导数跳变

\(y''+6y'+5y=f'+5f\)，\(f=e^{-3t}u(t)\)，求零状态响应。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　初始静止时，写成 \((D+5)[(D+1)y-f]=0\)，方括号的历史为零，故 \(y'+y=f\)。

**第 3 步**　乘积分因子 \(e^t\) 后从零积分。

**第 4 步**

\[
y_{zs}=e^{-t}\int_0^te^{-2v}dv=\tfrac12(e^{-t}-e^{-3t}),\quad t\ge0
\]

## 作答

右导数为一，源自输入跳变产生的冲激。初始静止指零点以前静止。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-02/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-04/)
