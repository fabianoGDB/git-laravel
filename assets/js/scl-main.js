/* ══════════════════════════════════════════════════════════════
   SCL Main JS — Simply Component Library
   Confirmação de exclusão, fechar alerta, auto-close, toggle mobile
   ══════════════════════════════════════════════════════════════ */

/**
 * Confirmação antes de deletar registro
 * Uso: onclick="sclConfirmDelete('delete-form-1', 'Nome do Item')"
 * @param {string} formId - ID do formulário de exclusão
 * @param {string} nome - Nome do item para exibir na confirmação
 */
function sclConfirmDelete(formId, nome) {
    if (confirm('Tem certeza que deseja excluir "' + nome + '"? Esta ação não pode ser desfeita.')) {
        document.getElementById(formId).submit();
    }
}

/**
 * Fechar alerta manualmente
 * Uso: onclick="sclFecharAlerta(this)"
 * @param {HTMLElement} btn - Botão que acionou o fechamento
 */
function sclFecharAlerta(btn) {
    var alerta = btn.closest('.alert');
    if (alerta) {
        alerta.style.transition = 'opacity 0.3s ease';
        alerta.style.opacity = '0';
        setTimeout(function () {
            alerta.remove();
        }, 300);
    }
}

/**
 * Auto-fechar alertas após 4 segundos
 */
document.addEventListener('DOMContentLoaded', function () {
    var alertas = document.querySelectorAll('.alert');
    alertas.forEach(function (alerta) {
        setTimeout(function () {
            alerta.style.transition = 'opacity 0.5s ease';
            alerta.style.opacity = '0';
            setTimeout(function () {
                alerta.remove();
            }, 500);
        }, 4000);
    });
});

/**
 * Toggle menu mobile na navbar
 * Uso: onclick="sclToggleMenu()"
 */
function sclToggleMenu() {
    var menu = document.getElementById('sclNavMenu');
    if (menu) {
        menu.classList.toggle('active');
    }
}
