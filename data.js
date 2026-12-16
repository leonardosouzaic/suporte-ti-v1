/* ===== DADOS INICIAIS =====
   ATENÇÃO: este arquivo vai para o GitHub. Se o repositório for público,
   troque IPs, domínio e nomes internos por valores genéricos antes de publicar.
   Depois que o app é aberto uma vez, os dados passam a viver no aparelho (localStorage). */
const SEED={
cats:[['formatacao','Formatação de computadores','monitor'],['impressoras','Instalação de impressoras','printer'],['agenda','Configuração de agenda de digitalização','scan'],['desempenho','Melhoria de desempenho do Windows','gauge'],['caixa','Criação de caixa de documentos nas impressoras','folder'],['ips','IP das impressoras','network'],['ad','Active Directory','users']].map(([id,n,i])=>({id,n,i})),
ips:[['Comunicação','192.168.10.151'],['Xerox','192.168.10.59'],['Financeiro','192.168.10.53'],['Compras','192.168.10.54'],['Administrativo','192.168.10.51'],['Jurídico','192.168.10.55']].map(([s,ip],k)=>({id:'ip'+k,s,ip,m:'',l:'',o:''})),
boxes:[['Administrativo','0001','8547'],['Jurídico','0002','5971'],['Assuntos Parlamentares','0003','1597'],['Vereador Cabo Samuel','0004','6571'],['Vereador Nei Carteiro','0005','5385'],['Vereador Ferri Rocinha','0006','8426'],['Vereador Marcio Almeida','0007','2597'],['Vereador Rosa Filippo','0008','4174'],['Vereador Alexandra Andrade','0009','6842'],['Vereador Pedro Sannini','0010','7539'],['Vereador Fabricio da Aeronáutica','0011','5825'],['Vereador Marcelo da Santa Casa','0012','7193'],['Vereadora Leninha','0013','9173'],['Vereador Dra Tatiana Antunes','0014','1739'],['Inovações Tecnológicas','0015','6479'],['Recursos Humanos','0016','5135'],['Contábil','0017','4864'],['Alexandre','0018',''],['Comunicação','0019','6523'],['Controle Interno','0020','2589'],['Logistica','0021','3121'],['Compras','0022','1571']].map(([n,num,p],k)=>({id:'bx'+k,n,num,p})),
/* As senhas das caixas estão aqui no código: não publique em repositório/site público. */
progs:['Pacote de escritório','Navegador','Leitor de PDF','Antivírus','Drivers das impressoras'].map(t=>({t,d:0})),
procs:[
{id:'formatacao',c:'formatacao',t:'Formatação de computadores',d:'Passo a passo completo: Lenovo, nome, rede, domínio e administrador.',tm:'1h30',s:[
 {t:'Acessar o suporte Lenovo',d:['Acessar o site de suporte da Lenovo (botão abaixo).','Digitar o Serial Number do computador.','Fazer login na conta Lenovo corporativa.','Informar país, sistema e idioma.','Executar o USBRecoveryCreator como administrador.'],link:['Abrir site Lenovo','https://support.lenovo.com/br/pt/solutions/ht103653']},
 {t:'Preparar a formatação',d:['Selecionar uso corporativo.','Configurar o domínio e o nome do computador.','Em "Quem usará este dispositivo", informar Empresa.'],f:[['Domínio','empresa.local'],['Quem usará este dispositivo','Empresa']],w:'patrimonio'},
 {t:'Configuração de rede',d:'Use os dados abaixo.',f:[['Máscara','255.255.254.0'],['Gateway','192.168.10.1'],['DNS preferencial','192.168.10.2'],['DNS alternativo','8.8.8.8']],al:'IP: verifique um IP disponível na rede e confirme que ele não está em uso antes de atribuir ao computador.'},
 {t:'Ingressar no domínio',d:['Pressionar WIN + R.','Digitar sysdm.cpl.','Acessar a alteração do nome do computador/domínio.','Informar o domínio.','Inserir as credenciais autorizadas para ingressar.','Confirmar e reiniciar o computador.'],f:[['Comando','sysdm.cpl'],['Domínio','empresa.local']],w:'cofre',al:'As credenciais ficam no Cofre (Admin), nunca nesta tela.'},
 {t:'Configurar o administrador local',d:['Acessar o gerenciamento de usuários.','Habilitar a conta Administrador local.','Definir a senha conforme o padrão autorizado (veja o Cofre).','Fazer logoff.','Entrar com a conta Administrador.','Excluir a conta temporária criada na instalação, quando apropriado.'],al:'Antes de excluir qualquer usuário, confira os arquivos e as configurações dele.'},
 {t:'Instalação de programas',d:'Após entrar na conta administrativa, instale os programas necessários.',w:'programas'},
 {t:'Finalização',d:'Confira tudo antes de concluir.',ck:['Computador formatado','Nome do computador configurado','Rede configurada','Domínio conectado','Administrador local habilitado','Usuário temporário removido, quando aplicável','Programas instalados','Testes realizados'],fin:1}]},
{id:'impressoras',c:'impressoras',t:'Instalação de impressoras',d:'Instalar a impressora pelo IP com o driver recomendado.',tm:'15 min',s:[
 {t:'Preparar os drivers',d:'Conecte o pendrive com os drivers ou acesse a pasta de drivers pelo computador.'},
 {t:'Modelo e IP',d:['Selecionar o modelo da impressora.','Informar o IP correspondente (veja IP das impressoras).'],link:['IPs das impressoras','#/ips']},
 {t:'Escolher o driver',d:'Selecionar o primeiro driver recomendado, conforme o procedimento interno.'},
 {t:'Finalizar a instalação',d:'Conclua o assistente e imprima uma página de teste.'},
 {t:'Caixas de impressão',d:'Quando necessário, configure as caixas de impressão em Preferências da impressora.'},
 {t:'Credenciais de impressoras',d:'Usuário e senha ficam no Cofre (Admin). Registre nas notas as particularidades de cada modelo.',w:'cofre'}]},
{id:'agenda',c:'agenda',t:'Agenda de digitalização',d:'Pasta no servidor e cadastro de usuário na impressora.',tm:'10 min',s:[
 {t:'Caso 1: criar uma pasta',d:['Acessar o computador ou servidor autorizado.','Acessar o domínio.','Abrir o disco local C.','Acessar a pasta Empresa.','Criar a pasta do usuário, se necessário.','Confirmar as permissões de acesso.']},
 {t:'Caso 2: a pasta já existe',d:['Acessar o IP da impressora.','Abrir a opção Agenda.','Selecionar Novo Usuário.','Preencher os dados.','Testar a conexão.']},
 {t:'Dados para configuração',d:'Copie cada campo para a impressora.',f:[['Servidor/Computador','servidor-arquivos'],['Nome do usuário','nome-do-usuario'],['Caminho da pasta','Arquivos Digitalizados']]},
 {t:'Conclusão',d:'Confira os itens.',ck:['Pasta criada ou localizada','Permissões verificadas','Usuário cadastrado na impressora','Caminho configurado','Conexão testada','Digitalização de teste realizada'],fin:1}]},
{id:'desempenho',c:'desempenho',t:'Melhorando o desempenho do Windows',d:'Ajuste dos efeitos visuais para melhor desempenho.',tm:'3 min',s:[
 {t:'Painel de Controle',d:'Abra o Painel de Controle.'},{t:'Sistema',d:'Acesse Sistema.'},{t:'Configurações avançadas',d:'Abra Configurações avançadas do sistema.'},{t:'Opções de desempenho',d:'Na aba Avançado, abra as opções de desempenho.'},{t:'Melhor desempenho',d:'Selecione "Ajustar para obter melhor desempenho".'},{t:'Aplicar',d:'Clique em Aplicar e OK.',fin:1}]},
{id:'caixa',c:'caixa',t:'Caixa de documentos nas impressoras',d:'Criar caixa de documentos pelo IP da impressora.',tm:'10 min',s:[
 {t:'Acessar a impressora',d:'Abra o IP da impressora no navegador.',link:['IPs das impressoras','#/ips']},
 {t:'Caixa de Documentos',d:'Acesse Caixa de Documentos e selecione Adicionar.'},
 {t:'Dados da caixa',d:'Preencha o nome da caixa e a senha (guarde a senha no Cofre).',w:'cofre'},
 {t:'Exclusão automática',d:['Ativar a exclusão automática de arquivos, quando aplicável.','Configurar a exclusão após a impressão, conforme o equipamento.'],al:'Verifique o comportamento da exclusão antes de ativá-la.',fin:1}]},
{id:'ad',c:'ad',t:'Alterar usuário de setor (Active Directory)',d:'Mover usuário de OU e ajustar grupos.',tm:'10 min',s:[
 {t:'Abrir o Active Directory',d:'Abra Usuários e Computadores do Active Directory.',al:'Verifique as permissões e os grupos antes de qualquer alteração.'},
 {t:'Localizar o usuário',d:'Pesquise pelo nome do usuário.'},
 {t:'Mover para a OU do setor',d:'Arraste o usuário para a unidade organizacional (OU) do setor desejado, quando aplicável.'},
 {t:'Propriedades do usuário',d:'Abra as propriedades do usuário.'},
 {t:'Aba Membro de',d:'Acesse a aba Membro de.'},
 {t:'Grupos',d:'Adicione ou remova os grupos necessários conforme o procedimento interno.',fin:1}]}
]};
