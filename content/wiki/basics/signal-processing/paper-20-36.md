{
  "title": "稳定双边系统的并联结构",
  "description": "四川大学 2020 · 第六题第4小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题第4小题

某一离散 LTI 系统，输入 \(x(n)\) 和输出 \(y(n)\) 满足

\[
y(n)-y(n-1)-\frac34y(n-2)=x(n-1)
\]

（1）求该系统的系统函数 \(H(z)\)。

（2）求系统稳定时，单位序列响应 \(h(n)\) 及其对应的收敛域，讨论此系统是否为因果系统。

（3）求该系统的频率响应，画出幅频特性曲线。

（4）画出该系统的并联型结构框图。

**本题各问**　[右端延迟一拍怎样进入分子](/wiki/basics/signal-processing/paper-20-33/)　·　[一个极点在单位圆外如何保持稳定](/wiki/basics/signal-processing/paper-20-34/)　·　[幅频曲线的谷底真在四分之一周期吗](/wiki/basics/signal-processing/paper-20-35/)　·　**稳定双边系统的并联结构**

## 解题过程

**本问**　稳定双边系统的并联结构

将

\[
z^{-1}/[(1-1.5z^{-1})(1+0.5z^{-1})]
\]

 画成并联型，并解释稳定实现。

**第 1 步**　把单位延迟记为 \(q\)，零状态下两边分别取变换。

\[
(1-q-3q^2/4)Y=qX
\]

分母可分解为 \((1-3q/2)(1+q/2)\)。核对一次项为 \(q/2-3q/2=-q\)。

**第 2 步**　拆成两支 \(0.5/(1-1.5z^{-1})\) 与 \(-0.5/(1+0.5z^{-1})\)，输出相加。

**第 3 步**　后一支向前递推

\[
b[n]=-x[n]/2-b[n-1]/2
\]

**第 4 步**　前一支为稳定左边序列，应从未来向过去算。

![稳定双边系统的并联结构](/images/signal819/papers/paper-20-36.svg)

## 作答

\[
\begin{aligned}&a[n]=\tfrac23a[n+1]-\tfrac13x[n+1],\\&\quad y[n]=a[n]+b[n]\end{aligned}
\]

两支都向前递推会选成不稳定因果系统。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-35/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-37/)
