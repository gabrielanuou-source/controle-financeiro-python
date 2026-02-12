print("=" * 50)
print("        CONTROLE FINANCEIRO PESSOAL")
print("=" * 50)
print()

nome = input("Digite seu nome: ")

renda = float(input("Digite sua renda mensal: R$ "))
gasto_fixo = float(input("Digite seus gastos fixos: R$ "))
gasto_variavel = float(input("Digite seus gastos variáveis: R$ "))

print()
print("-" * 50)
print("RELATÓRIO FINANCEIRO")
print("-" * 50)
print()

total_gastos = gasto_fixo + gasto_variavel
saldo = renda - total_gastos
percentual_gasto = (total_gastos / renda) * 100

print("Usuário:", nome)
print()
print("Renda mensal: R$ {}".format(renda))
print("Total de gastos: R$ {}".format(total_gastos))
print("Saldo restante: R$ {}".format(saldo))
print("Percentual da renda comprometido: {:.2f}%".format(percentual_gasto))

print()
print("=" * 50)
print("           FIM DO RELATÓRIO")
print("=" * 50)
