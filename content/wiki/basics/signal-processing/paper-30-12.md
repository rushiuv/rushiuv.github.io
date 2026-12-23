{
  "title": "不同宽度的抽样函数相乘",
  "description": "中国石油大学 2021 年 · 第二题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(\operatorname{Sa}(x)=\sin x/x\)，将 \(\operatorname{Sa}(1000\pi t)\) 和 \(\operatorname{Sa}(2000\pi t)\) 相乘，再用周期 \(T_s\) 的单位冲激串采样。求无失真恢复乘积的最低采样频率。

<div class="solve-flow" aria-label="推导顺序"><span>读取矩形带宽</span><span>卷成梯形</span><span>复制频谱</span><span>确定间距</span></div>

## 原理与推导

两个抽样函数的矩形谱正边缘各为 500、1000 Hz。时域相乘对应频域卷积，两个不同宽度的矩形滑过时，重叠长度先增大、再持平、最后减小。梯形谱外缘为 1500 Hz。冲激串采样以 \(1/T_s\) 为间隔复制它。

## 结论与核对

\[
f_{s,\min}=3000\ \mathrm{Hz}
\]

相邻副本刚好在零幅边缘接触。只取较宽矩形的带宽会漏掉和频。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-11/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-13/)
