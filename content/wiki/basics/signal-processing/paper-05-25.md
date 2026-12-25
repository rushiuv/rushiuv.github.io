{
  "title": "带限微分器输出只剩哪个谐波",
  "description": "电子科技大学 2021 · 第八题第3小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第八题第3小题

连续时间线性时不变系统的单位冲激响应为

\[
h(t)=\frac{4\pi t\cos4\pi t-\sin4\pi t}{\pi t^2}
\]

系统输入信号

\[
x(t)=\sum_{n=-\infty}^\infty\delta(t-\frac23n)
\]

（1）求 \(x(t)\) 的傅里叶级数表达式。

（2）计算系统的频率响应 \(H(j\omega)\)。

（3）求系统的零状态响应 \(y_{zs}(t)\)。

**本题各问**　[周期冲激列的每条谐波为何等高](/wiki/basics/signal-processing/paper-05-23/)　·　[识别低通核的导数](/wiki/basics/signal-processing/paper-05-24/)　·　**带限微分器输出只剩哪个谐波**

## 解题过程

**本问**　带限微分器输出只剩哪个谐波

周期 \(2/3\) 秒的单位冲激列经过截止角频率 \(4\pi\)、带内增益 \(j\omega\) 的滤波器，求零状态响应。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　输入谐波频率为 \(3\pi k\)，系数都为 \(3/2\)。

**第 3 步**　通带内只容许 \(k=-1,0,1\)，直流又被微分消去。

**第 4 步**　两项相加为

\[
\tfrac32j3\pi(e^{j3\pi t}-e^{-j3\pi t})
\]

## 作答

化简为

\[
y(t)=-9\pi\sin(3\pi t)
\]

负号来自两个虚数单位相乘。原冲激列是偶函数，微分后得到奇函数。

---

[← 上一问](/wiki/basics/signal-processing/paper-05-24/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-26/)
