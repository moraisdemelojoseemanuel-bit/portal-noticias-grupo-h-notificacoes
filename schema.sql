CREATE TABLE IF NOT EXISTS news (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  summary TEXT NOT NULL,
  image TEXT NOT NULL,
  paragraphs TEXT NOT NULL,
  published_at TEXT NOT NULL
);

INSERT INTO news (id, category, title, subtitle, summary, image, paragraphs, published_at)
SELECT 1, 'Cidade',
'Obras de pavimentação contemplam 12 ruas de Capitão de Campos',
'Intervenções representam aproximadamente 11 mil metros quadrados de melhorias na mobilidade urbana.',
'Intervenções representam aproximadamente 11 mil metros quadrados de melhorias na mobilidade urbana.',
'./img/pavimentacao.jpg',
'["A infraestrutura urbana é um dos temas importantes para o desenvolvimento de Capitão de Campos. As ações de pavimentação anunciadas para 12 ruas representam aproximadamente 11 mil metros quadrados de intervenções.","A melhoria das vias contribui para a circulação de moradores, veículos e serviços, além de facilitar o acesso a diferentes áreas da cidade.","O acompanhamento das obras e a conservação dos espaços públicos são fundamentais para que os benefícios sejam mantidos ao longo do tempo. Esta matéria apresenta conteúdo demonstrativo para o projeto acadêmico do portal."]',
'2026-12-25T00:00:00.000Z'
WHERE NOT EXISTS (SELECT 1 FROM news WHERE id = 1);

INSERT INTO news (id, category, title, subtitle, summary, image, paragraphs, published_at)
SELECT 2, 'Cultura',
'Arraiá do Nosso Capitão celebra a cultura e as tradições populares',
'Programação reúne apresentações, música, comidas típicas e participação da comunidade.',
'Programação reúne apresentações, música, comidas típicas e participação da comunidade.',
'./img/arraia.jpg',
'["As festas juninas fazem parte das manifestações culturais mais presentes no Nordeste. Em Capitão de Campos, o Arraiá do Nosso Capitão destaca a valorização das tradições populares e o encontro da comunidade.","A programação cultural pode reunir apresentações de dança, música, comidas típicas e atividades preparadas por participantes locais.","Além do aspecto cultural, eventos desse tipo movimentam o comércio e oferecem espaço para artistas, grupos e empreendedores da cidade. O conteúdo desta notícia é demonstrativo e pode ser atualizado com informações oficiais do evento."]',
'2026-12-24T00:00:00.000Z'
WHERE NOT EXISTS (SELECT 1 FROM news WHERE id = 2);

INSERT INTO news (id, category, title, subtitle, summary, image, paragraphs, published_at)
SELECT 3, 'Esporte',
'Arena Resendão recebe melhorias para fortalecer o esporte local',
'Espaço passa por melhorias na estrutura e se prepara para receber a Super Copa APPM 2026.',
'Espaço passa por melhorias na estrutura e se prepara para receber a Super Copa APPM 2026.',
'./img/arena-resendao.jpg',
'["A Arena Resendão é um espaço de referência para a prática esportiva em Capitão de Campos. As melhorias mencionadas para o local incluem intervenções na cobertura das arquibancadas e na iluminação.","A estrutura adequada contribui para oferecer melhores condições a atletas, equipes e torcedores.","Entre os eventos previstos no calendário esportivo está a Super Copa APPM 2026. A valorização dos espaços esportivos incentiva a participação da comunidade e amplia as oportunidades para o esporte local."]',
'2026-12-23T00:00:00.000Z'
WHERE NOT EXISTS (SELECT 1 FROM news WHERE id = 3);

INSERT INTO news (id, category, title, subtitle, summary, image, paragraphs, published_at)
SELECT 4, 'Educação',
'Ações de alfabetização reforçam o compromisso com a educação',
'Iniciativas de acompanhamento e incentivo à leitura valorizam a aprendizagem dos estudantes.',
'Iniciativas de acompanhamento e incentivo à leitura valorizam a aprendizagem dos estudantes.',
'./img/educacao.jpg',
'["A alfabetização é uma etapa essencial da formação escolar. O desenvolvimento da leitura e da escrita amplia as possibilidades de aprendizagem e permite que os estudantes avancem com mais autonomia nas diferentes áreas do conhecimento.","Ações de acompanhamento pedagógico, atividades de leitura e participação das famílias podem contribuir para identificar necessidades e apoiar o desenvolvimento dos alunos.","Valorizar a educação significa reconhecer o trabalho de professores, equipes escolares, estudantes e responsáveis. Esta notícia tem caráter demonstrativo e pode receber dados e informações oficiais da rede municipal."]',
'2026-12-22T00:00:00.000Z'
WHERE NOT EXISTS (SELECT 1 FROM news WHERE id = 4);


CREATE TABLE IF NOT EXISTS suggestions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pendente'
    CHECK (status IN ('pendente', 'lida', 'respondida')),
  created_at TEXT NOT NULL
);

