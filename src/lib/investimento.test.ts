import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { formatarValor, investimento } from "./investimento";

describe("Valor do imóvel", () => {
  test("exibe somente o valor atual de R$ 3.180.000,00", () => {
    assert.equal(investimento.valor, 3180000);
    assert.equal(formatarValor(investimento.valor), "3.180.000,00");
  });
});