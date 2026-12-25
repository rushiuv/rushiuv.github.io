{
  "title": "两组输入如何确定未知指数权重",
  "description": "中国科学院大学 2021 · 第七题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第七题第1小题

某 LTI 系统中，输入 \(x(n)=(1/6)^nu(n)\) 时，输出

\[
y(n)=[a(\frac12)^n+10(\frac13)^n]u(n)
\]

输入 \(x(n)=(-1)^n\) 时，输出 \(y(n)=\frac74(-1)^n\)。

（1）求系统函数。

（2）确定系统差分方程。

（3）确定该系统的因果性、稳定性。

**本题各问**　**两组输入如何确定未知指数权重**　·　[由修正的两个零点恢复递推系数](/wiki/basics/signal-processing/paper-29-31/)　·　[从右边指数响应判断因果性和稳定性](/wiki/basics/signal-processing/paper-29-32/)

## 解题过程

**本问**　两组输入如何确定未知指数权重

输入 \((1/6)^nu[n]\) 得

\[
[a(1/2)^n+10(1/3)^n]u[n]
\]

输入 \((-1)^n\) 得 \(7(-1)^n/4\)。求系统函数。

**第 1 步**　输入 \((-1)^n\) 可写成 \(e^{j\pi n}\)，所以给出的输出比例约束的是 \(z=-1\) 处的增益。第一组变换中的两个分母在此点分别取 \(3/2\)、\(4/3\)，输入变换则取 \(6/7\)。

**第 2 步**　记 \(q=z^{-1}\)，首组相除给

\[
H=(1-q/6)[a/(1-q/2)+10/(1-q/3)]
\]

**第 3 步**　第二组要求 \(H(-1)=7/4\)，代入得到 \(7a/9+35/4=7/4\)，解出 \(a=-9\)。

## 作答

\[
H=\frac{(1-q/6)(1-2q)}{(1-q/2)(1-q/3)}
\]

汇编写成 \(-27/4\)，代回会得到 \(7/2\)，与实测条件不符。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-29/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-31/)
