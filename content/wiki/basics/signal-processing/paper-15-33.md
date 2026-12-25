{
  "title": "带初始储能的串联等效模型",
  "description": "陆军工程大学 2021 · 第四题第4小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第4小题(2)

如图 10 所示电路，\(t<0\) 时开关一直闭合，电路处于稳定状态，其中激励 \(e(t)=2\) V，当 \(t=0\) 时开关断开。

（1）求电容的起始电压 \(v_C(0_-)\) 和电感的起始电流 \(i_L(0_-)\)。

（2）画出开关断开后，电路的 \(s\) 域等效模型。

（3）求 \(t>0\) 时电阻电压 \(v_R(t)\)。

![题图](/images/signal819/diagrams/15-31.svg)

**本题各问**　[开关断开前电容电压](/wiki/basics/signal-processing/paper-15-31/)　·　[开关断开前电感电流](/wiki/basics/signal-processing/paper-15-32/)　·　**带初始储能的串联等效模型**　·　[二阶开关电路的电阻电压](/wiki/basics/signal-processing/paper-15-34/)

## 解题过程

**本问**　带初始储能的串联等效模型

开关断开后只剩二伏电源、二欧电阻、一亨电感、半法电容串联，初始电流半安、电容电压一伏，求 s 域模型。

**第 1 步**　先将初始储能分离成串联电压源。在电流流入电压正端的约定下，单边变换给出

\[
U_L=sLI_L-Li_L(0^-)
\]

\[
U_C=\frac{I_C}{sC}+\frac{u_C(0^-)}s
\]

正负号决定两个初始电压源的极性。

**第 2 步**　沿电流方向，电感压降 \(sI-0.5\)，电容压降 \(2I/s+1/s\)。

**第 3 步**　这等效于电感串联顺向电势半单位，电容串联反向电势 \(1/s\)。

![解答图](/images/signal819/diagrams/ans-15-33.svg)

## 作答

\[
2/s=(2+s+2/s)I-0.5+1/s.
\]

 开路支路不再出现在模型中，但初始储能必须保留。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-32/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-34/)
