{
  "title": "全时间余弦经过一阶系统",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 138 页 · 原题 15(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

前一问得到频率响应 \(H(j\omega)=1/(1+j\omega)\)。若输入为全时间 \(\cos t\)，求输出。

<div class="solve-flow" aria-label="推导顺序"><span>锁定频率一</span><span>计算复增益</span><span>幅度缩小</span><span>相位滞后</span></div>

## 原理与推导

稳定线性系统不会为全时间单频另造频率。只需要考察正频率 1 处的复增益，负频率由共轭对称补齐。

\[
H(j)=\frac{1-j}{2}=\frac{e^{-j\pi/4}}{\sqrt2}
\]

## 结论与核对

\(y(t)=\cos(t-\pi/4)/\sqrt2\)。在零点取值为一半。若题目多乘一个阶跃，零点以前的激励被拿掉，必须另算暂态。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 138 页 · 原题 15(2) · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-19/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-21/)
