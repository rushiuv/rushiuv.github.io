{
  "title": "积分反馈网络的阶跃响应",
  "description": "西安理工大学 2020 · 第4题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第4题

如图 2 所示的系统，求输入 \(f(t)=\varepsilon(t)\) 时，系统的零状态响应。

![题图](/images/signal819/diagrams/23-08.svg)

## 解题过程

两个积分器串联，一级和二级输出分别乘 −3、−2 回到入口。系统输出取一级的两倍加二级。求单位阶跃零状态响应。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　入口信号为 \(E\)，则 \(E=F-3E/s-2E/s^2\)，输出 \(Y=2E/s+E/s^2\)。

**第 3 步**　代入 \(F=1/s\)，得

\[
Y=\frac{2s+1}{s(s+1)(s+2)}=\frac1{2s}+\frac1{s+1}-\frac3{2(s+2)}
\]

## 作答

\[
y(t)=[1/2+e^{-t}-1.5e^{-2t}]u(t)
\]

起点为零，终值为 0.5，恰与系统直流增益相等。

---

[← 上一问](/wiki/basics/signal-processing/paper-23-07/)　[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-23-09/)
