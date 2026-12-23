{
  "title": "抗混叠与重建滤波器能否选同一款",
  "description": "四川大学 2020 年 · 第三题第6小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

采样周期 1 ms，可用 2 kHz 高通及截止 2、1、0.5、0.2 kHz 的低通各一次，选采样前后两只滤波器。

<div class="solve-flow" aria-label="推导顺序"><span>预滤限带</span><span>一千赫复制</span><span>零点五千赫重建</span></div>

## 原理与推导

采样率是 1 kHz。先用 0.2 kHz 低通限制输入，最近复制谱从 0.8 kHz 开始。再用 0.5 kHz 低通通过原带且阻断副本，留有过渡空间。

## 结论与核对

选第 5 和第 4 款。恢复幅度还需补偿冲激采样比例。若输入本来超过 0.2 kHz，此方案只保证恢复预滤后的信号。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-20/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-22/)
