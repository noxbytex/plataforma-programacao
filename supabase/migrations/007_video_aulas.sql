-- 007_video_aulas.sql
-- Vídeo em cada aula (YouTube ou Vimeo) + créditos do autor. Pode rodar mais de uma vez.

alter table public.lessons add column if not exists video_url text;
alter table public.lessons add column if not exists video_credit text;

-- Só aceita links https do YouTube ou do Vimeo (evita endereços de outros sites).
alter table public.lessons drop constraint if exists lessons_video_url_check;
alter table public.lessons add constraint lessons_video_url_check
  check (video_url is null or video_url ~ '^https://((www|m)\.)?(youtube\.com|youtu\.be|vimeo\.com)/');

-- Vídeos do canal Curso em Vídeo (prof. Gustavo Guanabara), gratuitos no YouTube: Dia 1 do "Curso de Algoritmos"; Dias 2 a 5 do "Curso de JavaScript".
-- Escolhidos pelo título (não foram assistidos por inteiro): confira se combinam com a sua aula.
-- Quando você gravar os seus, é só trocar o link com o mesmo comando "update".
update public.lessons set video_url = 'https://youtu.be/8mei6uVttho', video_credit = 'Curso em Vídeo (prof. Gustavo Guanabara)' where day_number = 1;  -- Introdução a Algoritmos (Curso de Algoritmos #01, 14 min)
update public.lessons set video_url = 'https://youtu.be/rUTKomc2gG8', video_credit = 'Curso em Vídeo (prof. Gustavo Guanabara)' where day_number = 2;  -- JavaScript: como chegamos até aqui?
update public.lessons set video_url = 'https://youtu.be/OmmJBfcMJA8', video_credit = 'Curso em Vídeo (prof. Gustavo Guanabara)' where day_number = 3;  -- Criando o seu primeiro script
update public.lessons set video_url = 'https://youtu.be/Vbabsye7mWo', video_credit = 'Curso em Vídeo (prof. Gustavo Guanabara)' where day_number = 4;  -- Variáveis e Tipos Primitivos
update public.lessons set video_url = 'https://youtu.be/Vbabsye7mWo', video_credit = 'Curso em Vídeo (prof. Gustavo Guanabara)' where day_number = 5;  -- Variáveis e Tipos Primitivos (revisão)

-- PARA COLOCAR O SEU PRÓPRIO VÍDEO EM UMA AULA:
-- update public.lessons set video_url = 'https://youtu.be/SEU_CODIGO', video_credit = null where day_number = 1;
