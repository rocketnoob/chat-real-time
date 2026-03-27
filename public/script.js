const socket = io();
const form = document.getElementById('form');
const input = document.getElementById('input');
const messages = document.getElementById('messages');
const status = document.getElementById('status');

// Status da conexão
socket.on('connect', () => {
    status.textContent = '🟢 Conectado!';
    status.className = 'connected';
});

socket.on('disconnect', () => {
    status.textContent = '🔴 Desconectado';
    status.className = 'disconnected';
});

// Enviar mensagem
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (input.value.trim()) {
        const message = {
            text: input.value.trim(),
            timestamp: new Date().toLocaleTimeString('pt-BR')
        };
        
        socket.emit('chat message', message);
        input.value = '';
    }
});

// Receber mensagens
socket.on('chat message', (msg) => {
    const item = document.createElement('div');
    item.classList.add('message');
    item.innerHTML = `
        <div><strong>${msg.timestamp}</strong></div>
        <div>${escapeHtml(msg.text)}</div>
    `;
    messages.appendChild(item);
    messages.scrollTop = messages.scrollHeight;
});

// Função para escapar HTML (segurança)
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}