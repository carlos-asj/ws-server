const ws = new WebSocket('ws://localhost:8081');

ws.onopen = () => {
    console.log('Conectado ao servidor');
};

ws.onmessage = (event) => {
    const messages = document.getElementById('messages');
    const newMessage = document.createElement('div');
    newMessage.textContent = `Servidor: ${event.data}`;
    messages.appendChild(newMessage);
};

ws.onclose = () => {
    console.log('Desconectado do servidor');
};

document.getElementById('send').addEventListener('click', () => {
    const input = document.getElementById('message');
    ws.send(input.value);
    input.value = '';
});