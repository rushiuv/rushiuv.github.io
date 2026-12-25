{
  "title": "并联阻容分压",
  "description": "北京邮电大学 2021 · 第八题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第八题第1小题

电路如图八所示，\(v_1(t)\) 和 \(v_2(t)\) 分别为输入和输出信号。

（1）写出电压转移函数 \(H(s)\)。

（2）为得到无失真传输，元件参数 \(R_1,R_2,C_1,C_2\) 应满足什么关系？

![题图](/images/signal819/diagrams/04-26.svg)

**本题各问**　**并联阻容分压**　·　[补偿分压器的匹配条件](/wiki/basics/signal-processing/paper-04-27/)

## 解题过程

**本问**　并联阻容分压

两组并联阻容 \(R_1\parallel C_1\) 和 \(R_2\parallel C_2\) 串联，输入跨两组，输出跨第二组，求零状态电压传递函数。

**第 1 步**　对每个并联支路先求导纳再取倒数。

\[
Y_i=1/R_i+sC_i,\qquad Z_i=\frac{R_i}{1+sR_iC_i}
\]

上下两组串联，电流相同，所以取下端电压时分压比为 \(Z_2/(Z_1+Z_2)\)。

**第 2 步**　并联时用导纳相加最省事。

**第 3 步**　令 \(Y_i=1/R_i+sC_i\)。

**第 4 步**　按阻抗分压，第二组的占比为

\[
(1/Y_2)/(1/Y_1+1/Y_2)
\]

**第 5 步**

\[
H(s)=\frac{1/R_1+sC_1}{1/R_1+1/R_2+s(C_1+C_2)}
\]

## 作答

分子出现第一组导纳，源于通分。令频率为零，应回到电阻分压 \(R_2/(R_1+R_2)\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-25/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-27/)
