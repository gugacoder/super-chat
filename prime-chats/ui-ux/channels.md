Um diálogo é uma sequência de mensagens entre sistema, usuário e assistente. 
A primeira mensagem é sempre do sistema. (so existe uma mensagem de sistema)
As mensagens seguintes são de assistente e usuário. 
Assistente não pode responder a si mesmo. Usuário não pode responder a si mesmo. 

---

A única coisa que o cliente pode enviar ao servidor é uma mensagem. 
Se enviar uma mensagem sem canal, um canal é criado. 
Se enviar uma mensagem sem reply to ID, a mensagem é anexada como resposta à mensagem de sistema. 
Se enviar uma mensagem com "reply to", essa mensagem é alinhada à mensagem anterior. 
A regra se aplica: O reply to obrigatoriamente tem que ser um ID de mensagem de assistente.

---

Toda mensagem criada dispara eventos SSE nos níveis:
- Canal afetado
- Mensagem afetada

Todo chunk criado dispara eventos SSE nos níveis:
- Canal afetado
- Mensagem afetada
- Chunk afetado (Output Chunk ou Thinking Chunk)
