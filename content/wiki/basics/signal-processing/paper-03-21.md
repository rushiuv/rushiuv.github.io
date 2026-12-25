{
  "title": "延迟一秒的指数输入",
  "description": "北京交通大学 2017 · 第三题第1小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第1小题(2)

描述某因果连续时间 LTI 系统的微分方程为

\[
y''(t)-3y'(t)+2y(t)=2x'(t)+3x(t)
\]

其中 \(t\ge0\)。已知输入信号

\[
x(t)=e^{-3(t-1)}u(t-1)
\]

初始状态 \(y(0^-)=1\)、\(y'(0^-)=3\)，试求该系统的零输入响应 \(y_{zi}(t)\) 和零状态响应 \(y_{zs}(t)\)。

**本题各问**　[初始储能引起的两种增长](/wiki/basics/signal-processing/paper-03-20/)　·　**延迟一秒的指数输入**

## 解题过程

**本问**　延迟一秒的指数输入

因果系统 \(y''-3y'+2y=2x'+3x\) 输入 \(e^{-3(t-1)}u(t-1)\)，求零状态响应。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　将初值清零，输入的延迟产生 \(e^{-s}\)。

**第 3 步**　先处理无延迟部分

\[
e^sY_{zs}=\frac{2s+3}{(s-1)(s-2)(s+3)}.
\]

 分别乘对应因子并代入极点，留数是 \(-5/4,7/5,-3/20\)。

**第 4 步**　令 \(v=t-1\)，整段波形右移。

## 作答

\[
y_{zs}=u(v)(-5e^v/4+7e^{2v}/5-3e^{-3v}/20).
\]

 三项起值相加为零，初始斜率为二，吻合输入导数的冲激作用。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-20/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-22/)
