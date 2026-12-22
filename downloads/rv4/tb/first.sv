`timescale 1ns/1ps
module first;
    logic [31:0] pc, pc4, insn, imm;
    logic [4:0] a,b,d;
    logic [3:0] op;
    logic use_a,use_b;
    step inc(pc,pc4);
    decode dec(insn,a,b,d,imm,op,use_a,use_b);
    initial begin
        pc=0; insn=32'h00500093;
        #1;
        if (pc4!==4 || d!==1 || a!==0 || imm!==5 || op!==6) $fatal(1,"ADDI");
        pc=32'hffff_fffc; insn=32'hfff08093;
        #1;
        if (pc4!==0 || imm!==32'hffff_ffff) $fatal(1,"wrap/sign");
        pc=16; insn=32'hfe009ce3;
        #1;
        if (pc+imm!==8 || op!==11 || !use_a || !use_b) $fatal(1,"BNE");
        $display("PASS first PC+4, wrap, ADDI, negative B offset");
        $finish;
    end
endmodule
