{
  "title": "零频值是带符号面积",
  "description": "长安大学 2021 · 第四题第1小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第1小题(1)

已知信号 \(f(t)\) 如图所示，\(f(0)=2\)，\(f(1)=1\)，其傅里叶变换为 \(F(j\omega)\)。

（1）求 \(F(0)\)。

（2）求

\[
\int_{-\infty}^{\infty}|F(j\omega)|^2d\omega
\]

![题图](/images/signal819/diagrams/27-28.svg)

**本题各问**　**零频值是带符号面积**　·　[折线信号的频域能量](/wiki/basics/signal-processing/paper-27-29/)

## 解题过程

**本问**　零频值是带符号面积

信号在 \([-1,0]\) 和 \([2,3]\) 高为 2，中间折线依次过 \((0,2),(1,1),(2,2)\)，其余为零。求 \(F(0)\)。

**第 1 步**　求零频谱值先算几何面积。左右两端各有一个宽 1、高 2 的矩形。中间折线按两个梯形分别处理。求频谱模平方积分时，则需要先将每段波形平方积分，不能将总面积直接平方。

**第 2 步**　傅里叶积分在零频处的复指数恒为 1，每一小段直接贡献面积。

**第 3 步**　两端矩形面积各为 2，中间两个梯形的平行边是 1 和 2，宽各为 1。

![零频值是带符号面积](/images/signal819/papers/paper-27-28.svg)

## 作答

\[
F(0)=2+1.5+1.5+2=7
\]

这是有限信号的总积分，不能再除以宽度。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-27/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-29/)
