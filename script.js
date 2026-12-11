//  Vamos trabalhar com arrays para simular um banco de dados  

//  Essa array vai armazenar nosso jogo 

const nomes = [

    "Little Nightmares 2",
    "Resident Evill Village",
    "Silent Hill 2",
    "Minecraft",
    "Demons Souls"
]

const preços = [130.47, 178.97, 78.98, 150.65, 98.64]

// Inicialmente, nenhum jogo foi adicionado no carrinho

let quantidade = [0,0,0,0,0,]

// Exemplo:

// nomes[0] -> Little Nightmares 2

// preços[0] -> 130.47

// quantidade [0] -> 0

// ====================================================================

// 1. Adiciona Jogo

// =====================================================================

// Lembrando que uma função é um bloco de código que realiza uma tarefa. O parâmetro "indice" recebe a posição do jogo escolhido

function adicionarJogo(indice) {

    // Pega a quantidade atual e soma 1

    // Exemplo se a quantidade era 2, passa a ser 3

    quantidade[indice] = quantidade[indice] + 1

    // Chama outra função para atualizar o HTML

    atualizarTela()
}

// ===============================================================================

// 2. Remover Jogo

// ===============================================================================

function removerJogo(indice) {

    // O if verifica se a quantidade é maior que zero

    // Isso impede que a quantidade fique negativa

    if(quantidade[indice] > 0) {

        // Subtrai uma unidade da quantidade atual

        quantidade[indice] = quantidade[indice] - 1
    }

    atualizarTela()
}

// ====================================================================================

// 3. Calcular Subtotal

// ====================================================================================

// Esta função não recebe parâmetros, pois utiliza os arrays que já foram declarados 

function calcularSubtotal() {

    // Variável que acumula os valores da compra 

    let subtotal = 0

    // FOR: Estrutura que repete instruções

    // let i = 0 -> Começa na posição 0

    // preços.legth -> Quantidade de elementos dessa array

    // i++ -> Aumenta i em uma unidade 

    for(let i = 0; i < preços.length; i++) {

        // Multiplica o preço pela quantidade e acumula 

        // Exemplo: 130.47 * 2 = 260.94

        subtotal = subtotal + preços[i] * quantidade[i]
    }

    // RETURN: Devolve o resultado para quem chamou a função 

    return subtotal
}

// =====================================================================

// 4. Calcular Desconto 

// =====================================================================

// Recebe o subtotal como parâmetro 

// Ex: calcularDesconto(200)

function calcularDesconto(subtotal) {

    let percentual = 0

    // DOM: Permite que javascript acesse o HTML

    // Document -> Representa o documento HTML

    // getElementById -> Procure um elemento pelo id

    // Value -> Captura o valor de um campo

    const pagamento = document.getElementById("pagamento").value.trim().toLowerCase()

    // trim() -> Remove os espaços do inicio e do fim de uma string

    // toUpperCase() -> Transforma o texto em maíscula

    const cupom = document.getElementById("cupom").value.trim().toUpperCase()

    // === Compara se os valores e os tipos são iguais 

    // Se o pagamento for Pix, adiciona 5% de desconto 

    if(pagamento === "pix") {

        percentual +=  0.30
    }

    // Se o cupom estiver correto, adiciona mais 10%

    if(cupom === "DEV10") {

        percentual += 0.10
    }

    // Os descontos são cumulativos: 5% + 10% = 15%

    // Exemplo: 200 * 0.15 = 30 reais de desconto

    return subtotal * percentual

}

// ==========================================================================

// 5. Calcular Total

// ==========================================================================

function calcularTotal() {

    // Chama a função e guarda o valor retornado

    const subtotal = calcularSubtotal()

    // Subtrai o desconto do subtotal

    // Exemplo: 200 - 30 = 170

    return subtotal - calcularDesconto(subtotal)

}

// ====================================================================================

// 6. Formatar Moeda

// ===================================================================================

// Recebe um número e devolve um texto em reais

function formatarMoeda(valor) {

    // toLocaleString() é um método nativo do JS

    // pt-BR -> Padrão brasileiro

    // currency -> Formatação monetária

    // BRL -> Real brasileiro

    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    })
}

// ============================================================================================

// 7. Atualizar a Tela

// ============================================================================================

// Esta função conecta os dados JS ao HTML. Sempre que o carrinho mudar, ele deverá ser executado.

