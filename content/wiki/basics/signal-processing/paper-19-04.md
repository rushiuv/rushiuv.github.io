{
  "title": "叠加初始状态与外部激励",
  "description": "厦门大学 2020 · 第2题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第2题(3)

已知系统微分方程为

\[
y''(t)+6y'(t)+5y(t)=f'(t)+5f(t)
\]

初始状态 \(y'(0_-)=1\)、\(y(0_-)=0\)，输入信号 \(f(t)=e^{-3t}u(t)\)，用时域方法求系统的零输入响应、零状态响应、全响应、自由响应和强迫响应。

**本题各问**　[零输入时的两种衰减](/wiki/basics/signal-processing/paper-19-02/)　·　[零状态启动时的导数跳变](/wiki/basics/signal-processing/paper-19-03/)　·　**叠加初始状态与外部激励**　·　[自由响应为何含输入启动的模态](/wiki/basics/signal-processing/paper-19-05/)　·　[用待定系数求强迫项](/wiki/basics/signal-processing/paper-19-06/)

## 解题过程

**本问**　叠加初始状态与外部激励

\(y''+6y'+5y=f'+5f\)，\(f=e^{-3t}u(t)\)，

\[
y(0^-)=0,y'(0^-)=1
\]

求全响应。

**第 1 步**　先分离初态与输入。齐次特征多项式分解为

\[
(s+1)(s+5)=s^2+6s+5
\]

零状态传函的分子为 \(s+5\)。约去公因子只能消去输入通道中的一个极点，求初态响应时仍要保留两根。

**第 2 步**　初值单独产生 \((e^{-t}-e^{-5t})/4\)。

**第 3 步**　外部激励在零历史下由 \(y'+y=f\) 得 \((e^{-t}-e^{-3t})/2\)。

**第 4 步**　将相同的指数合并。

**第 5 步**

\[
y=\tfrac34e^{-t}-\tfrac14e^{-5t}-\tfrac12e^{-3t},\quad t\ge0
\]

## 作答

幅度初值为零，右导数为二。左导数一加上单位冲激引起的一次跳变，恰好等于二。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-03/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-05/)
