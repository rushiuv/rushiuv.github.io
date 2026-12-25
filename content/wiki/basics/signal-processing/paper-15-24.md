{
  "title": "串联 RL 电路的电阻分压",
  "description": "陆军工程大学 2021 · 第四题第2小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第2小题(1)

图 8 所示电路中，\(v_i(t)\) 为激励，\(v_R(t)\) 为响应。

（1）求系统函数 \(H(\omega)\) 的表达式。

（2）画出系统幅频特性和相频特性曲线。

（3）判断该系统是否为无失真传输系统。

![题图](/images/signal819/diagrams/15-24.svg)

**本题各问**　**串联 RL 电路的电阻分压**　·　[RL 幅频曲线的半功率点](/wiki/basics/signal-processing/paper-15-25/)　·　[RL 相频曲线的走向](/wiki/basics/signal-processing/paper-15-26/)　·　[一阶低通能否无失真传输](/wiki/basics/signal-processing/paper-15-27/)

## 解题过程

**本问**　串联 RL 电路的电阻分压

一亨电感与二欧电阻串联，输入跨两者，输出取电阻，求频响。

**第 1 步**　按原图选定电压极性和电流正方向。在关联参考方向下，电阻、电感、电容分别满足

\[
v_R=Ri_R,\qquad v_L=L\frac{di_L}{dt},\qquad i_C=C\frac{dv_C}{dt}
\]

据节点电流守恒或回路电压守恒消去中间量。非零初值需另行带入。

**第 2 步**　电感阻抗为 \(j\omega L\)，串联电流等于总电压除以 \(R+j\omega L\)。

**第 3 步**　在同一电流下，电阻电压为电流乘二。

## 作答

\[
H(j\omega)=\frac2{2+j\omega}.
\]

 直流电感短路，输出等于输入。高频时电流减小，电阻电压趋零。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-23/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-25/)
