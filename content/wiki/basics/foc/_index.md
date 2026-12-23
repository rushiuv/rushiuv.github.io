---
title: "有感 FOC 教程"
description: "从磁编码器到电机三环。跟着一台七对极电机，学会读角度、控制电流，再让转速和位置跟上指令。"
layout: "foc-index"
foc: true
aliases: ["/topics/foc/"]
lastmod: '2026-12-14'
---

- DengFOC，灯哥教你写 FOC 算法。参考电机与逆变器、坐标变换、开环、位置、速度以及电流章节；课程仓补充双电机与 SVPWM。本文的讲解、算例、伪代码和教学图为独立编写。[DengFOC 官方教程](https://dengfoc.com/#/) · [配套课程代码与视频目录](https://github.com/ToanTech/DengFOC_Lib)
- 昆泰芯资料。KTH7812 v1.12、KTH7824 v1.12、KTM5200 v1.0、KTH7111 v1.0。规格值随具体料号、接口和条件；报价选型表、典型值与保证值分开读。[霍尔编码器产品页](https://www.conntek.com.cn/html/web/product/magneticCurrentLinearSensingChip/hshrMagneticCodedAngleSensor/index.html) · [KTM52 产品页](https://www.conntek.com.cn/html/web/product/magneticCurrentLinearSensingChip/KTM52XX/index.html)
- Texas Instruments，SPRABQ5，第 4–10 页，坐标变换、FOC 信号与电机模型；SPRACT7，第 3–15 页，多种电流采样拓扑、PWM 采样窗口和单分流重建。[SPRABQ5](https://www.ti.com/lit/an/sprabq5/sprabq5.pdf) · [SPRACT7](https://www.ti.com/lit/an/spract7/spract7.pdf)
- 算例与代码完成数学自检。案例的接线、相序、磁路、校准、控制带宽、故障及负载结果需要按目标电机、控制器与安装件实测。

R03 实操资料另含 [ST P-NUCLEO-IHM03 套件](https://www.st.com/en/evaluation-tools/p-nucleo-ihm03.html)、[ST UM2415 扩展板用户手册，三分流、接线和硬件关断](https://www.st.com/resource/en/user_manual/um2415-getting-started-with-the-xnucleoihm16m1-threephase-brushless-motor-driver-board-based-on-stspin830-for-stm32-nucleo-stmicroelectronics.pdf)、[ST UM2538 台架上手手册](https://www.st.com/resource/en/user_manual/um2538-stm32-motorcontrol-pack-using-the-foc-algorithm-for-threephase-lowvoltage-and-lowcurrent-motor-evaluation-stmicroelectronics.pdf)、[ST MB1367-G431RB-C05 原理图与 CN7 引脚](https://www.st.com/resource/en/schematic_pack/mb1367-g431rb-c05_schematic.pdf)、[TI 三分流采样窗口应用资料](https://www.ti.com/lit/an/spract7/spract7.pdf)。在轴磁铁按 KTH7812 v1.12 第 2.5 节表 3 和图 5 核对。文生图是场景示意，实际元件和接法以工程图和手册为准。
