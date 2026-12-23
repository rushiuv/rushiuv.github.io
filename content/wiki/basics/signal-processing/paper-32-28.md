{
  "title": "并联 RL 分流器的相频图",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 139 页 · 原题 18(3b) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

电感电流与总电流之比为 \(H=1/(1+j\omega)\)。求相位并画出变化趋势。

![并联 RL 分流器的相频图](/images/signal819/papers/paper-32-28.svg)

<div class="solve-flow" aria-label="推导顺序"><span>分母在右半平面</span><span>取倒数反号</span><span>过原点</span><span>趋近负九十度</span></div>

## 原理与推导

分母复数始终在右半平面，它与实轴夹角是反正切。取倒数会让相位反号，于是

\[
\phi(\omega)=-\arctan\omega
\]

当频率从负无穷扫过零到正无穷，相位从正半个圆周率逐渐降至负半个圆周率。

## 结论与核对

在 \(1\) rad/s 处滞后 \(45^\circ\)，负频率处符号相反。实时域响应对应共轭对称频谱，相位应满足奇对称。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 139 页 · 原题 18(3b) · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-27/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-29/)
