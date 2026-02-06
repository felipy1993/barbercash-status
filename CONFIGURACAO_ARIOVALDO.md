# 📋 CONFIGURAÇÃO DO PROJETO - CLIENTE ARIOVALDO

## ✅ JÁ CONCLUÍDO:

- [x] Projeto clonado para: `P:\BARBEARIA_FINANCEIRO\BarberCash-Ariovaldo`
- [x] Credenciais do Firebase atualizadas em `services/firebase.ts`
- [x] Firebase configurado: `barbercash-ariovaldo`

---

## 🔧 PRÓXIMOS PASSOS OBRIGATÓRIOS:

### 1. **Configurar Regras do Firestore** ⚠️ IMPORTANTE!

Acesse: https://console.firebase.google.com/project/barbercash-ariovaldo/firestore/rules

Cole as seguintes regras:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Permitir leitura e escrita em todas as coleções
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

Clique em **"Publicar"**

---

### 2. **Atualizar Prefixo do LocalStorage**

Abra o arquivo: `App.tsx`

**Adicione no início do arquivo** (após os imports, antes do componente):

```typescript
// Prefixo único para o cliente Ariovaldo
const STORAGE_PREFIX = 'barbercash_ariovaldo_';
```

**Depois, substitua TODOS os localStorage:**

**ANTES**:
```typescript
localStorage.getItem('barber_users')
localStorage.setItem('barber_users', JSON.stringify(users))
```

**DEPOIS**:
```typescript
localStorage.getItem(`${STORAGE_PREFIX}users`)
localStorage.setItem(`${STORAGE_PREFIX}users`, JSON.stringify(users))
```

**Lista de todas as chaves para substituir:**
- `'barber_users'` → `${STORAGE_PREFIX}users`
- `'barber_transactions'` → `${STORAGE_PREFIX}transactions`
- `'barber_products'` → `${STORAGE_PREFIX}products`
- `'barber_appointments'` → `${STORAGE_PREFIX}appointments`
- `'barber_service_config'` → `${STORAGE_PREFIX}service_config`
- `'barber_card_fees'` → `${STORAGE_PREFIX}card_fees`
- `'barber_sync_enabled'` → `${STORAGE_PREFIX}sync_enabled`
- `'barber_session'` → `${STORAGE_PREFIX}session`

---

### 3. **Alterar Senha Padrão do Admin** 🔒

Abra o arquivo: `App.tsx` (linha ~105)

**ANTES**:
```typescript
if (!saved) return [{
  id: 'admin-1',
  name: 'ADMINISTRADOR',
  username: 'admin',
  password: '123',  // ← INSEGURO!
  role: 'ADMIN'
}];
```

**DEPOIS**:
```typescript
if (!saved) return [{
  id: 'admin-1',
  name: 'ARIOVALDO',  // ← Nome do dono
  username: 'admin',
  password: 'senha_segura_aqui',  // ← MUDE PARA ALGO SEGURO!
  role: 'ADMIN'
}];
```

**Sugestão de senha**: Use algo como `Ario@2026` ou peça ao cliente para definir

---

### 4. **Personalizar Nome da Barbearia** (Opcional)

Se o Ariovaldo quiser personalizar o nome:

**Arquivo**: `App.tsx`

**Tela de Login** (linha ~848):
```typescript
<h1 className="text-2xl sm:text-4xl font-black text-white tracking-tighter uppercase italic">
  ARIOVALDO<span className="text-sky-400 bg-clip-text">CASH</span>
</h1>
```

**Header do Sistema** (linha ~923):
```typescript
<h1 className="text-lg font-black text-white uppercase leading-none">
  ARIOVALDO<span className="text-sky-500">CASH</span>
</h1>
```

---

### 5. **Instalar Dependências**

Abra o terminal na pasta do projeto:

```powershell
cd P:\BARBEARIA_FINANCEIRO\BarberCash-Ariovaldo
npm install
```

Aguarde a instalação (pode demorar alguns minutos)

---

### 6. **Testar Localmente**

```powershell
npm run dev
```

Acesse: http://localhost:5173

**Teste:**
- [ ] Login funciona
- [ ] Consegue adicionar transação
- [ ] Consegue criar agendamento
- [ ] Dados são salvos no Firebase

---

### 7. **Build para Produção**

```powershell
npm run build
```

Isso cria a pasta `dist` com os arquivos otimizados

---

### 8. **Deploy no Vercel**

1. Acesse: https://vercel.com
2. Faça login (pode usar sua conta ou criar uma para o cliente)
3. Clique em **"Add New Project"**
4. Faça upload da pasta `BarberCash-Ariovaldo` OU conecte ao GitHub
5. Configure:
   - **Project Name**: `barbercash-ariovaldo`
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. Clique em **"Deploy"**
7. Aguarde o deploy (2-3 minutos)
8. Copie a URL gerada

---

## 📦 INFORMAÇÕES PARA ENTREGAR AO CLIENTE:

### Acesso ao Sistema:
- **URL**: https://barbercash-ariovaldo.vercel.app (ou a URL gerada)
- **Usuário**: `admin`
- **Senha**: `[a senha que você definiu]`

### Acesso ao Firebase:
- **Console**: https://console.firebase.google.com/project/barbercash-ariovaldo
- **Email**: [email usado para criar o projeto]

### Suporte:
- Manual do usuário: [se tiver]
- Contato para suporte: [seu contato]

---

## ⚠️ CHECKLIST FINAL ANTES DE ENTREGAR:

- [ ] Regras do Firestore configuradas
- [ ] Prefixo do localStorage alterado
- [ ] Senha padrão mudada
- [ ] Nome personalizado (se aplicável)
- [ ] `npm install` executado
- [ ] `npm run dev` testado
- [ ] Login funciona
- [ ] Transações funcionam
- [ ] Agendamentos funcionam
- [ ] Firebase sincroniza corretamente
- [ ] Build realizado (`npm run build`)
- [ ] Deploy no Vercel concluído
- [ ] Sistema testado em produção
- [ ] URL e credenciais anotadas

---

## 🎯 STATUS ATUAL:

```
✅ Projeto clonado
✅ Firebase configurado
✅ Credenciais atualizadas
⏳ Aguardando configuração do localStorage
⏳ Aguardando alteração da senha
⏳ Aguardando instalação de dependências
⏳ Aguardando testes
⏳ Aguardando deploy
```

---

## 📞 DÚVIDAS?

Consulte o guia completo em:
- `docs/GUIA_CLONAR_PROJETO.md`
- `docs/README_CLONAR.md`

---

**Data de Criação**: 06/02/2026
**Cliente**: Ariovaldo
**Projeto Firebase**: barbercash-ariovaldo
**Status**: Em configuração
