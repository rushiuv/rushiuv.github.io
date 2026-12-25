{
  "title": "采样指数信号的幅频曲线",
  "description": "北京交通大学 2017 · 第四题第2小题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第四题第2小题(2)

在图 6 所示系统中，系统 1 为因果连续时间 LTI 系统，描述该系统的微分方程为 \(y'(t)+y(t)=x(t)\)。系统 2 为离散时间 LTI 系统，输入 \(x(t)\) 为单位冲激信号 \(\delta(t)\)。

（1）求出 \(y(t)\) 的时域表示式。

（2）写出 \(y[k]\) 的频谱 \(Y(e^{j\Omega})\) 和 \(y(t)\) 的频谱 \(Y(j\omega)\) 之间的关系，画出 \(|Y(e^{j\Omega})|\) 的示意图。

（3）若要使 \(w[k]=\delta[k]\)，试确定系统 2 的频率响应 \(H(e^{j\Omega})\) 和单位脉冲响应 \(h[k]\)。

![题图](/images/signal819/diagrams/03-38.svg)

**本题各问**　[冲激在一阶系统中留下多少初值](/wiki/basics/signal-processing/paper-03-38/)　·　**采样指数信号的幅频曲线**　·　[两抽头逆滤波器消除指数尾巴](/wiki/basics/signal-processing/paper-03-40/)

## 解题过程

**本问**　采样指数信号的幅频曲线

将 \(y(t)=e^{-t}u(t)\) 按间隔 \(T>0\) 采样，取 \(y[0]=1\)。求连续谱与 DTFT 的联系并描述幅频图。

**第 1 步**　把频响看成复平面上的点，记实部为 \(A\)、虚部为 \(B\)。

\[
|H|^2=A^2+B^2,\qquad\phi=\operatorname{atan2}(B,A)
\]

分式的幅值相除、相位相减。频响为零的频点没有确定的相位。

**第 2 步**　连续谱为

\[
Y_c(j\omega)=1/(1+j\omega)
\]

**第 3 步**　采样使其按 \(2\pi/T\) 复制，改用 \(\Omega=\omega T\) 后，频谱对称求和给出跳变中值，故右极限采样还要补半个零拍。

**第 4 步**

\[
Y_d=\tfrac12+\frac1T\sum_{m\in\mathbb Z}Y_c(j(\Omega-2\pi m)/T).
\]

 直接累加 \(a^ku[k]\)，其中 \(a=e^{-T}\)，得到

\[
Y_d=1/(1-ae^{-j\Omega})
\]

![采样指数信号的幅频曲线](/images/signal819/papers/paper-03-39.svg)

## 作答

\[
|Y_d|=(1+a^2-2a\cos\Omega)^{-1/2}.
\]

 每隔 \(2\pi\) 重复，零频峰值 \(1/(1-a)\)，在 \(\pi\) 谷值 \(1/(1+a)\)。若取半值采样则去掉修正项。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-38/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-40/)
