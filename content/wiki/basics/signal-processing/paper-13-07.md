{
  "title": "旁路相加为何仍有新频率",
  "description": "华南理工大学 2021 · 信号与系统 · 题册第 62 页 · 原题 三(3) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(x=e^{jbt}\)，\(b=2\pi/5\)。第一段 \(2\delta(t-5)\) 后，分上路通过零至二单位增益滤波，下路同滤波但增益二再乘 \(e^{j2t}/2\)，最后加原输入，求输出。

<div class="solve-flow" aria-label="推导顺序"><span>直通一份</span><span>同频加两份</span><span>另有升频两份</span></div>

## 原理与推导

第一段给出 \(2e^{jbt}\)。上支路原频率无衰减，与直通的单位幅度同相叠加。下支路滤波后为 \(4e^{jbt}\)，乘法把幅度减半并把频率增加二。

\[
y(t)=3e^{jbt}+2e^{j(b+2)t}
\]

## 结论与核对

按题图乘法器位于下支路滤波器之后。参考解只保留第一项，等效于把时变支路误当成了固定滤波器。

---

华南理工大学 2021 · 信号与系统 · 题册第 62 页 · 原题 三(3) · 条件重述。本卷参考解见答案册 PDF 第 69–74 页。

[← 上一问](/wiki/basics/signal-processing/paper-13-06/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-08/)
