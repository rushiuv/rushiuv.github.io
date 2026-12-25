{
  "title": "衰减输入引入第三个极点",
  "description": "西安邮电大学 2021 · 第五题(4) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题(4)

某连续时间系统的系统函数

\[
H(s)=\frac{2s+1}{s^2+3s+2}
\]

（1）画出该系统的信号流图。

（2）求该系统的单位冲激响应 \(h(t)\)。

（3）求该系统的阶跃响应 \(g(t)\)。

（4）当输入

\[
f(t)=2e^{-3t}\varepsilon(t)
\]

 时，求该系统的零状态响应 \(y_{zs}(t)\)。

（5）判断该系统的稳定性，并写出该系统的微分方程。

**本题各问**　[为二阶系统安排积分器](/wiki/basics/signal-processing/paper-24-30/)　·　[从两个极点求冲激响应](/wiki/basics/signal-processing/paper-24-31/)　·　[阶跃响应的终值校验](/wiki/basics/signal-processing/paper-24-32/)　·　**衰减输入引入第三个极点**　·　[连续系统的稳定性检验](/wiki/basics/signal-processing/paper-24-34/)　·　[从传递函数写微分模型](/wiki/basics/signal-processing/paper-24-35/)

## 解题过程

**本问**　衰减输入引入第三个极点

因果

\[
H=(2s+1)/[(s+1)(s+2)]
\]

输入 \(2e^{-3t}u(t)\)，求零状态输出。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　输入谱 \(2/(s+3)\)，乘系统函数后出现三个简单极点。

**第 3 步**　依次在负一、负二、负三处求留数，得到负一、六、负五。

## 作答

\[
y_{zs}=(-e^{-t}+6e^{-2t}-5e^{-3t})u(t).
\]

 起始值相消为零，初始斜率为四，与输入初值乘冲激响应初值相符。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-32/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-34/)
