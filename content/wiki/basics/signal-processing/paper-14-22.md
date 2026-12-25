{
  "title": "提前两秒的阶跃可以实时实现吗",
  "description": "昆明理工大学 2021 · 第三题(b) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第三题(b)

什么是无失真传输系统？什么是物理可实现系统？已知某系统的输入为 \(f(t)=\varepsilon(t)\) 时，输出为

\[
y(t)=2\varepsilon(t+2)
\]

判断该系统是否为无失真传输系统？是否是物理可实现系统？

**本题各问**　[无失真传输与实时实现分别要求什么](/wiki/basics/signal-processing/paper-14-21/)　·　**提前两秒的阶跃可以实时实现吗**

## 解题过程

**本问**　提前两秒的阶跃可以实时实现吗

输入 \(u(t)\)，观察到输出 \(2u(t+2)\)。按线性时不变零状态传输判断波形和可实现性。

**第 1 步**　若输出保留形状，应存在 \(K,t_d\) 使 \(y(t)=Kx(t-t_d)\)。将阶跃跳变的高度和横坐标逐一比较，得 \(K=2\)，\(t_d=-2\)。

**第 2 步**　输出形状保留，只是幅度翻倍且提前两秒。

**第 3 步**　对零状态线性时不变系统，阶跃响应求导得到 \(h(t)=2\delta(t+2)\)，冲激响应在负时间非零。

## 作答

按允许提前的波形定义属无失真，但不能实时因果实现。若没有线性时不变假设，仅凭一组输入输出不能证明对任意信号都无失真。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-21/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-23/)
