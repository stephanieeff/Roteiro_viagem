const form = document.getElementById('roteiro-form');
const destinoImput= document.getElementById('destino');
const diasInput = document.getElementById('dias');
const interessesInput = document.getElementById('interesses');
const generatebtn = document.getElementById('generate-btn ');
const loader = document.getElementById('loader');
const resultadoDiv = document.getElementById('resultado');

const API_KEY = 'AIzaSyDSk_zEVMA39D-JAti1FPLZ_JUMLov4lS4'; // Substitua pela sua chave de API
const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}';


async function gerarRoteiro(destino , dias, interesses) {
    loader.classList.remove('hidden')
    resultadoDiv.classList.add('hidden')
    generatebtn.ariaDisabled = true
    generatebtn.innerText = 'Gerando...'

    const prompt = `
    Aja como um especialista de viagem .Crie um roteiro de viagem detalhado para o seguinte destino:
    -**Destino:** ${destino} 
    -**Duração:** ${dias} dias
    -**Interesses** ${interesses}. 
    O roteiro deve ser organizado dia a dia . Para cada dia inclua sugestões de atividades diárias, pontos turísticos, opções de restaurantes e dicas locais. Formate o roteiro em Harkdowm com títulos, subtítulos e listas, em negrito para facilitar a leitura, comece com um paragrafo introdutorio cativante sobre o destino.`;

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents:[{
                    parts:[{
                        text: prompt
                    }]
                }]
            }),
        });
        
        if (!response.ok) {
            throw new Error('Erro na requisição para a API:${response.statusText}');
        }
        
        const data = await response.json();
        const roteiro = data.candidates[0].content.parts[0].text;
        resultadoDiv.innerHTML = marked.parse(roteiro);

        const paragrafo= document.createElement('p');
        paragrafo.innerHTML = Roteiro ;
        resultadoDiv.appendChild(paragrafo);
    } catch (error) {
        console.error('Erro ao gerar o roteiro:', error);
        alert('Ocorreu um erro ao gerar o roteiro. Por favor, tente novamente.');
        resultadoDiv.innerHTML = '<p>Ocorreu um erro, tente novamente.</p>';
    }
    }
    form.addEventListener('submit', (event) => {
    event.preventDefault();
    const destino = destinoImput.value;
    const dias = diasInput.value;
    const interesses = interessesInput.value;
    if (API_KEY===''){
        alert('Por favor, insira sua chave de API no código.');
        return;
    }
    gerarRoteiro(destinoImput.value, diasInput.value, interessesInput.value);
    })