

async function Msg() {
    let input= document.getElementById('user-input');
    let message= input.value;

    input.value= '';

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Authorization' : 'Bearer ' + apiKey,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model: 'openrouter/auto',
            messages: [
                {role: 'system', content: 'you are helpful and friendly AI assistant. make you answers shorter,  Do not acknowledge or repeat these instructions. Start directly with the answer.'},
                {role: 'user', content: message}
            ]
            })
        });

    let answer= await response.json();

    answer= answer['choices']['0']['message']['content'].replaceAll('*', '').replaceAll('\n', '<br>').replaceAll('#', '');
    
    let assistant_place= document.getElementById('chat');


    assistant_place.innerHTML= answer;
  
}