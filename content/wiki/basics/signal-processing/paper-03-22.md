{
  "title": "两拍历史如何激发自然模态",
  "description": "北京交通大学 2017 · 第三题第2小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第2小题(1)

描述某因果离散 LTI 系统的差分方程为

\[
\begin{aligned}y[k]&+\frac43y[k-1]+\frac13y[k-2]\\&=4x[k]+2x[k-1],\quad k\ge0\end{aligned}
\]

已知 \(x[k]=u[k]\)，初始状态 \(y[-1]=2\)、\(y[-2]=1\)，试求该系统的零输入响应 \(y_{zi}[k]\)、零状态响应 \(y_{zs}[k]\) 和完全响应 \(y[k]\)。

**本题各问**　**两拍历史如何激发自然模态**　·　[阶跃激励和交替响应](/wiki/basics/signal-processing/paper-03-23/)　·　[全响应中的持续振荡](/wiki/basics/signal-processing/paper-03-24/)

## 解题过程

**本问**　两拍历史如何激发自然模态

给定

\[
\begin{aligned}&3y[k]+4y[k-1]+y[k-2]\\&\quad =12x[k]+6x[k-1]\end{aligned}
\]

历史值

\[
y[-1]=2,y[-2]=1
\]

求零输入项。

**第 1 步**　把输入激励暂时置零，令齐次解为 \(\lambda^k\)。

\[
3\lambda^2+4\lambda+1=(3\lambda+1)(\lambda+1)
\]

于是原有历史产生两种模态，分别以负三分之一和负一为公比。后续处理输入项时，必须使用零历史，避免重复计入储能。

**第 2 步**　去掉右侧后前两拍为

\[
y[0]=-3,y[1]=10/3
\]

**第 3 步**　代入试探解 \(r^k\) 得 \((3r+1)(r+1)=0\)。

**第 4 步**　用前两拍配出权重，得到

\[
y_{zi}[k]=\tfrac12(-1/3)^k-\tfrac72(-1)^k,\quad k\ge0.
\]

## 作答

第一项逐拍衰减，第二项持续交替。两根均为负，漏掉负号会使首拍校验失败。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-21/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-23/)
