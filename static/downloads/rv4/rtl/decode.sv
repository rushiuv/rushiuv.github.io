module decode(
    input logic [31:0] insn,
    output logic [4:0] rs1, rs2, rd,
    output logic [31:0] imm,
    output logic [3:0] op,
    output logic use_a, use_b
);
    `include "ops.svh"
    assign rs1 = insn[19:15];
    assign rs2 = insn[24:20];
    assign rd  = insn[11:7];

    always_comb begin
        op = BAD;
        imm = {{20{insn[31]}}, insn[31:20]};
        case (insn[6:0])
            7'h33: case ({insn[31:25],insn[14:12]})
                10'h000: op = ADD;
                10'h100: op = SUB;
                10'h007: op = AND_R;
                10'h006: op = OR_R;
                10'h004: op = XOR_R;
                default: op = BAD;
            endcase
            7'h13: if (insn[14:12] == 0) op = ADDI;
            7'h03: if (insn[14:12] == 2) op = LW;
            7'h23: begin
                if (insn[14:12] == 2) op = SW;
                imm = {{20{insn[31]}},insn[31:25],insn[11:7]};
            end
            7'h63: begin
                if (insn[14:12] == 0) op = BEQ;
                if (insn[14:12] == 1) op = BNE;
                imm = {{19{insn[31]}},insn[31],insn[7],
                       insn[30:25],insn[11:8],1'b0};
            end
            7'h37: begin
                op = LUI;
                imm = {insn[31:12],12'b0};
            end
            7'h6f: begin
                op = JAL;
                imm = {{11{insn[31]}},insn[31],insn[19:12],
                       insn[20],insn[30:21],1'b0};
            end
            default: op = BAD;
        endcase
        use_a = (op != LUI && op != JAL && op != BAD);
        use_b = (op == SW || op == BEQ || op == BNE ||
                 op == ADD || op == SUB || op == AND_R ||
                 op == OR_R || op == XOR_R);
    end
endmodule
