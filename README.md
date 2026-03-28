# 🏗️ ObraStatus

**ObraStatus** é uma plataforma Full Stack de monitoramento de canteiros de obras. O sistema permite que gestores acompanhem o progresso visual de múltiplos projetos, gerenciem status de execução e visualizem prazos de entrega em uma interface moderna e intuitiva.

---

## 🚀 Tecnologias

### **Frontend**
* **Next.js 15+** (App Router)
* **Tailwind CSS** (Estilização com Dark Mode nativo)
* **TypeScript** (Tipagem estática para maior segurança)

### **Backend**
* **Node.js & Express** (API Restful)
* **Better-SQLite3** (Banco de dados SQL nativo de alta performance)
* **Bcrypt** (Criptografia de senhas para segurança de dados)
* **CORS** (Configuração de acesso entre domínios)

---

## 🛠️ Funcionalidades Principais

* **Autenticação Completa:** Cadastro e Login de usuários integrados ao banco de dados.
* **Dashboard Dinâmico:** Visualização de cards que consomem dados reais do SQLite.
* **Barras de Progresso Reais:** A interface reflete exatamente a porcentagem gravada no banco (0% a 100%).
* **Tratamento de Status:** Badges automáticos para obras "Em Andamento", "Finalizado" ou "Aguardando".
* **Persistência de Dados:** Banco de dados local portátil que não exige configurações complexas de infraestrutura.

---

## 📂 Estrutura do Banco (SQLite)

O sistema utiliza as seguintes tabelas estruturadas via SQL puro:

### **Tabela `User`**
| Coluna | Tipo | Descrição |
| :--- | :--- | :--- |
| `id` | INTEGER | Chave primária autoincrementada |
| `name` | TEXT | Nome do gestor |
| `email` | TEXT | E-mail único (login) |
| `password` | TEXT | Hash da senha (Bcrypt) |

### **Tabela `Obra`**
| Coluna | Tipo | Descrição |
| :--- | :--- | :--- |
| `id` | INTEGER | Identificador único |
| `nome` | TEXT | Nome do projeto/obra |
| `status` | TEXT | Estado atual (ex: EM_ANDAMENTO) |
| `progresso` | INTEGER | Valor numérico de 0 a 100 |
| `dataEntrega` | TEXT | Data prevista de conclusão |

---

## ⚙️ Como Executar o Projeto

### **1. Backend**
1. Entre na pasta `obrastatus-backend`.
2. Instale as dependências: `npm install`.
3. Inicie o servidor: `npm run dev`.
4. O servidor rodará em: `http://localhost:3001`.

### **2. Frontend**
1. Entre na pasta `obrastatus-frontend`.
2. Instale as dependências: `npm install`.
3. Inicie a aplicação: `npm run dev`.
4. Acesse: `http://localhost:3000`.

---

## 💡 Scripts de Teste Rápido

Para popular o banco de dados via console do navegador (F12):

```javascript
// Criar Obra de Teste
fetch('http://localhost:3001/api/v1/obras', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    nome: "Residencial Bela Vista",
    status: "EM_ANDAMENTO",
    progresso: 75,
    cliente: "João Silva",
    dataEntrega: "2024-12-31"
  })
});
