{
  "title": "非周期和连续谱的适用范围",
  "description": "北京交通大学 2017 · 第一题第4小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第一题第4小题

无论连续时间信号还是离散时间信号，非周期信号的频谱均为连续谱。（　）

## 解题过程

判断连续时间和离散时间的非周期信号是否都有连续谱。

**第 1 步**　要判断“均为连续谱”是否成立，只需找一个非周期反例。取连续信号 \(x(t)=1+e^{-|t|}\)，衰减项使它不可能周期重复。

**第 2 步**　常数 1 的傅里叶变换是原点冲激。

**第 3 步**　衰减项分别在正、负半轴积分，得到两个共轭分式。

**第 4 步**

\[
X(j\omega)=2\pi\delta(\omega)+\frac{2}{1+\omega^2}
\]

连续谱之外还有一条直流谱线。

**第 5 步**　离散情形也可用 \(1+2^{-|n|}\) 得到周期重复的直流冲激。

## 作答

严格按题面判错。若另限信号绝对可积或序列绝对可和，频谱才保证为连续函数。参考解采用了常规分类，忽略了混合谱。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-03/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-05/)
