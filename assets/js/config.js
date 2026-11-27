/* =========================================================
   CONFIGURAÇÃO DO APP
   ---------------------------------------------------------
   Aqui você define a equipe, os PINs e o nome da empresa.
   Depois de editar, salve e recarregue a página.
   ========================================================= */
window.APP_CONFIG = {

  empresa: "CheckPrev",
  subtitulo: "Manutenção preventiva",

  /* ---------- EQUIPE ----------
     id     -> identificador único (sem espaços/acentos)
     nome   -> nome exibido
     cargo  -> aparece no perfil e nos registros
     pin    -> senha de acesso (TROQUE os PINs antes de publicar)
     admin  -> true = pode excluir registros
     cores  -> gradiente do avatar (opcional)                      */
  usuarios: [
    { id: "horacio", nome: "Horácio", cargo: "Encarregado", pin: "1234", admin: true,  cores: ["#ffd27d", "#f59e0b"] },
    { id: "orlando", nome: "Orlando", cargo: "Mecânico",    pin: "1234", admin: false, cores: ["#7dd3fc", "#3b82f6"] },
    { id: "lucas",   nome: "Lucas",   cargo: "Mecânico",    pin: "1234", admin: false, cores: ["#6ee7b7", "#10b981"] },
    { id: "bruno",   nome: "Bruno",   cargo: "Mecânico",    pin: "1234", admin: false, cores: ["#c4b5fd", "#8b5cf6"] }
  ],

  /* Mostrar a dica do PIN na tela de login? Desligue em produção. */
  mostrarDicaPin: true,

  /* Quantos dias antes do vencimento o item entra em "atenção" (0 a 1). */
  alertaAntes: 0.75,

  /* Itens por página no histórico. */
  porPagina: 40
};
