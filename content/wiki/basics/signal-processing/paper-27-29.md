{
  "title": "折线信号的频域能量",
  "description": "长安大学 2021 · 第四题第1小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第1小题(2)

已知信号 \(f(t)\) 如图所示，\(f(0)=2\)，\(f(1)=1\)，其傅里叶变换为 \(F(j\omega)\)。

（1）求 \(F(0)\)。

（2）求

\[
\int_{-\infty}^{\infty}|F(j\omega)|^2d\omega
\]

![题图](/images/signal819/diagrams/27-28.svg)

**本题各问**　[零频值是带符号面积](/wiki/basics/signal-processing/paper-27-28/)　·　**折线信号的频域能量**

## 解题过程

**本问**　折线信号的频域能量

信号在 \([-1,0]\) 和 \([2,3]\) 高为 2，中间过 \((0,2),(1,1),(2,2)\) 线性连接，其余为零。求全频段 \(|F(j\omega)|^2\) 的积分。

**第 1 步**　求零频谱值先算几何面积。左右两端各有一个宽 1、高 2 的矩形。中间折线按两个梯形分别处理。求频谱模平方积分时，则需要先将每段波形平方积分，不能将总面积直接平方。

**第 2 步**　用帕塞瓦尔定理把频谱模方换成时域平方。

**第 3 步**　两端给出 \(2\times 2^2=8\)，中间利用镜像对称只算一边再加倍，

\[
2\int_0^1(2-t)^2dt=14/3
\]

![折线信号的频域能量](/images/signal819/papers/paper-27-29.svg)

## 作答

\[
\int_{-\infty}^\infty |F(j\omega)|^2d\omega=2\pi(8+14/3)=76\pi/3
\]

角频率积分比时域能量多一个 \(2\pi\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-28/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-30/)
