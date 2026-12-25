{
  "title": "吉布斯过冲为何越加谐波越窄",
  "description": "四川大学 2020 · 第三题第5小题 · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第三题第5小题

何为吉布斯现象，解释其物理含义。

## 解题过程

说明傅里叶级数近似跳变时出现的吉布斯现象和物理意义。

**第 1 步**　先由周期求基波角频率，再在任一完整周期内投影。

\[
\omega_0=\frac{2\pi}{T},\qquad c_k=\frac1T\int_{t_0}^{t_0+T}x(t)e^{-jk\omega_0t}dt
\]

零次系数为平均值。实信号的正负频率系数互为共轭，合成实余弦时要同时计入两项。

**第 2 步**　截断级数相当于只保留有限带宽，锐利的截止在时域对应有旁瓣的核。

**第 3 步**　核跨过跳点时会把两侧样值混合，产生过冲和振铃。

**第 4 步**　增加谐波会压窄振铃区域。

## 作答

理想部分和的首个过冲极限约为跳变量的 8.95%。局部峰值不消失，均方误差仍可趋于零，因为误差集中区域不断变窄。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-19/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-21/)
