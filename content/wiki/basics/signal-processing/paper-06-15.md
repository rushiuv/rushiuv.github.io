{
  "title": "发散频谱怎样理解逆变换",
  "description": "东北大学 2020 · 信号与系统 · 题册第 35 页 · 原题 三2(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(1/\omega^2\) 的傅里叶逆变换。

<div class="solve-flow" aria-label="推导顺序"><span>明确有限部</span><span>二阶导数为负冲激</span><span>拼接两段直线</span></div>

## 原理与推导

原点附近积分发散，需要明确采用有限部广义函数约定。频域乘 \(-\omega^2\) 后为负一，故时域满足 \(f''=-\delta(t)\)。原点两侧均为直线，斜率在原点下降一，偶对称要求左斜率正一半、右斜率负一半。

## 结论与核对

标准有限部下 

\[
f(t)=-|t|/2.
\]

 验算两次导数即可。仅用微分方程还允许加一次多项式，频域约定排除了对应的原点冲激及其导数。

---

东北大学 2020 · 信号与系统 · 题册第 35 页 · 原题 三2(1) · 条件重述。本卷参考解见答案册 PDF 第 30–35 页。

[← 上一问](/wiki/basics/signal-processing/paper-06-14/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-16/)
