type Prioridade = "baixa" | "media" | "alta";

interface Tarefa {
  titulo: string;
  prioridade: Prioridade;
  categoria?: string;
}

const listaDeTarefas: Tarefa[] = [];

function adicionarTarefa(titulo: string, prioridade: Prioridade, categoria?: string) : string  {
  const novaTarefa: Tarefa = {
    titulo: titulo,
    prioridade: prioridade,
    categoria: categoria
  };
  
  listaDeTarefas.push(novaTarefa);

  return "Tarefa adicionada!";
}

function listarTarefasPorPrioridade(prioridade: Prioridade): Tarefa[] {
  return listaDeTarefas.filter(function (tarefa) {
    return tarefa.prioridade === prioridade;
  });
}

console.log(adicionarTarefa("Ver as aulas do TT", "alta", "Estudo"));
console.log(adicionarTarefa("Fazer compras", "baixa"));
console.log(adicionarTarefa("Praticar exercícios", "alta", "Saúde"));

console.log("Tarefas de alta prioridade:", listarTarefasPorPrioridade("alta"));

//novos testes

console.log(adicionarTarefa("Lavar louca", "media"));
console.log(adicionarTarefa("Arrumar o quarto", "baixa", "Limpeza"));
console.log(adicionarTarefa("MArcar consulta", "alta", "Saude"));

console.log("Tarefas de baixa prioridade:", listarTarefasPorPrioridade("baixa"));
console.log("Tarefas de media prioridade:", listarTarefasPorPrioridade("media"));