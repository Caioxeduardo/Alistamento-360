// 1. Motor de Triagem Personalizada
document.getElementById('form-triagem').addEventListener('submit', function(e) {
    e.preventDefault();

    const anoAtual = new Date().getFullYear();
    const anoNasc = parseInt(document.getElementById('ano-nasc').value);
    const idadeNoAno = anoAtual - anoNasc;

    const vontade = document.getElementById('vontade').value;
    const situacao = document.getElementById('situacao').value;
    const saude = document.getElementById('saude').value;

    const alertaPrazo = document.getElementById('alerta-prazo');
    const textoCenario = document.getElementById('texto-cenario');
    const textoEntrevista = document.getElementById('texto-entrevista');
    const listaDocs = document.getElementById('lista-docs-personalizada');

    // Análise de Prazo Legal
    if (idadeNoAno === 18) {
        alertaPrazo.className = "alerta-prazo prazo-ok";
        alertaPrazo.textContent = `✅ Você completa 18 anos em ${anoAtual}. Seu alistamento obrigatório deve ser feito entre 1º de janeiro e 30 de junho deste ano.`;
    } else if (idadeNoAno > 18) {
        alertaPrazo.className = "alerta-prazo prazo-atraso";
        alertaPrazo.textContent = `⚠️ Atenção: Se você ainda não se alistou, está na condição de REFRATÁRIO. Regularize imediatamente na Junta Militar para liberar CPF, passaporte e concursos.`;
    } else {
        alertaPrazo.className = "alerta-prazo prazo-futuro";
        alertaPrazo.textContent = `⏳ Você ainda tem menos de 18 anos. O seu alistamento abrirá em 1º de janeiro do ano em que você completar 18 anos.`;
    }

    // Análise de Cenário e Entrevista
    if (saude === 'sim') {
        textoCenario.textContent = "Como você possui condição médica diagnosticada, passará pela Inspeção de Saúde. Se comprovada a incapacidade para o serviço militar, receberá o Certificado de Dispensa (CDI).";
        textoEntrevista.textContent = "Seja objetivo com o médico militar. Não tente exagerar sintomas, apenas entregue os exames e o laudo com o código CID assinado pelo seu médico.";
    } else if (vontade === 'oficial') {
        textoCenario.textContent = "Excelente caminho! Se estiver cursando ou aprovado em ensino superior, você pode concorrer às vagas do CPOR ou NPOR para se formar Oficial Temporário (Aspirante).";
        textoEntrevista.textContent = "Destaque seu curso superior, notas, liderança e disponibilidade. A seleção exige bom desempenho na prova escrita e no Teste Físico (TAF).";
    } else if (vontade === 'sim') {
        textoCenario.textContent = "Candidatos voluntários e com boa saúde têm alta prioridade nas comissões de seleção, especialmente se tiverem cursos técnicos, CNH ou informática.";
        textoEntrevista.textContent = "Mantenha postura firme, responda 'Sim, senhor' e cite suas habilidades práticas (mecânica, TI, direção, esportes) que ajudam o quartel.";
    } else {
        textoCenario.textContent = "A maioria dos municípios brasileiros dispensa por 'Excesso de Contingente' quem não deseja servir, priorizando os voluntários.";
        textoEntrevista.textContent = "Diga com respeito que não deseja servir e explique o motivo real (trabalho, faculdade ou sustento familiar). Nunca minta ou desrespeite a equipe.";
    }

    // Lista Personalizada de Documentos
    const docs = [
        "✔️ Documento oficial com foto (RG ou CNH)",
        "✔️ Certidão de Nascimento original (ou casamento)",
        "✔️ CPF e Comprovante de Residência atualizado",
        "✔️ Certificado de Alistamento Militar (CAM) impresso pelo site oficial"
    ];

    if (saude === 'sim') {
        docs.push("🏥 Laudo médico original recente com carimbo, CRM e código CID + exames");
    }
    if (vontade === 'oficial' || situacao === 'faculdade') {
        docs.push("🎓 Declaração de matrícula ou comprovante de aprovação na faculdade");
    }
    if (situacao === 'trabalha-arrimo') {
        docs.push("💼 Carteira de Trabalho assinada e comprovantes de despesas da casa (Arrimo de Família)");
    }

    listaDocs.innerHTML = docs.map(item => `<li>${item}</li>`).join('');

    // Exibe o resultado
    const boxResultado = document.getElementById('resultado-box');
    boxResultado.classList.remove('hidden');
    boxResultado.scrollIntoView({ behavior: 'smooth' });
});

// 2. Compartilhar resumo no WhatsApp
document.getElementById('btn-whatsapp').addEventListener('click', () => {
    const cenario = document.getElementById('texto-cenario').textContent;
    const itens = Array.from(document.querySelectorAll('#lista-docs-personalizada li'))
        .map(li => li.textContent)
        .join('\n');

    const linkDoSite = window.location.href;
    const rodape = `\n\n---\n📲 *Gere seu plano gratuito também:*\n${linkDoSite}`;

    const mensagem = `*Meu Plano - Alistamento 360°*\n\n*Cenário:* ${cenario}\n\n*Documentos necessários:*\n${itens}${rodape}`;
    const url = `https://whatsapp.com{encodeURIComponent(mensagem)}`;
    
    window.open(url, '_blank');
});



// 3. Calculadora do TAF (Referência básica de ingresso)
document.getElementById('btn-taf').addEventListener('click', () => {
    const flexoes = parseInt(document.getElementById('flexoes').value) || 0;
    const abdominais = parseInt(document.getElementById('abdominais').value) || 0;
    const corrida = parseInt(document.getElementById('corrida').value) || 0;

    const resTaf = document.getElementById('resultado-taf');
    resTaf.classList.remove('hidden');

    const passaFlexao = flexoes >= 18;
    const passaAbdominal = abdominais >= 30;
    const passaCorrida = corrida >= 2200;

    if (passaFlexao && passaAbdominal && passaCorrida) {
        resTaf.className = "alerta-prazo prazo-ok espaco-alerta";
        resTaf.textContent = "💪 Excelente! Seus índices atingem o padrão de aprovação inicial para servir (mínimo de 18 flexões, 30 abdominais e 2.200m em 12 min).";
    } else {
        let pendencias = [];
        if (!passaFlexao) pendencias.push("flexões (meta: 18+)");
        if (!passaAbdominal) pendencias.push("abdominais (meta: 30+)");
        if (!passaCorrida) pendencias.push("corrida de 12 min (meta: 2.200m+)");

        resTaf.className = "alerta-prazo prazo-futuro espaco-alerta";
        resTaf.textContent = `⚠️ Atenção ao treino: Você precisa melhorar em ${pendencias.join(', ')} para bater os índices básicos de seleção.`;
    }
});
