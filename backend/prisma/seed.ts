import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const unidade = await prisma.unidade.upsert({
    where: { cnpj: '00000000000100' },
    update: {},
    create: {
      nome: 'Oficina Matriz',
      cnpj: '00000000000100',
      telefone: '(61) 99999-9999',
      endereco: 'Brasília - DF',
    },
  });

  console.log('Unidade inicial pronta:', unidade);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });