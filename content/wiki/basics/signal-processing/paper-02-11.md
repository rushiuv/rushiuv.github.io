{
  "title": "同相级为何多出单位增益",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 15 页 · 原题 三2(b) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

理想同相放大器输入 \(U_{i3}=-1\) V。反相端以 6 kΩ 接地，24 kΩ 接输出。求第二路输出。

<div class="solve-flow" aria-label="推导顺序"><span>同相输入</span><span>反馈分压</span><span>电位相等</span><span>增益为五</span></div>

## 原理与推导

反馈分压把输出的五分之一送到反相端。由于两输入端电位相等，分压后的电位要等于输入。

\[
U_{o2}=(1+24/6)U_{i3}
\]

## 结论与核对

结果为 −5 V。若只取电阻比 4，漏掉的是输入端本身对应的那一份电压。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 15 页 · 原题 三2(b) · 条件重述。答案册未收此部分，按题意独立推导。

[← 上一问](/wiki/basics/signal-processing/paper-02-10/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-12/)
