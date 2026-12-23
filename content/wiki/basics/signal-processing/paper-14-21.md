{
  "title": "无失真传输与实时实现分别要求什么",
  "description": "昆明理工大学 2021 · 信号与系统 · 题册第 67 页 · 原题 三(a) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

给出无失真传输和物理可实现系统的定义，并说明频域条件。

<div class="solve-flow" aria-label="推导顺序"><span>固定增益</span><span>统一时移</span><span>检查实时因果</span></div>

## 原理与推导

若在相关信号范围内 \(y(t)=Kx(t-t_d)\)，常数增益与统一时移不会改变波形。频域对应 \(H(j\omega)=Ke^{-j\omega t_d}\)，各频率成分相对幅度及到达次序不变。

## 结论与核对

实时物理实现至少要求因果，当前输出不能依赖未来输入。对线性时不变系统就是负时间冲激响应为零。

---

昆明理工大学 2021 · 信号与系统 · 题册第 67 页 · 原题 三(a) · 条件重述。本卷参考解见答案册 PDF 第 75–79 页。

[← 上一问](/wiki/basics/signal-processing/paper-14-20/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-22/)
