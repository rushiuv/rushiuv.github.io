{
  "title": "从阶跃响应确定极零点和收敛域",
  "description": "西南交通大学 2021 · 第六题第1小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题第1小题

某稳定的离散 LTI 系统的单位阶跃响应为

\[
s[n]=[8(0.5)^n-4]u[n]
\]

（1）试求该系统的系统函数 \(H(z)\)，画出零极点图并注明收敛域。

（2）试求该系统的单位脉冲响应 \(h[n]\)。

（3）若输入序列 \(x[n]=\cos[\pi n]\)，\(-\infty<n<+\infty\)，求系统的输出 \(y[n]\)。

**本题各问**　**从阶跃响应确定极零点和收敛域**　·　[阶跃响应相邻两拍相减](/wiki/basics/signal-processing/paper-26-32/)　·　[稳定系统对全时正负交替输入的响应](/wiki/basics/signal-processing/paper-26-33/)

## 解题过程

**本问**　从阶跃响应确定极零点和收敛域

稳定系统阶跃响应为 \([8(0.5)^n-4]u[n]\)，求系统函数并画极零图。

**第 1 步**　先把有理式分子分母的公因子约掉。分子的根给出零点，分母的根给出极点。若写成延迟多项式，需先同乘同次幂并检查原点有无新增因子。复根在实系数多项式中成共轭对。

**第 2 步**　分别变换右边指数和阶跃，再乘 \(1-z^{-1}\) 消掉测试输入。

**第 3 步**

\[
\begin{aligned}&H=(1-z^{-1})\left(\frac8{1-0.5z^{-1}}-\frac4{1-z^{-1}}\right)\\&\quad =\frac{4(z-1.5)}{z-0.5}\end{aligned}
\]

![从阶跃响应确定极零点和收敛域](/images/signal819/papers/paper-26-31.svg)

## 作答

在正实轴 0.5 画极点，1.5 画零点，收敛域 \(|z|>0.5\)。零点在圆外不妨碍系统本身稳定。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-30/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-32/)
