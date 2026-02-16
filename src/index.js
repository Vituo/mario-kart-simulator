const player1={
    NOME: "Mario",
    VELOCIDADE: 3,
    MANOBRABILIDADE: 3,
    PODER: 3,
    PONTOS: 0,
};

const player2={
    NOME: "Bowser",
    VELOCIDADE: 5,
    MANOBRABILIDADE: 2,
    PODER: 5,
    PONTOS: 0,
};

async function rollDice(){
    return Math.floor(Math.random()*6)+1;
}

async function getRandomBlock(){
        let random = Math.random();
        let result;

        switch (true){
            case random < 0.33:
                result = "RETA";
                break;
            
            case random < 0.66:
                result = "CURVA";
                break;
            
            default:
                result = "CONFRONTO";
                break;
        }

        return result;
}

async function logRollResult(characterName, block, diceResult, attribute){
    console.log(`${characterName} 🎲 rolou um dado de ${block} ${diceResult} + ${attribute} = ${diceResult+attribute}`);
}

async function playRaceEngine(character1, character2){
    for(let round=0;round<=5;round++){
        console.log(`🏁 Rodada ${round}`);

    //Sortear bloco
    let block = await getRandomBlock();
    console.log(`Bloco: ${block}`)
    

    //Rolar os dados
    let diceResult1 = await rollDice();
    let diceResult2 = await rollDice();

    //Teste de habilidade
    let TotalTestSkill1 = 0;
    let TotalTestSkill2 = 0;

    if(block === "RETA"){
        TotalTestSkill1 = diceResult1 + character1.VELOCIDADE;
        TotalTestSkill2 = diceResult2 + character2.VELOCIDADE;

        await logRollResult(character1.NOME,"velocidade",diceResult1,character1.VELOCIDADE);
        await logRollResult(character2.NOME,"velocidade",diceResult2,character2.VELOCIDADE);
    }

    if(block === "CURVA"){
        TotalTestSkill1 = diceResult1 + character1.MANOBRABILIDADE;
        TotalTestSkill2 = diceResult2 + character2.MANOBRABILIDADE;

        await logRollResult(character1.NOME,"manobrabilidade",diceResult1,character1.MANOBRABILIDADE);
        await logRollResult(character2.NOME,"manobrabilidade",diceResult2,character2.MANOBRABILIDADE);
    }

    if(block === "CONFRONTO"){
        let PowerResult1 = diceResult1 + character1.PODER;
        let PowerResult2 = diceResult2 + character2.PODER;

        console.log(`${character1.NOME} confrontou com ${character2.NOME}! 🥊`);

        
        await logRollResult(character1.NOME,"poder",diceResult1,character1.PODER);
        await logRollResult(character2.NOME,"poder",diceResult2,character2.PODER);

        //character2.PONTOS-= PowerResult1>PowerResult2 && character2.PONTOS>0 ? 1:0;
        if(PowerResult1>PowerResult2 && PowerResult2>0){
            character2.PONTOS--;
            console.log(`${character1.NOME} venceu o confronto! ${character2.NOME} perdeu 1 ponto 🐢`)
        }

        //character1.PONTOS-=PowerResult2>PowerResult1 && character1.PONTOS>0 ? 1:0;
        if(PowerResult2>PowerResult1 && PowerResult1>0){
            character1.PONTOS--;
            console.log(`${character2.NOME} venceu o confronto! ${character1.NOME} perdeu 1 ponto 🐢`)
        }

        console.log(PowerResult1 === PowerResult2 ? "Confronto empatado! Nenhum ponto foi perdido":"");
    }
    

    //Verificando o vencedor
    if(TotalTestSkill1>TotalTestSkill2){
        console.log(`${character1.NOME} marcou um ponto`);
        character1.PONTOS++;
    }else if(TotalTestSkill2>TotalTestSkill1){
        console.log(`${character2.NOME} marcou um ponto`);
        character2.PONTOS++;
    }

    console.log("____________________________________");
    }

}

async function declareWinner(character1,character2){
    console.log("Resultado final:");
    console.log(`${character1.NOME}: ${character1.PONTOS} ponto(s)`);
    console.log(`${character2.NOME}: ${character2.PONTOS} ponto(s)`);

    if(character1.PONTOS>character2.PONTOS){
        console.log(`\n ${character1.NOME} venceu a corrida! Parabéns 🏆`);
    }else if(character2.PONTOS>character1.PONTOS){
        console.log(`${character2.NOME} venceu a corrida! Parabéns 🏆`);
    }else{
        console.log("A corrida terminou em empate");
    }
}

(async function main(){
    console.log(
        `🏁🚨 Corrida entre ${player1.NOME} e ${player2.NOME} começando...\n`);
    
    await playRaceEngine(player1, player2);
    await declareWinner(player1, player2);
})();

