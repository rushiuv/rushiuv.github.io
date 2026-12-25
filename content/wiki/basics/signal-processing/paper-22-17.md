{
  "title": "阶跃启动的零状态响应",
  "description": "武汉理工大学 2021 · 第五题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题(2)

已知某系统初始松弛，零极点图如下所示，且

\[
H(s)|_{s=0}=-1
\]

求（1）系统函数 \(H(s)\)。

（2）若激励信号为 \(e(t)=\varepsilon(t)\)，求零状态响应 \(r_{zs}(t)\)，自由响应以及强迫响应。

（3）画出 \(H(s)\) 的幅频图。

![题图](/images/signal819/diagrams/22-16.svg)

**本题各问**　[由直流增益定比例](/wiki/basics/signal-processing/paper-22-16/)　·　**阶跃启动的零状态响应**　·　[初始松弛时为何仍有自由项](/wiki/basics/signal-processing/paper-22-17b/)　·　[恒定输入对应的强迫项](/wiki/basics/signal-processing/paper-22-17c/)　·　[镜像零点让幅频曲线简化](/wiki/basics/signal-processing/paper-22-18/)

## 解题过程

**本问**　阶跃启动的零状态响应

系统初始松弛，

\[
H=2(s-1)/[(s+1)(s+2)]
\]

输入单位阶跃，求零状态响应。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　输出变换等于系统函数乘 \(1/s\)。

**第 3 步**　在零、负一、负二三个极点分别求留数，得到负一、四、负三，均对应从原点开启的右边信号。

**第 4 步**

\[
r_{zs}=(-1+4e^{-t}-3e^{-2t})u(t)
\]

## 作答

初始值为零，终值负一，符合直流增益。前两秒的启动过程不能仅靠直流增益表示。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-16/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-17b/)
