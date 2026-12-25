{
  "title": "阶跃导数对零状态响应的作用",
  "description": "中国科学院大学 2021 · 第五题第1小题(b) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题第1小题(b)

已知

\[
\frac{d^2r(t)}{dt^2}+3\frac{dr(t)}{dt}+2r(t)=\frac{de(t)}{dt}+3e(t)
\]

激励 \(e(t)=u(t)\)，起始状态为 \(r(0_-)=1\)，\(r'(0_-)=2\)。

（1）利用拉氏变换求零输入响应、零状态响应、完全响应。

（2）由零极点指出强迫响应、自由响应。

**本题各问**　[保留初值计算零输入部分](/wiki/basics/signal-processing/paper-29-23/)　·　**阶跃导数对零状态响应的作用**　·　[全响应怎样验算阶跃引起的跳变](/wiki/basics/signal-processing/paper-29-25/)　·　[强迫响应与零状态响应为何不同](/wiki/basics/signal-processing/paper-29-26/)

## 解题过程

**本问**　阶跃导数对零状态响应的作用

\(r''+3r'+2r=e'+3e\)，输入 \(e=u(t)\)，求零状态响应。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　置初始储能为零。

**第 3 步**　阶跃导数是单位冲激，右端变换为 \(1+3/s\)。

**第 4 步**　于是

\[
R_{zs}=\frac{s+3}{s(s+1)(s+2)}=\frac{1.5}s-\frac2{s+1}+\frac{0.5}{s+2}
\]

## 作答

\[
r_{zs}=(1.5-2e^{-t}+0.5e^{-2t})u(t)
\]

初始位移为零，右导数为 1，正好反映冲激作用。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-23/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-25/)
