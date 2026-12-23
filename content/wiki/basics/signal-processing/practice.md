{
  "title": "32 道信号处理自编练习",
  "description": "按八讲知识点选题。先读题、看推导，再换一个条件独立验算。",
  "date": "2026-12-23",
  "layout": "signal-practice",
  "question_bank": true
}

这些题从多校试卷涉及的知识点出发，采用新的题设。每题末尾标明参考范围。需要按年份找原题时，可回到 [交大 819 题库](../#by-year)。

## 第 1 讲 · 卷积与系统响应

[回到课堂 · 一段记录怎样测出系统延迟](../lesson-1/)

- [初始静止要清空哪些数](/wiki/basics/signal-processing/practice-01/)
- [冲激压缩后面积为何会变](/wiki/basics/signal-processing/practice-02/)
- [冲激导数为什么会多一个负号](/wiki/basics/signal-processing/practice-07/)
- [乘上时钟信号还算线性吗](/wiki/basics/signal-processing/practice-10/)
- [两个冲激做卷积，位置与权重怎样合并](/wiki/basics/signal-processing/practice-12/)
- [从三角脉冲的折点读出二阶导数](/wiki/basics/signal-processing/practice-18/)
- [反折、压缩与平移怎样安排顺序](/wiki/basics/signal-processing/practice-19/)
- [阶跃里带负号，开关往哪边开](/wiki/basics/signal-processing/practice-21/)
- [变上限积分器能不能实时运行](/wiki/basics/signal-processing/practice-28/)
- [折线怎样写成几段斜坡的和](/wiki/basics/signal-processing/practice-31/)

## 第 2 讲 · 极点、零点与稳定性

[回到课堂 · 单边变换怎样把初值带进来](../lesson-2/)

- [从系统函数写出微分方程](/wiki/basics/signal-processing/practice-16/)
- [同一个极点怎样给出两种时间方向](/wiki/basics/signal-processing/practice-17/)
- [衰减振荡的极点在复平面哪里](/wiki/basics/signal-processing/practice-29/)
- [从阶跃响应反推传递函数](/wiki/basics/signal-processing/practice-30/)
- [求导时何时必须补一个冲激](/wiki/basics/signal-processing/practice-32/)

## 第 3 讲 · 采样、调制与频谱搬移

[回到课堂 · 同频解调为什么会怕相位差](../lesson-3/)

- [先带限再采样能保住哪一段](/wiki/basics/signal-processing/practice-03/)
- [延时与衰减从哪一刻开始](/wiki/basics/signal-processing/practice-04/)
- [两个有周期的波形相加后还有周期吗](/wiki/basics/signal-processing/practice-09/)
- [正弦时钟与输入相乘，时移误差多大](/wiki/basics/signal-processing/practice-13/)
- [调制后上下边带怎样分配幅度](/wiki/basics/signal-processing/practice-15/)
- [把时域导数移到频域后，零频发生什么](/wiki/basics/signal-processing/practice-20/)
- [矩形谱的高度怎样决定中心样值](/wiki/basics/signal-processing/practice-25/)

## 第 4 讲 · 从 DTFT 到 DFT

[回到课堂 · 幅度谱上为什么要除以样本数](../lesson-4/)

- [从时域能量检查频谱归一化](/wiki/basics/signal-processing/practice-05/)
- [周期信号的平均功率怎样分摊](/wiki/basics/signal-processing/practice-11/)
- [两个离散频率的共同记录长度](/wiki/basics/signal-processing/practice-14/)
- [从表格卷积追踪每一对下标](/wiki/basics/signal-processing/practice-24/)

## 第 5 讲 · FFT 蝶形与实序列打包

[回到课堂 · 蝶形相加时为什么要留一位](../lesson-5/)

- [两个旋转分量如何组成实余弦](/wiki/basics/signal-processing/practice-06/)
- [交替符号怎样搬动 FFT 的两半](/wiki/basics/signal-processing/practice-08/)
- [时域交替变号，为什么可用交换半谱实现](/wiki/basics/signal-processing/practice-22/)

## 第 6 讲 · FIR、窗函数与群延迟

[回到课堂 · 同一条幅频曲线能有不同延迟吗](../lesson-6/)

- [平方后的振动为什么冒出直流](/wiki/basics/signal-processing/practice-23/)

## 第 7 讲 · IIR 与双线性变换

[回到课堂 · 同一个 IIR 怎样少用一组历史寄存器](../lesson-7/)

- [差分方程里哪一项会改变极点](/wiki/basics/signal-processing/practice-27/)

## 第 8 讲 · 多采样率与分数延迟

[回到课堂 · 隔点置零和抽二为什么不同](../lesson-8/)

- [抽取后最短周期缩小多少](/wiki/basics/signal-processing/practice-26/)
