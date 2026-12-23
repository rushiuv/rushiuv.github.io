{
  "title": "低通只剩平均值",
  "description": "华南理工大学 2021 · 信号与系统 · 题册第 62 页 · 原题 四(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

周期三的冲激列每周期含权重一、三，时刻分别为零和一点五。通过截止 \(\pi/2\) 的单位增益理想低通，求输出。

<div class="solve-flow" aria-label="推导顺序"><span>比较基频</span><span>只过零频</span><span>周期面积除三</span></div>

## 原理与推导

第一对非零谐波在 \(\pm2\pi/3\)，已超过截止频率。唯一能通过的是零频，权重由一周期总面积除以周期得到。

\[
y(t)=a_0=(1+3)/3=4/3
\]

## 结论与核对

输出为常数。若从傅里叶变换读直流冲激，先将其面积除以 \(2\pi\)。

---

华南理工大学 2021 · 信号与系统 · 题册第 62 页 · 原题 四(2) · 条件重述。本卷参考解见答案册 PDF 第 69–74 页。

[← 上一问](/wiki/basics/signal-processing/paper-13-08/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-10/)
