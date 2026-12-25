{
  "title": "截止频率怎样控制边沿",
  "description": "北京交通大学 2017 · 第一题第1小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第一题第1小题

理想低通模拟滤波器的截止频率越低，其阶跃响应的上升时间越长。（　）

## 解题过程

判断单位增益理想低通的截止角频率越小，阶跃响应上升是否越慢。

**第 1 步**　设归一化阶跃曲线第一次到达 10% 与 90% 的横坐标分别为 \(v_1,v_2\)。实际的时间差为

\[
t_r=\frac{v_2-v_1}{\omega_c}
\]

因此只要证明两横坐标与截止频率无关，就能确定变化方向。

**第 2 步**　矩形频响反变换给出

\[
h(t)=\sin(\omega_ct)/(\pi t)
\]

**第 3 步**　从负无穷积到现在，并令 \(v=\omega_ct\)，阶跃响应变为

\[
s(t)=\frac12+\frac1\pi\int_0^{\omega_ct}\frac{\sin v}{v}dv.
\]

 形状只由归一化时间决定，固定两个幅度首次对应的横坐标差不变。

## 作答

正确。截止频率减半，10% 到 90% 的时间加倍。理想低通非因果，不能从零时刻才开始积分。

---

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-02/)
