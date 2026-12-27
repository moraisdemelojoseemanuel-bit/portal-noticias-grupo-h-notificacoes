/* OneSignal Web SDK v16. Troque o valor abaixo pelo App ID público do seu projeto OneSignal. */
(() => {
  const ONESIGNAL_APP_ID = "COLOQUE_AQUI_SEU_ONESIGNAL_APP_ID";
  const statusElements = () => document.querySelectorAll("#notification-status");
  const setStatus = message => statusElements().forEach(el => { el.textContent = message; });
  if (!ONESIGNAL_APP_ID || ONESIGNAL_APP_ID.includes("COLOQUE_AQUI")) {
    setStatus("Notificações ainda não configuradas. O administrador precisa inserir o App ID do OneSignal.");
    return;
  }
  window.OneSignalDeferred = window.OneSignalDeferred || [];
  window.OneSignalDeferred.push(async OneSignal => {
    try {
      await OneSignal.init({
        appId: ONESIGNAL_APP_ID,
        allowLocalhostAsSecureOrigin: true
      });
      document.getElementById("enable-notifications")?.addEventListener("click", async () => {
        try {
          await OneSignal.User.PushSubscription.optIn();
          setStatus("Solicitação realizada. Confira a permissão de notificações do navegador.");
        } catch (error) {
          setStatus("Não foi possível ativar as notificações neste navegador.");
        }
      });
      document.getElementById("disable-notifications")?.addEventListener("click", async () => {
        try {
          await OneSignal.User.PushSubscription.optOut();
          setStatus("Notificações desativadas neste navegador.");
        } catch (error) {
          setStatus("Não foi possível alterar a inscrição.");
        }
      });
    } catch (error) {
      setStatus("Falha ao iniciar o serviço de notificações. Confira o App ID e o domínio cadastrado.");
      console.error(error);
    }
  });
})();
