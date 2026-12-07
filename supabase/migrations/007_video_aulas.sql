-- 007_video_aulas.sql
-- Permite colocar um vídeo (YouTube ou Vimeo) em cada aula. Pode rodar mais de uma vez.

alter table public.lessons add column if not exists video_url text;

-- Só aceita links https do YouTube ou do Vimeo (evita endereços de outros sites).
alter table public.lessons drop constraint if exists lessons_video_url_check;
alter table public.lessons add constraint lessons_video_url_check
  check (video_url is null or video_url ~ '^https://((www|m)\.)?(youtube\.com|youtu\.be|vimeo\.com)/');

-- COMO COLOCAR O VÍDEO DE UMA AULA (exemplo para o Dia 1):
-- update public.lessons set video_url = 'https://youtu.be/SEU_CODIGO' where day_number = 1;
