{
  "title": "延迟输入时初始响应不能跟着平移",
  "description": "华南理工大学 2021 · 第九题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第九题(3)

已知连续 LTI 系统 \(S\)，其微分方程为

\[
y'''(t)+6y''(t)+11y'(t)+6y(t)=x(t)
\]

（1）求输入为 \(x(t)=e^{-4t}u(t)\) 时的零状态响应 \(y_{zs}(t)\)。

（2）已知 \(y(0_-)=1\)，\(y'(0_-)=-1\)，\(y''(0_-)=1\)，求零输入响应 \(y_{zi}(t)\)。

（3）已知输入

\[
x(t)=4e^{-4(t+1)}u(t-1)
\]

初始条件保持不变，求系统的全响应 \(y(t)\)。

（4）判断系统 \(S\) 的稳定性。

**本题各问**　[三阶系统的零状态响应](/wiki/basics/signal-processing/paper-13-21/)　·　[初始条件只激发一个模态](/wiki/basics/signal-processing/paper-13-22/)　·　**延迟输入时初始响应不能跟着平移**　·　[三阶因果系统的稳定性](/wiki/basics/signal-processing/paper-13-24/)

## 解题过程

**本问**　延迟输入时初始响应不能跟着平移

\[
y^{(3)}+6y''+11y'+6y=x
\]

初值依次一、负一、一，输入 \(4e^{-4(t+1)}u(t-1)\)，求全响应。

**第 1 步**　特征式分解为 \((s+1)(s+2)(s+3)\)。将 \(e^{-t}\) 及其前两阶导数代入，初值恰好为 \(1,-1,1\)，因此它就是零输入解。

**第 2 步**　先把输入写成

\[
4e^{-8}e^{-4(t-1)}u(t-1)
\]

**第 3 步**　对单位右边指数 \(e^{-4t}u(t)\)，部分分式给零状态响应

\[
g=e^{-t}(1-e^{-t})^3u(t)/6
\]

**第 4 步**　初值单独激励出 \(e^{-t}\)。

**第 5 步**

\[
y(t)=e^{-t}+4e^{-8}g(t-1),\quad t\ge0
\]

## 作答

第一秒只有初始模态。输入指数写的是 \(t+1\)，故开启时已衰减到 \(4e^{-8}\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-22/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-24/)
