import React from 'react'
import { companyData } from '../data/legal-texts'
import {
  LegalLayout,
  LegalHeading,
  LegalText,
  LegalList,
  LegalItem,
} from '../components/ui/legal'

export function PoliticaPrivacidade() {
  return (
    <LegalLayout title="Política de Privacidade e Cookies" updatedAt="Julho de 2025">
      <LegalText>
        A {companyData.razaoSocial} ({companyData.nomeFantasia}), inscrita no CNPJ{' '}
        {companyData.cnpj}, com sede em {companyData.endereco}, respeita a sua privacidade e está
        comprometida em proteger os dados pessoais tratados por meio deste site, em conformidade com
        a Lei nº 13.709/2018 (Lei Geral de Proteção de Dados Pessoais — LGPD).
      </LegalText>
      <LegalText>
        Esta política explica quais dados coletamos, como os utilizamos e quais são os seus direitos
        como titular. Ao navegar neste site e utilizar nossos formulários, você declara estar ciente
        das práticas aqui descritas.
      </LegalText>

      <LegalHeading>1. Dados que coletamos</LegalHeading>
      <LegalText>
        Coletamos apenas os dados estritamente necessários para responder aos seus contatos e operar
        o site. Isso inclui:
      </LegalText>
      <LegalList>
        <LegalItem>
          Dados fornecidos voluntariamente em formulários de contato, como nome, e-mail, telefone,
          empresa e o conteúdo da sua mensagem.
        </LegalItem>
        <LegalItem>
          Dados de navegação coletados automaticamente por cookies e tecnologias similares, como
          endereço IP, tipo de dispositivo, páginas visitadas e tempo de permanência.
        </LegalItem>
      </LegalList>

      <LegalHeading>2. Como utilizamos os seus dados</LegalHeading>
      <LegalText>Os dados coletados são utilizados para as seguintes finalidades:</LegalText>
      <LegalList>
        <LegalItem>Responder a solicitações, dúvidas e pedidos de contato comercial.</LegalItem>
        <LegalItem>Enviar informações sobre nossos produtos e serviços, quando solicitado.</LegalItem>
        <LegalItem>
          Analisar o desempenho e melhorar a experiência de navegação e a segurança do site.
        </LegalItem>
      </LegalList>

      <LegalHeading>3. Base legal para o tratamento</LegalHeading>
      <LegalText>
        O tratamento dos seus dados fundamenta-se no consentimento fornecido ao preencher nossos
        formulários e aceitar o uso de cookies, bem como no legítimo interesse da{' '}
        {companyData.nomeFantasia} em manter e aprimorar seus canais de comunicação, sempre
        respeitando os seus direitos e liberdades.
      </LegalText>

      <LegalHeading>4. Cookies</LegalHeading>
      <LegalText>
        Cookies são pequenos arquivos armazenados no seu navegador. Utilizamos cookies essenciais,
        necessários ao funcionamento do site, e cookies analíticos, que nos ajudam a entender como
        os visitantes interagem com o conteúdo. Você pode gerenciar ou desativar cookies nas
        configurações do seu navegador; a desativação de cookies essenciais pode afetar o
        funcionamento de algumas áreas do site.
      </LegalText>

      <LegalHeading>5. Compartilhamento de dados</LegalHeading>
      <LegalText>
        Não vendemos os seus dados pessoais. O compartilhamento ocorre apenas com prestadores de
        serviço que viabilizam a operação do site (como hospedagem e ferramentas de análise) ou
        quando exigido por obrigação legal ou regulatória, sempre com as devidas salvaguardas.
      </LegalText>

      <LegalHeading>6. Seus direitos como titular</LegalHeading>
      <LegalText>
        Nos termos da LGPD, você pode, a qualquer momento, solicitar a confirmação da existência de
        tratamento, o acesso, a correção, a anonimização, a portabilidade ou a exclusão dos seus
        dados, bem como revogar o consentimento anteriormente concedido.
      </LegalText>

      <LegalHeading>7. Segurança da informação</LegalHeading>
      <LegalText>
        Adotamos medidas técnicas e organizacionais razoáveis para proteger os seus dados contra
        acessos não autorizados, perda, alteração ou destruição.
      </LegalText>

      <LegalHeading>8. Contato do Controlador</LegalHeading>
      <LegalText>
        Para exercer os seus direitos ou esclarecer dúvidas sobre esta política, entre em contato com
        a {companyData.razaoSocial} pelo e-mail {companyData.emailContato} ou pelo telefone{' '}
        {companyData.telefone}.
      </LegalText>

      <LegalHeading>9. Alterações desta política</LegalHeading>
      <LegalText>
        Esta política pode ser atualizada periodicamente. Recomendamos a sua revisão regular. A data
        da última atualização está indicada no topo deste documento.
      </LegalText>
    </LegalLayout>
  )
}