function atualizarTela() {

    // Localiza o elemento HTML com o id = "lista"

    // textContent permite alterar o texto de um elemento 

    // As aspas vazias limpam o conteúdo anterior

    lista.textContent = ""

    document.getElementById("mensagem").textContent = ""

    // Percorre todos os jogos do catálogo 

    for(let i=0; i < nomes.length; i++) {

        // O operador + também permite juntar textos

        // "qtd" + 0 -> "qtd0"

        // "qtd" + 1 -> "qtd1"

        // Assim, localizamos o elemento de cada jogo

        document.getElementById("qtd" + i).textContent = quantidade[i]

        // Mostra no carrinho somente os jogos selicionados 

        if(quantidade[i] > 0) {

            // CreareElement() cria um elemento no HTML

            // li representa um item de lista

            let item = document.createElement("li")

            // Monta o texto com quantidade, nome e preço

            // Exemplo: 2 x Little Nightmares 2 - R$ 130.47

            item.textContent = quantidade[i] + " x " + nomes[i] + " - " + formatarMoeda(preços[i] * quantidade[i])

            // Aprendendo() adiciona o item da lista 

            lista.appendChild(item)
        }
    }

    // Calcula o subtotal utilizando a função já criada 

    let subtotal = calcularSubtotal()

    // Verifica se o carrinho está vazio

    if(subtotal === 0) {

        lista.textContent = "Seu carrinho está vazio."

    }

    // Captura o cupom digitado pelo cliente

    let cupom = document.getElementById("cupom").value.trim().toUpperCase()

    // Localiza o elemento que apresentará o aviso

    let aviso = document.getElementById("avisoCupom")

    // Verificando os cupons 

    if(cupom === "DEV10") {
        
        aviso.textContent = "Cupom válido!"

    } else if(cupom !== "") {

        // !== Significa diferente de (valor ou tipo)

        aviso.textContent = "Cupom inválido"

    } else {

        aviso.textContent = ""
        
    }

    // Atualizar os valores apresentando no HTML

    // Primeiro calcula, depois formata e, por fim, exibe

    document.getElementById("subtotal").textContent = formatarMoeda(subtotal)

    document.getElementById("desconto").textContent = formatarMoeda(calcularDesconto(subtotal))

    document.getElementById("total").textContent = formatarMoeda(calcularTotal())

}

// ===============================================================================================

// 8. Finalizar Compra 

// ===============================================================================================

// Simula uma compra. Nenhum pagamento real é realizado

function finalizarCompra() {
    
    // Localiza o elemento responsável pela mensagem 

    let mensagem = document.getElementById("mensagem")

    // Se o subtotal for zero, o carrinho está vazio 

    if(calcularSubtotal() === 0) {

        mensagem.textContent = "Adicione pelo menos um jogo"

    } else {

        // Caso contrário, apresenta o total da compra 

        mensagem.textContent = `Compra simulada com sucesso! Total: ${formatarMoeda(calcularTotal())}`
    }
}

// ======================================================================================================

// 9. Limpar carrinho 

// ======================================================================================================

function limparCarrinho() {

    // Percorre o array e atribui zero a todas as posições 

    // Antes: [2, 1, 0, 3, 0, 1]

    // Depois: [0, 0, 0, 0, 0, 0]

    for(let i = 0; i < quantidade.length; i++) {

        quantidade[i] = 0
    }

    // Limpa o campo do cupom

    document.getElementById("cupom").value = ""

    // Define o pix como forma de pagamento inicial

    document.getElementById("pagamento").value = "pix"

    // Atualiza as informações na página

    atualizarTela()
}

// ====================================================================================

// 10. Iniciar o programa

// ==================================================================================

// Criar uma função não significa executá-la 

// Precisamos chamar seu nome seguido de parêntese

// 

// A chamada abaixo atualiza a página assim que o JavaScript é executado, após o carregamento do HTML

atualizarTela()

// ==================================================================================================

// Resumo dos conceitos

// ==================================================================================================

//

// function -> Declara uma função

// parâmetro -> Informação que a função recebe 

// return -> Devolve o resultado de uma função 

// array -> Armazena vários valores 

// if -> Permite tomar decisões

// for -> Permite repetir instruções 

// DOM -> Permite acessar e modificar o HTML

// 

// HTML -> Estrutura da página

// CSS -> aparência da página 

// JavaScript -> Lógica e comportamento da página

// 

// ============================================================================================
