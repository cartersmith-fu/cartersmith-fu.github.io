function getApiKey() {
    return document.getElementById('api-key').value.trim();
}
const chatDiv = document.getElementById('chat');
const inputField = document.getElementById('input');
const sendButton = document.getElementById('send');

const messages = [{ role: 'system', content: 'You are a helpful assistant.' }];

async function sendMessage() {
    const userInput = inputField.value;
    if (!userInput) return;

    // Display user message
    const userMsg = document.createElement('p');
    userMsg.className = 'user';
    userMsg.textContent = userInput;
    chatDiv.appendChild(userMsg);

    messages.push({ role: 'user', content: userInput });
    inputField.value = '';

    try {
        const response = await axios.post('https://api.openai.com/v1/chat/completions', {
            model: 'gpt-4.1-mini',
            messages: messages,
            max_tokens: 100
        }, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${getApiKey()}`
            }
        });

        const reply = response.data.choices[0].message.content.trim();

        // Display assistant reply
        const botMsg = document.createElement('p');
        botMsg.className = 'assistant';
        botMsg.textContent = reply;
        chatDiv.appendChild(botMsg);

        // Extract code block if present and display in code-output
        const codeOutput = document.getElementById('code-output');
        const codeMatch = reply.match(/```([a-zA-Z]*)\n?([\s\S]*?)```/);
        if (codeMatch) {
            codeOutput.textContent = codeMatch[2].trim();
        } else {
            codeOutput.textContent = '';
        }

        messages.push({ role: 'assistant', content: reply });
        chatDiv.scrollTop = chatDiv.scrollHeight;
    } catch (error) {
        console.error('Error:', error);
        chatDiv.innerHTML += `<p><strong>Error:</strong> ${error.message}</p>`;
    }
}

sendButton.addEventListener('click', sendMessage);
inputField.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') sendMessage();
});