{
  "title": "延迟的是输出时如何求第一级传函",
  "description": "福州大学 2021 · 第八题第1小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第八题第1小题

系统框图如图所示。

\[
y_1(t-2)=x(t)-0.4x(t-1)
\]

\[
y(t)-\tfrac13y(t-1)=y_1(t-2)
\]

求解（1）\(H_1(z)\)、\(H_2(z)\)。（2）判断系统是否为因果系统，并写出收敛域。（3）整个系统的 \(h(n)\)。

![题图](/images/signal819/diagrams/07-22.svg)

**本题各问**　**延迟的是输出时如何求第一级传函**　·　[第二级传函的延时在分子还是分母](/wiki/basics/signal-processing/paper-07-22b/)　·　[两级合成后还需要未来样点吗](/wiki/basics/signal-processing/paper-07-23/)　·　[串联传函该选择哪个收敛环](/wiki/basics/signal-processing/paper-07-23b/)　·　[直通项与指数尾巴](/wiki/basics/signal-processing/paper-07-24/)

## 解题过程

**本问**　延迟的是输出时如何求第一级传函

串联系统第一级满足

\[
y_1[n-2]=x[n]-0.4x[n-1]
\]

求 \(H_1=Y_1/X\)。

**第 1 步**　用同一中间变量 \(Y_1\) 串起两个系统。

\[
z^{-2}Y_1=(1-0.4z^{-1})X
\]

\[
(1-z^{-1}/3)Y=z^{-2}Y_1
\]

前式的延迟在等号左边，求第一级的传递函数时要除以这个因子。相乘后两级的超前与延迟抵消。

**第 2 步**　双边 Z 变换把输出的两拍延时写成 \(z^{-2}Y_1\)。

**第 3 步**　输入端只有当前和前一拍，故

\[
z^{-2}Y_1=(1-0.4z^{-1})X
\]

**第 4 步**

\[
H_1(z)=z^2-0.4z
\]

## 作答

正幂说明这一段单独看会用到未来输入。把原式整体提前两拍，得到

\[
y_1[n]=x[n+2]-0.4x[n+1]
\]

正好验证。

---

[← 上一问](/wiki/basics/signal-processing/paper-07-21/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-22b/)
