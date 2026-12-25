{
  "title": "阶跃激励和交替响应",
  "description": "北京交通大学 2017 · 第三题第2小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第2小题(2)

描述某因果离散 LTI 系统的差分方程为

\[
\begin{aligned}y[k]&+\frac43y[k-1]+\frac13y[k-2]\\&=4x[k]+2x[k-1],\quad k\ge0\end{aligned}
\]

已知 \(x[k]=u[k]\)，初始状态 \(y[-1]=2\)、\(y[-2]=1\)，试求该系统的零输入响应 \(y_{zi}[k]\)、零状态响应 \(y_{zs}[k]\) 和完全响应 \(y[k]\)。

**本题各问**　[两拍历史如何激发自然模态](/wiki/basics/signal-processing/paper-03-22/)　·　**阶跃激励和交替响应**　·　[全响应中的持续振荡](/wiki/basics/signal-processing/paper-03-24/)

## 解题过程

**本问**　阶跃激励和交替响应

系统

\[
\begin{aligned}&3y[k]+4y[k-1]+y[k-2]\\&\quad =12x[k]+6x[k-1]\end{aligned}
\]

从静止输入单位阶跃，求零状态项。

**第 1 步**　把输入激励暂时置零，令齐次解为 \(\lambda^k\)。

\[
3\lambda^2+4\lambda+1=(3\lambda+1)(\lambda+1)
\]

于是原有历史产生两种模态，分别以负三分之一和负一为公比。后续处理输入项时，必须使用零历史，避免重复计入储能。

**第 2 步**　第零拍只有当前输入，得到 4。

**第 3 步**　下一拍右侧为 18，故 \(y[1]=2/3\)。

**第 4 步**　取常数特解 \(8C=18\)，再叠加特征根 \(-1,-1/3\) 对应的齐次解，由两拍定系数。

## 作答

\[
y_{zs}[k]=\tfrac94+\tfrac32(-1)^k+\tfrac14(-1/3)^k,\ k\ge0.
\]

 常数特解只是振荡中心，不能当成最终极限。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-22/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-24/)
