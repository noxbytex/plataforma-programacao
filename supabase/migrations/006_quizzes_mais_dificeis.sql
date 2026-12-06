-- 006_quizzes_mais_dificeis.sql
-- Troca os quizzes dos Dias 1 a 5 por versões mais difíceis (8 perguntas cada, com pegadinhas).
-- O progresso e o XP dos alunos NÃO são alterados. Pode rodar mais de uma vez.

do $$
declare v_lesson uuid;
begin
  select id into v_lesson from public.lessons where day_number = 1;
  if v_lesson is null then raise exception 'Aula do dia 1 não encontrada. Rode antes o 003_seed_fase1.sql.'; end if;
  delete from public.quiz_questions where lesson_id = v_lesson;
  insert into public.quiz_questions (lesson_id, question, options, correct_answer, explanation, order_index) values
    (v_lesson, $q$Um robô recebe a instrução "pegue o copo", mas há três copos na mesa. O que acontece?$q$, $j$["Ele escolhe o mais bonito", "Ele pega os três copos de uma vez", "Ele trava ou escolhe sem critério, porque a instrução é ambígua", "Ele procura o copo na internet"]$j$::jsonb, 2, $e$O computador não tem bom senso: instruções ambíguas geram travamento ou escolhas sem critério.$e$, 1),
    (v_lesson, $q$Qual sequência de passos para cozinhar macarrão está na ordem certa?$q$, $j$["Escorrer, ferver a água, colocar a massa, servir", "Colocar a massa, ferver a água, escorrer, servir", "Ferver a água, escorrer, colocar a massa, servir", "Ferver a água, colocar a massa, escorrer, servir"]$j$::jsonb, 3, $e$A ordem importa: cada passo depende do que foi feito antes dele.$e$, 2),
    (v_lesson, $q$Qual afirmação sobre programas é FALSA?$q$, $j$["O computador executa as instruções na ordem em que foram escritas", "Um algoritmo pode ser descrito antes de virar código", "Uma linguagem de programação serve para escrever instruções que a máquina entende", "Se uma instrução estiver mal escrita, o computador corrige sozinho e entende o que você queria"]$j$::jsonb, 3, $e$O computador não adivinha a intenção. Ele só cumpre o que está escrito.$e$, 3),
    (v_lesson, $q$Um algoritmo de login tem estes passos: 1) ler a senha, 2) mostrar "Bem-vindo!", 3) verificar se a senha está correta. Qual é o problema?$q$, $j$["O passo 2 acontece antes da verificação do passo 3", "Faltou um passo de internet", "O passo 1 é desnecessário", "Algoritmos não podem ter 3 passos"]$j$::jsonb, 0, $e$A mensagem de boas-vindas deveria vir depois da verificação. A ordem dos passos define o comportamento.$e$, 4),
    (v_lesson, $q$Ana escreveu 5 passos detalhados para trocar uma lâmpada. Beto escreveu só "troque a lâmpada". Qual versão é melhor para um computador e por quê?$q$, $j$["A de Beto, porque é mais curta", "A de Ana, porque o computador não deduz detalhes que não foram escritos", "As duas, porque o computador completa o que falta", "Nenhuma, computadores não trocam lâmpadas"]$j$::jsonb, 1, $e$Quanto mais claro e detalhado, melhor: o computador só faz o que está explícito.$e$, 5),
    (v_lesson, $q$Você escreveu um programa, ele rodou, mas o resultado saiu diferente do que você queria. O mais provável é que:$q$, $j$["As instruções, do jeito que foram escritas, levam a esse resultado", "O computador mudou a ordem dos passos para ser mais rápido", "O processador se confundiu", "A linguagem ignora passos muito longos"]$j$::jsonb, 0, $e$O computador faz exatamente o que está escrito. Se o resultado é outro, as instruções precisam ser ajustadas.$e$, 6),
    (v_lesson, $q$Qual é a principal diferença entre usar um aplicativo e programar?$q$, $j$["Quem programa usa o celular mais rápido", "Usar um app exige mais matemática", "Programar é criar as instruções que o aplicativo vai seguir", "Não há diferença"]$j$::jsonb, 2, $e$Quem usa segue o que já foi criado. Quem programa cria as instruções.$e$, 7),
    (v_lesson, $q$Qual opção descreve melhor um algoritmo?$q$, $j$["Um programa já instalado no celular", "Um passo a passo que resolve um problema, independente da linguagem", "Uma linguagem de programação específica", "Um tipo de erro do computador"]$j$::jsonb, 1, $e$Algoritmo é a ideia (os passos). A linguagem é só uma forma de escrevê-lo.$e$, 8);

  select id into v_lesson from public.lessons where day_number = 2;
  if v_lesson is null then raise exception 'Aula do dia 2 não encontrada. Rode antes o 003_seed_fase1.sql.'; end if;
  delete from public.quiz_questions where lesson_id = v_lesson;
  insert into public.quiz_questions (lesson_id, question, options, correct_answer, explanation, order_index) values
    (v_lesson, $q$Em um app de delivery você escolhe uma pizza, toca em "pedir", o app calcula o total com a taxa e mostra "Pedido confirmado: R$ 45". Qual é a SAÍDA?$q$, $j$["Escolher a pizza", "Mostrar \"Pedido confirmado: R$ 45\"", "Tocar em \"pedir\"", "Calcular o total com a taxa"]$j$::jsonb, 1, $e$Saída é o que o programa mostra ou entrega no final.$e$, 1),
    (v_lesson, $q$Uma calculadora mostra 12 quando você digita 3 × 5. Ela roda sem nenhum aviso. Que tipo de erro é esse?$q$, $j$["De escrita (sintaxe)", "De internet", "De lógica", "De tela"]$j$::jsonb, 2, $e$Roda sem avisos mas dá o resultado errado: erro de lógica.$e$, 2),
    (v_lesson, $q$Qual afirmação sobre o sistema binário está CORRETA?$q$, $j$["Textos, fotos e vídeos também são representados por 0 e 1", "Apenas os números são representados com 0 e 1", "Programadores precisam escrever tudo em 0 e 1", "O computador entende português se não houver acentos"]$j$::jsonb, 0, $e$Tudo no computador é representado por sequências de 0 e 1. A linguagem de programação faz a tradução.$e$, 3),
    (v_lesson, $q$Um programa tem as instruções: 1) mostrar "A"  2) mostrar "B"  3) mostrar "C". Se trocarmos de lugar a linha 1 com a linha 3, o que aparece?$q$, $j$["A, B, C", "C, B, A", "B, A, C", "C, A, B"]$j$::jsonb, 1, $e$Ficam na ordem: mostrar C, mostrar B, mostrar A. A ordem das linhas muda o resultado.$e$, 4),
    (v_lesson, $q$O programa nem chega a rodar e mostra um aviso: "falta fechar as aspas". Que erro é esse?$q$, $j$["De lógica", "De entrada", "De processamento", "De escrita (sintaxe)"]$j$::jsonb, 3, $e$Erros de escrita impedem o programa de rodar, e a linguagem costuma avisar.$e$, 5),
    (v_lesson, $q$Um semáforo inteligente: (a) o sensor detecta quantos carros há, (b) o programa calcula quanto tempo deixar o sinal verde, (c) a luz verde acende. Qual é a classificação correta?$q$, $j$["a entrada, b processamento, c saída", "a processamento, b entrada, c saída", "a saída, b entrada, c processamento", "a, b e c são todas entradas"]$j$::jsonb, 0, $e$O sensor fornece dados (entrada), o cálculo transforma esses dados (processamento) e a luz é o resultado (saída).$e$, 6),
    (v_lesson, $q$Depuração (debugging) é:$q$, $j$["Escrever o programa pela primeira vez", "Traduzir o código para binário", "Encontrar e corrigir erros no programa", "Executar o programa várias vezes seguidas"]$j$::jsonb, 2, $e$Depurar é investigar e corrigir erros.$e$, 7),
    (v_lesson, $q$Por que erros de lógica costumam ser mais difíceis de achar que erros de escrita?$q$, $j$["Porque o programa não roda e some", "Porque só aparecem em programas grandes", "Porque exigem um computador mais potente", "Porque o programa roda normalmente, sem aviso, e só o resultado errado revela o problema"]$j$::jsonb, 3, $e$Sem aviso nenhum, só dá para perceber o erro conferindo o resultado.$e$, 8);

  select id into v_lesson from public.lessons where day_number = 3;
  if v_lesson is null then raise exception 'Aula do dia 3 não encontrada. Rode antes o 003_seed_fase1.sql.'; end if;
  delete from public.quiz_questions where lesson_id = v_lesson;
  insert into public.quiz_questions (lesson_id, question, options, correct_answer, explanation, order_index) values
    (v_lesson, $q$O que este código mostra?
console.log("2 + 3");
console.log(2 + 3);$q$, $j$["2 + 3 e 5", "5 e 5", "2 + 3 e 2 + 3", "5 e 2 + 3"]$j$::jsonb, 0, $e$Entre aspas é texto, mostrado igualzinho. Sem aspas, a conta é feita.$e$, 1),
    (v_lesson, $q$Qual destas linhas funciona SEM dar erro?$q$, $j$["console.log('Oi\");", "console.log(\"Oi\";", "Console.log(\"Oi\");", "console.log(\"Oi\")"]$j$::jsonb, 3, $e$O ponto e vírgula é convenção e não causa erro se faltar. As outras têm aspas misturadas, parêntese faltando ou C maiúsculo.$e$, 2),
    (v_lesson, $q$O que aparece na tela?
console.log("A");
// console.log("B");
console.log("C");$q$, $j$["A, B e C", "B apenas", "A e C", "Erro"]$j$::jsonb, 2, $e$A linha com // é comentário e é ignorada.$e$, 3),
    (v_lesson, $q$Qual destes comandos dá erro por causa de letras maiúsculas e minúsculas?$q$, $j$["console.log(\"Console\");", "Console.log(\"console\");", "console.log(\"CONSOLE.LOG\");", "console.log(\"Log\");"]$j$::jsonb, 1, $e$O nome do comando precisa ser console.log. Maiúsculas dentro do texto são só texto.$e$, 4),
    (v_lesson, $q$O que este código mostra, linha por linha?
console.log("10 - 4");
console.log(10 - 4);
console.log(10 - 4 + 1);$q$, $j$["6, 6 e 7", "10 - 4, 10 - 4 e 7", "10 - 4, 6 e 5", "10 - 4, 6 e 7"]$j$::jsonb, 3, $e$A primeira linha é texto. As outras são contas: 10 - 4 = 6 e 6 + 1 = 7.$e$, 5),
    (v_lesson, $q$Um aluno escreveu console.log(Bom dia); e deu erro. Qual é a causa?$q$, $j$["Faltaram as aspas em volta do texto", "Faltou o ponto e vírgula", "Há parênteses demais", "A palavra dia é proibida"]$j$::jsonb, 0, $e$Sem aspas, o JavaScript acha que Bom dia são nomes de variáveis que não existem.$e$, 6),
    (v_lesson, $q$Quantas linhas aparecem na tela?
console.log("1");
// console.log("2");
console.log("3");
// console.log("4");$q$, $j$["4", "3", "2", "1"]$j$::jsonb, 2, $e$Duas linhas são comentários. Aparecem só 1 e 3.$e$, 7),
    (v_lesson, $q$Qual afirmação é VERDADEIRA?$q$, $j$["Comentários também aparecem na tela", "Texto entre aspas é mostrado exatamente como foi escrito", "O código é lido de baixo para cima", "Números precisam estar entre aspas para aparecer"]$j$::jsonb, 1, $e$O que está entre aspas é mostrado do jeito que está. O código é lido de cima para baixo.$e$, 8);

  select id into v_lesson from public.lessons where day_number = 4;
  if v_lesson is null then raise exception 'Aula do dia 4 não encontrada. Rode antes o 003_seed_fase1.sql.'; end if;
  delete from public.quiz_questions where lesson_id = v_lesson;
  insert into public.quiz_questions (lesson_id, question, options, correct_answer, explanation, order_index) values
    (v_lesson, $q$Qual é o resultado?
let a = 3;
let b = a;
a = 10;
console.log(b);$q$, $j$["3", "13", "10", "a"]$j$::jsonb, 0, $e$b recebeu uma cópia do valor 3. Mudar a depois não altera b.$e$, 1),
    (v_lesson, $q$Qual é o resultado?
let x = 2;
x = x * 5;
x = x + 1;
console.log(x);$q$, $j$["10", "26", "7", "11"]$j$::jsonb, 3, $e$x = 2, depois 2 * 5 = 10, depois 10 + 1 = 11.$e$, 2),
    (v_lesson, $q$Qual destes códigos dá erro?$q$, $j$["let a = 1;\na = 2;", "let c = 1;\nc = c + 1;", "const b = 1;\nb = 2;", "let d;\nd = 5;"]$j$::jsonb, 2, $e$const não permite trocar o valor depois. let permite.$e$, 3),
    (v_lesson, $q$Qual nome de variável é INVÁLIDO?$q$, $j$["2pontos", "pontos2", "pontos_extras", "pontosTotais"]$j$::jsonb, 0, $e$Nomes não podem começar com número.$e$, 4),
    (v_lesson, $q$O que aparece?
let nome = "Lia";
console.log("nome");
console.log(nome);$q$, $j$["Lia e Lia", "nome e nome", "nome e Lia", "Lia e nome"]$j$::jsonb, 2, $e$Entre aspas é o texto nome. Sem aspas é o valor guardado na variável.$e$, 5),
    (v_lesson, $q$O que aparece?
let nome = "Ana";
let Nome = "Bia";
console.log(nome);$q$, $j$["Bia", "Erro: nomes repetidos", "AnaBia", "Ana"]$j$::jsonb, 3, $e$Maiúsculas importam: nome e Nome são variáveis diferentes.$e$, 6),
    (v_lesson, $q$O que acontece?
console.log(pontos);
let pontos = 5;$q$, $j$["Mostra 5", "Dá erro, pois a variável é usada antes de ser criada", "Mostra 0", "Mostra pontos"]$j$::jsonb, 1, $e$O código é lido de cima para baixo. A variável ainda não existia na primeira linha.$e$, 7),
    (v_lesson, $q$Em qual caso const é a escolha mais adequada?$q$, $j$["O placar de um jogo", "O nome fixo do jogo", "A idade de um aluno que faz aniversário", "Um contador de cliques"]$j$::jsonb, 1, $e$const é para valores que não devem mudar. Os outros mudam com o tempo.$e$, 8);

  select id into v_lesson from public.lessons where day_number = 5;
  if v_lesson is null then raise exception 'Aula do dia 5 não encontrada. Rode antes o 003_seed_fase1.sql.'; end if;
  delete from public.quiz_questions where lesson_id = v_lesson;
  insert into public.quiz_questions (lesson_id, question, options, correct_answer, explanation, order_index) values
    (v_lesson, $q$O que aparece?
console.log("7" + "3");$q$, $j$["73", "10", "Erro", "7 + 3"]$j$::jsonb, 0, $e$Entre textos, o + junta: 73.$e$, 1),
    (v_lesson, $q$O que aparece?
console.log(typeof "42");
console.log(typeof 42);$q$, $j$["number e number", "string e string", "number e string", "string e number"]$j$::jsonb, 3, $e$"42" com aspas é texto (string). 42 sem aspas é number.$e$, 2),
    (v_lesson, $q$O que aparece?
console.log(typeof true);
console.log(typeof "true");$q$, $j$["boolean e boolean", "string e string", "string e boolean", "boolean e string"]$j$::jsonb, 3, $e$true sem aspas é boolean. "true" com aspas é texto.$e$, 3),
    (v_lesson, $q$O que aparece?
console.log("Total: " + 5 + 3);$q$, $j$["Total: 8", "8", "Total: 53", "Erro"]$j$::jsonb, 2, $e$Depois do texto, cada + junta ao texto: Total: 5 e depois 3, resultando em Total: 53.$e$, 4),
    (v_lesson, $q$O que aparece?
console.log(5 + 3 + " pontos");$q$, $j$["8 pontos", "53 pontos", "5 + 3 pontos", "Erro"]$j$::jsonb, 0, $e$Lê-se da esquerda para a direita: 5 + 3 = 8 (números) e só depois junta com o texto.$e$, 5),
    (v_lesson, $q$Qual destes valores é um boolean?$q$, $j$["\"false\"", "False", "true", "\"verdadeiro\""]$j$::jsonb, 2, $e$Boolean é true ou false, em minúsculas e sem aspas.$e$, 6),
    (v_lesson, $q$O que aparece?
let idade = "15";
console.log(typeof idade);$q$, $j$["number", "string", "boolean", "Erro"]$j$::jsonb, 1, $e$Os números entre aspas viram texto.$e$, 7),
    (v_lesson, $q$Qual expressão resulta no número 20?$q$, $j$["\"10\" + \"10\"", "10 + 10", "\"10\" + 10", "10 + \"10\""]$j$::jsonb, 1, $e$Só 10 + 10 (sem aspas) soma números. As outras juntam textos e dão "1010".$e$, 8);

end $$;
