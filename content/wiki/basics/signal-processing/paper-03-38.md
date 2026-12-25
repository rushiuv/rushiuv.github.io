{
  "title": "冲激在一阶系统中留下多少初值",
  "description": "北京交通大学 2017 · 第四题第2小题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第四题第2小题(1)

在图 6 所示系统中，系统 1 为因果连续时间 LTI 系统，描述该系统的微分方程为 \(y'(t)+y(t)=x(t)\)。系统 2 为离散时间 LTI 系统，输入 \(x(t)\) 为单位冲激信号 \(\delta(t)\)。

（1）求出 \(y(t)\) 的时域表示式。

（2）写出 \(y[k]\) 的频谱 \(Y(e^{j\Omega})\) 和 \(y(t)\) 的频谱 \(Y(j\omega)\) 之间的关系，画出 \(|Y(e^{j\Omega})|\) 的示意图。

（3）若要使 \(w[k]=\delta[k]\)，试确定系统 2 的频率响应 \(H(e^{j\Omega})\) 和单位脉冲响应 \(h[k]\)。

![题图](/images/signal819/diagrams/03-38.svg)

**本题各问**　**冲激在一阶系统中留下多少初值**　·　[采样指数信号的幅频曲线](/wiki/basics/signal-processing/paper-03-39/)　·　[两抽头逆滤波器消除指数尾巴](/wiki/basics/signal-processing/paper-03-40/)

## 解题过程

**本问**　冲激在一阶系统中留下多少初值

因果连续系统 \(y'+y=x\) 从静止接受 \(x(t)=\delta(t)\)，求采样前输出。

**第 1 步**　将方程从负的微小时间积分到正的微小时间。

\[
y(0^+)-y(0^-)+\lim_{\epsilon\to0}\int_{-\epsilon}^{\epsilon}y(t)dt=1
\]

普通有限响应的积分趋于零，静止条件又给出左极限为零，因此右极限为 1。

**第 2 步**　在原点两侧极小区间积分，有限的 \(y\) 积分趋于零，导数积分却留下跳变量。

**第 3 步**　因此 \(y(0^+)-y(0^-)=1\)。

**第 4 步**　随后输入消失，系统满足 \(y'=-y\)。

## 作答

\[
y(t)=e^{-t}u(t).
\]

 初值一，时间常数一秒，面积为一，与直流增益相符。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-37/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-39/)
