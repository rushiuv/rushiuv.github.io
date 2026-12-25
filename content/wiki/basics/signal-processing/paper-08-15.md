{
  "title": "从负时间的两个样值推零输入响应",
  "description": "广东工业大学 2021 · 第三题第3小题(a) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第3小题(a)

描述某 LTI 离散系统的差分方程为

\[
y(k)-y(k-1)-2y(k-2)=f(k)
\]

\(f(k)=\varepsilon(k)\)，\(y(-1)=-1\)，\(y(-2)=\frac14\)，求零输入响应、零状态响应和全响应。

**本题各问**　**从负时间的两个样值推零输入响应**　·　[阶跃驱动二阶差分的零状态响应](/wiki/basics/signal-processing/paper-08-16/)

## 解题过程

**本问**　从负时间的两个样值推零输入响应

\[
y[k]-y[k-1]-2y[k-2]=f[k]
\]

已知

\[
y[-1]=-1,y[-2]=1/4
\]

求零输入响应。

**第 1 步**　先在第零拍代入两拍历史，再在第一拍代入刚求得的零拍值。

\[
y[0]=y[-1]+2y[-2]+f[0]
\]

\[
y[1]=y[0]+2y[-1]+f[1]
\]

求零输入响应就将两式中的激励项同时去掉。

**第 2 步**　令外部输入为零，递推得到

\[
y[0]=-1/2,y[1]=-5/2
\]

**第 3 步**　特征多项式分解为 \((r-2)(r+1)\)，故设 \(A2^k+B(-1)^k\)，代入刚得到的两项解出

\[
A=-1,B=1/2
\]

## 作答

对 \(k\ge0\)，

\[
y_{zi}[k]=(-1)^k/2-2^k
\]

增长项由初值激发，外部输入为零并不意味着输出为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-08-14/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-16/)
