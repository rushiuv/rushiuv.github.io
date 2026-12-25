{
  "title": "一直存在的交替序列为何没有接通暂态",
  "description": "北京航空航天大学 2021 · 第七题第4小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第七题第4小题

已知某因果线性时不变系统的差分方程为

\[
\begin{aligned}y(n)&+0.3y(n-1)-0.1y(n-2)\\&=x(n)-x(n-1)\end{aligned}
\]

试求下列各问。

① 求系统函数 \(H(z)\) 和单位样值响应 \(h(n)\)。

② 以最少的延时器画出系统框图。

③ 若激励 \(x_1(n)=(-1)^nu(n)\)，求系统响应 \(y_1(n)\)（设系统为零起始状态）。

④ 若激励 \(x_2(n)=(-1)^n\)，求系统响应 \(y_2(n)\)。

**本题各问**　[由差分方程找极点与收敛域](/wiki/basics/signal-processing/paper-02-26/)　·　[两个实极点怎样组合成单位样值响应](/wiki/basics/signal-processing/paper-02-27/)　·　[用两级共享延时实现二阶滤波器](/wiki/basics/signal-processing/paper-02-28/)　·　[从零时刻接通交替序列的暂态](/wiki/basics/signal-processing/paper-02-29/)　·　**一直存在的交替序列为何没有接通暂态**

## 解题过程

**本问**　一直存在的交替序列为何没有接通暂态

稳定因果系统

\[
H(z)=\frac{1-z^{-1}}{1+0.3z^{-1}-0.1z^{-2}}
\]

输入为全时间轴的 \((-1)^n\)，求输出。

**第 1 步**　全时间轴的交替序列等于 \(e^{j\pi n}\)。代入 \(z=-1\)，分子为 2，分母为 \(1-0.3-0.1=0.6\)。两个极点的模都小于 1，因果系统可以在单位圆上取值。

**第 2 步**　将输入写为 \(e^{j\pi n}\)。

**第 3 步**　卷积时延迟 \(k\) 拍会多出 \(e^{-j\pi k}\)，与冲激响应加权求和恰是 \(H(e^{j\pi})\)。

**第 4 步**　系统稳定保证求和收敛。

**第 5 步**

\[
H(-1)=\frac{2}{1-0.3-0.1}=\frac{10}{3}
\]

## 作答

\[
y[n]=\tfrac{10}{3}(-1)^n
\]

输入从负无穷就存在。若额外乘单位阶跃，接通瞬间的前史会改变，不能直接沿用这个结果。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-29/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-31/)
