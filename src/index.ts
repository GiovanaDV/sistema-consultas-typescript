import { Especialidade } from "./types/especialidade";
import { Paciente } from "./types/paciente";
import { StatusConsulta } from "./types/statusConsulta";
import { Medico } from "./interfaces/medico";
import { Consulta } from "./interfaces/consulta";

// Especialidades
const cardiologia: Especialidade = {
  id: 1,
  nome: "Cardiologia",
};
const ortopedia: Especialidade = {
  id: 2,
  nome: "Ortopedia",
  descricao: "Tratamento de ossos e articulações",
};
const pediatria: Especialidade = {
  id: 3,
  nome: "Pediatria",
};

// Médicos
const medico1: Medico = {
  id: 1,
  nome: "Dr. Roberto Silva",
  crm: "CRM12345",
  especialidade: cardiologia,
  ativo: true,
};
const medico2: Medico = {
  id: 2,
  nome: "Dra. Ana Paula Costa",
  crm: "CRM54321",
  especialidade: ortopedia,
  ativo: true,
};
const medico3: Medico = {
  id: 3,
  nome: "Dr. João Mendes",
  crm: "CRM98765",
  especialidade: pediatria,
  ativo: true,
};

// Pacientes
const paciente1: Paciente = {
  id: 1,
  nome: "Carlos Andrade",
  cpf: "123.456.789-00",
  email: "carlos@email.com",
};
const paciente2: Paciente = {
  id: 2,
  nome: "Maria Silva",
  cpf: "987.654.321-00",
  email: "maria@email.com",
  telefone: "(11) 98765-4321",
};
const paciente3: Paciente = {
  id: 3,
  nome: "Pedro Santos",
  cpf: "456.789.123-00",
  email: "pedro@email.com",
};

// CRIAR CONSULTA -------------------------------------------------
function criarConsulta(
  id: number,
  medico: Medico,
  paciente: Paciente,
  data: Date,
  valor: number
): Consulta {
  return {
    id,
    medico,
    paciente,
    data,
    valor,
    status: "agendada",
  };
}

// CONFIRMAR CONSULTA -----------------------------------------------
function confirmarConsulta(consulta: Consulta): Consulta {
  return {
    ...consulta,
    status: "confirmada",
  };
}

// CANCELAR CONSULTA ------------------------------------------------
// exceto realizadas
function cancelarConsulta(consulta: Consulta): Consulta | null {
  if (consulta.status === "realizada") {
    return null;
  }
  return {
    ...consulta,
    status: "cancelada",
  };
}

// EXIBIR CONSULTA --------------------------------------------------
function exibirConsulta(consulta: Consulta): string {
  const valorFormatado = consulta.valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
  return `
Consulta #${consulta.id}
Médico: ${consulta.medico.nome}
Paciente: ${consulta.paciente.nome}
Especialidade: ${consulta.medico.especialidade.nome}
Data: ${consulta.data.toLocaleDateString("pt-BR")}
Valor: ${valorFormatado}
Status: ${consulta.status}
`;
}

// LISTAR POR STATUS ----------------------------------------------
function listarConsultasPorStatus(
  consultas: Consulta[],
  status: StatusConsulta
): Consulta[] {
  return consultas.filter((consulta) => consulta.status === status);
}

// LISTAR CONSULTAS FUTURAS ------------------------------------------
function listarConsultasFuturas(consultas: Consulta[]): Consulta[] {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0); // Zera horas para comparar apenas a data
  return consultas.filter((consulta) => consulta.data >= hoje);
}

// ALTERA STATUS CONSULTA
function alterarStatusConsulta(consulta: Consulta): Consulta {
    console.log(`Status atual da consulta: ${consulta.status}`);
    const novoStatus = prompt("Digite o novo status (agendada, confirmada, cancelada, realizada): ");

   /* if (Object.values(StatusConsulta).includes(novoStatus as StatusConsulta)) {
    return {
      ...consulta,
      status: novoStatus as StatusConsulta,
    };
  } else {
    console.log("Status inválido, mantendo o anterior.");
    return consulta;
  } */
}


/* ATIVIDADE: array tipado de consultas

o que o código faz?
1. Chama uma função que cria um objeto do tipo Consulta.
Passa todas as informações necessárias.
Recebe o objeto montado.
Armazena esse objeto na constante consulta1.
*/
const consultas: Consulta[] = [];

const consulta1 = criarConsulta(
  1,
  medico1,
  paciente1,
  new Date(),
  350
);
const consultaConfirmada = confirmarConsulta(consulta1);
console.log("=== CONSULTA CONFIRMADA ===");
console.log(exibirConsulta(consultaConfirmada));

const consulta2 = criarConsulta(
  2,
  medico2,
  paciente3,
  new Date(2026, 2, 10),
  350
);

const consulta3 = criarConsulta(
  3,
  medico3,
  paciente2,
  new Date(2026, 8, 8),
  350
);

const consulta4 = criarConsulta(
  4,
  medico1,
  paciente1,
  new Date(2026, 10, 8),
  350
);

const consulta5 = criarConsulta(
  5,
  medico3,
  paciente1,
  new Date(2026, 4, 3),
  350
);

alterarStatusConsulta(consulta4, "realizada")
alterarStatusConsulta(consulta2, "cancelada")