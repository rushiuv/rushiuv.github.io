{
  "title": "幅频曲线的谷底真在四分之一周期吗",
  "description": "四川大学 2020 · 第六题第3小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题第3小题

某一离散 LTI 系统，输入 \(x(n)\) 和输出 \(y(n)\) 满足

\[
y(n)-y(n-1)-\frac34y(n-2)=x(n-1)
\]

（1）求该系统的系统函数 \(H(z)\)。

（2）求系统稳定时，单位序列响应 \(h(n)\) 及其对应的收敛域，讨论此系统是否为因果系统。

（3）求该系统的频率响应，画出幅频特性曲线。

（4）画出该系统的并联型结构框图。

**本题各问**　[右端延迟一拍怎样进入分子](/wiki/basics/signal-processing/paper-20-33/)　·　[一个极点在单位圆外如何保持稳定](/wiki/basics/signal-processing/paper-20-34/)　·　**幅频曲线的谷底真在四分之一周期吗**　·　[稳定双边系统的并联结构](/wiki/basics/signal-processing/paper-20-36/)

## 解题过程

**本问**　幅频曲线的谷底真在四分之一周期吗

稳定系统

\[
H=z^{-1}/[(1-1.5z^{-1})(1+0.5z^{-1})]
\]

求频响并作幅度图。

**第 1 步**　把频响看成复平面上的点，记实部为 \(A\)、虚部为 \(B\)。

\[
|H|^2=A^2+B^2,\qquad\phi=\operatorname{atan2}(B,A)
\]

分式的幅值相除、相位相减。频响为零的频点没有确定的相位。

**第 2 步**　令 \(z=e^{j\omega}\) 得频响。

**第 3 步**　记 \(c=\cos\omega\)，则

\[
|H|=[(13/4-3c)(5/4+c)]^{-1/2}
\]

根号内展开为 \(65/16-c/2-3c^2\)，在 \(c=-1/12\) 处最大。

![解答图](/images/signal819/diagrams/ans-20-35.svg)

## 作答

中心为 \(4/3\)，两端 \(\pm\pi\) 为 \(4/5\)。谷底在 \(\pm\arccos(-1/12)\)，约 0.495。按偶对称连接，\(\pi/2\) 只是近似谷底。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-34/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-36/)
