module execute(
    input logic [3:0] op,
    input logic [31:0] pc, a, b, imm,
    output logic [31:0] result, target,
    output logic taken, fault, write_rd
);
    `include "ops.svh"
    assign target = pc + imm;
    always_comb begin
        result = 0;
        taken = 0;
        case (op)
            ADD: result = a + b;
            SUB: result = a - b;
            AND_R: result = a & b;
            OR_R: result = a | b;
            XOR_R: result = a ^ b;
            ADDI, LW, SW: result = a + imm;
            LUI: result = imm;
            BEQ: taken = (a == b);
            BNE: taken = (a != b);
            JAL: begin
                taken = 1;
                result = pc + 4;
            end
            default: result = 0;
        endcase
        write_rd = op != BAD && op != BEQ && op != BNE && op != SW;
        fault = op == BAD || (taken && target[1:0] != 0);
        if (op == LW || op == SW)
            fault = result[1:0] != 0 ||
                    !(result < 256 || result == 32'h100 ||
                      (op == LW && result == 32'h104));
    end
endmodule
