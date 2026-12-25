{
  "title": "自由响应为何含输入启动的模态",
  "description": "厦门大学 2020 · 第2题(4) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第2题(4)

已知系统微分方程为

\[
y''(t)+6y'(t)+5y(t)=f'(t)+5f(t)
\]

初始状态 \(y'(0_-)=1\)、\(y(0_-)=0\)，输入信号 \(f(t)=e^{-3t}u(t)\)，用时域方法求系统的零输入响应、零状态响应、全响应、自由响应和强迫响应。

**本题各问**　[零输入时的两种衰减](/wiki/basics/signal-processing/paper-19-02/)　·　[零状态启动时的导数跳变](/wiki/basics/signal-processing/paper-19-03/)　·　[叠加初始状态与外部激励](/wiki/basics/signal-processing/paper-19-04/)　·　**自由响应为何含输入启动的模态**　·　[用待定系数求强迫项](/wiki/basics/signal-processing/paper-19-06/)

## 解题过程

**本问**　自由响应为何含输入启动的模态

\(y''+6y'+5y=f'+5f\)，\(f=e^{-3t}u(t)\)，

\[
y(0^-)=0,y'(0^-)=1
\]

求自由响应。

**第 1 步**　先分离初态与输入。齐次特征多项式分解为

\[
(s+1)(s+5)=s^2+6s+5
\]

零状态传函的分子为 \(s+5\)。约去公因子只能消去输入通道中的一个极点，求初态响应时仍要保留两根。

**第 2 步**　自由项按齐次方程的特征根选择，根为负一和负五。

**第 3 步**　零输入项提供两种指数，零状态启动还贡献 \(e^{-t}/2\)，也属于自然模态。

**第 4 步**

\[
y_h=\tfrac34e^{-t}-\tfrac14e^{-5t},\quad t\ge0
\]

## 作答

自由响应与零输入响应的划分依据不同。将此式代回左侧微分算子，在正时间得到零。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-04/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-06/)
