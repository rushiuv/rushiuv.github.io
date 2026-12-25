{
  "title": "两抽头逆滤波器消除指数尾巴",
  "description": "北京交通大学 2017 · 第四题第2小题(3) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第四题第2小题(3)

在图 6 所示系统中，系统 1 为因果连续时间 LTI 系统，描述该系统的微分方程为 \(y'(t)+y(t)=x(t)\)。系统 2 为离散时间 LTI 系统，输入 \(x(t)\) 为单位冲激信号 \(\delta(t)\)。

（1）求出 \(y(t)\) 的时域表示式。

（2）写出 \(y[k]\) 的频谱 \(Y(e^{j\Omega})\) 和 \(y(t)\) 的频谱 \(Y(j\omega)\) 之间的关系，画出 \(|Y(e^{j\Omega})|\) 的示意图。

（3）若要使 \(w[k]=\delta[k]\)，试确定系统 2 的频率响应 \(H(e^{j\Omega})\) 和单位脉冲响应 \(h[k]\)。

![题图](/images/signal819/diagrams/03-38.svg)

**本题各问**　[冲激在一阶系统中留下多少初值](/wiki/basics/signal-processing/paper-03-38/)　·　[采样指数信号的幅频曲线](/wiki/basics/signal-processing/paper-03-39/)　·　**两抽头逆滤波器消除指数尾巴**

## 解题过程

**本问**　两抽头逆滤波器消除指数尾巴

采样 \(e^{-t}u(t)\) 得 \(y[k]=a^ku[k]\)，其中 \(a=e^{-T}\) 且首值一。希望经过离散 LTI 系统得到单位脉冲，求频响和脉冲响应。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　相邻两拍比值恒为 \(a\)，将上一拍乘 \(a\) 再从当前值中减去，所有正拍完全抵消。

**第 3 步**　频域也有 \(Y_dH=1\)，故

\[
H(e^{j\Omega})=1-ae^{-j\Omega}.
\]

## 作答

\[
h[k]=\delta[k]-a\delta[k-1].
\]

 零拍没有前一项可减，恰好保留一。若零拍采用中值约定，必须重新求逆。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-39/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-41/)
