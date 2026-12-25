{
  "title": "阶跃驱动二阶差分的零状态响应",
  "description": "广东工业大学 2021 · 第三题第3小题(b) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第3小题(b)

描述某 LTI 离散系统的差分方程为

\[
y(k)-y(k-1)-2y(k-2)=f(k)
\]

\(f(k)=\varepsilon(k)\)，\(y(-1)=-1\)，\(y(-2)=\frac14\)，求零输入响应、零状态响应和全响应。

**本题各问**　[从负时间的两个样值推零输入响应](/wiki/basics/signal-processing/paper-08-15/)　·　**阶跃驱动二阶差分的零状态响应**

## 解题过程

**本问**　阶跃驱动二阶差分的零状态响应

\[
y[k]-y[k-1]-2y[k-2]=u[k]
\]

求零状态部分。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　历史样值全部置零，前两项为 1、2。

**第 3 步**　常数特解满足 \(C-C-2C=1\)，所以 \(C=-1/2\)。

**第 4 步**　齐次解为 \(A2^k+B(-1)^k\)。

**第 5 步**　用前两项定出

\[
A=4/3,B=1/6
\]

## 作答

\[
y_{zs}[k]=[\tfrac432^k+\tfrac16(-1)^k-\tfrac12]u[k]
\]

若另有

\[
y[-1]=-1,y[-2]=1/4
\]

再叠加零输入部分，就得到 \(2^k/3+2(-1)^k/3-1/2\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-08-15/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-17/)
