{
  "title": "用两组全响应消去初始状态",
  "description": "广东工业大学 2021 · 第三题第4小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第4小题

已知某一阶 LTI 系统，当初始状态 \(y(-1)=1\)，输入

\[
f_1(k)=\varepsilon(k)
\]

 时，其全响应

\[
y_1(k)=\frac12\varepsilon(k)
\]

当初始状态 \(y(-1)=2\)，输入

\[
f_2(k)=k\varepsilon(k)
\]

 时，其全响应为 \((k-1)\varepsilon(k)\)。求输入

\[
f_3(k)=(\frac12)^k\varepsilon(k)
\]

 时的零状态响应。

## 解题过程

一阶线性时不变系统初值为 1、2 时，输入分别为 \(u[k],ku[k]\)，全响应分别为 \(u[k]/2,(k-1)u[k]\)。求 \((1/2)^ku[k]\) 的零状态输出。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　题面第二次把全响应误标成输入，按上下文视作输出。

**第 3 步**　第二组减第一组两倍，初值变成零。

**第 4 步**　新输入与新输出都为 \((k-2)u[k]\)。

**第 5 步**　其变换不恒为零，由有理系统函数相乘关系得到 \(H(z)=1\)。

## 作答

\[
y_{zs}[k]=(1/2)^ku[k]
\]

这个推理依赖初值按同一状态坐标线性缩放。单独用任一全响应除以输入会混入初始状态。

---

[← 上一问](/wiki/basics/signal-processing/paper-08-16/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-18/)
