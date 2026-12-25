{
  "title": "电源撤掉后电感怎样放电",
  "description": "重庆邮电大学 2021 · 第18题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第18题(2)

在题 18 图所示的电路系统中，电流 \(f(t)\) 为系统激励，电流 \(y(t)\) 为系统响应。

（1）若

\[
f(t)=e^{-2t}\varepsilon(t)
\]

求系统的零状态响应 \(y_{zs}(t)\)。

（2）若 \(y(0_-)=1\)，求 \(t>0\) 时的零输入响应 \(y_{zi}(t)\)。

（3）画出系统的幅频特性和相频特性曲线。

![题图](/images/signal819/diagrams/32-25.svg)

**本题各问**　[并联电感的零状态电流](/wiki/basics/signal-processing/paper-32-25/)　·　**电源撤掉后电感怎样放电**　·　[并联 RL 分流器的幅频图](/wiki/basics/signal-processing/paper-32-27/)　·　[并联 RL 分流器的相频图](/wiki/basics/signal-processing/paper-32-28/)

## 解题过程

**本问**　电源撤掉后电感怎样放电

1 H 电感与 1 Ω 电阻并联，零负电感电流为 1 A。求正时间的零输入响应。

**第 1 步**　保留题给初值，把外部激励置零。求出齐次解后再用初值确定系数。若用单边拉氏变换，前两阶微分的初值项分别为

\[
\mathcal L_+\{y'\}=sY-y(0^-)
\]

\[
\mathcal L_+\{y''\}=s^2Y-sy(0^-)-y'(0^-)
\]

**第 2 步**　将独立电流源置零等于将其开路，电感与电阻仍构成回路。

**第 3 步**　由于没有冲激电压，电感电流保持连续。

**第 4 步**　电阻电流方向与电感相反，所以 \(y'=-y\)。

**第 5 步**

\[
y_{zi}(t)=e^{-t},\qquad t>0
\]

## 作答

时间常数为 \(L/R=1\) 秒。电感储能从半焦耳开始衰减，恰好等于电阻上总耗散

\[
\int_0^\infty e^{-2t}dt
\]

---

[← 上一问](/wiki/basics/signal-processing/paper-32-25/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-27/)
