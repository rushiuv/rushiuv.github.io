{
  "title": "通过抽样函数低通后还剩几条谱线",
  "description": "西南交通大学 2021 · 第三题第4小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第4小题(1)

对于下图所示系统，系统 \(H_1\) 的输出 \(y_1(t)\) 为系统 \(H_2\) 中的输入电压，\(y(t)\) 为系统 \(H_2\) 中电容两端的电压。求解下列问题。

（1）求出 \(y_1(t)\)，画出其频谱 \(Y_1(j\omega)\)。

（2）求出 \(y(t)\)。

![题图](/images/signal819/diagrams/26-20.svg)

**本题各问**　**通过抽样函数低通后还剩几条谱线**　·　[单位 RC 低通对直流与余弦分别做什么](/wiki/basics/signal-processing/paper-26-21/)

## 解题过程

**本问**　通过抽样函数低通后还剩几条谱线

输入角频率 \(0,\pm1,\pm3\) 的冲激面积分别为 6、3、5。

\[
h_1(t)=4\operatorname{Sa}(2t)
\]

\[
\operatorname{Sa}(v)=\sin v/v
\]

画输出频谱并求时域波形。

**第 1 步**　对位于 \(\omega_i\)、面积为 \(A_i\) 的冲激，输出面积为 \(A_iH_1(j\omega_i)\)。再按反演公式，面积为 \(C\) 的一对对称同号冲激合成

\[
\frac C{2\pi}(e^{j\omega_i t}+e^{-j\omega_i t})=\frac C\pi\cos(\omega_i t)
\]

原点冲激只算一次。

**第 2 步**

\[
4\operatorname{Sa}(2t)=2\pi\sin(2t)/(\pi t)
\]

故通带 \(|\omega|<2\) 内增益为 \(2\pi\)。

**第 3 步**　去掉正负 3，两条正负 1 的面积各为 \(6\pi\)，原点面积 \(12\pi\)。

![通过抽样函数低通后还剩几条谱线](/images/signal819/papers/paper-26-20.svg)

## 作答

反演得 \(y_1(t)=6+6\cos t\)。汇编将通带增益多乘了二，直接按标准低通核归一化可排除这一误差。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-19/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-21/)
