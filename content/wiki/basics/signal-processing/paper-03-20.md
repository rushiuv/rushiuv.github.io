{
  "title": "初始储能引起的两种增长",
  "description": "北京交通大学 2017 · 第三题第1小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第1小题(1)

描述某因果连续时间 LTI 系统的微分方程为

\[
y''(t)-3y'(t)+2y(t)=2x'(t)+3x(t)
\]

其中 \(t\ge0\)。已知输入信号

\[
x(t)=e^{-3(t-1)}u(t-1)
\]

初始状态 \(y(0^-)=1\)、\(y'(0^-)=3\)，试求该系统的零输入响应 \(y_{zi}(t)\) 和零状态响应 \(y_{zs}(t)\)。

**本题各问**　**初始储能引起的两种增长**　·　[延迟一秒的指数输入](/wiki/basics/signal-processing/paper-03-21/)

## 解题过程

**本问**　初始储能引起的两种增长

系统 \(y''-3y'+2y=2x'+3x\) 有

\[
y(0^-)=1,y'(0^-)=3
\]

求零输入响应。

**第 1 步**　初态响应先把外部输入置零。齐次特征多项式可分解成

\[
\lambda^2-3\lambda+2=(\lambda-1)(\lambda-2)
\]

故设

\[
y_{\rm zi}=Ae^t+Be^{2t}
\]

代入原题两个初值，即可得到关于 \(A,B\) 的二元一次方程。

**第 2 步**　关掉外激励保留初值。

**第 3 步**　特征多项式 \((s-1)(s-2)\) 给出两个自然模态，写成 \(Ae^t+Be^{2t}\)。

**第 4 步**　无冲激时初值连续，于是

\[
A+B=1,A+2B=3
\]

**第 5 步**　解得

\[
y_{zi}(t)=-e^t+2e^{2t},\quad t\ge0.
\]

## 作答

代零后函数值为 1、导数为 3。正指数来自原方程的负阻尼，不能自行改成衰减。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-19/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-21/)
