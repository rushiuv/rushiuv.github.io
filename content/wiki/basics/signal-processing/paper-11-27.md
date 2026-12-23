{
  "title": "含初始储能的电路怎样转入复频域",
  "description": "海南大学 2021 · 信号与系统 · 题册第 55 页 · 原题 七1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

阶跃电压源串联 1 F 电容接输出节点，电容左正初压 1 V。节点对地并联 0.5 Ω、向上单位冲激电流源及初始向下电流 2 A 的 1 H 电感。求复频域模型。

<div class="solve-flow" aria-label="推导顺序"><span>选定参考方向</span><span>代入初值</span><span>构造串联源</span></div>

## 原理与推导

电压源换为 \(1/s\)，冲激电流源换为 1。电容按从左向右的电流 \(I_C\) 列式，压降为 \(I_C/s+1/s\)。电感取向下电流，端电压为 \(sI_L-2\)。

## 结论与核对

电容用阻抗 \(1/s\) 串联左正源 \(1/s\)，电感用阻抗 \(s\) 串联下正源 2。电阻仍为 0.5 Ω，连接关系不变。

---

海南大学 2021 · 信号与系统 · 题册第 55 页 · 原题 七1 · 条件重述。本卷参考解见答案册 PDF 第 58–61 页。

[← 上一问](/wiki/basics/signal-processing/paper-11-26/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-28/)
