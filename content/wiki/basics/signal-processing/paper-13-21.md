{
  "title": "三阶系统的零状态响应",
  "description": "华南理工大学 2021 · 第九题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第九题(1)

已知连续 LTI 系统 \(S\)，其微分方程为

\[
y'''(t)+6y''(t)+11y'(t)+6y(t)=x(t)
\]

（1）求输入为 \(x(t)=e^{-4t}u(t)\) 时的零状态响应 \(y_{zs}(t)\)。

（2）已知 \(y(0_-)=1\)，\(y'(0_-)=-1\)，\(y''(0_-)=1\)，求零输入响应 \(y_{zi}(t)\)。

（3）已知输入

\[
x(t)=4e^{-4(t+1)}u(t-1)
\]

初始条件保持不变，求系统的全响应 \(y(t)\)。

（4）判断系统 \(S\) 的稳定性。

**本题各问**　**三阶系统的零状态响应**　·　[初始条件只激发一个模态](/wiki/basics/signal-processing/paper-13-22/)　·　[延迟输入时初始响应不能跟着平移](/wiki/basics/signal-processing/paper-13-23/)　·　[三阶因果系统的稳定性](/wiki/basics/signal-processing/paper-13-24/)

## 解题过程

**本问**　三阶系统的零状态响应

\[
y^{(3)}+6y''+11y'+6y=x
\]

初态为零，输入 \(e^{-4t}u(t)\)，求输出。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　分母因式为 \((s+1)(s+2)(s+3)\)，再乘输入变换得到第四个极点负四。

**第 3 步**　分别遮去各因子后代入极点得留数 \(1/6,-1/2,1/2,-1/6\)。

**第 4 步**

\[
y_{zs}=\tfrac16e^{-t}(1-e^{-t})^3u(t)
\]

## 作答

展开即四个衰减指数。零点附近首项为 \(t^3/6\)，与输出及前两阶导数初值全零相符。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-20/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-22/)
