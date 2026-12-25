{
  "title": "稳定系统对全时正负交替输入的响应",
  "description": "西南交通大学 2021 · 第六题第3小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题第3小题

某稳定的离散 LTI 系统的单位阶跃响应为

\[
s[n]=[8(0.5)^n-4]u[n]
\]

（1）试求该系统的系统函数 \(H(z)\)，画出零极点图并注明收敛域。

（2）试求该系统的单位脉冲响应 \(h[n]\)。

（3）若输入序列 \(x[n]=\cos[\pi n]\)，\(-\infty<n<+\infty\)，求系统的输出 \(y[n]\)。

**本题各问**　[从阶跃响应确定极零点和收敛域](/wiki/basics/signal-processing/paper-26-31/)　·　[阶跃响应相邻两拍相减](/wiki/basics/signal-processing/paper-26-32/)　·　**稳定系统对全时正负交替输入的响应**

## 解题过程

**本问**　稳定系统对全时正负交替输入的响应

阶跃响应 \([8(0.5)^n-4]u[n]\)，输入 \(\cos(\pi n)\) 存在于整个时间轴，求输出。

**第 1 步**　阶跃与单位样值满足

\[
\delta[n]=u[n]-u[n-1]
\]

利用时不变性，冲激响应就是阶跃响应的一阶差分。先算 \(s[0]-s[-1]=4\)，再对正整数拍作差，避免漏掉首项。

**第 2 步**　差分阶跃响应得到系统函数 \(H=4(z-1.5)/(z-0.5)\)。

**第 3 步**　输入等于 \(e^{j\pi n}\)，稳定系统在单位圆上有定义，所以直接取 \(z=-1\) 处增益。

## 作答

\[
H(-1)=20/3,\quad y[n]=\tfrac{20}3\cos(\pi n)
\]

全时激励没有接通暂态，不应另乘阶跃。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-32/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)
