{
  "title": "由阶跃响应辨识三条增益",
  "description": "西安理工大学 2020 · 第7题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第7题

如图 5 所示系统，已知当 \(f(t)=\varepsilon(t)\) 时，系统的零状态响应

\[
y_{zs}(t)=(1-5e^{-2t}+5e^{-3t})\varepsilon(t)
\]

求系数 \(a,b,c\)。

![题图](/images/signal819/diagrams/23-12.svg)

## 解题过程

两积分器串接，一级和二级分别以 \(a,b\) 回加入口，输出为入口加二级的 \(c\) 倍。阶跃零状态响应为

\[
(1-5e^{-2t}+5e^{-3t})u(t)
\]

求参数。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　阶跃变换为 \(1/s\)，所以系统函数是响应变换乘 \(s\)。

**第 3 步**　得

\[
H=1-\frac{5s}{s+2}+\frac{5s}{s+3}=\frac{s^2+6}{s^2+5s+6}
\]

由框图列式得 \(H=(s^2+c)/(s^2-as-b)\)。

## 作答

逐项比较得

\[
a=-5,b=-6,c=6
\]

直接通路令阶跃在零时刻跳到 1，与给定波形吻合。

---

[← 上一问](/wiki/basics/signal-processing/paper-23-11/)　[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-23-13/)
