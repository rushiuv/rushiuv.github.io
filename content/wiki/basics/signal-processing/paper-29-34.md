{
  "title": "本振频率偏差为何造成周期性衰落",
  "description": "中国科学院大学 2021 年 · 第八题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

双边带信号 \(m(t)\cos\omega_ct\) 与 \(\cos[(\omega_c+\Delta\omega)t]\) 相乘后低通，能否只用固定增益无失真恢复？

<div class="solve-flow" aria-label="推导顺序"><span>频率失配</span><span>相位累积</span><span>包络过零</span><span>同步补偿</span></div>

## 原理与推导

积化和差后，若差频基带完整通过且和频被抑制，得到 \(m(t)\cos(\Delta\omega t)/2\)。频偏让相差随时间累积，乘数周期性过零并反号，频域还出现左右偏移的两份基带。

## 结论与核对

非零频偏下一般不能靠原单路低通加固定增益恢复。应先校正频率，或用正交两路保留相位后补偿旋转。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-33/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)
