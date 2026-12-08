-- 006_quizzes_mais_dificeis.sql
-- Troca os quizzes dos Dias 1 a 5 por versões mais difíceis (nível prova, com pegadinhas).
-- O progresso e o XP dos alunos NÃO são alterados. Pode rodar mais de uma vez.

do $$
declare v_lesson uuid;
begin
  select id into v_lesson from public.lessons where day_number = 1;
  if v_lesson is null then raise exception 'Aula do dia 1 não encontrada. Rode antes o 003_seed_fase1.sql.'; end if;
  delete from public.quiz_questions where lesson_id = v_lesson;
  insert into public.quiz_questions (lesson_id, question, options, correct_answer, explanation, order_index) values
    (v_lesson, $q$Um desenvolvedor criou um algoritmo para abrir uma porta eletrônica. As instruções são:
• Solicitar uma senha.
• Comparar a senha informada com a senha cadastrada.
• Liberar a fechadura caso sejam iguais.
• Exibir "Acesso permitido".
Durante os testes, percebeu que a mensagem aparece mesmo quando as senhas são diferentes. Qual análise é mais adequada?$q$, $j$["Existe uma falha na lógica que controla a exibição da mensagem.", "O algoritmo está correto, mas a linguagem utilizada não reconhece comparações.", "O computador está executando as instruções em uma ordem aleatória.", "A senha deveria ser transformada em um algoritmo antes da comparação."]$j$::jsonb, 0, $e$A mensagem não depende do resultado da comparação: o erro está na lógica do algoritmo, e não na linguagem nem na ordem de execução.$e$, 1),
    (v_lesson, $q$Considere as afirmações sobre algoritmos e programas:
I. Um algoritmo é uma sequência de passos que resolve um problema específico.
II. Um programa de computador pode ser visto como a solução de um problema, escrita para o computador executar.
III. Utilizar uma linguagem de programação garante que a solução esteja logicamente correta.
IV. A ordem dos passos não influencia o resultado, desde que todos os passos estejam presentes.
Assinale a alternativa correta:$q$, $j$["II, III e IV.", "I, II e IV.", "I e II apenas.", "I, III e IV."]$j$::jsonb, 2, $e$III é falsa (a linguagem não corrige a lógica) e IV é falsa (mudar a ordem pode tornar o algoritmo ineficaz).$e$, 2),
    (v_lesson, $q$Um aplicativo resolve equações. O usuário informa três valores (A, B e C), o programa faz um cálculo intermediário chamado delta e mostra o resultado. Com A = 1, B = 2 e C = 3, o delta é negativo e o programa mostra "não existem raízes reais". Um colega afirma que o programa está com defeito, pois não mostrou nenhum número. Qual é a melhor avaliação?$q$, $j$["O programa tem defeito, porque todo programa precisa sempre mostrar um número.", "O computador leu os valores de A, B e C de forma errada.", "O programa pode estar correto, pois para certos valores de entrada o resultado esperado é não existirem raízes reais.", "O algoritmo deveria descartar os valores que não geram resultado numérico."]$j$::jsonb, 2, $e$Valores de entrada diferentes levam a resultados diferentes (delta positivo, zero ou negativo). Antes de concluir que há defeito, é preciso analisar o que o problema exige para aqueles valores.$e$, 3),
    (v_lesson, $q$Um aluno escreveu um algoritmo para calcular o valor de uma compra. O resultado apresentado está incorreto, mas todas as instruções foram executadas exatamente na ordem determinada. Qual conclusão apresenta o raciocínio mais correto?$q$, $j$["Se todas as instruções foram executadas, o resultado obrigatoriamente deveria estar correto.", "O problema está necessariamente no processador do computador.", "Algoritmos não conseguem realizar operações matemáticas sem uma linguagem específica.", "A execução correta das instruções não garante que a lógica do algoritmo esteja correta."]$j$::jsonb, 3, $e$O computador executa o que foi escrito. Se o resultado está errado, a lógica das instruções pode estar errada.$e$, 4),
    (v_lesson, $q$Um sistema precisa verificar a idade de uma pessoa antes de liberar determinado conteúdo. O desenvolvedor escreveu:
• Solicitar a idade.
• Liberar o conteúdo.
• Verificar se a idade atende ao requisito.
Qual alteração representa a melhor correção lógica?$q$, $j$["Verificar o requisito antes de decidir se o conteúdo será liberado.", "Retirar a primeira instrução e utilizar uma idade padrão.", "Manter a sequência, mas executar a terceira instrução duas vezes.", "Trocar a ordem das duas primeiras instruções, sem alterar a terceira."]$j$::jsonb, 0, $e$A ordem importa: o conteúdo só pode ser liberado depois da verificação.$e$, 5),
    (v_lesson, $q$Um estudante afirma que, se dois algoritmos diferentes resolvem o mesmo problema, pelo menos um deles está errado. Para atravessar a rua, Ana escreveu: (1) parar na calçada, (2) olhar para os dois lados, (3) atravessar, (4) chegar do outro lado. Carla escreveu: (1) ir até a faixa de pedestres, (2) esperar o sinal abrir, (3) olhar para os dois lados, (4) atravessar. Qual alternativa apresenta a melhor avaliação da afirmação?$q$, $j$["Está incorreta, porque versões diferentes podem atingir o objetivo, desde que a ordem dos passos leve ao resultado esperado.", "Está correta, porque somente o algoritmo de Carla considera o sinal.", "Está incorreta somente se os dois algoritmos forem escritos pela mesma pessoa.", "Está correta, porque existe apenas uma sequência de passos válida para cada problema."]$j$::jsonb, 0, $e$Existem várias formas de resolver o mesmo problema. O que importa é que os passos, na ordem escolhida, cheguem ao objetivo com segurança.$e$, 6),
    (v_lesson, $q$Um professor escreveu um passo a passo que recebe os valores A, B e C, calcula o delta e informa o resultado. Depois, esse passo a passo foi escrito em uma linguagem de programação para que o computador o execute sozinho. Qual alternativa descreve corretamente a relação entre algoritmo e programa nesse caso?$q$, $j$["O programa dispensa o algoritmo, pois o computador decide sozinho quais passos seguir.", "O programa é apenas o resultado mostrado ao final, e o algoritmo é a tela do aplicativo.", "O algoritmo só passa a existir depois que o programa foi escrito em uma linguagem.", "O algoritmo é o passo a passo que resolve o problema, e o programa é essa solução escrita para o computador executar."]$j$::jsonb, 3, $e$Primeiro existe a solução (algoritmo). O programa é essa solução escrita de um jeito que o computador consegue executar.$e$, 7),
    (v_lesson, $q$Considere as seguintes afirmações:
I. Rotinas do dia a dia, como atravessar a rua, podem ser descritas como algoritmos.
II. Um algoritmo pode ser planejado antes da escolha da linguagem de programação.
III. Todo erro em um programa é causado por uma falha física no computador.
IV. Alterar a ordem dos passos de um algoritmo pode torná-lo ineficaz.
Qual alternativa apresenta somente as afirmações verdadeiras?$q$, $j$["I, II e III.", "I, II e IV.", "I, III e IV.", "II, III e IV."]$j$::jsonb, 1, $e$III é falsa: a maioria dos erros vem das instruções escritas, e não de falhas físicas.$e$, 8),
    (v_lesson, $q$Uma equipe criou o programa de equações e o testou apenas com A = 2, B = 5 e C = 2, que geram delta positivo. Como funcionou, declarou o programa pronto. Mais tarde, usuários relataram resultados estranhos com outros valores. Qual princípio da construção de algoritmos foi mais negligenciado?$q$, $j$["A necessidade de utilizar uma linguagem de programação conhecida.", "A importância de considerar diferentes situações de entrada (como delta positivo, zero ou negativo) ao elaborar e testar a solução.", "A necessidade de diminuir a quantidade de instruções do programa.", "A utilização de computadores com maior capacidade de processamento."]$j$::jsonb, 1, $e$Um bom algoritmo precisa funcionar nas diferentes situações possíveis, e não só no caso testado.$e$, 9),
    (v_lesson, $q$Sobre a relação entre rotina e algoritmo, qual alternativa é mais adequada?$q$, $j$["Uma rotina só pode ser chamada de algoritmo depois de ser executada por um computador.", "Uma rotina do dia a dia reproduz passos em ordem para atingir um objetivo, por isso pode ser descrita como um algoritmo.", "A ordem dos passos é irrelevante nas rotinas, mas essencial nos programas.", "Algoritmos existem apenas para resolver cálculos matemáticos."]$j$::jsonb, 1, $e$Rotina e algoritmo têm em comum a repetição de um padrão de passos organizados para um objetivo.$e$, 10);

  select id into v_lesson from public.lessons where day_number = 2;
  if v_lesson is null then raise exception 'Aula do dia 2 não encontrada. Rode antes o 003_seed_fase1.sql.'; end if;
  delete from public.quiz_questions where lesson_id = v_lesson;
  insert into public.quiz_questions (lesson_id, question, options, correct_answer, explanation, order_index) values
    (v_lesson, $q$Em um app de delivery você escolhe uma pizza, toca em "pedir", o app calcula o total com a taxa e mostra "Pedido confirmado: R$ 45". Qual é a SAÍDA?$q$, $j$["Escolher a pizza", "Calcular o total com a taxa", "Mostrar \"Pedido confirmado: R$ 45\"", "Tocar em \"pedir\""]$j$::jsonb, 2, $e$Saída é o que o programa mostra ou entrega no final.$e$, 1),
    (v_lesson, $q$Uma calculadora mostra 12 quando você digita 3 × 5. Ela roda sem nenhum aviso. Que tipo de erro é esse?$q$, $j$["De escrita (sintaxe)", "De internet", "De lógica", "De tela"]$j$::jsonb, 2, $e$Roda sem avisos mas dá o resultado errado: erro de lógica.$e$, 2),
    (v_lesson, $q$Qual afirmação sobre o sistema binário está CORRETA?$q$, $j$["O computador entende português se não houver acentos", "Apenas os números são representados com 0 e 1", "Programadores precisam escrever tudo em 0 e 1", "Textos, fotos e vídeos também são representados por 0 e 1"]$j$::jsonb, 3, $e$Tudo no computador é representado por sequências de 0 e 1. A linguagem de programação faz a tradução.$e$, 3),
    (v_lesson, $q$Um programa tem as instruções: 1) mostrar "A"  2) mostrar "B"  3) mostrar "C". Se trocarmos de lugar a linha 1 com a linha 3, o que aparece?$q$, $j$["A, B, C", "C, B, A", "B, A, C", "C, A, B"]$j$::jsonb, 1, $e$Ficam na ordem: mostrar C, mostrar B, mostrar A. A ordem das linhas muda o resultado.$e$, 4),
    (v_lesson, $q$O programa nem chega a rodar e mostra um aviso: "falta fechar as aspas". Que erro é esse?$q$, $j$["De escrita (sintaxe)", "De lógica", "De processamento", "De entrada"]$j$::jsonb, 0, $e$Erros de escrita impedem o programa de rodar, e a linguagem costuma avisar.$e$, 5),
    (v_lesson, $q$Um semáforo inteligente: (a) o sensor detecta quantos carros há, (b) o programa calcula quanto tempo deixar o sinal verde, (c) a luz verde acende. Qual é a classificação correta?$q$, $j$["a entrada, b processamento, c saída", "a processamento, b entrada, c saída", "a saída, b entrada, c processamento", "a, b e c são todas entradas"]$j$::jsonb, 0, $e$O sensor fornece dados (entrada), o cálculo transforma esses dados (processamento) e a luz é o resultado (saída).$e$, 6),
    (v_lesson, $q$Depuração (debugging) é:$q$, $j$["Escrever o programa pela primeira vez", "Encontrar e corrigir erros no programa", "Traduzir o código para binário", "Executar o programa várias vezes seguidas"]$j$::jsonb, 1, $e$Depurar é investigar e corrigir erros.$e$, 7),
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
console.log("C");$q$, $j$["A, B e C", "A e C", "B apenas", "Erro"]$j$::jsonb, 1, $e$A linha com // é comentário e é ignorada.$e$, 3),
    (v_lesson, $q$Qual destes comandos dá erro por causa de letras maiúsculas e minúsculas?$q$, $j$["console.log(\"Console\");", "console.log(\"CONSOLE.LOG\");", "Console.log(\"console\");", "console.log(\"Log\");"]$j$::jsonb, 2, $e$O nome do comando precisa ser console.log. Maiúsculas dentro do texto são só texto.$e$, 4),
    (v_lesson, $q$O que este código mostra, linha por linha?
console.log("10 - 4");
console.log(10 - 4);
console.log(10 - 4 + 1);$q$, $j$["6, 6 e 7", "10 - 4, 6 e 5", "10 - 4, 6 e 7", "10 - 4, 10 - 4 e 7"]$j$::jsonb, 2, $e$A primeira linha é texto. As outras são contas: 10 - 4 = 6 e 6 + 1 = 7.$e$, 5),
    (v_lesson, $q$Um aluno escreveu console.log(Bom dia); e deu erro. Qual é a causa?$q$, $j$["Faltaram as aspas em volta do texto", "Faltou o ponto e vírgula", "Há parênteses demais", "A palavra dia é proibida"]$j$::jsonb, 0, $e$Sem aspas, o JavaScript acha que Bom dia são nomes de variáveis que não existem.$e$, 6),
    (v_lesson, $q$Quantas linhas aparecem na tela?
console.log("1");
// console.log("2");
console.log("3");
// console.log("4");$q$, $j$["4", "3", "1", "2"]$j$::jsonb, 3, $e$Duas linhas são comentários. Aparecem só 1 e 3.$e$, 7),
    (v_lesson, $q$Qual afirmação é VERDADEIRA?$q$, $j$["Comentários também aparecem na tela", "Texto entre aspas é mostrado exatamente como foi escrito", "O código é lido de baixo para cima", "Números precisam estar entre aspas para aparecer"]$j$::jsonb, 1, $e$O que está entre aspas é mostrado do jeito que está. O código é lido de cima para baixo.$e$, 8);

  select id into v_lesson from public.lessons where day_number = 4;
  if v_lesson is null then raise exception 'Aula do dia 4 não encontrada. Rode antes o 003_seed_fase1.sql.'; end if;
  delete from public.quiz_questions where lesson_id = v_lesson;
  insert into public.quiz_questions (lesson_id, question, options, correct_answer, explanation, order_index) values
    (v_lesson, $q$Qual é o resultado?
let a = 3;
let b = a;
a = 10;
console.log(b);$q$, $j$["10", "13", "a", "3"]$j$::jsonb, 3, $e$b recebeu uma cópia do valor 3. Mudar a depois não altera b.$e$, 1),
    (v_lesson, $q$Qual é o resultado?
let x = 2;
x = x * 5;
x = x + 1;
console.log(x);$q$, $j$["10", "11", "7", "26"]$j$::jsonb, 1, $e$x = 2, depois 2 * 5 = 10, depois 10 + 1 = 11.$e$, 2),
    (v_lesson, $q$Qual destes códigos dá erro?$q$, $j$["let a = 1;\na = 2;", "const b = 1;\nb = 2;", "let c = 1;\nc = c + 1;", "let d;\nd = 5;"]$j$::jsonb, 1, $e$const não permite trocar o valor depois. let permite.$e$, 3),
    (v_lesson, $q$Qual nome de variável é INVÁLIDO?$q$, $j$["2pontos", "pontos2", "pontos_extras", "pontosTotais"]$j$::jsonb, 0, $e$Nomes não podem começar com número.$e$, 4),
    (v_lesson, $q$O que aparece?
let nome = "Lia";
console.log("nome");
console.log(nome);$q$, $j$["Lia e Lia", "Lia e nome", "nome e nome", "nome e Lia"]$j$::jsonb, 3, $e$Entre aspas é o texto nome. Sem aspas é o valor guardado na variável.$e$, 5),
    (v_lesson, $q$O que aparece?
let nome = "Ana";
let Nome = "Bia";
console.log(nome);$q$, $j$["Bia", "Erro: nomes repetidos", "Ana", "AnaBia"]$j$::jsonb, 2, $e$Maiúsculas importam: nome e Nome são variáveis diferentes.$e$, 6),
    (v_lesson, $q$O que acontece?
console.log(pontos);
let pontos = 5;$q$, $j$["Mostra 5", "Mostra 0", "Dá erro, pois a variável é usada antes de ser criada", "Mostra pontos"]$j$::jsonb, 2, $e$O código é lido de cima para baixo. A variável ainda não existia na primeira linha.$e$, 7),
    (v_lesson, $q$Em qual caso const é a escolha mais adequada?$q$, $j$["O nome fixo do jogo", "O placar de um jogo", "A idade de um aluno que faz aniversário", "Um contador de cliques"]$j$::jsonb, 0, $e$const é para valores que não devem mudar. Os outros mudam com o tempo.$e$, 8);

  select id into v_lesson from public.lessons where day_number = 5;
  if v_lesson is null then raise exception 'Aula do dia 5 não encontrada. Rode antes o 003_seed_fase1.sql.'; end if;
  delete from public.quiz_questions where lesson_id = v_lesson;
  insert into public.quiz_questions (lesson_id, question, options, correct_answer, explanation, order_index) values
    (v_lesson, $q$O que aparece?
console.log("7" + "3");$q$, $j$["10", "7 + 3", "Erro", "73"]$j$::jsonb, 3, $e$Entre textos, o + junta: 73.$e$, 1),
    (v_lesson, $q$O que aparece?
console.log(typeof "42");
console.log(typeof 42);$q$, $j$["string e number", "string e string", "number e string", "number e number"]$j$::jsonb, 0, $e$"42" com aspas é texto (string). 42 sem aspas é number.$e$, 2),
    (v_lesson, $q$O que aparece?
console.log(typeof true);
console.log(typeof "true");$q$, $j$["boolean e boolean", "string e string", "string e boolean", "boolean e string"]$j$::jsonb, 3, $e$true sem aspas é boolean. "true" com aspas é texto.$e$, 3),
    (v_lesson, $q$O que aparece?
console.log("Total: " + 5 + 3);$q$, $j$["Total: 8", "Total: 53", "Erro", "8"]$j$::jsonb, 1, $e$Depois do texto, cada + junta ao texto: Total: 5 e depois 3, resultando em Total: 53.$e$, 4),
    (v_lesson, $q$O que aparece?
console.log(5 + 3 + " pontos");$q$, $j$["53 pontos", "5 + 3 pontos", "8 pontos", "Erro"]$j$::jsonb, 2, $e$Lê-se da esquerda para a direita: 5 + 3 = 8 (números) e só depois junta com o texto.$e$, 5),
    (v_lesson, $q$Qual destes valores é um boolean?$q$, $j$["\"false\"", "False", "true", "\"verdadeiro\""]$j$::jsonb, 2, $e$Boolean é true ou false, em minúsculas e sem aspas.$e$, 6),
    (v_lesson, $q$O que aparece?
let idade = "15";
console.log(typeof idade);$q$, $j$["string", "number", "boolean", "Erro"]$j$::jsonb, 0, $e$Os números entre aspas viram texto.$e$, 7),
    (v_lesson, $q$Qual expressão resulta no número 20?$q$, $j$["\"10\" + \"10\"", "10 + 10", "\"10\" + 10", "10 + \"10\""]$j$::jsonb, 1, $e$Só 10 + 10 (sem aspas) soma números. As outras juntam textos e dão "1010".$e$, 8);

end $$;
