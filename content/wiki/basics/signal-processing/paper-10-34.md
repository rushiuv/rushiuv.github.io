{
  "title": "输入与系统极点重合",
  "description": "国防科技大学 2021 · 第四题第4小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第四题第4小题

一个连续时间线性时不变系统的单位冲激响应为 \(g(t)=e^tu(t)\)。

（1）该系统是否为稳定系统？说明理由。

（2）该系统增加一个反馈环节，如下图所示，其中 \(K\) 为反馈支路的系数，求新系统的系统函数 \(H(s)\)。

（3）为使新系统稳定，\(K\) 应如何取值？

（4）取 \(K=2\)，当输入信号 \(x(t)=e^{-t}u(t)\) 时，求新系统零状态响应。

![题图](/images/signal819/diagrams/10-31.svg)

**本题各问**　[右边增长指数的稳定性](/wiki/basics/signal-processing/paper-10-31/)　·　[负反馈将极点移到哪里](/wiki/basics/signal-processing/paper-10-32/)　·　[稳定所需的最小反馈条件](/wiki/basics/signal-processing/paper-10-33/)　·　**输入与系统极点重合**

## 解题过程

**本问**　输入与系统极点重合

前向 \(g=e^tu(t)\)，负反馈 \(K=2\)，输入 \(e^{-t}u(t)\)，求零状态响应。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　反馈使闭环极点移到负一，恰好与输入变换极点相同。

**第 3 步**　二者相乘得 \(Y=1/(s+1)^2\)。

**第 4 步**　卷积时两指数的自变量互补，乘积恒为 \(e^{-t}\)。

**第 5 步**

\[
y(t)=u(t)\int_0^te^{-t}d\tau=te^{-t}u(t)
\]

## 作答

输出先升后降，在一秒处取峰值 \(1/e\)。重极点使指数前多一个时间因子。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-33/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-35/)
