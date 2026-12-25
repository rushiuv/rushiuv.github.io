{
  "title": "阶跃响应相邻两拍相减",
  "description": "西南交通大学 2021 · 第六题第2小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第六题第2小题

某稳定的离散 LTI 系统的单位阶跃响应为

\[
s[n]=[8(0.5)^n-4]u[n]
\]

（1）试求该系统的系统函数 \(H(z)\)，画出零极点图并注明收敛域。

（2）试求该系统的单位脉冲响应 \(h[n]\)。

（3）若输入序列 \(x[n]=\cos[\pi n]\)，\(-\infty<n<+\infty\)，求系统的输出 \(y[n]\)。

**本题各问**　[从阶跃响应确定极零点和收敛域](/wiki/basics/signal-processing/paper-26-31/)　·　**阶跃响应相邻两拍相减**　·　[稳定系统对全时正负交替输入的响应](/wiki/basics/signal-processing/paper-26-33/)

## 解题过程

**本问**　阶跃响应相邻两拍相减

已知

\[
s[n]=[8(0.5)^n-4]u[n]
\]

求冲激响应。

**第 1 步**　阶跃与单位样值满足

\[
\delta[n]=u[n]-u[n-1]
\]

利用时不变性，冲激响应就是阶跃响应的一阶差分。先算 \(s[0]-s[-1]=4\)，再对正整数拍作差，避免漏掉首项。

**第 2 步**　单位阶跃减去延迟一拍的阶跃得到单位样值，因此 \(h[n]=s[n]-s[n-1]\)。

**第 3 步**　零时刻没有前一项，首值为 4。

**第 4 步**　其后常量相消，只留下衰减指数之差。

## 作答

\[
h[n]=4\delta[n]-4(0.5)^{n-1}u[n-1]
\]

全序列总和为 −4，与阶跃最终值相同。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-31/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-33/)
