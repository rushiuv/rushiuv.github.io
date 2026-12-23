{
  "title": "成对谱线合成实信号",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 20 页 · 原题 二5 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

周期一秒，非零指数级数系数为 \(C_0=2,C_{1}=C_{-1}=1\)，求实数波形。

<div class="solve-flow" aria-label="推导顺序"><span>直流偏置</span><span>正负频率配对</span><span>得到余弦</span></div>

## 原理与推导

周期决定基波角频率 \(2\pi\)。直流项不旋转，另两个相反方向旋转的单位相量虚部抵消。

\[
x(t)=2+e^{j2\pi t}+e^{-j2\pi t}=2+2\cos(2\pi t).
\]

## 结论与核对

均值 2，峰值 4，半周期处为零。单边系数一对应实余弦幅度二。

---

北京交通大学 2017 · 信号与系统 · 题册第 20 页 · 原题 二5 · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-12/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-14/)
